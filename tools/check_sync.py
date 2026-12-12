#!/usr/bin/env python3
"""يتحقق أن كل ملف في src/parts مضمَّن حرفيًا في public/index.html وأن السكربتات سليمة نحويًا."""
import re,subprocess,sys,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
norm=lambda x:re.sub(r'\n\s*\n+','\n',x)
html=open(os.path.join(root,'public/index.html'),encoding='utf8').read();nh=norm(html)
bad=[]
order=re.findall(r'for f in ([^;]+); do cat \$P/\$f\.js',open(os.path.join(root,'build.sh')).read())
names=order[0].split() if order else []
for n in names:
    p=os.path.join(root,'src/parts',n+'.js')
    if not os.path.exists(p):continue
    s=open(p,encoding='utf8').read().strip()
    if s and norm(s) not in nh:bad.append(n)
blocks=re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',html,re.S)
fails=[]
for i,b in enumerate(blocks):
    f='/tmp/_chk%d.js'%i;open(f,'w',encoding='utf8').write(b)
    if subprocess.call(['node','--check',f]):fails.append(i)
print('parts:',len(names),'drift:',bad,'syntax-fail:',fails)
sys.exit(1 if bad or fails else 0)
