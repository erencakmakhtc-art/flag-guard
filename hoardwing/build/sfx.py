# Effects: reworked from the ElevenLabs takes in ../../assets/sfx (pitched, layered, filtered) plus a few phrases on sampled instruments.
import os,subprocess,wave,sys,numpy as np
H=os.path.dirname(os.path.abspath(__file__));A=os.path.join(H,'..','..','assets','sfx');OUT=os.path.join(H,'..','sfx');T='/tmp/sfxw';os.makedirs(T,exist_ok=True);sys.path.insert(0,H);sys.argv=['x','none'];import music as mu
SR=44100;rs=np.random.RandomState(3)
def L(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{A}/{n}.m4a','-ac','1','-ar','44100','-f','f32le','-'],capture_output=True,check=True).stdout;a=np.frombuffer(r,'<f4').copy();i=np.nonzero(abs(a)>.01)[0];return a[i[0]:] if len(i) else a
def rate(a,r):n=int(len(a)/r);return np.interp(np.arange(n)*r,np.arange(len(a)),a).astype('f4')
def filt(a,lo=0,hi=2e4):
    n=len(a);F=np.fft.rfft(a,n*2);f=np.fft.rfftfreq(n*2,1/SR);g=1/(1+(f/hi)**6)**.5
    if lo:g*=1-1/(1+(f/lo)**6)**.5
    return np.fft.irfft(F*g)[:n].astype('f4')
def mix(*l):
    n=max(int(o*SR)+len(a) for a,g,o in l);x=np.zeros(n,'f4')
    for a,g,o in l:i=int(o*SR);x[i:i+len(a)]+=a*g
    return x
def rev(a,t=1.,w=.3,hi=5000):
    n=int(t*SR);ir=filt(rs.randn(n).astype('f4')*np.exp(-np.arange(n)/SR*5/t),120,hi);ir/=np.sqrt((ir**2).sum());m=len(a)+n;y=np.fft.irfft(np.fft.rfft(a,m)*np.fft.rfft(ir,m))[:m];o=np.zeros(m,'f4');o[:len(a)]=a;return o+w*y.astype('f4')
def env(a,at=.003,rel=.1,cut=None):
    if cut:a=a[:int(cut*SR)]
    a=a.copy();i=int(at*SR);a[:i]*=np.linspace(0,1,i);j=min(len(a),int(rel*SR));a[-j:]*=np.linspace(1,0,j)**1.5;return a
def out(n,a,pk=.85,br='72k'):
    a=a/abs(a).max()*pk;w=wave.open(f'{T}/{n}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype('<i2').tobytes());w.close();subprocess.run(['ffmpeg','-v','error','-y','-i',f'{T}/{n}.wav','-c:a','aac','-b:a',br,'-movflags','+faststart',f'{OUT}/{n}.m4a'],check=True)
    F=abs(np.fft.rfft(a));f=np.fft.rfftfreq(len(a),1/SR);print(f'{n:10s} {len(a)/SR:.2f}s rms {np.sqrt((a**2).mean()):.3f} centroid {int((F*f).sum()/F.sum())}')
def inst(notes,secs,bpm=120):
    mu.BPM=bpm;s=mu.Song();c={}
    for pr,t,d,p,v in notes:
        if pr not in c:c[pr]=s.inst(pr,115,64,70)
        s.note(c[pr],t,d,p if isinstance(p,int) else mu.nn(p),v)
    a=s.render('j',secs).mean(1);return a[:int(secs*SR)]
def grains(srcs,secs,per,glen,g=lambda:1.,lo=0,hi=2e4):
    n=int(secs*SR);x=np.zeros(n,'f4');G=int(glen*SR);w=np.hanning(G).astype('f4')
    for i in range(int(secs*per)):
        s=srcs[rs.randint(len(srcs))]
        if len(s)<=G:s=np.pad(s,(0,G-len(s)+1))
        k=rs.randint(len(s)-G);q=s[k:k+G]*w*g();o=rs.randint(n);e=min(G,n-o);x[o:o+e]+=q[:e];x[:G-e]+=q[e:]
    return filt(np.tile(x,3),lo,hi)[n:2*n]
hv=[L(f'heavy{i}') for i in range(3)];sw=[L(f'swoosh{i}') for i in range(4)];fa=[L(f'fall{i}') for i in range(4)]
for i in range(3):out(f'flap{i}',env(mix((filt(rate(hv[i],.5),40,900),1,0),(filt(rate(sw[i],.62),80,1600),.45,.03),(filt(rate(fa[i],.6),30,300),.3,.05)),.02,.25,1.05),.8)
def vox(n,r):a=L(n);return filt(rate(a,r),45,3200)
for i,(a,b) in enumerate([('xcry0','xcry2'),('xcry3','xcry1')]):
    x=mix((vox(a,.52),1,0),(vox(b,.41),.9,.05),(filt(rate(L('axbig0'),.5),30,400),.35,.1));x=np.tanh(x/abs(x).max()*2.6);out(f'roar{i}',env(rev(x,1.4,.35,2600),.03,.7,2.9))
for i,(a,b,c) in enumerate([('hitbig0','axbig0','shatter0'),('hitbig2','axbig0','shatter1')]):
    x=mix((filt(rate(L(a),.45),25,2200),1,0),(filt(rate(L(b),.5),25,900),1,0),(rate(L(c),.7),.35,.06),(rate(L('break1'),.7),.25,.12));x=np.tanh(x/abs(x).max()*2.2);out(f'boom{i}',env(rev(x,1.6,.45,1800),.002,.8,2.6))
x=mix((filt(rate(L('hitbig0'),.24),20,700),1,0),(filt(rate(L('axbig0'),.2),20,500),1,.25),(filt(rate(L('hitbig3'),.3),20,900),.7,.9));out('thunder',env(rev(np.tanh(x*3),3,.9,700),.01,1.5,4.5))
gl=[inst([(9,0,.4,p,100),(9,.06,.4,p+7,80)],.6) for p in(91,93,96)]
for i in range(3):c=filt(rate(L(f'clang{i}'),2.5),2500);out(f'coin{i}',env(mix((c[:int(.16*SR)],.55,0),(gl[i],1/abs(gl[i]).max()*.5,0)),.001,.3,.5),.6)
out('ring',env(inst([(46,0,1,'A5',100),(9,0,1,'A5',90),(46,.12,1,'D6',100),(9,.12,1,'D6',90),(46,.24,1.4,'F#6',110),(9,.24,1.4,'F#6',100)],1.5),.002,.6),.7)
out('quest',env(inst([(46,0,1.5,'D5',95),(46,.15,1.5,'F#5',95),(46,.3,1.5,'A5',100),(46,.45,2,'D6',105),(49,0,2,'D4',70),(49,0,2,'A4',70),(9,.45,1.5,'D6',70)],2.4),.002,.8),.65)
fan=[(56,0,.3,'A4',100),(56,.33,.3,'A4',96),(56,.66,.3,'A4',100),(56,1,1.8,'D5',115),(60,0,.3,'F#4',100),(60,.33,.3,'F#4',96),(60,.66,.3,'F#4',100),(60,1,1.8,'A4',115),(57,1,1.8,'D3',110),(57,1,1.8,'A3',100),(56,1,1.8,'F#5',100),(47,1,1.5,'D2',115),(48,1,2,'D5',90),(48,1,2,'A5',80),(46,1,2,'D6',100),(46,1.12,2,'F#6',100),(46,1.24,2,'A6',100),(9,1,2,'D6',90)]
out('win',env(inst([(a,t*.8,d,p,v) for a,t,d,p,v in fan],3),.002,1),.8)
out('horn',env(inst([(57,0,3.4,'D2',118),(57,0,3.4,'A2',112),(60,0,3.4,'D3',118),(58,0,3.4,'D2',118),(47,0,1,'D2',110),(57,2.2,2.4,'Eb2',118),(60,2.2,2.4,'Eb3',118)],3.4),.03,1),.8)
out('chest',env(mix((rate(L('pick0'),.7),1,0),(rate(L('break0'),.8),.4,.12),(inst([(46,.1+i*.09,1.2,p,88+i*3) for i,p in enumerate(['D5','F#5','A5','D6','F#6','A6'])]+[(9,.65,1.2,'A6',80)],2),.9,.1)),.002,.8),.8)
for i in range(2):out(f'hit{i}',env(rate(L(f'block{i}'),.72),.001,.2),.8);out(f'thud{i}',env(filt(rate(fa[i],.62),30,1500),.002,.3,1.1),.8);out(f'step{i}',env(filt(rate(L(f'step{i}'),.62),30,2200),.002,.12,.5),.6)
sea=inst([(122,0,8,60,120),(122,0,8,67,110)],3.8)
b=sea[SR:SR*2];out('splash',env(rate(mix((b,1,0),(filt(rate(fa[2],.6),40,700),.6,0)),.9)*np.exp(-np.arange(int(np.ceil((SR)/.9))+9)[:len(rate(mix((b,1,0),(filt(rate(fa[2],.6),40,700),.6,0)),.9))]/SR*3.2) if False else (lambda q:q*np.exp(-np.arange(len(q))/SR*3.4))(mix((b,1,0),(filt(rate(fa[2],.6),40,700),.8,0))),.01,.3),.75)
for i in range(3):out(f'swoosh{i}',env(rate(sw[i],.85),.004,.1),.6)
out('heavy0',env(rate(hv[1],.7),.004,.2),.7);out('grab',env(rate(L('pick1'),.8),.002,.15),.7);out('crack',env(rate(L('break0'),1.1),.001,.2),.7);out('break',env(rate(L('break1'),.75),.001,.5),.8);out('shot',env(mix((L('axsw1'),1,0),(rate(L('block2'),1.4),.4,0)),.001,.12),.6)
z=filt(rate(L('break1'),1.7),900,9000);out('zap',env(z*(.55+.45*np.sign(np.sin(np.arange(len(z))/SR*2*np.pi*47))),.001,.12,.36),.6)
out('ignite',env(mix((filt(rate(hv[2],.8),60,3000),1,0),(filt(sea[SR:SR+30000],200,3500)*np.linspace(1,0,30000)**1.5,.8,.02)),.01,.3),.7)
out('rumble',env(filt(rate(mix((L('hitbig0'),1,0),(L('hitbig1'),1,.3),(L('hitbig2'),1,.55),(L('hitbig3'),1,.8)),.4),25,420),.2,1,2.9),.8)
o=inst([(68,0,.5,'G4',118),(70,0,.5,'G3',90)],.8);t=np.arange(len(o))/SR;o=o*(.45+.55*np.abs(np.sin(2*np.pi*6.5*t)));o=np.interp(np.cumsum(1+.05*np.sin(2*np.pi*13*t)-.12*t),np.arange(len(o)),o).astype('f4');out('baa',env(filt(o,350,3600),.02,.12,.62),.6)
out('swap',env(rate(L('swap0'),.8),.003,.3),.6)
wi=[filt(rate(a,.45),50,1400) for a in hv+sw];out('l_wind',grains(wi,7,26,.55,lambda:rs.uniform(.5,1),60,1500),.6)
cr=[filt(rate(L(n),1.25),700,8000) for n in('break0','break2','shatter1')];fb=grains([filt(rate(a,.55),40,1200) for a in hv]+[filt(sea[SR:],150,2600)],5,42,.3,lambda:rs.uniform(.5,1));fc=grains(cr,5,22,.03,lambda:rs.uniform(.1,1)**3);out('l_fire',mix((fb/abs(fb).max(),1,0),(fc/abs(fc).max(),.4,0)),.7)
co=grains([filt(rate(L(f'parry{i}'),1.5),1800,9000) for i in range(3)],5,30,.22,lambda:rs.uniform(.3,1));cw=grains([filt(rate(a,.9),400,5000) for a in sw],5,40,.2);out('l_cold',mix((co/abs(co).max(),.55,0),(cw/abs(cw).max(),1,0)),.6)
