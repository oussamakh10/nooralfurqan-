#!/usr/bin/env python3
"""محرك التصوير: Playwright -> إطارات بتمويه حركة حقيقي (تجميع زمني) + تشتيت (dither) لمنع التدرّج المتقطّع -> x264.
الاستعمال: render.py URL out.mp4 [--dur 29.8 --fps 30 --sub 4 --shutter .5 --grain 1.2 --ready "window.ready" --workers 2]
الصفحة تعرّف window.render(t) وتكتب على أول <canvas> بحجم 1080x1920."""
import argparse,subprocess,os,sys,tempfile
from multiprocessing import Process
from playwright.sync_api import sync_playwright
JS="""(()=>{const cv=document.querySelector('canvas'),W=cv.width,H=cv.height;const c=cv.getContext('2d');
let acc=new Float32Array(W*H*4),seed=1;
window.__mb=(t,n,sh,fps,grain,fi)=>{acc.fill(0);
 for(let k=0;k<n;k++){const tt=n>1?t+((k/(n-1))-.5)*sh/fps:t;window.render(Math.max(0,tt));const d=c.getImageData(0,0,W,H).data;for(let i=0;i<d.length;i++)acc[i]+=d[i]}
 const out=c.createImageData(W,H),o=out.data;let s=(fi*2654435761)>>>0;
 for(let i=0;i<o.length;i+=4){s=(s*1664525+1013904223)>>>0;const r=((s>>>9)&1023)/1023-.5,r2=(((s>>>3)&1023)/1023-.5);
  o[i]=acc[i]/n+(r+r2)*grain;o[i+1]=acc[i+1]/n+(r+r2)*grain;o[i+2]=acc[i+2]/n+(r+r2)*grain;o[i+3]=255}
 c.putImageData(out,0,0)}})()"""
def work(a,lo,hi,seg):
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(a.fps),'-c:v','mjpeg','-i','-',
     '-c:v','libx264','-preset',a.preset,'-crf',str(a.crf),'-pix_fmt','yuv420p','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g',str(a.fps*2),seg],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--force-color-profile=srgb']);pg=b.new_page(viewport={'width':1080,'height':1920})
        pg.goto(a.url);pg.wait_for_function(a.ready,timeout=60000);pg.evaluate(JS)
        for i in range(lo,hi):
            pg.evaluate(f'window.__mb({i/a.fps},{a.sub},{a.shutter},{a.fps},{a.grain},{i})')
            ff.stdin.write(pg.screenshot(type='jpeg',quality=96))
        b.close()
    ff.stdin.close();ff.wait()
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('url');ap.add_argument('out')
    ap.add_argument('--dur',type=float,default=29.8);ap.add_argument('--fps',type=int,default=30);ap.add_argument('--sub',type=int,default=4)
    ap.add_argument('--shutter',type=float,default=.5);ap.add_argument('--grain',type=float,default=1.2);ap.add_argument('--crf',type=int,default=16)
    ap.add_argument('--preset',default='medium');ap.add_argument('--ready',default='window.ready');ap.add_argument('--workers',type=int,default=2)
    a=ap.parse_args();N=int(a.dur*a.fps);d=tempfile.mkdtemp();segs=[];ps=[]
    step=-(-N//a.workers)
    for w in range(a.workers):
        lo,hi=w*step,min(N,(w+1)*step)
        if lo>=hi:continue
        sg=os.path.join(d,f's{w}.mp4');segs.append(sg);pr=Process(target=work,args=(a,lo,hi,sg));pr.start();ps.append(pr)
    for pr in ps:pr.join()
    lst=os.path.join(d,'l.txt');open(lst,'w').write(''.join(f"file '{s}'\n" for s in segs))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',a.out],check=True)
    print('rendered',a.out,N,'frames')
