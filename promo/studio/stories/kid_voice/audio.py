import sys;sys.path.insert(0,'../..')
from audiolib import *
music('calm',0,24.4);auto_cues('story.js')
add(0.05,whoosh(.5,False,.25),0)
for t in [.5,3.4,5.9,21.6]:ding(t)
branch(10.6);tap(11.9);tap(15.8);correct(23.4);add(23.4,whoosh(.6,True,.15),0)
midcta_cues(18.2);endcard_cues(24.4)
finish('a.wav')
