# Renders the music loops (two layers each) and one sound sheet from real recordings:
#  - instruments: FluidR3 GM soundfont, rendered by gleitz/midi-js-soundfonts (CC BY 3.0)
#  - cats, dogs, glass, wood, crowd: freesound clips marked CC0 in the ESC-50 list
# usage: python3 build/audio.py <folder with mj/ and esc/>
import sys,re,base64,subprocess,json,os,wave
import numpy as np
from concurrent.futures import ThreadPoolExecutor
R=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','snd');SR=44100
rng=np.random.default_rng(7);NM=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];_js={};_c={}
def dec(b):
    p=subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ac','1','-ar',str(SR),'pipe:1'],input=b,capture_output=True);return np.frombuffer(p.stdout,np.float32).copy()
def smp(i,m):
    k=(i,m)
    if k in _c:return _c[k]
    if i not in _js:_js[i]=dict(re.findall(r'"([A-G]b?\d)": "data:audio/mp3;base64,([^"]+)"',open(f'{R}/mj/FluidR3_GM/{i}-mp3.js').read()))
    x=dec(base64.b64decode(_js[i][NM[m%12]+str(m//12-1)]));on=np.argmax(np.abs(x)>.02*np.abs(x).max());_c[k]=x[max(0,on-40):]/max(.05,np.abs(x).max());return _c[k]
def clip(f,a,b,fi=.004,fo=.05,lp=None,sp=1.):
    w=wave.open(f'{R}/esc/audio/{f}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;x=x[int(a*SR):int(b*SR)].copy()
    if sp!=1:n=int(len(x)/sp);x=np.interp(np.arange(n)*sp,np.arange(len(x)),x)
    if lp:X=np.fft.rfft(x);fq=np.fft.rfftfreq(len(x),1/SR);x=np.fft.irfft(X/(1+(fq/lp)**4),len(x))
    n1,n2=int(fi*SR),int(fo*SR);x[:n1]*=np.linspace(0,1,n1);x[-n2:]*=np.linspace(1,0,n2)**1.5;return x/max(1e-4,np.abs(x).max())
def fade(x,d):
    n=min(len(x),int(d*SR));x=x[:n].copy();k=min(n,int(.05*SR));x[-k:]*=np.linspace(1,0,k);return x
class Tr:
    def __init__(s,bpm,beats):s.b=60/bpm;s.n=int(round(beats*s.b*SR));s.l=np.zeros(s.n);s.r=np.zeros(s.n)
    def add(s,x,t,v=1,pan=0):
        i=int(t*s.b*SR);idx=(np.arange(len(x))+i)%s.n;np.add.at(s.l,idx,x*v*np.sqrt((1-pan)/2));np.add.at(s.r,idx,x*v*np.sqrt((1+pan)/2))
    def note(s,i,m,t,d,v=.6,pan=0,hum=1):s.add(fade(smp(i,m),d*s.b),t+rng.uniform(0,.012)*hum,v*rng.uniform(.9,1.06),pan)
    def save(s,name,g):
        x=np.stack([s.l,s.r],1);x*=.115/np.sqrt((x*x).mean());x=np.tanh(x*1.1)/1.1;p=int(.1*SR);x=np.concatenate([x[-p:],x,x[:p*2]]).astype(np.float32)
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','pipe:0','-c:a','aac','-b:a','80k',f'{OUT}/{name}.m4a'],input=x.tobytes(),check=True);return round(s.n/SR,5)
P=lambda n:{'C':0,'C#':1,'Db':1,'D':2,'D#':3,'Eb':3,'E':4,'F':5,'F#':6,'Gb':6,'G':7,'G#':8,'Ab':8,'A':9,'A#':10,'Bb':10,'B':11}[n[:-1]]+12*(int(n[-1])+1)
def mel(tr,ins,line,t0,step,v,pan=0,oct=0,leg=.95):
    n=line.split();i=0
    while i<len(n):
        if n[i] in'-.':i+=1;continue
        j=i+1
        while j<len(n) and n[j]=='-':j+=1
        tr.note(ins,P(n[i])+12*oct,t0+i*step,(j-i)*step*leg,v,pan);i=j
CH={'Dm':[50,53,57],'A7':[49,52,55,57],'Gm':[50,55,58],'Bb':[50,53,58],'F':[48,53,57],'Am9':[55,59,60,64],'D9':[54,57,60,64],'FM7':[53,57,60,64],'E7':[52,56,59,62],'C':[52,55,60],'G':[50,55,59],'Am':[52,57,60],'Fm':[53,56,60],'G7':[50,53,55,59],'Em':[52,55,59],'D7':[54,57,60],'Cm':[51,55,60],'Eb':[51,55,58]}
RT={'Dm':38,'A7':33,'Gm':31,'Bb':34,'F':29,'Am9':33,'D9':38,'FM7':29,'E7':28,'C':36,'G':31,'Am':33,'Fm':29,'G7':31,'Em':28,'D7':38,'Cm':36,'Eb':39}
os.makedirs(OUT,exist_ok=True)
knock=clip('5-251426-A-30',1.26,1.34,.001,.04);tap=clip('4-186518-A-30',.5,.59,.001,.05);clap=clip('2-76408-A-22',1.03,1.15,.001,.05);hat=clip('3-166546-A-34',1.10,1.16,.001,.04);meta={}
def chase():
    prog='Dm Dm A7 Dm Gm Dm A7 Dm Bb F A7 Dm Gm Dm A7 Dm'.split();a=Tr(138,64);b=Tr(138,64)
    M='''D5 E5 F5 E5 D5 C#5 D5 - A5 - A5 G5 F5 E5 F5 - E5 F5 G5 F5 E5 D5 C#5 - D5 - A4 - D5 - . . G5 - G5 A5 Bb5 A5 G5 - F5 - F5 G5 A5 G5 F5 - E5 D5 C#5 D5 E5 F5 G5 E5 D5 - D5 - D5 - . .
    Bb5 - A5 - G5 F5 D5 - A5 - G5 - F5 E5 C5 - G5 F5 E5 C#5 E5 - A4 - F5 E5 D5 C#5 D5 - . . D5 G5 Bb5 D6 C6 Bb5 A5 G5 A5 F5 D5 F5 A5 - A5 - Bb5 A5 G5 F5 E5 D5 C#5 E5 D5 - A4 C#5 D5 - . .'''
    mel(a,'pizzicato_strings',M,0,.5,.55,-.15);mel(b,'clarinet',M,0,.5,.42,.2,0,.8);mel(b,'xylophone',M,0,.5,.16,-.3,1)
    for i,c in enumerate(prog):
        t=i*4;r=RT[c]
        for q,(m,v) in enumerate([(r,.7),(r+7 if c!='A7' else r+7,.55)]):a.note('acoustic_bass',m+(12 if m<31 else 0),t+q*2,1.6,v);b.note('tuba',m+(12 if m<31 else 0),t+q*2,1.1,.62)
        for q in(1,3):
            for n in CH[c]:a.note('acoustic_guitar_nylon',n+12,t+q,.45,.17,.3)
        for q in(.5,1.5,2.5,3.5):
            for n in CH[c]:b.note('accordion',n+12,t+q,.32,.13,-.25)
        for q in range(4):b.add(tap if q%2 else knock,t+q,.4 if q%2 else .5,.1)
        for q in range(8):b.add(hat,t+q*.5,.12 if q%2 else .2,.35)
        b.add(clap,t+1,.28,-.1);b.add(clap,t+3,.3,-.1);b.note('taiko_drum',45,t,1,.5);b.note('taiko_drum',45,t+2.5,1,.32)
        a.add(knock,t+2,.18,.2)
        if i in(3,7,11,15):mel(b,'trumpet','A4 D5 F5 A5' if i<15 else 'A5 . D5 .',t+2.5 if i<15 else t+2,.25 if i<15 else .5,.26,-.35)
    meta['chase']=[a.save('chase_a',.62),b.save('chase_b',.5)][0]
def neon():
    prog='Am9 D9 FM7 E7 Am9 D9 FM7 E7 FM7 E7 Am9 D9 FM7 E7 Am9 E7'.split();a=Tr(112,64);b=Tr(112,64);sw=lambda q:q+(.1 if round(q*2)%2 else 0)
    M='''A4 . C5 D5 . E5 - . . . D5 C5 D5 - A4 - C5 . C5 D5 . E5 G5 - E5 - D5 C5 B4 - . . A4 . C5 D5 . E5 - . A5 - G5 E5 D5 - C5 - A4 . C5 E5 - D5 C5 A4 B4 - G#4 - E4 - . .
    C5 - E5 - G5 - E5 - D5 E5 D5 B4 G#4 - . . A4 C5 E5 A5 - G5 E5 - F#5 - E5 D5 C5 - A4 - C5 . E5 . G5 A5 G5 E5 D5 - B4 D5 E5 - . . A5 - . G5 E5 D5 C5 A4 B4 - G#4 B4 E5 - . .'''.split()
    for i,n in enumerate(M):
        if n in'-.':continue
        j=i+1
        while j<len(M) and M[j]=='-':j+=1
        a.note('vibraphone',P(n),sw(i*.5),(j-i)*.5+.6,.34,.2);b.note('muted_trumpet',P(n),sw(i*.5),(j-i)*.5*.85,.3,-.2)
    for i,c in enumerate(prog):
        t=i*4;r=RT[c]+(12 if RT[c]<31 else 0)
        for q,o in((0,0),(1.5,0),(2,12),(2.75,7),(3.5,10 if c!='FM7' else 11)):a.note('acoustic_bass',r+o,t+q,.7,.62 if o==0 else .45);b.note('slap_bass_1',r+o,t+q,.4,.4)
        for q in(0,2.5):
            for n in CH[c]:a.note('electric_piano_1',n+12,t+q,1.3 if q==0 else .5,.2,-.25)
        for q in(1.5,3.5):
            for n in CH[c]:b.note('electric_guitar_clean' if 0 else 'marimba',n+24,t+q,.3,.12,.4)
        for q in range(8):b.add(hat,t+sw(q*.5),.24 if q%2 else .15,.3);a.add(hat,t+sw(q*.5),.07,.3)
        for q in(1,3):b.add(clap,t+q,.42,0);a.add(tap,t+q,.16,0)
        for q in(0,1.75,2.5):b.note('taiko_drum',43,t+q,.8,.55)
    meta['neon']=[a.save('neon_a',.66),b.save('neon_b',.5)][0]
def snow():
    prog='C G Am Em F C D7 G C G Am Em F G7 C C Am Em F C Am Em D7 G F Fm C Am D7 G7 C C'.split();a=Tr(156,96);b=Tr(156,96)
    M='''E5 - G5 D5 - G5 C5 - E5 B4 - - A4 - C5 G4 - C5 F#4 A4 C5 B4 - - E5 - G5 D5 - G5 C5 D5 E5 G5 - E5 F5 E5 D5 B4 C5 D5 C5 - G4 C5 - .
    A5 - E5 G5 - E5 F5 - C5 E5 - C5 A4 C5 E5 G4 B4 E5 F#5 - A5 G5 - - A5 - F5 G#5 - F5 G5 - E5 C5 - A4 D5 E5 F#5 G5 F5 D5 C5 - E5 C5 - .'''
    mel(a,'music_box',M,0,1,.55,.1,0,1.6);mel(b,'flute',M,0,1,.34,-.2,0,.92);mel(b,'glockenspiel',M,0,1,.12,.35,0)
    for i,c in enumerate(prog):
        t=i*3;r=RT[c]+(12 if RT[c]<31 else 0);a.note('pizzicato_strings',r+12,t,1,.6,-.1);b.note('acoustic_bass',r,t,1.8,.55)
        for q in(1,2):
            for n in CH[c]:a.note('pizzicato_strings',n+12,t+q,.6,.18,.25)
        for n in CH[c]:b.note('string_ensemble_1',n+12,t,2.95,.12,-.3)
        b.note('tinkle_bell' if 0 else 'celesta',CH[c][-1]+24,t+1,.8,.14,.4);b.note('celesta',CH[c][-2]+24,t+2,.8,.12,.4)
        b.add(tap,t+1,.22,.1);b.add(tap,t+2,.26,.1);b.note('taiko_drum',45,t,.9,.4)
        for q in range(6):b.add(hat,t+q*.5,.12 if q%2 else .2,.3)
    meta['snow']=[a.save('snow_a',.7),b.save('snow_b',.56)][0]
def metro():
    prog='G G F C G G D7 D7 Em C G D7 Cm G D7 G'.split();a=Tr(128,64);b=Tr(128,64)
    M='''G4 B4 D5 G5 - F5 D5 B4 G4 B4 D5 E5 D5 - B4 - F4 A4 C5 F5 - E5 C5 A4 C5 E5 G5 E5 C5 - G4 - G4 B4 D5 G5 - A5 G5 D5 B4 D5 G5 B5 A5 - G5 - F#5 - E5 D5 C5 A4 F#4 A4 D5 - F#5 - A5 - . .
    B5 - G5 E5 G5 - E5 - C5 E5 G5 A5 G5 - E5 - D5 G5 B5 G5 D5 - B4 - A4 C5 F#5 A5 F#5 - D5 - C5 Eb5 G5 C6 - G5 Eb5 C5 B4 D5 G5 B5 G5 - D5 - C5 D5 E5 F#5 A5 F#5 D5 C5 B4 - G4 - G5 - . .'''
    mel(a,'marimba',M,0,.5,.55,.1);mel(b,'trumpet',M,0,.5,.3,-.2,0,.7);mel(b,'pizzicato_strings',M,0,.5,.26,.3)
    for i,c in enumerate(prog):
        t=i*4;r=RT[c]+(12 if RT[c]<31 else 0)
        for q,o in((0,0),(1,7),(2,12),(3,7)):a.note('acoustic_bass',r+o-(12 if r+o>50 else 0),t+q,.85,.58);
        for q in(0,1.5,2,3.5):b.note('trombone',r+12,t+q,.35,.3,.15)
        for q in(.5,1.5,2.5,3.5):
            for n in CH[c]:a.note('banjo',n+12,t+q,.35,.13,-.3);b.note('honkytonk_piano',n+12,t+q,.3,.13,-.35)
        for q in range(8):b.add(hat,t+q*.5,.2 if q%2 else .13,.3)
        for q in(1,3):b.add(clap,t+q,.38);a.add(tap,t+q,.18)
        for q in(0,2,2.75):b.note('taiko_drum',45,t+q,.8,.5)
    meta['metro']=[a.save('metro_a',.62),b.save('metro_b',.5)][0]
# ---------------- one-shot sounds
def seq(notes,step,v=.7,tail=.9,ins=None):
    n=int((len(notes)*step+tail)*SR);x=np.zeros(n)
    for i,q in enumerate(notes):
        for k in(q if isinstance(q,(list,tuple)) else[q]):
            if k is None:continue
            I,m=k if isinstance(k,tuple) else(ins,k);s=fade(smp(I,m),tail+step);o=int(i*step*SR);s=s[:n-o];x[o:o+len(s)]+=s*v
    return x
def mix(*l):
    n=max(len(x)+int(o*SR) for x,o,_ in l);y=np.zeros(n)
    for x,o,v in l:o=int(o*SR);y[o:o+len(x)]+=x*v
    return y
def bend(x,a,b):
    n=len(x);r=np.linspace(a,b,n);p=np.cumsum(r);p=p[p<n-1];return np.interp(p,np.arange(n),x)
def sheet():
    S={}
    cats=[('2-110010-A-5',0,.53),('2-110011-A-5',.01,1.0),('4-120160-A-5',0,.87),('4-120160-A-5',1.37,2.04),('5-177614-A-5',.34,.76),('5-177614-A-5',1.76,2.04),('5-214759-A-5',.01,.74),('5-214759-B-5',.13,.79),('5-214759-B-5',2.43,3.14),('5-256452-A-5',0,.8),('4-133047-C-5',.01,.7),('4-133047-C-5',2.78,3.55)]
    S['meow']=[clip(f,a,b,.01,.08)*.8 for f,a,b in cats]
    S['bark']=[clip('4-191687-A-0',.29,.57,.003,.06,2600,.72),clip('4-191687-A-0',.77,1.01,.003,.06,2600,.7),clip('4-192236-A-0',.69,.9,.003,.05,2600,.72)]
    S['whine']=[mix((bend(clip('4-191687-A-0',1.78,2.02),1.5,2.1),0,.8),(bend(clip('4-191687-A-0',2.87,3.1),1.7,2.3),.2,.7),(bend(clip('4-191687-A-0',4.33,4.54),1.9,2.6),.4,.5))]
    S['smash']=[clip('5-233607-A-39',.15,.62,.001,.2),clip('3-203374-A-39',0,.6,.001,.2),clip('3-203377-A-39',0,.43,.001,.15)]
    k=[('5-250026-A-30',.74,.86),('5-251426-A-30',4.0,4.08),('4-186518-A-30',.74,.84),('5-250026-A-30',.95,1.12)]
    S['tock']=[clip(f,a,b,.001,.05) for f,a,b in k]
    thud=lambda m,l:mix((fade(smp('taiko_drum',m),.5),0,.9),(clip('2-140841-A-30',0,.47,.001,.2,900),0,.6))
    S['thud']=[thud(48,1),thud(45,1)];S['bonk']=[mix((fade(smp('taiko_drum',43),.7),0,.9),(clip('4-264453-A-34',.86,1.06,.001,.1),0,.7),(clip('3-154378-A-30',.04,.39,.001,.1),0,.6)),mix((fade(smp('melodic_tom',41),.7),0,.8),(clip('5-236299-A-34',.66,1.01,.001,.15),0,.6))]
    S['crash']=[mix((clip('2-117616-A-48',.77,1.65,.001,.4,1800,.8),0,.8),(clip('4-204777-A-39',.57,1.4,.001,.4),.04,.35)),mix((clip('2-117616-A-48',1.94,2.59,.001,.3,1600,.75),0,.8),(clip('2-173607-A-39',.03,1.3,.001,.5),.03,.3))]
    S['boom']=[mix((clip('2-117616-A-48',0,.53,.001,.2,900,.42),0,1),(fade(smp('taiko_drum',36),1.4),0,.8),(fade(smp('timpani',36),1.6),.02,.5),(clip('2-173618-A-39',.02,2.4,.001,1.),.06,.25))]
    S['creak']=[clip('4-107120-A-33',.05,1.5,.03,.3,None,.7)];S['fall']=[mix((clip('4-107120-A-33',.4,1.9,.02,.3,None,.55),0,.7),(bend(fade(smp('tremolo_strings',62),1.6),1.2,.55),.1,.45))]
    S['box']=[mix((clip('2-144031-A-34',.44,.66,.001,.1),0,.7),(seq([67,71,74,79],.05,.5,.5,'xylophone'),.05,.8),(fade(smp('taiko_drum',50),.4),0,.7))]
    S['splash']=[clip('4-174797-A-15',.87,1.5,.005,.3),clip('4-174797-A-15',3.56,4.2,.005,.3)]
    S['join']=[seq([m,m+4,m+7,m+12],.06,.55,.5,'pizzicato_strings') for m in(60,62,64)]
    S['combo']=[mix((seq([72,76,79,84],.05,.45,.5,'xylophone'),0,.7),(seq([(60,64,67)],.1,.3,.35,'brass_section' if 0 else 'trumpet'),.16,.8),(clap,.16,.5))]
    S['click']=[fade(smp('woodblock',72),.15)];S['power']=[seq([72,76,79,84,88],.055,.5,.8,'glockenspiel')]
    S['zoom']=[mix((bend(clip('5-117773-A-16',1,2.2,.3,.5),.8,1.9),0,.5),(seq([60,63,67,70,72,75,79,84],.045,.4,.5,'steel_drums'),0,.6),(clip('5-214759-B-5',.13,.79,.01,.08,None,1.25),.3,.6))]
    S['gold']=[mix((seq([60,64,67,71,72,76,79,83,84,88,91],.045,.4,1.2,'orchestral_harp'),0,.8),(seq([84,88,91,96],.09,.35,1.,'glockenspiel'),.45,.7))]
    S['newcat']=[mix((seq([67,None,67,72,None,76,None,79],.1,.45,.8,'trumpet'),0,.6),(seq([(60,64),None,None,(60,67),None,None,None,(64,72)],.1,.35,.8,'trombone'),0,.5),(clip('5-214759-A-5',.01,.74,.01,.08),1.0,.7))]
    S['catch']=[mix((bend(fade(smp('tremolo_strings',67),1.1),.9,1.35),0,.6),(seq([67,69,71,72,74,76,78,79],.09,.3,.4,'xylophone'),0,.6))]
    S['win']=[mix((seq([(60,64,67),None,(60,64,67),(60,64,67),None,(65,69,72),None,None,(67,71,74),None,None,(72,76,79)],.1,.3,1.2,'trumpet'),0,.62),(seq([48,None,48,48,None,53,None,None,55,None,None,48],.1,.5,1.2,'trombone'),0,.6),(seq([84,88,91,96,100,103],.07,.3,1.3,'glockenspiel'),1.15,.6),(fade(smp('timpani',43),1.4),1.1,.6))]
    S['tada']=[mix((clip('3-130330-A-22',0,2.3,.05,1.),.1,.4),(seq([72,76,79,84],.09,.4,1.,'glockenspiel'),0,.6))]
    S['lose']=[bend(seq([67,None,66,None,65,None,None],.17,.45,1.,'muted_trumpet'),1,.99),]
    S['lose']=[mix((S['lose'][0],0,.7),(bend(fade(smp('muted_trumpet',64),1.4),1.02,.78),1.02,.7))]
    S['wow']=[bend(fade(smp('whistle',79),.45),.75,1.4)*.6];S['boing']=[bend(fade(smp('kalimba',55),.5),.7,2.2)]
    S['tick']=[fade(smp('woodblock',84),.12)]
    out=[np.zeros(int(.1*SR))];t=.1;M={}
    for k,l in S.items():
        M[k]=[]
        for x in l:
            x=np.asarray(x,np.float64);x=x/max(1e-4,np.abs(x).max())*.82;k2=int(.01*SR);x[-k2:]*=np.linspace(1,0,k2);M[k].append([round(t,3),round(len(x)/SR,3)]);out+=[x,np.zeros(int(.12*SR))];t+=len(x)/SR+.12
    y=np.concatenate(out).astype(np.float32);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','pipe:0','-c:a','aac','-b:a','88k',f'{OUT}/fx.m4a'],input=y.tobytes(),check=True);meta['fx']=M;print('sheet %.1fs'%t)
sheet();chase();neon();snow();metro()
json.dump(meta,open(OUT+'/../src/sndmap.json','w'),separators=(',',':'))
