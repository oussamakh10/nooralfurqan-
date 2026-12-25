#!/usr/bin/env python3
"""يبني public/index.html من src/parts. الترتيب في src/parts/order.txt (السطر @ملف = جزء HTML بين السكربتات)."""
import os,re,subprocess,sys,tempfile
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P=os.path.join(root,'src/parts')
def read(n): return open(os.path.join(P,n),encoding='utf8').read().strip('\n')+'\n'
def build():
    out=read('head.html')+'<style>\n'+read('head2.css')+'</style>\n'+read('body.html')
    for n in open(os.path.join(P,'order.txt')).read().split():
        out+=read(n[1:]) if n.startswith('@') else read(n+'.js')
    return out+'</script></body></html>\n'
def check_syntax(html):
    bad=[]
    with tempfile.TemporaryDirectory() as d:
        for i,b in enumerate(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',html,re.S)):
            f=os.path.join(d,'s%d.js'%i);open(f,'w',encoding='utf8').write(b)
            if subprocess.call(['node','--check',f]):bad.append(i)
    return bad
if __name__=='__main__':
    html=build();out=os.path.join(root,'public/index.html')
    bad=check_syntax(html)
    if bad: sys.exit('syntax-fail: %s'%bad)
    if '--check' in sys.argv:
        same=open(out,encoding='utf8').read()==html
        print('public/index.html matches sources:',same); sys.exit(0 if same else 1)
    open(out,'w',encoding='utf8').write(html);print('built public/index.html',len(html.encode()))
