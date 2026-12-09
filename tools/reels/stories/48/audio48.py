import math,sys
sys.path.insert(0,'.')
from audiolib import *
M=Mix(29.8);N=N_
def gustn(d,v):
    n=rng.standard_normal(int(SR*d));y=sosfilt(butter(2,[350,1600],'bp',fs=SR,output='sos'),n);t=tt(d);e=np.sin(np.pi*t/d)**2;return v*y*e
GUSTS=[(.35,.8),(1.0,.9),(1.7,1.0),(2.9,.8),(3.6,1.0),(4.3,1.1),(5.0,1.2),(5.7,1.3)]
# غرفة ساكنة + نبض منخفض
M.padadd(0,air(6.4,.045,900),0,1,.1)
M.padadd(0,pad([N(31),N(38)],6.4,.11,420,1.0,.15),0,1,.2)
for i,(g0,a) in enumerate(GUSTS):
    M.add(g0-.35,gustn(1.0+.1*a,.34*a),(-.5 if i%2 else .5),1,.12)
    for k in range(3):M.add(g0+.1*k,click(.10+.04*a),(k-1)*.3,1,.05)
M.add(0,riser(.5,.12,False),0,1,.05)
for i in range(7):M.add(2.5+i*.5,thud(.16+.02*i,60),0,1,.1)
M.add(2.3,riser(2.0,.14,True),0,1,.15)
# لحظة الصمت: الرياح تتوقف ثم يبدأ الثبات
M.hit(6.4,boom(2.2,.42,50,28),0,1,.3,.6)
M.padadd(6.5,pad([N(50),N(57),N(62),N(66)],8.0,.12,1100,1.6,2.0),0,1,.35)
for tm,m,pn in[(7.2,81,.3),(8.1,86,-.3),(9.2,90,.2),(10.0,93,-.2)]:M.hit(tm,bell(N(m),3.2,.16),pn,1,.45,.18)
M.padadd(10.6,pad([N(55),N(59),N(62)],4.0,.10,900,1.0,1.0),0,1,.3)
for tm,m,pn in[(11.5,79,.3),(12.4,83,-.3),(13.4,88,.3)]:M.hit(tm,bell(N(m),3.0,.13),pn,1,.4,.15)
# إشعال الشموع: نغمة عند وصول كل شرارة
M.add(14.3,riser(.7,.16,True),0,1,.1)
M.padadd(14.4,pad([N(55),N(59),N(62),N(67)],5.4,.13,1800,1.2,1.4),0,1,.35)
for i,tm in enumerate([15.0,15.8,16.6,17.4]):
    M.add(tm,riser(.5,.10,True),(i%2)*.8-.4,1,.1)
    M.hit(tm+.55,pluck(N([79,83,86,91][i]),1.6,.18),(i%2)*.8-.4,1,.4,.12)
    M.add(tm+.55,bell(N([91,95,98,103][i]),1.8,.07),(i%2)*.8-.4,1,.45)
# التطبيق
M.add(19.35,riser(.6,.18,True),0,1,.1);M.hit(19.4,thud(.3,80),0,1,.2,.3)
M.padadd(19.45,pad([N(60),N(64),N(67),N(72)],5.0,.12,1800,.6,1.2),0,1,.35)
M.hit(20.3,bell(N(91),2.4,.15),.3,1,.4,.15)
for i,m in enumerate([79,83,86,91]):M.add(21.5+i*.4,pluck(N(m),1.2,.12),(i%2)*.6-.3,1,.3)
# ختام
M.add(24.4,riser(.45,.18,True),0,1,.1);M.hit(24.8,boom(2.2,.4),0,1,.25,.5)
for i,m in enumerate([62,66,69,74]):M.padadd(24.8+i*.04,pad([N(m)],5.0,.09,2200,.5,1.4),(i-1.5)*.25,1,.3)
for i,m in enumerate([86,90,93,90]):M.add(25.2+i*.35,bell(N(m),2.4,.10),(i%2)*.6-.3,1,.4)
M.add(26.1,pluck(N(95),.5,.15),0,1,.2);M.add(26.6,pluck(N(95),.5,.15),0,1,.2);M.add(27.1,pluck(N(98),.5,.15),0,1,.2)
M.add(27.7,bell(N(79),2.2,.11),.2,1,.4);M.add(28.4,pluck(N(84),1.0,.12),0,1,.3)
y=M.render();f=np.ones(M.n);q=int(.6*SR);f[-q:]=np.linspace(1,0,q);y*=f
write_wav(y,'a48.wav');print('audio ok')
