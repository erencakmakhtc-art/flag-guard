# Mixes the game's sounds from recordings. Nothing is synthesised: every layer is a cut of a real recording or a played instrument.
# usage: python3 audio.py <folder with esc/, trumpet.js, timpani.js, brass_section.js>   (where each cut comes from: ../LICENSES.txt)
import sys,wave,subprocess,os,json,re,base64,struct
import numpy as np
SR=44100;D=sys.argv[1];HERE=os.path.dirname(os.path.abspath(__file__));REPO=os.path.join(HERE,'..','..');OUT=os.path.join(HERE,'..','assets','snd.bin')
_c={}
def ff(path=None,data=None):
    r=subprocess.run(['ffmpeg','-v','error','-i',path or 'pipe:0','-f','f32le','-ac','1','-ar',str(SR),'pipe:1'],input=data,capture_output=True,check=True).stdout;return np.frombuffer(r,np.float32).astype(np.float64)
def src(n):
    if n in _c:return _c[n]
    if n[1]=='-':x=ff(f'{D}/esc/{n}.wav')
    elif n[:2]=='b:':x=ff(f'{REPO}/barrel/sfx/{n[2:]}.m4a')
    elif n[:2]=='a:':x=ff(f'{REPO}/assets/sfx/{n[2:]}.m4a')
    else:
        ins,note=n.split(':');k='#'+ins
        if k not in _c:_c[k]=dict(re.findall(r'"([A-G]b?\d)": "data:audio/mp3;base64,([^"]+)"',open(f'{D}/{ins}.js').read()))
        x=ff(data=base64.b64decode(_c[k][note]))
    _c[n]=x;return x
def fr(x,lo=0,hi=0):   # gentle band edges in the frequency domain
    n=len(x)+4096;X=np.fft.rfft(x,n);f=np.fft.rfftfreq(n,1/SR);g=np.ones_like(f)
    if lo:g/=np.sqrt(1+(lo/np.maximum(f,1))**6)
    if hi:g/=np.sqrt(1+(f/hi)**6)
    return np.fft.irfft(X*g,n)[:len(x)]
# a cut: from its attack (looked for around t), so long, so fast; g its strength after levelling, at: when it comes in the mix
def cut(n,t=0,d=.3,rate=1.,g=1.,at=0.,lo=0,hi=0,fi=.0008,fo=.5,snap=True,pw=1.6):
    x=src(n);a=int(t*SR)
    if snap:
        w=x[max(0,a-int(.06*SR)):a+int(.16*SR)];p=np.abs(w).max();i=int(np.argmax(np.abs(w)>.22*p));a=max(0,a-int(.06*SR))+max(0,i-30)
    y=x[a:a+int(d*rate*SR)+2]
    m=int(len(y)/rate);y=np.interp(np.arange(m)*rate,np.arange(len(y)),y)
    if lo or hi:y=fr(y,lo,hi)
    y=y/max(1e-5,np.abs(y).max());k=min(len(y),int(fo*len(y)));y[-k:]*=np.linspace(1,0,k)**pw;q=max(2,int(fi*SR));y[:q]*=np.linspace(0,1,q);return (int(at*SR),y*g)
def mix(*L,drive=1.,peak=.9):
    n=max(a+len(y) for a,y in L);o=np.zeros(n)
    for a,y in L:o[a:a+len(y)]+=y
    if drive!=1:o=np.tanh(o*drive)
    o*=peak/max(1e-5,np.abs(o).max());return o
S={}
def add(k,*v):S[k]=list(v)
FW=[('2-117616-A-48',.75),('2-117616-A-48',1.9),('2-117615-D-48',1.95)]
add('finger',*[mix(cut(f,t,.26,r,.85,lo=170,pw=2.4),cut('2-144031-A-34',.45,.05,1.5,.5,lo=900),cut('3-144510-A-30',.05,.14,.62,.9,hi=420),drive=1.7) for (f,t),r in zip(FW,(1.55,1.42,1.6))])
add('pepper',*[mix(cut('5-256512-A-30',t,.075,1.55,.8,lo=200),cut('4-117627-A-25',u,.11,1.7,.55,lo=1400),cut('5-160614-D-48',v,.1,1.9,.75,lo=260,pw=2.4),drive=1.5) for t,u,v in ((.25,1.4,.5),(.5,2.85,.75),(.7,3.7,1.05),(.95,1.4,2.9))])
add('trumpet',*[mix(cut('trumpet:'+a,.02,.62,r,.62,fo=.55),cut('trumpet:'+b,.02,.6,r,.5,at=.004,fo=.55),cut('brass_section:'+c,.02,.6,r,.62,at=.002,fo=.5),cut('2-117615-E-48',1.25,.5,.8,.95,hi=2600,pw=2.2),cut('3-144510-A-30',.05,.2,.5,.8,hi=300),drive=2.2) for a,b,c,r in (('Bb4','F5','Bb3',1.0),('Bb4','D5','Bb3',1.015))])
add('fish',*[mix(cut('2-117615-C-48',3.35,.62,r,1.,lo=70,pw=2.2),cut('4-212604-B-15',2.35,.2,1.3,.6,at=.004,lo=500),cut('b:pot1',.0,.3,2.1,.22,at=.01,lo=1500),cut('3-144510-A-30',.05,.24,.45,1.,hi=260),drive=2.) for r in (.95,.9)])
add('teapot',*[mix(cut('3-147342-A-34',.8,.12,r,.7,lo=200),cut('3-144510-A-30',.05,.24,.52,1.,hi=520),cut('2-173607-A-39',.0,.35,1.5,.3,at=.02,lo=1200),drive=1.6) for r in (.8,.9)])
add('hive',*[mix(cut('3-104761-A-7',t,.2,1.25,.6,lo=250,snap=False,fi=.006),cut('5-236299-A-34',.05,.07,1.7,.55,lo=300),drive=1.2) for t in (.4,1.5,2.6)])
add('boom',*[mix(cut(f,t,.95,.62,1.,hi=5200,pw=2.),cut('3-144510-A-30',.05,.34,.36,1.,hi=240),cut(gl,0,.6,1.15,.36,at=.03,lo=1300),drive=2.) for f,t,gl in (('2-117615-E-48',.4,'3-203377-A-39'),('2-117615-B-48',.3,'3-203371-A-39'))])
add('slam',*[mix(cut('2-117615-D-48',.2,.9,.5,1.,hi=1500,pw=2.),cut('a:heavy0',0,.5,.75,.8),cut('4-117627-A-25',1.4,.4,.7,.25,at=.05,lo=300),drive=1.8)])
add('bolt',*[mix(cut('5-160614-A-48',t,.24,.85,.9,hi=3600,pw=2.2),cut('a:swoosh1',0,.24,1.2,.35),drive=1.3) for t in (1.85,2.35)])
add('fizz',*[mix(cut('5-160614-F-48',t,.16,1.3,.8,lo=500,pw=2.2)) for t in (1.4,2.05)])
add('chip',*[mix(cut('5-51149-A-25',t,.09,1.7,.8,lo=600),cut('5-256512-A-30',.25,.04,2.2,.5,lo=700),drive=1.3) for t in (.55,1.7,2.25)])
add('ting',*[mix(cut('a:clang'+str(i),0,.32,1.55,.7,lo=700,pw=2.2)) for i in (1,2,4)])
add('clink',*[mix(cut('b:pot1',0,.24,1.6,.8,lo=700),cut('4-212698-A-39',.5,.05,1.8,.3,lo=1500)),mix(cut('b:pot0',.0,.22,1.8,.8,lo=700))])
add('thunk',*[mix(cut('3-144510-A-30',.05,.24,.8,1.),cut('5-256512-A-30',t,.12,.9,.6),drive=1.4) for t in (.25,1.2)])
add('head',*[mix(cut('4-215635-A-34',t,.16,1.35,.6,lo=900),cut('a:clang'+str(i),0,.34,1.35,.75,lo=500,pw=2.2),cut('5-256512-A-30',.5,.06,1.1,.6,hi=1800),drive=1.4) for t,i in ((.15,0),(.8,3),(1.5,1))])
add('hit',*[mix(cut('a:hit'+str(i),0,.2,1.2,1.,pw=2.),cut('5-256512-A-30',.25+.25*i,.05,1.2,.4)) for i in range(4)])
add('hitS',*[mix(cut('a:hit'+str(i),0,.09,1.55,1.,pw=1.6,lo=250)) for i in range(4)])
add('kill',*[mix(cut('a:hitbig'+str(i),0,.45,1.05,1.,pw=1.8)) for i in range(3)])
add('killH',*[mix(cut('a:shatter'+str(i),0,.6,1.12,.9,pw=1.6),cut('a:clang'+str(i+1),0,.4,1.6,.4,lo=700)) for i in range(3)])
add('break',*[mix(cut('a:break'+str(i),0,.7,1.,1.)) for i in range(2)])
add('clank',*[mix(cut('a:clang'+str(i),0,.3,.95,.8,lo=200,pw=2.)) for i in (0,3)])
add('heavy',*[mix(cut('a:heavy'+str(i),0,.5,1.,1.)) for i in range(3)])
add('swoosh',*[mix(cut('a:swoosh'+str(i),0,.4,1.05,1.,snap=False,fi=.004)) for i in range(4)])
add('whizz',*[mix(cut('a:swoosh'+str(i),0,.26,1.9,1.,lo=600,snap=False,fi=.004)) for i in (0,2)])
add('slash',*[mix(cut('a:hit'+str(i),0,.3,.9,1.),cut('a:swoosh3',0,.2,1.2,.4)) for i in (1,3)])
add('hiss',*[mix(cut('a:dodge'+str(i),0,.3,1.2,.8,snap=False,fi=.01)) for i in (0,2)])
add('fall',*[mix(cut('a:fall'+str(i),0,.6,1.,1.)) for i in range(4)])
add('step',*[mix(cut('a:step'+str(i),0,.2,1.05,1.)) for i in range(7)])
add('jump',mix(cut('a:dodge1',0,.25,1.25,.8,snap=False,fi=.004)));add('land',*[mix(cut('a:step'+str(i),0,.24,.72,1.),cut('3-144510-A-30',.05,.12,.6,.5,hi=350)) for i in (0,4)])
add('slide',mix(cut('4-117627-A-25',1.35,.5,.9,.7,lo=250,fi=.02,snap=False),cut('a:swoosh0',0,.4,.8,.5,snap=False)));add('spring',mix(cut('3-166546-A-34',1.1,.3,.9,.6),cut('a:swoosh2',0,.5,.85,.7,at=.02),cut('a:parry0',0,.4,.8,.35,at=.0,lo=300),drive=1.2))
add('shield',*[mix(cut('a:block'+str(i),0,.4,1.1,1.)) for i in range(2)]);add('hurt',*[mix(cut('a:hitbig'+str(i),0,.32,.86,1.,hi=2600)) for i in (0,2,3)]);add('kick',*[mix(cut('a:hitbig1',0,.35,.95,.9),cut('3-144510-A-30',.05,.16,.7,.8,hi=800),drive=1.4)])
add('sneeze',mix(cut('b:sneeze0',0,.72,1.12,1.,fo=.15,snap=False)),mix(cut('b:sneeze1',0,.75,1.05,1.,fo=.15,snap=False)),mix(cut('b:sneeze2',0,.95,1.15,1.,fo=.15,snap=False)))
add('heal',*[mix(cut('3-164593-A-15',.1,.22,r,1.,lo=200,fo=.7)) for r in (1.2,1.35,1.5)])
add('charge',mix(cut('a:charge0',0,.9,1.1,1.,snap=False,fi=.01)),mix(cut('a:charge1',0,.9,1.1,1.,snap=False,fi=.01)));add('wave',mix(cut('a:swoosh1',0,.5,.7,.9,snap=False),cut('a:swoosh3',0,.45,.55,.7,snap=False,at=.03)))
add('dry',mix(cut('4-204612-A-31',.25,.06,1.,.8)));add('swap',mix(cut('a:swap0',0,.4,1.15,1.,snap=False)));add('zoom',mix(cut('4-204612-A-31',1.55,.05,1.3,.7)))
E8=[.0,.13,.26]
add('rel_finger',mix(cut('b:exh0',.1,.5,1.5,.7,lo=500,snap=False,fi=.05,fo=.5),*[cut('4-195305-A-31',t,.05,1.2,.45,at=a) for t,a in ((.35,.62),(.9,.7),(1.05,.78))]))
add('rel_pepper',mix(*[cut('4-117627-A-25',t,.2,1.25,.7,at=a,lo=700) for t,a in ((1.4,.28),(2.85,.5),(3.7,.72))],cut('5-256512-A-30',.25,.14,.9,.7,at=.06),cut('5-256512-A-30',.7,.14,1.15,.8,at=1.15)))
add('rel_trumpet',mix(cut('4-212604-B-15',.05,.2,1.1,.6,at=.12),cut('4-212604-B-15',1.75,.2,1.3,.5,at=.3),*[cut('4-192068-A-31',t,.07,.9,.75,at=a) for t,a in ((.15,.5),(1.2,.7),(1.75,.9))],cut('trumpet:Bb4',.02,.16,1.,.28,at=1.12)))
add('rel_fish',mix(*[cut('4-117630-A-25',4.55,.12,r,.8,at=a) for r,a in ((1.3,.2),(1.5,.36),(1.25,.52))],cut('4-212604-C-15',1.9,.3,1.,.8,at=.75),cut('4-215635-A-34',.15,.08,1.1,.4,at=1.4)))
add('rel_teapot',mix(cut('b:pot0',0,.3,1.4,.6,at=.1),cut('5-214362-A-17',3.4,.85,1.15,.75,at=.28,lo=250,fi=.06,fo=.3),cut('b:pot1',0,.3,1.3,.7,at=1.26)))
add('rel_hive',mix(*[cut('5-251426-A-30',t,.13,1.0,.75,at=a) for t,a in ((.55,.3),(.8,.52),(1.0,.74))],cut('3-104761-A-7',.3,1.2,1.1,.55,at=.5,lo=200,snap=False,fi=.3,fo=.4)))
for k,l in dict(finger=[('4-195305-A-31',.9,.05,1.1,.7,.1)],pepper=[('5-256512-A-30',.25,.12,1.,.8,.08),('4-117627-A-25',1.4,.12,1.5,.4,.12)],trumpet=[('4-192068-A-31',.15,.07,.9,.8,.08),('4-192068-A-31',1.2,.07,.95,.7,.16)],fish=[('4-117630-A-25',4.55,.12,1.3,.8,.08)],teapot=[('b:pot1',0,.24,1.35,.7,.09)],hive=[('5-251426-A-30',.55,.12,1.05,.7,.09),('3-104761-A-7',.3,.3,1.2,.4,.1)]).items():add('draw_'+k,mix(cut('a:swoosh0',0,.2,1.4,.35,snap=False,fi=.004),*[cut(n,t,d,r,g,at=a) for n,t,d,r,g,a in l],peak=.7))
add('click',mix(cut('4-204612-A-31',.25,.06,.9,.8)));add('hover',mix(cut('4-195305-A-31',1.05,.04,1.3,.5),peak=.4));add('card',mix(cut('a:swoosh1',0,.35,1.2,.8,snap=False)));add('take',mix(cut('a:pick0',0,.8,1.,1.)))
T=lambda n,a,d,g=.8:cut('trumpet:'+n,.02,d,1.,g,at=a,fo=.35);B=lambda n,a,d,g=.6:cut('brass_section:'+n,.02,d,1.,g,at=a,fo=.4);K=lambda n,a,g=.8:cut('timpani:'+n,.0,.9,1.,g,at=a,fo=.7)
add('go',mix(K('F2',0),T('F4',0,.16),T('Bb4',.15,.16),T('D5',.3,.55),B('Bb3',.3,.6),K('Bb2',.3),peak=.8))
add('clear',mix(T('Bb4',0,.13),T('Bb4',.13,.13),T('Bb4',.26,.13),T('F5',.39,.34),T('D5',.72,.14),T('F5',.86,.9),B('Bb3',.39,.4),B('F4',.86,.95),B('Bb3',.86,.95),K('Bb2',.39),K('F2',.72,.6),K('Bb2',.86),peak=.8))
add('win',mix(T('F4',0,.2),T('Bb4',.2,.2),T('D5',.4,.2),T('F5',.6,.5),T('D5',1.1,.2),T('F5',1.3,.2),T('Bb5',1.5,1.5),B('Bb3',.6,.5),B('D4',.6,.5),B('Eb4',1.1,.4),B('Bb3',1.5,1.5),B('F4',1.5,1.5),K('Bb2',0),K('Bb2',.6),K('F2',1.1),K('Bb2',1.5),K('Bb2',1.7,.6),peak=.8))
add('lose',mix(T('Bb4',0,.34,.7),T('A4',.36,.34,.7),T('Ab4',.72,.34,.7),T('G4',1.08,1.0,.7),B('Eb3',1.08,1.,.4),K('Eb2',1.08,.7),peak=.7))
add('boss',mix(K('Bb2',0),K('Bb2',.18,.6),K('Bb2',.36),B('Bb2',.36,1.,.8),B('F3',.36,1.,.7),B('Db4',.36,1.,.6),K('F2',.9,.7),peak=.85))
add('horn',mix(B('Bb2',0,.8,.8),B('F3',.0,.8,.6),T('Bb3',.0,.7,.5),peak=.8))
for k,f in (('l_bees','l_bees'),('l_fire','l_fire'),('l_wind','l_wind')):S[k]=[src('b:'+f).copy()*.9]
idx={};blob=b''
def rms(x):w=SR//20;return max(np.sqrt((x[i:i+w]**2).mean()) for i in range(0,max(1,len(x)-w//2),w//2))
for k,V in S.items():
    idx[k]=[]
    for x in V:
        r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(SR),'-i','pipe:0','-c:a','libmp3lame','-b:a','72k' if k[0]!='l' else '56k','-f','mp3','pipe:1'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout;idx[k].append([len(blob),len(r)]);blob+=r
        e=np.abs(x);at=int(np.argmax(e>.3*e.max()))/SR*1000
        if '-v' in sys.argv:print(f'{k:12s} {len(x)/SR:.2f}s rms {rms(x):.2f} attack {at:.1f}ms')
h=json.dumps(idx,separators=(',',':')).encode();open(OUT,'wb').write(struct.pack('<I',len(h))+h+blob);print(len(S),'sounds',sum(map(len,S.values())),'takes',len(blob)//1024,'KB')
