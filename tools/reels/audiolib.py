"""مكتبة صوت v2: 48kHz ستيريو، تركيب أغنى (FM/Karplus-Strong/باد)، ريفيرب محوّل (IR)، ducking للباد، ماستر -14 LUFS بمرورين مع تحقّق بعد AAC."""
import numpy as np,subprocess,wave,os,json
from scipy import signal
from scipy.signal import lfilter,sosfilt,butter,fftconvolve
SR=48000;N_=lambda m:440*2**((m-69)/12)
rng=np.random.default_rng(7)
def tt(d):return np.arange(int(SR*d))/SR
def env_ad(n,a=.004,r=None):
    e=np.ones(n);k=max(1,int(a*SR));e[:k]=np.linspace(0,1,k);
    if r:q=int(r*SR);e[-q:]*=np.linspace(1,0,q)
    return e
def bell(f,d=2.4,v=.2,idx=2.2,ratio=3.5):
    t=tt(d);m=np.sin(2*np.pi*f*ratio*t)*idx*np.exp(-5*t);y=np.sin(2*np.pi*f*t+m)*np.exp(-2.4*t)+.25*np.sin(2*np.pi*f*2.76*t)*np.exp(-5*t)
    return v*y*env_ad(len(t),.002)
def pluck(f,d=1.2,v=.2,bright=.55):
    n=int(SR*d);P=int(SR/f);ex=np.zeros(n);ex[:P]=rng.uniform(-1,1,P);ex[:P]=lfilter([bright,1-bright],[1],ex[:P])
    a=np.zeros(P+2);a[0]=1;a[P]=-.4985;a[P+1]=-.4985;y=lfilter([1],a,ex);return v*y/np.abs(y).max()*env_ad(n,.001,.05)
def pad(freqs,d=4.0,v=.12,cut=1400,att=1.2,rel=1.5):
    t=tt(d);y=np.zeros(len(t))
    for f in freqs:
        for dt in(-7,0,7):
            ff=f*2**(dt/1200);y+=2*((ff*t)%1)-1
    y/=len(freqs)*3;sos=butter(2,cut,fs=SR,output='sos');y=sosfilt(sos,y)
    e=np.minimum(1,t/att)*np.minimum(1,(d-t)/rel);return v*y*e
def boom(d=1.8,v=.5,f0=58,f1=30):
    t=tt(d);f=f1+(f0-f1)*np.exp(-t*5);y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.6)
    nz=sosfilt(butter(2,300,fs=SR,output='sos'),rng.standard_normal(len(t)))*np.exp(-t*9)*.35
    return v*(y+nz)*env_ad(len(t),.002)
def thud(v=.3,f=78,d=.16):
    t=tt(d);return v*np.sin(2*np.pi*np.cumsum(f*(1-.45*t/d))/SR)*np.exp(-t*24)
def click(v=.2,d=.02):
    t=tt(d);n=sosfilt(butter(2,3500,'hp',fs=SR,output='sos'),rng.standard_normal(len(t)));return v*n*np.exp(-t*220)
def riser(d=2.0,v=.2,up=True):
    t=tt(d);n=rng.standard_normal(len(t));hp=sosfilt(butter(2,900,'hp',fs=SR,output='sos'),n)
    e=(t/d)**2.2 if up else (1-t/d)**1.5;e=e*np.minimum(1,(d-t)/.05);f=200*(8000/200)**((t/d) if up else (1-t/d))
    sw=np.sin(2*np.pi*np.cumsum(f)/SR)*.25;return v*(hp*.7+sw)*e
def air(d,v=.04,cut=1500):
    n=rng.standard_normal(int(SR*d));y=sosfilt(butter(2,cut,fs=SR,output='sos'),n);t=tt(d);return v*y*(.7+.3*np.sin(2*np.pi*.11*t))
def make_ir(d=2.6,rt=1.9):
    n=int(SR*d);t=np.arange(n)/SR;L=np.zeros(n);R=np.zeros(n)
    for i,(tm,a) in enumerate([(.011,.5),(.019,.4),(.027,.33),(.041,.28),(.057,.22)]):
        j=int(tm*SR);L[j]+=a*(1 if i%2==0 else .6);R[int((tm+.003)*SR)]+=a*(.6 if i%2==0 else 1)
    for X in(L,R):
        tail=rng.standard_normal(n)*np.exp(-6.9*t/rt)*np.minimum(1,t/.02)
        tail=sosfilt(butter(2,5500,fs=SR,output='sos'),tail);X+=tail*.12
    return L,R
class Mix:
    def __init__(s,dur):
        s.n=int(SR*dur);s.dry=np.zeros((2,s.n));s.pad=np.zeros((2,s.n));s.snd=np.zeros((2,s.n));s.g=np.ones(s.n);s.IR=make_ir()
    def _put(s,bus,t,x,pan,v):
        i=int(t*SR)
        if i<0 or i>=s.n:return
        x=np.asarray(x)[:s.n-i];l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4);bus[0,i:i+len(x)]+=x*v*l*1.414;bus[1,i:i+len(x)]+=x*v*r*1.414
    def add(s,t,x,pan=0,v=1,rev=.2):s._put(s.dry,t,x,pan,v);s._put(s.snd,t,x,pan,v*rev)
    def padadd(s,t,x,pan=0,v=1,rev=.3):s._put(s.pad,t,x,pan,v);s._put(s.snd,t,x,pan,v*rev)
    def duck(s,t,depth=.55,rel=.4):
        i=int(t*SR)
        if i>=s.n:return
        L=int(rel*5*SR);L=min(L,s.n-i);q=np.arange(L)/SR;seg=1-depth*np.exp(-q/rel);a=int(.006*SR);seg[:a]=1-(1-seg[:a])*np.linspace(0,1,a)
        s.g[i:i+L]*=seg
    def hit(s,t,x,pan=0,v=1,rev=.2,depth=.5):s.add(t,x,pan,v,rev);s.duck(t,depth)
    def render(s,wet=.9):
        hp=butter(2,220,'hp',fs=SR,output='sos');sn=sosfilt(hp,s.snd,axis=1)
        w=np.stack([fftconvolve(sn[0],s.IR[0])[:s.n]+fftconvolve(sn[1],s.IR[1])[:s.n]*.35,fftconvolve(sn[1],s.IR[1])[:s.n]+fftconvolve(sn[0],s.IR[0])[:s.n]*.35])
        y=s.dry+s.pad*s.g+w*wet
        y=sosfilt(butter(2,28,'hp',fs=SR,output='sos'),y,axis=1)
        y=np.tanh(y*1.15)/np.tanh(1.15)  # تشبّع ناعم
        return y
def write_wav(y,p):
    pk=np.abs(y).max();y=y/max(pk,1e-9)*.95;w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y.T*32767).astype('<i2').tobytes());w.close()
def _meas(path,extra=''):
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',path,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=float(r.rsplit('I:',1)[1].split('LUFS')[0]);P=float(r.rsplit('Peak:',1)[1].split('dBFS')[0]);return I,P
def master(wav,video,out,target=-14.0,tp=-1.5):
    """يضغط برفق، يطبّق loudnorm بمرورين، يدمج مع الفيديو بـAAC، ثم يتحقّق من القيمة النهائية ويصحّح مرة."""
    gain=0.0;cur=target
    for it in range(3):
        pre='acompressor=threshold=-20dB:ratio=2:attack=20:release=220:makeup=1.2,'
        m=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',wav,'-af',pre+f'loudnorm=I={cur}:TP={tp-.7}:LRA=9:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
        j=json.loads(m[m.rindex('{'):m.rindex('}')+1])
        af=pre+f"loudnorm=I={cur}:TP={tp-.7}:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit={10**((tp-.3)/20):.3f}:level=disabled"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',wav,'-af',af,'-ar','48000','_m.wav'],check=True)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',video,'-i','_m.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',out],check=True)
        I,P=_meas(out)
        if abs(I-target)<.5 and P<=tp:break
        cur+=(target-I)
    return I,P
