#!/usr/bin/env python3
# The music and the small tunes of Sky Tower: written here note by note, played by fluidsynth with the FluidR3 General MIDI sound font (MIT licence, recorded instruments).
# Needs fluidsynth, fluid-soundfont-gm, ffmpeg, numpy.   python3 build/sound.py [name ...]  -> sfx/*.m4a
import struct,subprocess,sys,random,os,wave
import numpy as np
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx');TMP='/tmp/skysnd';os.makedirs(TMP,exist_ok=True);TPB=480
N={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'Ab':8,'A':9,'Bb':10,'B':11}
def nn(s):return N[s[:-1]]+12*(int(s[-1])+1)
def vlq(n):
    b=[n&127];n>>=7
    while n:b.append(n&127|128);n>>=7
    return bytes(reversed(b))
class Song:
    def __init__(s,bpm):s.ev=[];s.ch=0;s.bpm=bpm;random.seed(7)
    def inst(s,prog,vol=100,pan=64,rev=60):
        c=s.ch;s.ch+=1
        if s.ch==9:s.ch=10
        for a in([0xC0|c,prog],[0xB0|c,7,vol],[0xB0|c,10,pan],[0xB0|c,91,rev],[0xB0|c,11,127]):s.ev.append((0,0,bytes(a)))
        return c
    def drum(s,vol=100,rev=50):
        for a in([0xB9,7,vol],[0xB9,91,rev]):s.ev.append((0,0,bytes(a)))
        return 9
    def note(s,c,t,d,p,v,hum=.008):
        t+=random.uniform(-hum,hum) if t>.05 else 0;v=max(1,min(127,int(v+random.uniform(-4,4))))
        s.ev.append((t,1,bytes([0x90|c,int(p),v])));s.ev.append((t+d,0,bytes([0x80|c,int(p),0])))
    def bend(s,c,t,semi):x=int(8192+semi/2*8191);x=max(0,min(16383,x));s.ev.append((t,0,bytes([0xE0|c,x&127,x>>7])))
    def render(s,name,rev=True):
        ev=sorted(s.ev,key=lambda e:(e[0],e[1]));tr=b'\x00\xff\x51\x03'+struct.pack('>I',int(6e7/s.bpm))[1:];last=0
        for t,_,b in ev:
            k=int(round(max(0,t)*TPB));tr+=vlq(k-last)+b;last=k
        tr+=vlq(TPB*6)+b'\xff\x2f\x00';open(f'{TMP}/{name}.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,TPB)+b'MTrk'+struct.pack('>I',len(tr))+tr)
        subprocess.run(['fluidsynth','-ni','-q','-g','.6','-r','44100','-o','synth.reverb.room-size=.72','-o',f'synth.reverb.level={.6 if rev else .15}','-o','synth.reverb.damp=.35','-o','synth.polyphony=512','-F',f'{TMP}/{name}.wav',SF,f'{TMP}/{name}.mid'],check=True,stderr=subprocess.DEVNULL)
        w=wave.open(f'{TMP}/{name}.wav');return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype('f4')/32768
def save(a,name,rms=None,peak=.9,mono=False,br=80):
    if mono:a=a.mean(1,keepdims=True)
    if rms:a=a*(rms/np.sqrt((a**2).mean()))
    m=np.abs(a).max()
    if not rms or m>peak:a=np.tanh(a/m*1.2)/np.tanh(1.2)*peak if rms else a*(peak/m)
    x=(np.clip(a,-1,1)*32767).astype('<i2');w=wave.open(f'{TMP}/o{os.getpid()}.wav','wb');w.setnchannels(a.shape[1]);w.setsampwidth(2);w.setframerate(44100);w.writeframes(x.tobytes());w.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{TMP}/o{os.getpid()}.wav','-c:a','aac','-b:a',f'{br}k','-movflags','+faststart',f'{OUT}/{name}.m4a'],check=True);print(name,round(len(a)/44100,2),'s','rms',round(float(np.sqrt((a**2).mean())),3),os.path.getsize(f'{OUT}/{name}.m4a')//1024,'KB')
# ---- the climbing tune: 48 bars of 6/8, the same harmony in three dresses, so they can fade into each other at any bar
CH='D D C G D Bm C A D D C G Bm G A D G D Em A G D C A G D Em Bm G A D D Bb F C D Bb F A A D D C G Bm G A D'.split()
A2="D5:2 F#5:1 A5:2 F#5:1|E5:2 D5:1 A4:3|C5:2 E5:1 G5:2 E5:1|D5:2 B4:1 G4:3|B4:1 D5:1 F#5:1 B5:2 A5:1|G5:2 F#5:1 E5:2 D5:1|E5:2 C#5:1 A4:2 C#5:1|D5:6"
MEL=("D5:2 F#5:1 A5:2 F#5:1|E5:2 D5:1 A4:3|C5:2 E5:1 G5:2 E5:1|D5:3 B4:3|A4:1 D5:1 E5:1 F#5:2 A5:1|B5:2 A5:1 F#5:3|G5:1 E5:1 C5:1 E5:2 D5:1|C#5:3 A4:3|"+A2+
"|B5:2 A5:1 G5:2 D5:1|F#5:3 A5:3|G5:2 F#5:1 E5:2 B4:1|C#5:3 E5:3|B5:1 A5:1 G5:1 B5:2 D6:1|A5:2 F#5:1 D5:3|E5:1 G5:1 C6:1 B5:2 G5:1|A5:6|"
"B5:2 A5:1 G5:2 D5:1|F#5:2 E5:1 D5:3|E5:1 F#5:1 G5:1 B5:2 G5:1|F#5:3 D5:3|D5:1 E5:1 G5:1 B5:2 A5:1|G5:1 F#5:1 E5:1 C#5:2 E5:1|D5:6|R:6|"
"D5:4 F5:2|A5:3 C6:3|G5:4 E5:2|F#5:6|D5:4 F5:2|C6:3 A5:3|E5:3 C#5:3|A4:6|"+A2).split('|')
assert len(CH)==48 and len(MEL)==48
E8=1/2 # an eighth in quarter beats; a bar is 3 quarter beats
BPM=156 # quarters: a bar lasts 1.154 s
def chord(n):m=n.endswith('m');k=N[n.rstrip('m')];return[k,k+(3 if m else 4),k+7]
near=lambda k,lo:lo+((k-lo)%12)
def mel(fn,bars=range(48)):
    for b in bars:
        t=b*3
        for q in MEL[b].split():
            p,d=q.split(':');d=int(d)*E8
            if p!='R':fn(t,d,nn(p),b)
            t+=d
def loop(a,name):
    L=int(round(48*3*60/BPM*44100));x=a[:L].copy();tail=a[L:L*2];n=min(len(tail),L);x[:n]+=tail[:n];save(x,name,rms=.125,br=84)
def village():
    s=Song(BPM);gt=s.inst(24,96,44,50);rec=s.inst(74,92,72,60);fid=s.inst(40,70,86,60);bs=s.inst(32,86,64,30);tab=s.inst(117,74,58,40);acc=s.inst(21,42,34,60);dr=s.drum(66)
    for b,c in enumerate(CH):
        t=b*3;k=chord(c);r=near(k[0],38);up=sorted(near(x,55) for x in k);soft=32<=b<40
        s.note(gt,t,1.2,near(k[0],43),78);s.note(gt,t+1.5,1.2,near(k[2],43),66)
        for i in(1,2,4,5):
            for j,x in enumerate(up):s.note(gt,t+i*E8+j*.012,.42,x,52+(6 if i in(2,5) else 0))
        s.note(bs,t,1.3,r,76);s.note(bs,t+1.5,1.2,near(k[2],36) if b%2 else r,64)
        if not soft:
            s.note(tab,t,.5,48,70);s.note(tab,t+1.5,.5,52,46);s.note(tab,t+2.5,.4,55,36)
            for i in(0,2,3,5):s.note(dr,t+i*E8,.2,54,(46 if i%3==0 else 30))
            if b%8==7:
                for i in range(6):s.note(tab,t+i*E8,.3,50+i,44+i*6)
        else:
            for x in up:s.note(acc,t,2.95,x,56)
        if 16<=b<32:
            for x in up[:2]:s.note(acc,t,2.9,x,50)
    mel(lambda t,d,p,b:s.note(rec,t,d*.9,p+(12 if p<72 else 0),86),[b for b in range(48) if not 32<=b<40])
    mel(lambda t,d,p,b:s.note(fid,t,d*.97,p,74),range(16,40))
    # a second voice on the way back
    mel(lambda t,d,p,b:s.note(fid,t,d*.95,p-12,58),range(40,48));return loop(s.render('village'),'m_village')
def clouds():
    s=Song(BPM);hp=s.inst(46,96,48,70);fl=s.inst(73,84,74,78);cel=s.inst(8,66,86,80);st=s.inst(49,74,64,80);pz=s.inst(45,84,56,60);cl=s.inst(71,60,40,70);dr=s.drum(40,80)
    for b,c in enumerate(CH):
        t=b*3;k=chord(c);ns=sorted(near(x,50) for x in k);pat=[ns[0],ns[1],ns[2],ns[0]+12,ns[2],ns[1]] if b%2==0 else [ns[0],ns[2],ns[0]+12,ns[1]+12,ns[0]+12,ns[2]]
        for i,p in enumerate(pat):s.note(hp,t+i*E8,1.6,p,(72 if i%3==0 else 54))
        for x in k:s.note(st,t,3.05,near(x,58),48+(10 if 16<=b<32 else 0))
        s.note(pz,t,.5,near(k[0],38),76);s.note(pz,t+1.5,.5,near(k[2],38),58)
        if b%2==1:s.note(cel,t+1.5,1,near(k[2],86),44);s.note(cel,t+2,1,near(k[1],86),40);s.note(cel,t+2.5,1,near(k[0],86),44)
        if b%4==0:s.note(dr,t,.5,81,40)
    mel(lambda t,d,p,b:s.note(fl,t,d*.95,p+(12 if p<76 else 0),70),[b for b in range(48) if b<16 or b>=24])
    mel(lambda t,d,p,b:s.note(cl,t,d*.97,p-12,66),range(8,32));return loop(s.render('clouds'),'m_clouds')
def night():
    s=Song(BPM);mb=s.inst(10,92,70,85);ch=s.inst(52,84,64,90);vc=s.inst(48,76,60,80);hp=s.inst(46,70,40,80);ob=s.inst(68,60,80,80);low=s.inst(42,70,56,60)
    for b,c in enumerate(CH):
        t=b*3;k=chord(c)
        for x in k:s.note(ch,t,3.1,near(x,57),52+(10 if 16<=b<32 else 0));s.note(vc,t,3.05,near(x,46),46)
        s.note(low,t,2.9,near(k[0],36),62)
        for i,x in enumerate([k[0],k[2],k[1]]):s.note(hp,t+i*2*E8,1.8,near(x,62),50)
    mel(lambda t,d,p,b:s.note(mb,t,d*1.2,p+12 if p<84 else p,74),[b for b in range(48) if not 16<=b<24]);mel(lambda t,d,p,b:s.note(ob,t,d*.97,p,62),range(16,40));return loop(s.render('night'),'m_night')
def ride():# the way home on the mother's back: the tune in full, 24 bars and an end
    s=Song(BPM);hn=s.inst(60,112,50,75);tr=s.inst(56,84,72,75);st=s.inst(48,96,40,75);cho=s.inst(52,78,64,90);ti=s.inst(47,96,64,70);cb=s.inst(43,92,70,50);gl=s.inst(9,70,88,70);dr=s.drum(74,60)
    B=list(range(16,32))+list(range(40,48));o=0
    for i,b in enumerate(B):
        t=i*3;k=chord(CH[b])
        for q in MEL[b].split():
            p,d=q.split(':');d=int(d)*E8
            if p!='R':
                p=nn(p);s.note(hn,t,d*.97,p-12,96);s.note(st,t,d,p,88);s.note(st,t,d,p+12 if p<79 else p-5,66)
                if i>7:s.note(tr,t,d*.92,p,74)
                if i>15:s.note(gl,t,d,p+12,58)
            t+=d
        t=i*3
        for x in k:s.note(cho,t,3.1,near(x,58),70);s.note(cb,t,.5,near(k[0],31),80)
        for q,v in((0,84),(1,58),(1.5,72),(2.5,60)):s.note(cb,t+q,.45,near(k[0],31),v)
        s.note(ti,t,.8,near(k[0],38),88);s.note(ti,t+1.5,.6,near(k[2],38),62)
        for q in range(6):s.note(dr,t+q*E8,.2,38,(56 if q%3==0 else 30)+(12 if i%8==7 else 0))
        if i%8==0:s.note(dr,t,2,49,84)
    t=len(B)*3
    for x in(50,57,62,66,69,74):s.note(st,t,5,x,96);s.note(hn,t,5,x-12 if x>62 else x,96)
    s.note(ti,t,3,38,110);s.note(dr,t,4,49,100);s.note(dr,t,4,57,90)
    save(s.render('ride'),'m_ride',rms=.14,br=96)
# ---- small tunes
def tune(name,prog,seq,bpm=120,rev=True,br=72,extra=None,mono=False):
    s=Song(bpm);c=s.inst(prog[0],110,64,60);cs=[c]+[s.inst(p,96,64,60) for p in prog[1:]]
    for t,d,p,v in seq:
        for x in cs:s.note(x,t,d,nn(p),v,0)
    if extra:extra(s)
    a=s.render(name,rev);n=np.where(np.abs(a).max(1)>.004)[0];a=a[max(0,n[0]-60):n[-1]+1];f=min(len(a),3000);a[-f:]*=np.linspace(1,0,f)[:,None];save(a,name,br=br,mono=mono,peak=.8)
def flag():tune('j_flag',(56,60,9),[(0,.22,'D5',96),(.25,.22,'F#5',96),(.5,.22,'A5',100),(.75,.9,'D6',108),(.75,.9,'F#5',84)],168)
def feather():tune('j_feather',(46,8),[(i*.16,1.4,p,70+i*4) for i,p in enumerate(['D5','F#5','A5','B5','D6','F#6','A6','D7'])],150)
def medal():tune('j_medal',(56,60,48),[(0,.3,'A4',96),(.33,.3,'A4',92),(.66,.3,'A4',96),(1,.9,'D5',108),(1,.9,'F#4',90),(2,.45,'C5',100),(2,.45,'E4',84),(2.5,.45,'E5',104),(2.5,.45,'G4',84),(3,2.4,'F#5',112),(3,2.4,'D5',98),(3,2.4,'A4',90)],138,extra=lambda s:[s.note(s.drum(90,60),3,3,49,96,0)])
def oops():# a stopped trumpet sighs over a long fall
    s=Song(112);c=s.inst(59,120,64,50)
    for i,(p,d) in enumerate((('A4',.55),('G#4',.55),('G4',.55),('F#4',1.7))):
        t=i*.62;s.bend(c,t,0);s.note(c,t,d,nn(p),104,0)
        n=10 if i<3 else 34
        for j in range(n):
            u=j/n;s.bend(c,t+d*u,(-.5*u if i<3 else .35*np.sin(u*30)*(.3+u)-.6*u))
    a=s.render('oops');n=np.where(np.abs(a).max(1)>.004)[0];save(a[n[0]:n[-1]],'j_oops',peak=.75,mono=True,br=64)
def honk():
    for k,(ps,l) in enumerate(((('Eb4',),.3),(('Eb4','C4'),.24),(('F4','Eb4','D4'),.2))):
        s=Song(120);c=s.inst(68,127,64,20);c2=s.inst(70,110,64,20)
        for i,p in enumerate(ps):
            t=i*(l*2+.12);
            for x,o in((c,0),(c2,-12)):
                s.note(x,t,l*1.7,nn(p)+o,118,0)
                for j in range(12):s.bend(x,t+l*1.7*j/12,1.4*np.sin(min(1,j/4)*1.57)-2.2*max(0,(j-5)/7))
        a=s.render('honk',False);n=np.where(np.abs(a).max(1)>.006)[0];save(a[n[0]:n[-1]],f'honk{k}',peak=.8,mono=True,br=64)
def boing():# a kettledrum whose skin is let loose
    for k,p in enumerate((41,45,48)):
        s=Song(120);c=s.inst(47,127,64,20);z=s.inst(45,120,64,20)
        for x,o in((c,0),(z,12)):
            s.bend(x,0,-2);s.note(x,0,.9,p+o,120,0)
            for j in range(40):u=j/40;s.bend(x,.02+u*.8,-2+4*min(1,u*2.4)+.9*np.sin(u*44)*(1-u))
        a=s.render('boing',False);n=np.where(np.abs(a).max(1)>.01)[0];a=a[n[0]:n[0]+30000];a[-6000:]*=np.linspace(1,0,6000)[:,None];save(a,f'boing{k}',peak=.85,mono=True,br=64)
def bells():
    for name,prog,p,l in(('dong',14,38,4.2),('ding0',14,69,2.0),('ding1',14,74,2.0),('coin',9,86,.9),('tock',115,64,.4)):
        s=Song(120);c=s.inst(prog,127,64,60);s.note(c,0,l,p,116,0)
        if name=='dong':d=s.inst(14,100,64,60);s.note(d,0,l,p+12,90,0);e=s.inst(47,90,64,60);s.note(e,0,1,p,80,0)
        if name=='coin':d=s.inst(10,110,64,40);s.note(d,0,l,p,100,0);s.note(c,.13,l,p+7,104,0);s.note(d,.13,l,p+7,90,0)
        a=s.render(name);n=np.where(np.abs(a).max(1)>.004)[0];a=a[n[0]:n[-1]];m=int(44100*l);a=a[:m];f=min(len(a),int(len(a)*.4));a[-f:]*=np.linspace(1,0,f)[:,None]**1.5;save(a,name,peak=.85,mono=True,br=64)
F=dict(village=village,clouds=clouds,night=night,ride=ride,flag=flag,feather=feather,medal=medal,oops=oops,honk=honk,boing=boing,bells=bells)
for k in(sys.argv[1:] or F):F[k]()
