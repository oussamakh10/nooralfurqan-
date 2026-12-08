# يولّد كل أحجام الأيقونة من الصورة المعتمدة (archive/app-icon-final.png)
from PIL import Image, ImageFilter, ImageDraw, ImageChops
import sys
src=Image.open(sys.argv[1] if len(sys.argv)>1 else 'archive/app-icon-final.png').convert('RGB')
def sq(n):return src.resize((n,n),Image.LANCZOS)
def save(im,p):im.save(p,optimize=True)
def circle(im):
    n=im.size[0];m=Image.new('L',(n*4,n*4),0);ImageDraw.Draw(m).ellipse((0,0,n*4-1,n*4-1),fill=255);m=m.resize((n,n),Image.LANCZOS)
    o=im.convert('RGBA');o.putalpha(m);return o
import numpy as np
def padded(n,scale):
    s=int(n*scale);im=src.resize((s,s),Image.LANCZOS);p=(n-s)//2
    arr=np.pad(np.asarray(im),((p,n-s-p),(p,n-s-p),(0,0)),mode='edge');bg=Image.fromarray(arr).filter(ImageFilter.GaussianBlur(max(2,n*.02)))
    return bg,im,p
def comp(n,scale):
    bg,im,p=padded(n,scale);bg.paste(im,(p,p));return bg
def field(n):return padded(n,.72)[0]
def adaptive_fg(n,scale=.72):
    bg,im,p=padded(n,scale);c=Image.new('RGBA',(n,n),(0,0,0,0));c.paste(im.convert('RGBA'),(p,p));return c
D={'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}
for k,v in D.items():
    d='android-res/mipmap-%s/'%k
    save(sq(v),d+'ic_launcher.png');save(circle(comp(v,.80)),d+'ic_launcher_round.png')
    a=v*9//4;save(field(a),d+'ic_launcher_background.png');save(adaptive_fg(a),d+'ic_launcher_foreground.png')
# splash: الجزء العلوي (القوس والهدهد) ليبقى داخل الدائرة
s=src.crop((140,70,884,814)).resize((768,768),Image.LANCZOS).convert('RGBA');save(circle(s),'android-res/drawable/splash_icon.png')
for d in ['public/','pwa/']:
    save(sq(192),d+'icon-192.png');save(sq(512),d+'icon-512.png');save(sq(180),d+'apple-touch-icon.png');save(sq(32),d+'favicon-32.png')
save(comp(512,.80),'public/icon-maskable-512.png')
save(sq(512),'store/icon-512.png');src.save('public/icon-source.jpg',quality=92)
print('ok')
