import sys;sys.path.insert(0,'../..')
from audiolib import *
music('calm',0,10);music('pulse',10,24.4);auto_cues('story.js')
add(0.05,whoosh(.5,False,.25),0)
branch(4.2);branch(10)
for t in [11.4,12.4,13.5]:correct(t)
tap(15.5);tap(16.9);correct(22.3);add(22.3,whoosh(.6,True,.15),0)
midcta_cues(18.2);endcard_cues(24.4)
finish('a.wav')
