#!/usr/bin/env python3
# All sounds of the game -> ../sfx/*.mp3
#  hits, bursts, digging, wind: recorded takes the owner made with ElevenLabs (../../assets/sfx and takes/), re-cut, layered and re-pitched here
#  notes, jingles, music: written here and played by sampled instruments (FluidR3 GM soundfont, MIT licence) through fluidsynth
import os,subprocess,sys,numpy as np,random
from scipy import signal
from scipy.io import wavfile
import mido
HERE=os.path.dirname(os.path.abspath(__file__));REC=os.path.join(HERE,'../../assets/sfx');OUT=os.environ.get('OUT') or os.path.join(HERE,'../sfx');TMP='/tmp/sbsnd';SR=44100;SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
os.makedirs(TMP,exist_ok=True);os.makedirs(OUT,exist_ok=True);rng=np.random.default_rng(5);random.seed(5)
def rec(n):
    w=f'{TMP}/r_{n}.wav'
    if not os.path.exists(w):subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{REC}/{n}.m4a','-ac','1','-ar',str(SR),w],check=True)
    return wavfile.read(w)[1].astype(float)/32768
def take(n,secs,peak):
    # the owner's ElevenLabs takes of Dec 5 2026, kept here in takes/; cut from the hit on, short tail
    w=f'{TMP}/t_{n}.wav';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{HERE}/takes/{n}.m4a','-ac','1','-ar',str(SR),w],check=True)
    x=wavfile.read(w)[1].astype(float)/32768;e=np.abs(x);i=max(0,int(np.argmax(e>e.max()*.25))-int(.004*SR));x=x[i:i+int(secs*SR)];j=int(.12*SR);x[-j:]*=np.linspace(1,0,j);return x/np.abs(x).max()*peak
def pitch(x,r):n=int(len(x)/r);return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def filt(x,lo=None,hi=None,o=2):
    if lo:x=signal.sosfilt(signal.butter(o,lo,'hp',fs=SR,output='sos'),x,axis=0)
    if hi:x=signal.sosfilt(signal.butter(o,hi,'lp',fs=SR,output='sos'),x,axis=0)
    return x
def mix(*p):
    n=max(int(t*SR)+len(x) for x,t,g in p);o=np.zeros(n)
    for x,t,g in p:i=int(t*SR);o[i:i+len(x)]+=x*g
    return o
def fade(x,a=.002,b=.05):
    x=x.copy();i=max(1,int(a*SR));j=max(1,min(len(x),int(b*SR)));e=np.ones(len(x));e[:i]*=np.linspace(0,1,i);e[-j:]*=np.linspace(1,0,j)**1.5
    return x*(e if x.ndim==1 else e[:,None])
def room(x,t=.5,g=.25,hi=5000):
    n=int(t*SR);ir=filt(rng.standard_normal(n)*np.exp(-np.arange(n)/n*6),200,hi);ir/=np.sqrt((ir**2).sum());w=signal.fftconvolve(x,ir);o=np.zeros(len(w));o[:len(x)]=x;return o+w*g
def out(n,x,peak=.8,br='80k',q=None):
    x=x/np.abs(x).max()*peak;x=np.tanh(x*1.05)/np.tanh(1.05) if x.ndim==1 else x;w=f'{TMP}/o_{n}.wav';wavfile.write(w,SR,(np.clip(x,-1,1)*32767).astype(np.int16));subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a',br,'-map_metadata','-1',f'{OUT}/{n}.mp3'],check=True)
    m=x if x.ndim==1 else x.mean(1);print(f'{n:9s} {len(x)/SR:6.2f}s peak {np.abs(x).max():.2f} rms {np.sqrt((m**2).mean()):.3f} {os.path.getsize(f"{OUT}/{n}.mp3")//1024} KB')
# ---- instruments ----
def play(notes,secs,name,bpm=120,gain=.7,reverb=(.5,.3,.6,.5)):
    # notes: (instrument or 'd', start beat, length in beats, midi note, velocity[, pan])
    mid=mido.MidiFile(ticks_per_beat=480);chs={};evs=[];nx=0
    for t in notes:
        ins=t[0]
        if ins=='d':ch=9
        else:
            key=(ins,t[5] if len(t)>5 else 64)
            if key not in chs:
                chs[key]=nx if nx<9 else nx+1;nx+=1;c=chs[key];evs+=[(0,0,mido.Message('program_change',channel=c,program=ins)),(0,0,mido.Message('control_change',channel=c,control=10,value=key[1]))]
            ch=chs[key]
        evs+=[(t[1]*480,2,mido.Message('note_on',channel=ch,note=int(t[3]),velocity=int(max(1,min(127,t[4]))))),((t[1]+t[2])*480,1,mido.Message('note_off',channel=ch,note=int(t[3])))]
    evs.sort(key=lambda e:(e[0],e[1]));tr=mido.MidiTrack();tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm)));last=0
    for t,_,m in evs:t=int(round(t));tr.append(m.copy(time=t-last));last=t
    tr.append(mido.MetaMessage('end_of_track',time=int(secs*bpm/60*480)));mid.tracks.append(tr);f=f'{TMP}/{name}.mid';mid.save(f);w=f'{TMP}/{name}.wav'
    subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r',str(SR),'-o',f'synth.reverb.room-size={reverb[0]}','-o',f'synth.reverb.damp={reverb[1]}','-o',f'synth.reverb.width={reverb[2]}','-o',f'synth.reverb.level={reverb[3]}','-F',w,SF,f],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    return wavfile.read(w)[1].astype(float)/32768
def jingle(n,notes,secs,bpm=120,peak=.7,extra=None):
    x=play(notes,secs,n,bpm)[:int(secs*SR)].mean(1);x/=np.abs(x).max()
    if extra is not None:x=mix((x,0,1),*extra);x/=np.abs(x).max()
    out(n,fade(x,.001,.25),peak)
G,M_,K,V,CEL,HARP,STR,CH,PIZ,TIMP,BR,TRB,WOOD,MB=9,12,108,11,8,46,48,52,45,47,61,57,115,10

def sfx():
    jingle('gem',[(G,0,.5,79,96),(M_,0,.3,79,84),(CEL,0,.5,91,50)],.7,peak=.55)
    jingle('combo',[(G,0,.2,79,90),(G,.16,.2,83,95),(G,.32,.6,86,105),(HARP,0,.3,67,80),(HARP,.16,.5,74,85)],.9,peak=.6)
    jingle('bat',[(M_,0,.2,67,110),(M_,.14,.2,71,110),(M_,.28,.2,74,115),(M_,.42,.5,79,120),(K,.42,.6,79,90)],.9,peak=.62)
    jingle('shard',[(HARP,i*.09,.8,n,88+i*3) for i,n in enumerate([62,66,69,74,78,81,86])]+[(CEL,.6,1,86,100),(G,.62,1.2,93,80),(CH,.1,1.6,74,60)],1.9,peak=.7)
    jingle('power',[(BR,0,.25,62,100),(BR,.22,.25,66,104),(BR,.44,.9,69,112),(BR,.44,.9,74,112),(TIMP,0,.3,50,110),(TIMP,.44,.6,50,120),(G,.5,.9,86,80)],1.4,140,peak=.68,extra=[(fade(pitch(rec('charge0'),1.3)),0,.45)])
    jingle('star',[(CH,0,2.6,n,88) for n in(62,66,69,74)]+[(HARP,.15+i*.1,1.2,n,92) for i,n in enumerate([62,66,69,74,78,81,86,90,93,98])]+[(CEL,1.1,1.5,98,88),(G,1.15,1.6,93,84)],3.0,peak=.7)
    jingle('win',[(BR,0,.3,62,108),(BR,0,.3,57,100),(BR,.34,.3,66,108),(BR,.66,.3,69,110),(BR,1,.9,74,118),(BR,1,.9,66,106),(BR,1,.9,69,106),(BR,2,1.8,78,120),(BR,2,1.8,74,112),(BR,2,1.8,69,108),(TIMP,0,.3,50,115),(TIMP,1,.4,45,115),(TIMP,2,1.2,50,124),(STR,1,2.8,62,84),(STR,1,2.8,69,84)]+[(G,2+i*.12,.7,n,92) for i,n in enumerate([86,90,93,98])]+[('d',2,1,49,105),('d',1.75,.2,38,80),('d',1.87,.2,38,90)],2.9,150,peak=.72)
    jingle('fail',[(M_,0,.4,69,105),(M_,.45,.4,66,100),(M_,.9,.4,62,98),(M_,1.4,1,57,104),(32,1.4,1,45,100),(PIZ,0,.3,57,92),(PIZ,.9,.3,50,90),(PIZ,1.4,.6,45,100)],1.7,130,peak=.62)
    jingle('low',[(MB,0,.3,86,96),(MB,.18,.4,81,88)],.45,peak=.42)
    jingle('click',[(WOOD,0,.2,84,105),(M_,0,.15,84,60)],.16,peak=.42)
    jingle('buy',[(G,0,.2,81,96),(G,.1,.2,86,100),(G,.2,.6,93,106),(M_,0,.2,69,100),(M_,.2,.4,81,100),('d',.2,.4,54,70)],.75,140,peak=.6)
    jingle('deny',[(PIZ,0,.2,50,110),(PIZ,.18,.3,47,110)],.4,140,peak=.5)
    jingle('unlock',[(HARP,i*.08,.9,n,96) for i,n in enumerate([57,62,66,69,74,78,81])]+[(BR,.62,1.1,n,98) for n in(62,66,69)]+[(G,.62,1.2,86,95),(CEL,.8,1,90,90)],2.0,peak=.7)
    br=[rec(f'break{i}') for i in range(3)];sh=[take(f'shatter{i}',d,p) for i,d,p in((0,.9,1.32),(1,.78,1.34),(2,.7,1.34))];hb=[rec(f'hitbig{i}') for i in range(4)];hv=[rec(f'heavy{i}') for i in range(3)];sw=[rec(f'swoosh{i}') for i in range(4)];ax=[rec(f'axblock{i}') for i in range(4)];fl=[rec(f'fall{i}') for i in range(4)];cg=[rec(f'clang{i}') for i in range(5)];st=[rec(f'step{i}') for i in range(7)];dg=[rec(f'dodge{i}') for i in range(4)];hi=[rec(f'hit{i}') for i in range(5)]
    out('core',fade(room(mix((filt(pitch(hb[0],.72),None,5200),0,1),(pitch(ax[1],.6),0,.8),(filt(pitch(cg[2],1.5),1500),0,.22)),.5,.3)),.85)
    out('coreBig',fade(room(mix((filt(pitch(hb[2],.55),None,4200),0,1.2),(pitch(br[1],.7),.01,.7),(pitch(sh[1],.9),.03,.4),(filt(pitch(cg[0],1.3),1300),0,.25)),.8,.35),.001,.2),.92)
    out('crack',fade(room(mix((pitch(sh[0],1.15),0,.8),(filt(pitch(br[2],.8),None,6000),0,.8),(pitch(ax[2],.8),.05,.6)),.5,.3),.001,.15),.85)
    out('planet',fade(room(mix((filt(pitch(hb[1],.34),None,1400,3),0,1.6),(filt(pitch(sh[0],.45),None,3200),.02,1),(filt(pitch(br[1],.38),None,2600),.06,1),(filt(pitch(sh[2],.6),None,5200),.22,.6),(filt(pitch(fl[0],.35),None,900),.3,1.2),(filt(pitch(sh[1],.5),None,3000),.55,.5)),1.6,.5,2600),.001,1.0),.95,'96k')
    out('boom',fade(room(mix((filt(pitch(hb[3],.5),None,2200,3),0,1.4),(filt(pitch(br[0],.6),None,4200),0,.8),(filt(pitch(sh[1],.75),None,5000),.03,.45)),.7,.35,3200),.001,.3),.88)
    out('crush',fade(mix((filt(pitch(ax[0],.7),None,5200),0,1),(filt(pitch(sh[2],.8),None,4500),.02,.55),(pitch(fl[1],.8),0,.6)),.001,.15),.75)
    out('metal',fade(mix((pitch(cg[1],.9),0,1),(pitch(hi[1],.8),0,.6)),.001,.15),.62)
    out('hurt',fade(mix((filt(pitch(hi[2],.75),None,5200),0,1),(filt(pitch(cg[3],.7),None,3500),.01,.5),(filt(pitch(hb[0],.6),None,1500),0,.7)),.001,.1),.78)
    out('squish',fade(mix((filt(pitch(fl[2],1.35),150,1700),0,1),(filt(pitch(st[2],.7),None,1200),.05,.9),(filt(pitch(dg[0],.7),None,1500),.02,.5)),.001,.08),.7)
    out('pop',fade(filt(pitch(hi[0],1.1),None,3600),.001,.08),.6)
    out('shoot',fade(mix((pitch(dg[1],1.5),0,1),(filt(pitch(hv[1],1.4),None,5200),0,.6)),.001,.06),.5)
    out('exit',fade(mix((filt(pitch(hv[0],.75),None,5200),0,1),(filt(pitch(ax[3],.6),None,2600),0,.8),(filt(pitch(st[1],.6),None,2200),.03,.8)),.001,.15),.72)
    out('dive',fade(room(mix((filt(pitch(fl[3],.5),None,2400),0,1.2),(filt(pitch(ax[1],.5),None,2600),.01,.9),(pitch(hv[2],.7),0,.45)),.5,.3,2600),.001,.2),.85)
    out('leaf',fade(filt(mix((pitch(st[3],1.5),0,1),(pitch(sw[2],1.5),0,.4)),300,6500),.001,.05),.42)
    # digging: hundreds of little bits of those takes, laid over each other with a motor's beat
    def cloud(src,secs,n,pr,lo,hi,gl,beat=0):
        L=int(secs*SR);o=np.zeros(L);c=[filt(pitch(s,1),60) for s in src]
        for k in range(n):
            s=c[k%len(c)];g=int(gl*SR*rng.uniform(.6,1.5));e=np.abs(s);i0=int(np.argmax(e));i=max(0,min(len(s)-g-1,i0+int(rng.uniform(-.02,.12)*SR)));x=pitch(s[i:i+g],rng.uniform(*pr));x=x*np.hanning(len(x));x/=max(1e-3,np.sqrt((x**2).mean()));t=(k/n if beat else rng.random());j=int(t*L);o[(j+np.arange(len(x)))%L]+=x*rng.uniform(.5,1)
        o=np.concatenate([o,o,o]);o=filt(o,lo,hi)[L:2*L]
        if beat:o*=1+.38*np.sin(2*np.pi*np.arange(L)/L*round(beat*secs))
        p=int(.15*SR);return np.concatenate([o[-p:],o,o[:p]])
    out('drill',cloud(ax+fl+st[:4]+br[:1],2.4,420,(.45,.85),70,2600,.09,24),.6)
    out('wind',cloud(sw+hv,3.0,90,(.35,.6),90,1500,.5),.5)
    out('sizzle',fade(cloud(ax+sh,.7,160,(1.4,2.2),2200,None,.03),.02,.3),.4)

def loop(n,notes,bars,bpm,peak=.8,gain=.55,rev=(.6,.4,.7,.45),br='112k'):
    L=bars*4;two=notes+[(t[0],t[1]+L,*t[2:]) for t in notes];s=L*60/bpm;x=play(two,s*2+2,n,bpm,gain,rev);k=int(round(s*SR));p=int(.15*SR);y=np.concatenate([x[k-p:k],x[k:2*k],x[2*k:2*k+p]]) if False else None
    b=x[k:2*k];y=np.concatenate([b[-p:],b,b[:p]]);rms=np.sqrt((y**2).mean());y=y/np.abs(y).max();y=np.tanh(y*1.5)/np.tanh(1.5);out(n,y,peak,br);print('   loop',round(s,6))
def ch(r,q):return [r+i for i in{'M':(0,4,7),'m':(0,3,7),'7':(0,4,10),'s':(0,5,7),'M7':(0,4,11),'m7':(0,3,10)}[q]]
def hum(v,a=7):return v+random.randint(-a,a)
def music():
    # 1: bright and bouncy, D major
    N=[];prog=[(50,'M'),(47,'m'),(43,'M'),(45,'M')];progB=[(40,'m'),(43,'M'),(50,'M'),(45,'s')];bars=[]
    for b in range(24):bars.append((progB if 8<=b<16 else prog)[b%4])
    for b,(r,q) in enumerate(bars):
        t=b*4;c=ch(r+12,q);cc=c+[c[0]+12];B=8<=b<16
        for i,k in enumerate([0,2,1,3,2,1,3,2]):N.append((M_,t+i*.5,.4,cc[k]+12,hum(74 if i%2==0 else 60),44))
        for s,l in((0,.7),(1.5,.4),(2,.7),(3,.4),(3.5,.4)):N.append((33,t+s,l,r-12+(7 if s==3 else 0) if r>=45 else r+(7 if s==3 else 0)-0,hum(92),64))
        for s in(1,3):[N.append((24,t+s,.25,n,hum(56),86)) for n in c]
        if b>=4:[N.append((STR if not B else 49,t,3.9,n+(0 if n>52 else 12),44 if not B else 54,64)) for n in c]
        for s in(0,2)+((2.5,) if b%2 else ()):N.append(('d',t+s,.2,36,hum(92)))
        for s in(1,3):N.append(('d',t+s,.2,39 if b>=8 else 37,hum(70)));
        for i in range(8):N.append(('d',t+i*.5,.1,70 if not B else 42,hum(52 if i%2 else 38,5)))
        if b%8==7:[N.append(('d',t+2.5+i*.25,.2,n,88+i*4)) for i,n in enumerate((48,48,47,45,43,41))]
        if b%8==0:N.append(('d',t,1,49,66))
    A=[(0,.5,78),(.5,.5,81),(1.5,.5,81),(2,.5,83),(2.5,.5,81),(3.5,.5,78),(4,1,74),(5.5,.5,76),(6,.5,78),(7,1,74),(8,.5,79),(8.5,.5,83),(9.5,.5,83),(10,.5,86),(10.5,.5,83),(11.5,.5,79),(12,1.5,81),(14,.5,76),(14.5,.5,78),(15,1,76)]
    A2=A[:14]+[(8,.5,79),(8.5,.5,78),(9,.5,76),(9.5,.5,74),(10,1,79),(11,.5,78),(11.5,.5,76),(12,2,74),(15,.5,69),(15.5,.5,73)][0:0]+A[14:16]+[(12,.5,81),(12.5,.5,85),(13,1,88),(14.5,1.4,86)]
    Bm=[(0,1.5,79),(1.5,.5,78),(2,1,76),(3,1,71),(4,1.5,74),(5.5,.5,76),(6,2,79),(8,1.5,78),(9.5,.5,76),(10,1,74),(11,1,78),(12,3,76),(15,.5,78),(15.5,.5,79)];Bm2=Bm[:11]+[(12,1,81),(13,1,83),(14,1,85),(15,1,88)]
    for st,mel,ins,v in((0,A,K,96),(4,A2,K,98),(8,Bm,79,74),(12,Bm2,79,78),(16,A,K,100),(20,A2,K,102)):
        for s,l,n in mel:
            N.append((ins,st*4+s,l*.95,n,hum(v),70))
            if st>=16 or st==4:N.append((G,st*4+s,l*.9,n+12,hum(46),80))
            if st in(12,):N.append((73,st*4+s,l*.95,n-12 if n>83 else n,52,56))
    loop('m1',N,24,118,.78)
    # 2: driving and a little dark, D minor
    N=[];pr=[(50,'m'),(46,'M'),(48,'M'),(45,'m')];pB=[(43,'m'),(46,'M'),(41,'M'),(45,'7')]
    for b in range(24):
        t=b*4;r,q=(pB if 8<=b<16 else pr)[b%4];c=ch(r+12,q);B=8<=b<16
        for i in range(8):N.append((38 if b>=4 else 33,t+i*.5,.35,r-12+(12 if i in(3,6) else 0),hum(88 if i%2==0 else 72),64))
        for i,k in enumerate([0,1,2,1,0,2,1,2]*2):
            if not B or i%2==0:N.append((PIZ,t+i*.25,.2,c[k]+(12 if i%8>3 else 0),hum(66 if i%4==0 else 50),40))
        if b>=4:[N.append((STR,t,3.9,n,58 if B else 46,64)) for n in c]
        if B:[N.append((BR,t+s,.3,n,hum(70),92)) for s in(0,1.5,3) for n in c]
        for s in(0,1.5,2,3.25) if b>=2 else (0,2):N.append(('d',t+s,.2,36,hum(98)))
        for s in(1,3):N.append(('d',t+s,.2,38,hum(82)))
        for i in range(16 if B else 8):N.append(('d',t+i*(.25 if B else .5),.1,42,hum(56 if i%2==0 else 38,5)))
        if b%4==0:N.append((TIMP,t,1,38,96,64))
        if b%8==7:[N.append(('d',t+2+i*.25,.2,n,84+i*4)) for i,n in enumerate((50,50,48,48,45,45,41,41))]
        if b%8==0:N.append(('d',t,1,49,84))
    A=[(0,.75,74),(.75,.75,77),(1.5,.5,81),(2,1.5,79),(3.5,.5,77),(4,.75,77),(4.75,.75,74),(5.5,.5,70),(6,2,74),(8,.75,72),(8.75,.75,76),(9.5,.5,79),(10,1.5,77),(11.5,.5,76),(12,1,76),(13,1,72),(14,2,69)];A2=A[:13]+[(12,.5,76),(12.5,.5,77),(13,.5,79),(13.5,.5,81),(14,2,86)]
    Bm=[(0,1,82),(1,1,81),(2,1,79),(3,1,74),(4,2,77),(6,1,74),(7,1,77),(8,1,81),(9,1,79),(10,1,77),(11,1,72),(12,2,76),(14,1,73),(15,1,76)]
    for st,m,ins,v in((0,A,M_,96),(4,A2,M_,100),(8,Bm,48,84),(12,Bm,48,90),(16,A,M_,102),(20,A2,M_,104)):
        for s,l,n in m:
            N.append((ins,st*4+s,l*.95,n,hum(v),74))
            if ins==M_:N.append((K,st*4+s,l*.9,n,hum(66),56))
            if st>=12:N.append((V,st*4+s,l*.95,n+(12 if st>=16 else 0),hum(54),84))
    loop('m2',N,24,128,.78)
    # 0: quiet night sky for the map
    N=[];pr=[(50,'M7'),(47,'m7'),(43,'M7'),(45,'s')]
    for b in range(16):
        t=b*4;r,q=(pr if b<8 or b>=12 else [(40,'m7'),(43,'M7'),(47,'m'),(45,'s')])[b%4];c=ch(r+12,q);cc=c+[x+12 for x in c]
        for i,k in enumerate([0,1,2,3,4,5,4,2]):N.append((HARP,t+i*.5,1.4,cc[k],hum(62,6),50))
        [N.append((89,t,3.95,n,50,64)) for n in c];N.append((32,t,2.6,r-12 if r>45 else r,62,64))
        if b>=4:[N.append((CH,t,3.9,n,34,76)) for n in c[1:]]
    for st in(0,8):
        for s,l,n in[(0,2,81),(2,1,78),(3,1,81),(4,3,83),(7,1,81),(8,2,79),(10,1,78),(11,1,74),(12,3.5,76),(16,2,81),(18,1,83),(19,1,86),(20,3,85),(23,1,81),(24,2,83),(26,1,81),(27,1,78),(28,3.5,76 if st==0 else 81)]:N.append((CEL,st*4+s,l,n,hum(70,5),78));N.append((V,st*4+s,l,n-12,hum(48,5),60))
    loop('m0',N,16,84,.7,.6,(.8,.3,.9,.7),'96k')
if __name__=='__main__':
    w=sys.argv[1:] or['sfx','music']
    if'sfx'in w:sfx()
    if'music'in w:music()
