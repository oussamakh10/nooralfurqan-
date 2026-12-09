import math,sys
sys.path.insert(0,'.')
from audiolib import *
M=Mix(29.8);N=N_
hsh=lambda n:(lambda x:x-math.floor(x))(math.sin(n*127.1+31.7)*43758.5453)
# أجواء: سكون الليل ثم طيور الفجر
M.padadd(0,air(24.4,.05,1100),0,1,.1)
M.padadd(0,pad([N(33),N(40)],24.4,.10,500,2.0,2.0),0,1,.25)
# نوافذ تنطفئ: نقرة لكل نافذة بتوقيتها الحقيقي (30 نافذة - 1)
k=0
for r in range(6):
    for c in range(5):
        if c==2 and r==2:continue
        off=.15+hsh(c*7+r*13)*1.9
        M.add(off,click(.22+.1*hsh(k+3)),(c-2)/2.5,1,.12);k+=1
M.hit(0.05,riser(2.2,.16,False),0,1,.1,0)
M.hit(2.25,thud(.35,70),0,1,.2,.3)
# نبض القلب أثناء الاقتراب
for i in range(9):M.add(2.4+i*.45,thud(.20+.02*i,62),0,1,.15)
M.add(2.3,riser(2.0,.22,True),0,1,.2)
# التحوّل: ضربة + جرس + باد
M.hit(6.4,boom(2.0,.55),0,1,.3,.55)
M.padadd(6.45,pad([N(50),N(57),N(62),N(66)],8.0,.12,1100,1.5,2.0),0,1,.35)
for tm,m,pn in[(7.35,81,.3),(8.5,86,-.3),(9.6,90,.2)]:M.hit(tm,bell(N(m),3.0,.17),pn,1,.45,.18)
for tm,m,pn in[(11.0,81,.3),(11.7,88,-.3),(12.5,93,.3)]:M.hit(tm,bell(N(m),3.2,.15),pn,1,.5,.15)
# إعادة التأطير: صعود + باد دافئ
M.add(14.2,riser(2.4,.2,True),0,1,.25)
M.padadd(14.4,pad([N(55),N(59),N(62),N(67)],5.4,.13,1800,1.8,1.4),0,1,.35)
for i,m in enumerate([74,79,83,86,91]):M.hit(15.0+i*.75,pluck(N(m),1.4,.17),(i%2)*.6-.3,1,.35,.12)
# الفعل: التطبيق
M.add(19.35,riser(.6,.18,True),0,1,.1);M.hit(19.4,thud(.3,80),0,1,.2,.3)
M.padadd(19.45,pad([N(60),N(64),N(67),N(72)],5.0,.12,1800,.6,1.2),0,1,.35)
M.hit(20.3,bell(N(91),2.4,.15),.3,1,.4,.15)
for i,m in enumerate([79,83,86,91]):M.add(21.5+i*.4,pluck(N(m),1.2,.12),(i%2)*.6-.3,1,.3)
# ختام
M.add(24.4,riser(.45,.18,True),0,1,.1)
M.hit(24.8,boom(2.2,.4),0,1,.25,.5)
for i,m in enumerate([62,66,69,74]):M.padadd(24.8+i*.04,pad([N(m)],5.0,.09,2200,.5,1.4),(i-1.5)*.25,1,.3)
for i,m in enumerate([86,90,93,90]):M.add(25.2+i*.35,bell(N(m),2.4,.10),(i%2)*.6-.3,1,.4)
M.add(26.1,pluck(N(95),.5,.15),0,1,.2);M.add(26.6,pluck(N(95),.5,.15),0,1,.2);M.add(27.1,pluck(N(98),.5,.15),0,1,.2)
M.add(27.7,bell(N(79),2.2,.11),.2,1,.4);M.add(28.4,pluck(N(84),1.0,.12),0,1,.3)
y=M.render()
# خفوت أخير
f=np.ones(M.n);q=int(.6*SR);f[-q:]=np.linspace(1,0,q);y*=f
write_wav(y,'a47b.wav');print('audio ok')
