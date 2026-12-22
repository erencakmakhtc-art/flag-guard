# The score: one 80 s piece in three layers that loop together (calm, soaring, battle), played by sampled instruments
# (FluidR3 GM sound font, MIT) through fluidsynth. Writes sfx/m_calm.m4a, m_soar.m4a, m_war.m4a
import struct,subprocess,os,sys,numpy as np,wave,random
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';TMP='/tmp/mus';os.makedirs(TMP,exist_ok=True);OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx');BPM=96;TPB=480;random.seed(4)
N={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def nn(s):return N[s[:-1]]+12*(int(s[-1])+1)
def vlq(n):
    o=[n&127];n>>=7
    while n:o.insert(0,n&127|128);n>>=7
    return bytes(o)
class Song:
    def __init__(s):s.ev=[];s.ch=0;s.map={}
    def inst(s,prog,vol=100,pan=64,rev=60,name=None):
        c=s.ch if prog!='drum' else 9
        if prog!='drum':
            s.ch+=1
            if s.ch==9:s.ch=10
        s.ev+=[(0,0,bytes([0xB0|c,7,vol])),(0,0,bytes([0xB0|c,10,pan])),(0,0,bytes([0xB0|c,91,rev]))]
        s.ev.append((0,0,bytes([0xC0|c,48 if prog=='drum' else prog])));return c
    def note(s,c,t,d,p,v):
        t+=random.uniform(-.008,.008) if t>0.05 else 0;v=max(1,min(127,int(v+random.uniform(-4,4))))
        s.ev.append((t,1,bytes([0x90|c,p,v])));s.ev.append((t+d,0,bytes([0x80|c,p,0])))
    def exp(s,c,t,v):s.ev.append((t,0,bytes([0xB0|c,11,int(v)])))
    def render(s,name,secs):
        ev=sorted(s.ev,key=lambda e:(e[0],e[1]));tr=b'\x00\xff\x51\x03'+struct.pack('>I',int(6e7/BPM))[1:];last=0
        for t,_,b in ev:
            k=int(round(max(0,t)*TPB));tr+=vlq(k-last)+b;last=k
        tr+=vlq(TPB*8)+b'\xff\x2f\x00';open(f'{TMP}/{name}.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,TPB)+b'MTrk'+struct.pack('>I',len(tr))+tr)
        subprocess.run(['fluidsynth','-ni','-q','-g','.7','-r','44100','-o','synth.reverb.room-size=.82','-o','synth.reverb.level=.75','-o','synth.reverb.damp=.25','-o','synth.polyphony=512','-F',f'{TMP}/{name}.wav',SF,f'{TMP}/{name}.mid'],check=True,stderr=subprocess.DEVNULL)
        w=wave.open(f'{TMP}/{name}.wav');a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype('f4')/32768;return a
CH=['D','A/C#','Bm','G','D','F#m','G','A','Bm','G','D','A','Em','G','A','A','G','A','Bm','D/F#','G','A','F#m','Bm','Em','F#m','G','A','Bb','C','D','D']
def chord(n):
    b=n.split('/')[-1];r=n.split('/')[0];m=r.endswith('m');r=r.rstrip('m');k=N[r];return N[b.rstrip("m")],[k,k+(3 if m else 4),k+7]
MEL="F#4:2 A4:1 D5:1|C#5:1.5 B4:.5 A4:2|B4:1 D5:1 F#5:2|E5:1 D5:1 B4:2|A4:2 D5:1 F#5:1|E5:1.5 C#5:.5 A4:2|B4:1 D5:1 G5:1.5 F#5:.5|E5:4|F#5:2 D5:1 B4:1|G5:1.5 F#5:.5 D5:2|F#5:1 E5:1 D5:1 A4:1|C#5:1 E5:3|G5:2 F#5:1 E5:1|D5:1 B4:1 D5:2|E5:2 D5:1 E5:1|C#5:4|D5:1 G5:1 B5:2|A5:1.5 G5:.5 E5:2|F#5:1 D5:1 F#5:1 B5:1|A5:4|B5:2 A5:1 G5:1|A5:1 E5:1 C#5:1 E5:1|F#5:1.5 E5:.5 C#5:2|D5:4|E5:1 G5:1 B5:2|A5:1 F#5:1 C#5:2|D5:1 G5:1 B5:1 D6:1|C#6:2 A5:2|D6:2 Bb5:1 F5:1|E5:1 G5:1 C6:2|A5:4|R:4".split('|')
def mel(fn,bars=range(32)):
    for b in bars:
        t=b*4
        for q in MEL[b].split():
            p,d=q.split(':');d=float(d)
            if p!='R':fn(t,d,nn(p),b)
            t+=d
near=lambda k,lo:lo+((k-lo)%12)
def calm():
    s=Song();harp=s.inst(46,96,50,70);pad=s.inst(49,74,64,80);cel=s.inst(8,58,84,80);fl=s.inst(73,72,76,75);low=s.inst(42,70,44,60)
    for b,c in enumerate(CH):
        t=b*4;bs,k=chord(c);ns=sorted(near(x,50) for x in k);pat=[ns[0],ns[1],ns[2],ns[0]+12,ns[1]+12,ns[0]+12,ns[2],ns[1]]
        if b%4==3:pat=[ns[0],ns[2],ns[0]+12,ns[1]+12,ns[2]+12,ns[0]+24,ns[2]+12,ns[1]+12]
        for i,p in enumerate(pat):s.note(harp,t+i*.5,1.4,p,(70 if i%4==0 else 54)+8*(b>15))
        for x in k:s.note(pad,t,4.05,near(x,57),50)
        s.exp(pad,t,84);s.exp(pad,t+2,100);s.note(low,t,3.9,near(bs,36),52)
        if b%2==0:s.note(cel,t+2.5,1.5,near(k[2],84),40);s.note(cel,t+3,1.5,near(k[1],84),36)
    mel(lambda t,d,p,b:s.note(fl,t,d*.96,p+(12 if p<74 else 0),58),list(range(8,16))+list(range(24,31)))
    return s
def soar():
    s=Song();hn=s.inst(60,112,52,75);hn2=s.inst(60,90,70,75);st=s.inst(48,92,40,75);vc=s.inst(48,86,84,70);cho=s.inst(52,70,64,90);ti=s.inst(47,84,64,70);cb=s.inst(43,84,70,55);tp=s.inst(56,60,60,75)
    mel(lambda t,d,p,b:(s.note(hn,t,d*.98,p-12,88+(10 if b>15 else 0)),s.note(hn2,t,d*.98,p-12,70),b>15 and (s.note(st,t,d,p,86),s.note(st,t,d,p+12 if p<79 else p,62)),b>23 and s.note(tp,t,d*.95,p-12 if p>81 else p,60)))
    for b,c in enumerate(CH):
        t=b*4;bs,k=chord(c)
        for x in k:s.note(cho,t,4.1,near(x,60),56+(14 if b>15 else 0));s.note(vc,t,4.05,near(x,48),58+(14 if b>15 else 0))
        s.note(cb,t,2,near(bs,31),84);s.note(cb,t+2,1.9,near(bs,31),72)
        for i in range(8):
            if b>7:s.note(vc,t+i*.5,.42,near(k[[0,2,1,2][i%4]],55),50+(12 if b>15 else 0))
        if b%4==0 or b>27:s.note(ti,t,1.5,near(bs,38),92)
        if b%8==7:
            for i in range(8):s.note(ti,t+2+i*.25,.3,near(bs,38),44+i*7)
    return s
def war():
    s=Song();dr=s.inst('drum',112,64,60);tk=s.inst(116,122,64,60);lo=s.inst(48,108,50,55);tb=s.inst(57,96,76,60);tu=s.inst(58,88,64,55);hi=s.inst(48,80,40,60)
    for b,c in enumerate(CH):
        t=b*4;bs,k=chord(c);root=near(bs,38)
        for i,v in enumerate([112,0,60,88,0,70,104,62]):
            if v:s.note(tk,t+i*.5,.6,[43,48,50][0 if v>100 else 1 if v>80 else 2],v)
        for i in range(16):s.note(lo,t+i*.25,.2,root+(12 if i%8 in(3,6) else 7 if i%8==5 else 0),92 if i%4==0 else 66)
        for i in(0,1.5,3):
            for x in(root+12,root+19):s.note(tb,t+i,.4 if i else .8,x,98 if i==0 else 78)
        s.note(tu,t,1.6,root,92)
        for i in range(8):s.note(hi,t+i*.5,.22,near(k[(i*2)%3],72),70)
        if b%4==0:s.note(dr,t,2,49 if b%8==0 else 57,78)
        for i in range(8):s.note(dr,t+i*.5,.2,38,(52 if i%2 else 30)+(18 if b%4==3 and i>3 else 0))
    return s
LOOP=int(32*4*60/BPM*44100)
for name,f,g in(('m_calm',calm,.085),('m_soar',soar,.12),('m_war',war,.13)):
    if len(sys.argv)>1 and name not in sys.argv[1:]:continue
    a=f().render(name,80);tail=a[LOOP:LOOP*2];o=a[:LOOP].copy();o[:len(tail)]+=tail;rms=np.sqrt((o**2).mean());o*=g/rms;o=np.tanh(o*1.05)/1.05;o=np.concatenate([o,o[:44100]]);print(name,len(o)/44100,'rms',round(float(rms),4),'peak',float(abs(o).max()))
    w=wave.open(f'{TMP}/{name}_o.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes((o.clip(-1,1)*32767).astype('<i2').tobytes());w.close();subprocess.run(['ffmpeg','-v','error','-y','-i',f'{TMP}/{name}_o.wav','-c:a','aac','-b:a','80k','-movflags','+faststart',f'{OUT}/{name}.m4a'],check=True)
