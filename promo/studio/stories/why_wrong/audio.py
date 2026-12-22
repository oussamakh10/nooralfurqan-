import sys;sys.path.insert(0,'../..')
from audiolib import *
music('calm',0,4.3,.55);music('pulse',4.3,17.7,.35);music('epic',17.7,24.4,.35)
# التعليق الصوتي
for f,t in [('v1',.12),('v2',2.05),('v3',4.45),('v4',6.65),('v6',8.95),('v7',11.55),('v8',14.45),('v9',21.0),('v10',24.6)]:
    add(t,ld(f+'.wav'),0,1.15)
wrong(.02);add(0,thud(.5,70),0);add(1.6,whoosh(.4,True,.18),0);branch(4.1)
tap(7.0);wrong(8.75);correct(9.9);tap(12);ding(14.9);branch(20.6);correct(21.9)
midcta_cues(17.7);endcard_cues(24.4)
finish('a.wav')
