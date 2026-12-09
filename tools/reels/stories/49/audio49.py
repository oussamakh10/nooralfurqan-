import sys
sys.path.insert(0,'.')
from audiolib import *
M=Mix(29.8);N=N_
M.padadd(0,air(14.4,.04,800),0,1,.1)
M.padadd(0,pad([N(33),N(40)],14.4,.10,420,1.5,1.5),0,1,.25)
M.add(0.0,riser(.5,.12,False),0,1,.05)
for i in range(9):
    a=2.5+i*.46
    M.add(a+.5,bell(N(88+(i%3)*2),1.4,.07),(i%2)*.6-.3,1,.5)
    M.add(a+.5,thud(.10,150,.06),0,1,.1)
    M.add(a,click(.05),0,1,.05)
M.add(2.3,riser(.4,.10,True),0,1,.1)
M.hit(6.5,boom(2.0,.3,48,28),0,1,.3,.5)
M.padadd(6.6,pad([N(48),N(55),N(60)],8.0,.12,900,2.0,1.5),0,1,.35)
for i in range(14):M.add(7.0+i*.5,click(.04+.02*(i%3)),(i%2)*.8-.4,1,.15)
for tm,m,pn in[(10.7,81,.3),(11.5,86,-.3),(12.4,90,.2),(13.3,93,-.2)]:M.hit(tm,bell(N(m),3.0,.15),pn,1,.45,.16)
M.add(14.0,riser(.8,.18,True),0,1,.1)
M.hit(14.5,boom(1.6,.35,60,34),0,1,.3,.5)
M.padadd(14.5,pad([N(55),N(59),N(62),N(67)],5.0,.13,1800,1.2,1.4),0,1,.35)
for i,m in enumerate([74,79,83,86,91]):M.hit(15.0+i*.6,pluck(N(m),1.4,.16),(i%2)*.6-.3,1,.35,.12)
M.hit(16.4,bell(N(98),2.6,.13),.2,1,.5,.15);M.add(16.7,bell(N(103),2.2,.08),-.2,1,.5)
M.add(19.35,riser(.6,.18,True),0,1,.1);M.hit(19.4,thud(.3,80),0,1,.2,.3)
M.padadd(19.45,pad([N(60),N(64),N(67),N(72)],5.0,.12,1800,.6,1.2),0,1,.35)
M.hit(20.3,bell(N(91),2.4,.15),.3,1,.4,.15)
for i,m in enumerate([79,83,86,91]):M.add(21.5+i*.4,pluck(N(m),1.2,.12),(i%2)*.6-.3,1,.3)
M.add(24.4,riser(.45,.18,True),0,1,.1);M.hit(24.8,boom(2.2,.4),0,1,.25,.5)
for i,m in enumerate([62,66,69,74]):M.padadd(24.8+i*.04,pad([N(m)],5.0,.09,2200,.5,1.4),(i-1.5)*.25,1,.3)
for i,m in enumerate([86,90,93,90]):M.add(25.2+i*.35,bell(N(m),2.4,.10),(i%2)*.6-.3,1,.4)
M.add(26.1,pluck(N(95),.5,.15),0,1,.2);M.add(26.6,pluck(N(95),.5,.15),0,1,.2);M.add(27.1,pluck(N(98),.5,.15),0,1,.2)
M.add(27.7,bell(N(79),2.2,.11),.2,1,.4);M.add(28.4,pluck(N(84),1.0,.12),0,1,.3)
y=M.render();f=np.ones(M.n);q=int(.6*SR);f[-q:]=np.linspace(1,0,q);y*=f
write_wav(y,'a49.wav');print('audio ok')
