# Every sound of the game is computed here from noise, sines and struck-metal modes: no recordings, no outside service, nothing to license.
# python3 sounds.py -> ../sfx/*.m4a (needs numpy, scipy and ffmpeg)
import numpy as np,os,subprocess,sys,tempfile
from scipy.signal import butter,sosfilt,lfilter
SR=44100;here=os.path.dirname(os.path.abspath(__file__));OUT=here+'/../sfx/';os.makedirs(OUT,exist_ok=True);R=np.random.default_rng(7);only=sys.argv[1:]
T=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:R.normal(0,1,int(d*SR))
def bp(x,lo,hi,o=2):
    if lo and hi:s=butter(o,[lo,min(hi,SR*.49)],'band',fs=SR,output='sos')
    elif lo:s=butter(o,lo,'high',fs=SR,output='sos')
    else:s=butter(o,min(hi,SR*.49),'low',fs=SR,output='sos')
    return sosfilt(s,x)
ex=lambda t,k:np.exp(-t/k)
def at(y,x,t,g=1.):
    i=int(t*SR);n=min(len(x),len(y)-i)
    if n>0:y[i:i+n]+=x[:n]*g
def sweep(t,f0,f1,k):return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t/k))/SR)
def modes(d,L,g=1.):# struck metal, wood, glass: (frequency, seconds, level)
    t=T(d);y=np.zeros(len(t))
    for f,k,a in L:y+=a*np.sin(2*np.pi*f*(1+R.uniform(-.006,.006))*t+R.uniform(0,6))*ex(t,k)
    return y*g
def save(name,x,peak=.92,rate='72k',st=None,fade=.02):
    if only and not any(name.startswith(o) for o in only):return
    x=np.asarray(x,float);n=int(fade*SR)
    if n:x[...,-n:]*=np.linspace(1,0,n)**1.5
    x=x/np.abs(x).max()*peak;w=(np.clip(x.T if x.ndim>1 else x,-1,1)*32767).astype('<i2');ch=2 if x.ndim>1 else 1
    p=subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac',str(ch),'-i','-','-c:a','aac','-b:a',rate,'-movflags','+faststart',OUT+name+'.m4a'],input=w.tobytes());assert p.returncode==0
def tail(d,k,g,bright=1.):# air and mountains: low parts ring longer than high ones
    t=T(d);y=np.zeros(len(t))
    for lo,hi,kk,a in((60,220,1.25,1.),(220,700,.9,.8),(700,2200,.55,.42*bright),(2200,6500,.26,.20*bright)):y+=a*bp(nz(d),lo,hi)*ex(t,k*kk)
    return y*g*(1-ex(t,.012))
def echo(y,L,lp):
    o=y.copy()
    for dt,g in L:at(o,bp(y,None,lp),dt,g)
    return o
def shot(d,crack,body,thump,boom,k,drive,mech,tl,tk,bright):
    t=T(d);y=np.zeros(len(t));n=len(t)
    td=.0016*k;f=np.where(t<td*7,(1-t/td)*np.exp(-1.6*t/td),0.);y+=f*2.6*crack                                    # the blast itself
    y+=bp(nz(d),1800,11000)*ex(t,.0045*k)*1.5*crack+bp(nz(d),4000,None)*ex(t,.0016)*1.1*crack                    # crack
    for lo,hi,kk,a in((180,520,.075,1.3),(520,1400,.050,1.1),(1400,3600,.030,.8)):y+=bp(nz(d),lo,hi)*ex(t,kk*k)*a*body
    y+=sweep(t,thump[0],thump[1],.022*k)*ex(t,.060*k)*boom*1.5+sweep(t,thump[0]*.6,thump[1]*.8,.05)*ex(t,.13*k)*boom*.55
    y=np.tanh(y*drive)/np.tanh(drive)
    for tm,g in mech:at(y,bp(modes(.06,[(R.uniform(1900,2300),.010,1),(R.uniform(3200,3700),.008,.8),(R.uniform(5200,6100),.005,.6)])+nz(.06)*ex(T(.06),.003)*.7,900,None),tm,g)
    y+=tail(d,tk,tl,bright);return bp(echo(y,[(.067,.10),(.118,.075),(.19,.06),(.31,.05)],1500),35,None)
def far(d,lp,thump,k,tk,g):
    t=T(d);y=bp(nz(d),120,lp)*ex(t,.05*k)*1.4+sweep(t,thump,45,.03)*ex(t,.09*k)*1.1;y=np.tanh(y*1.6);y+=tail(d,tk,g,.5);return bp(echo(y,[(.09,.35),(.17,.28),(.29,.22),(.46,.15),(.70,.09)],lp*.7),40,lp*1.6)
G={'rifle':(3,.62,1.0,1.0,(175,58),1.0,1.0,2.1,[(.038,.16),(.062,.11)],.17,.20,1.),'smg':(3,.42,1.05,.85,(210,82),.62,.72,1.9,[(.026,.20),(.044,.13)],.10,.13,1.15),'shotgun':(2,1.05,.95,1.35,(130,42),1.55,1.65,2.6,[],.30,.34,.8),'sniper':(2,1.35,1.35,1.1,(150,44),1.45,1.45,2.7,[],.36,.46,1.05),'pistol':(3,.45,1.15,.9,(230,88),.75,.8,2.0,[(.030,.20),(.052,.14)],.12,.15,1.1)}
for g,(n,d,*a) in G.items():
    for i in range(n):save(f's_{g}{i}',shot(d,*a),rate='96k')
for i in range(3):save(f'far{i}',far(1.0,1500+i*200,120-10*i,1.,.30,.30))
for i in range(2):save(f'farbig{i}',far(1.5,1100+i*150,95-8*i,1.6,.48,.42))
# ---- hands on the gun
def click(f=1.,d=.09,g=1.,lo=500):return bp(modes(d,[(1450*f,.012,1),(2350*f,.010,.8),(3900*f,.006,.7),(6100*f,.004,.4)])*g+nz(d)*ex(T(d),.0028)*.9*g,lo,None)
def slide(d,f=1.,g=.5):t=T(d);return bp(nz(d),900*f,5200*f)*np.sin(np.pi*np.clip(t/d,0,1))**1.4*g
def seq(d,L):
    y=np.zeros(int(d*SR))
    for x,t,g in L:at(y,x,t,g)
    return y
thud=lambda f=1.,d=.12:bp(nz(d)*ex(T(d),.014)*.8,120,900)+sweep(T(d),190*f,80*f,.02)*ex(T(d),.03)
save('magout',seq(.42,[(click(.9),0,.8),(slide(.13,.9),.02,.8),(click(.7),.15,.35),(thud(1.1),.16,.3)]),.8)
save('magin',seq(.42,[(slide(.09,.8),0,.6),(thud(1.2),.085,1.),(click(1.),.09,1.),(click(1.35),.125,.45)]),.9)
save('rack',seq(.45,[(click(1.1),0,.6),(slide(.10,1.1),.01,.9),(click(.85),.11,.7),(slide(.05,1.3),.15,.7),(click(1.),.195,1.),(thud(1.5),.195,.5)]),.9)
save('bolt',seq(.62,[(click(1.2),0,.7),(slide(.12,.9),.05,.8),(click(.8),.17,.7),(slide(.11,1.),.27,.8),(click(.95),.37,.9),(click(1.25),.45,.8),(thud(1.3),.45,.4)]),.88)
save('pump',seq(.5,[(slide(.09,.7),0,1.),(click(.7),.085,1.),(thud(1.),.085,.8),(slide(.08,.8),.19,1.),(click(.85),.265,1.1),(thud(1.3),.265,.9)]),.92)
for i in range(2):save(f'shell{i}',seq(.26,[(click(1.3+.1*i,.07),0,.5),(slide(.06,1.),.02,.6),(click(.9+.06*i),.085,.9),(thud(1.4),.085,.4)]),.75)
save('draw',seq(.36,[(slide(.16,.45,.8),0,.8),(click(1.2,.07),.13,.5),(click(.9,.08),.20,.6)]),.7)
save('dry',seq(.12,[(click(1.5,.08),0,1.)]),.6)
save('pin',seq(.34,[(click(1.8,.08),0,.7),(slide(.05,1.6),.03,.5),(modes(.25,[(4200,.07,1),(6350,.05,.6),(8100,.03,.4)]),.06,.5)]),.65)
save('toss',bp(nz(.30),350,2600)*np.sin(np.pi*T(.30)/.30)**2,.5)
for i in range(3):save(f'case{i}',seq(.42,[(modes(.3,[(5200+300*i,.05,1),(7900+200*i,.04,.7),(10400,.03,.5),(3300,.03,.3)]),0,1.),(modes(.2,[(5400+300*i,.03,1),(8200,.025,.7)]),.11+.02*i,.5),(modes(.12,[(5600+300*i,.02,1)]),.18+.03*i,.3)]),.5)
# ---- what the bullets meet
def hit(d,L,noise,k,lo,hi):return modes(d,L)+bp(nz(d),lo,hi)*ex(T(d),k)*noise
for i in range(3):
    save(f'i_stone{i}',seq(.34,[(hit(.2,[(1700+200*i,.010,.5),(2900,.007,.4)],1.5,.014,700,7000),0,1.),(bp(nz(.3),1200,6000)*ex(T(.3),.06)*(R.random(int(.3*SR))<.05),.02,2.2),(thud(1.2),0,.5)]),.8)
    save(f'i_dirt{i}',seq(.30,[(bp(nz(.25),120,1100+150*i)*ex(T(.25),.030),0,1.4),(bp(nz(.28),1500,5000)*ex(T(.28),.05)*(R.random(int(.28*SR))<.03),.02,1.6)]),.8)
for i in range(2):
    save(f'i_wood{i}',hit(.24,[(310+40*i,.035,1),(640+50*i,.025,.7),(1180,.014,.5)],1.2,.010,500,4500),.8)
    save(f'i_metal{i}',hit(.55,[(1240+160*i,.16,1),(2310+100*i,.13,.8),(3720,.09,.7),(5480,.06,.5),(7900,.03,.3)],1.0,.006,1500,None),.7)
    save(f'i_glass{i}',hit(.5,[(2900+300*i,.12,1),(4700,.10,.9),(6900+200*i,.07,.7),(9400,.05,.5)],.8,.006,2500,None),.6)
    save(f'i_water{i}',seq(.45,[(bp(nz(.4),300,2400)*ex(T(.4),.07)*(1-ex(T(.4),.008)),0,1.),(sweep(T(.12),420+80*i,980,.05)*ex(T(.12),.03),.05,.4)]),.6)
    save(f'body{i}',seq(.22,[(bp(nz(.2),90,700)*ex(T(.2),.022),0,1.5),(sweep(T(.2),170-20*i,70,.02)*ex(T(.2),.035),0,1.),(bp(nz(.1),1800,5200)*ex(T(.1),.005),0,.5)]),.85)
for i in range(3):# a bullet that goes by: a short crack and a falling hiss
    t=T(.34);c=.10+.02*i;env=np.exp(-((t-c)/.035)**2)+.35*np.exp(-np.clip(t-c,0,None)/.06)*(t>c);f=2600-700*np.tanh((t-c)/.03);y=np.sin(2*np.pi*np.cumsum(f)/SR)*.20*env+bp(nz(.34),1600,7500)*env*.8;at(y,bp(nz(.02),2500,None)*ex(T(.02),.002),c-.006,1.2);save(f'whiz{i}',y,.75)
# ---- what the player must know
save('hitm',seq(.10,[(modes(.09,[(1850,.012,1),(2780,.010,.7),(5200,.005,.4)]),0,1.),(bp(nz(.03),2500,None)*ex(T(.03),.002),0,.6)]),.7)
save('headm',seq(.38,[(modes(.36,[(2640,.09,1),(3960,.07,.7),(5290,.05,.5),(7920,.03,.3)]),0,1.),(bp(nz(.04),2500,None)*ex(T(.04),.003),0,1.),(thud(1.6),0,.5)]),.75)
save('killm',seq(.34,[(thud(1.),0,.9),(modes(.3,[(740,.07,1),(1110,.06,.6),(1480,.04,.3)]),.0,.55),(modes(.26,[(988,.09,1),(1482,.07,.6),(1976,.04,.3)]),.075,.7)]),.8)
save('hurt',seq(.34,[(bp(nz(.3),70,420)*ex(T(.3),.035),0,1.8),(sweep(T(.3),120,46,.03)*ex(T(.3),.07),0,1.3)]),.9)
save('heart',seq(.62,[(sweep(T(.2),82,46,.03)*ex(T(.2),.05),0,1.),(sweep(T(.2),70,42,.03)*ex(T(.2),.05),.21,.7)]),.8)
# ---- feet
def step(k,i):
    d=.22;t=T(d);h=bp(nz(d),60,260)*ex(t,.018)*1.2+sweep(t,120,60,.015)*ex(t,.02)*.5
    if k=='dirt':y=h+bp(nz(d),700,3800)*np.exp(-((t-.03)/.026)**2)*.55*(.4+R.random(len(t)))
    elif k=='stone':y=h*.8+bp(nz(d),1100,5200)*ex(t,.009)*.9+modes(d,[(900+60*i,.012,.25)])
    elif k=='snow':y=h*.7+bp(nz(d),900,4200)*np.exp(-((t-.05)/.035)**2)*.6*(R.random(len(t))<.35)*1.6
    else:y=bp(nz(d),250,1900)*np.exp(-((t-.05)/.04)**2)*1.1+sweep(t,300,700,.05)*np.exp(-((t-.09)/.03)**2)*.16
    return y
for k,n in(('dirt',4),('stone',4),('snow',3),('water',3)):
    for i in range(n):save(f'st_{k}{i}',step(k,i),.7,'56k')
save('jump',seq(.24,[(bp(nz(.2),250,1700)*np.sin(np.pi*T(.2)/.2)**2,0,.7),(step('dirt',0),0,.6)]),.5)
save('land',seq(.32,[(thud(.8,.2),0,1.2),(step('dirt',1),0,.9),(click(.6,.08),.03,.15)]),.8)
save('slide',bp(nz(.62),300,3200)*np.sin(np.pi*np.clip(T(.62)/.62,0,1))**.7*(.75+.25*np.sin(T(.62)*190)),.6)
save('fall',seq(.5,[(thud(.7,.25),0,1.2),(bp(nz(.3),150,1200)*ex(T(.3),.05),.02,.8),(click(.7,.1),.09,.35),(click(.9,.1),.17,.25),(thud(.9,.2),.15,.6)]),.85)
# ---- bombs
for i in range(2):save(f'clink{i}',hit(.3,[(1520+200*i,.05,1),(2660,.04,.7),(4300,.02,.5)],.7,.004,1200,None)+np.pad(thud(1.5),(0,int(.3*SR)-len(thud(1.5)))) *.4,.7)
def boom(d,lp,k):
    t=T(d);y=bp(nz(d),30,lp)*ex(t,.11*k)*1.7+sweep(t,95,28,.09)*ex(t,.30*k)*1.6+bp(nz(d),1200,9000)*ex(t,.012)*1.4;y=np.tanh(y*2.2);y+=tail(d,.62*k,.34,.8);deb=bp(nz(d),900,5200)*(R.random(len(t))<.012)*np.exp(-((t-.5)/.32)**2)*2.2;return bp(echo(y+deb,[(.12,.2),(.21,.16),(.37,.12),(.6,.08)],900),26,None)
for i in range(2):save(f'boom{i}',boom(2.0,2600+400*i,1.),.97,'96k')
save('boomfar',bp(boom(2.2,900,1.2),30,900),.9)
# ---- dragon: a throat of rough saw waves and breath, wings of slow air, fire
def roar(d,f0,seed):
    r=np.random.default_rng(seed);t=T(d);u=t/d;f=f0*(1+.55*np.sin(np.pi*np.clip(u*1.35,0,1))-.35*u)*(1+.035*np.interp(t,np.linspace(0,d,int(d*38)),r.normal(0,1,int(d*38))));y=np.zeros(len(t))
    for m,g in((1,1.),(1.007,.8),(.5,.9),(1.503,.45),(2.01,.35)):p=np.cumsum(f*m)/SR;y+=g*(2*(p%1)-1)
    am=.55+.45*np.sin(2*np.pi*np.cumsum(27+9*np.sin(u*9))/SR);y=y*am*.5+bp(r.normal(0,1,len(t)),300,2600)*.75*(.5+.5*am);e=np.clip(u/.10,0,1)*np.clip((1-u)/.42,0,1)**1.3
    v=sum(bp(y,c*(1-w),c*(1+w))*g for c,w,g in((190,.45,1.5),(480,.35,1.2),(1050,.28,.8),(2300,.3,.45)));y=np.tanh(v*e*1.5);return bp(echo(y,[(.11,.3),(.23,.22),(.41,.16),(.68,.1)],1200),40,None)
save('roar0',np.pad(roar(2.3,74,1),(0,int(.8*SR))),.95,'96k');save('roar1',np.pad(roar(1.6,92,2),(0,int(.6*SR))),.9)
t=T(.7);save('flap',bp(nz(.7),40,420)*np.sin(np.pi*np.clip(t/.55,0,1))**2.2+bp(nz(.7),420,1500)*np.sin(np.pi*np.clip(t/.45,0,1))**3*.3,.85)
def loop(x,n):# the end runs into the beginning
    k=len(x)-n;y=x[:n].copy();w=np.linspace(0,1,k);y[:k]=x[:k]*np.sqrt(w)+x[n:]*np.sqrt(1-w);return y
d=3.;t=T(d+.5);fl=bp(nz(d+.5),50,500)*(1+.35*bp(nz(d+.5),None,9)*30)+bp(nz(d+.5),500,2600)*.35+bp(nz(d+.5),1500,8000)*(R.random(len(t))<.004)*5;save('fire',loop(fl,int(d*SR)),.8,fade=0)
# ---- motorbikes and the dragon under the saddle
def ring(n,x,i,y,g=1.):# lays a piece on a loop that closes on itself
    k=(int(i)+np.arange(len(x)))%n;np.add.at(y,k,x*g)
def engine():# a big twin: two strokes a turn, unevenly apart; 24 turns in two seconds exactly
    n=2*SR;y=np.zeros(n);t=T(.16)
    for c in range(24):
        for q,g in((0.,1.),(.415,.86)):
            j=R.uniform(.92,1.06)*g;p=(sweep(t,128,72,.018)*ex(t,.030)*1.25+sweep(t,236,150,.012)*ex(t,.017)*.7+bp(nz(.16),300,2600)*ex(t,.0085)*.55+bp(nz(.16),90,420)*ex(t,.022)*1.0)
            ring(n,p,(c+q)/24*n,y,j);ring(n,click(1.5,.03),(c+q+.2)/24*n,y,.035)
    y=np.tile(y,3);y=np.tanh(y*1.5);y=bp(y,38,4800)[n:2*n];return np.concatenate([y,y[:int(.6*SR)]])
save('engine',engine(),.85,'96k',fade=0)
def looped(f,d=2.,x=.5):
    n=int(d*SR);k=int(x*SR);y=f(d+x);e=np.linspace(0,1,k);y[:k]=y[:k]*np.sqrt(e)+y[n:n+k]*np.sqrt(1-e);y=y[:n];return np.concatenate([y,y[:int(.6*SR)]])
def blow(d):t=T(d);w=1+.25*np.interp(t,np.arange(0,d+.05,.05),R.normal(0,1,len(np.arange(0,d+.05,.05))));return (bp(nz(d),90,620)*1.4+bp(nz(d),620,2600)*.6+bp(nz(d),2600,7000)*.16)*w
save('breath',looped(blow),.8,'72k',fade=0)
def nitro():t=T(1.1);return bp(nz(1.1),300,5200)*np.clip(t/.05,0,1)*ex(t,.42)+sweep(t,90,240,.5)*ex(t,.4)*.35+seq(1.1,[(thud(.8),0,.9)])
save('nitro',nitro(),.7)
def crash(i):t=T(.9);return modes(.9,[(R.uniform(330,420),.10,1),(R.uniform(760,900),.08,.8),(R.uniform(1500,1900),.05,.6),(R.uniform(2700,3300),.03,.5)],.55)+bp(nz(.9),200,5200)*ex(t,.045)*1.1+sweep(t,150,55,.03)*ex(t,.10)*1.2+seq(.9,[(click(.8,.08),.11+.02*i,.5),(click(1.1,.08),.23,.35),(click(.7,.08),.36,.2)])
for i in range(2):save(f'crash{i}',crash(i),.85)
def kick():# the engine catches: two coughs, then it runs up
    y=np.zeros(int(1.3*SR));t=T(.16);ts=[.06,.20]+[];x=.32
    while x<1.15:ts.append(x);x+=max(.021,.060-.05*np.sin(min(1,(x-.32)/.45)*np.pi/1.25))
    for j,q in enumerate(ts):at(y,sweep(t,150,78,.018)*ex(t,.030)*1.2+bp(nz(.16),200,2600)*ex(t,.010)*.8,q,(.75 if j<2 else 1.)*np.clip((1.22-q)/.35,0,1))
    at(y,click(.8,.08),.0,.5);return np.tanh(y*1.5)
save('kick',kick(),.75);save('spring',seq(.4,[(thud(.8,.16),0,1.),(bp(nz(.2),500,2600)*ex(T(.2),.03),.0,.4),(modes(.25,[(310,.05,1),(520,.04,.5)]),.03,.25)]),.7)
# ---- air of the island: wind, water, a few birds far off
d=16.;N=int(d*SR);n=int((d+2)*SR);slow=lambda f:np.interp(np.arange(n)/SR,np.arange(0,d+3,1/f),R.random(len(np.arange(0,d+3,1/f))));amb=[]
for c in range(2):
    w=bp(nz(d+2),120,520)*(.3+.9*slow(.45))+bp(nz(d+2),520,1500)*.35*(slow(.6)**2)+bp(nz(d+2),1500,5000)*.09*slow(1.3)
    amb.append(loop(w,N))
amb=np.array(amb)
for k in range(9):
    s=R.uniform(.5,d-1.2);f=R.uniform(2600,4200);p=R.uniform(.15,.85)
    for j in range(R.integers(2,5)):
        L=R.uniform(.05,.11);q=T(L);ch=np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(q/L*np.pi*R.choice([1,2]))))/SR)*np.sin(np.pi*q/L)**2*.10
        for c in range(2):at(amb[c],ch,s+j*.13,(p if c else 1-p))
save('air',amb,.7,'80k',fade=0)
# ---- signals and music. D minor, drums of skin and wood, low strings, a horn
def drum(f,k,g=1.,d=.9):t=T(d);return g*(sweep(t,f*2.1,f,.028)*ex(t,k)+bp(nz(d),200,1800)*ex(t,.018)*.55+modes(d,[(f*1.59,k*.5,.3),(f*2.14,k*.4,.2)]))
def saw(f,t,det=(0,)):
    y=0
    for c in det:p=f*2**(c/1200)*t+R.random();y=y+2*(p%1)-1
    return y/len(det)
def string(f,d,atk=.25,rel=.5,lp=900):t=T(d+rel);e=np.clip(t/atk,0,1)*np.clip((d+rel-t)/rel,0,1);return bp(saw(f,t,(-9,-3,4,10)),40,lp)*e
def pluck(f,d=.32,lp=1500):t=T(d);return bp(saw(f,t,(-5,5)),60,lp)*ex(t,.085)*(1-ex(t,.004))
def horn(f,d,atk=.07):t=T(d+.35);e=np.clip(t/atk,0,1)*np.clip((d+.35-t)/.35,0,1);v=1+.004*np.sin(2*np.pi*5.2*t)*np.clip(t-.25,0,1);y=sum(a*np.sin(2*np.pi*f*h*np.cumsum(v)/SR) for h,a in((1,1),(2,.75),(3,.55),(4,.32),(5,.2),(6,.1)));return np.tanh(bp(y,80,1900)*e*1.2)
m=lambda n:440*2**((n-69)/12)
def song(d,f):
    L=np.zeros(int(d*SR)+SR*2);Rr=L.copy()
    def put(x,t,g=1.,p=.5):at(L,x,t,g*np.sqrt(1-p)*1.41);at(Rr,x,t,g*np.sqrt(p)*1.41)
    f(put);n=int(d*SR);y=np.array([L,Rr]);y[:,:len(L)-n]+=y[:,n:];return y[:,:n]
def hall(y,g=.22):
    o=y.copy()
    for c in range(2):
        for dt in(.043,.071,.109,.157,.211,.283,.367):k=int((dt+.007*c)*SR);o[1-c]+=np.roll(bp(y[c],150,2600),k)*g*np.exp(-dt*3.6)
    return o
B=60/92;BAR=B*4
def theme(put):
    prog=[(38,50,57,62),(38,50,57,65),(34,46,58,62),(36,48,55,64),(38,50,57,62),(41,53,57,60),(43,55,58,62),(33,45,57,61)]*2
    for b,(r,a,c,e) in enumerate(prog):
        t=b*BAR
        for nn,p,g in((r,.5,.75),(a,.35,.42),(c,.65,.36),(e,.55,.30)):put(string(m(nn),BAR*.98,.35,.6,700 if b<8 else 1000),t,g*.55,p)
        pat=[0,12,7,12,0,12,10,7] if b%4!=3 else [0,12,7,10,12,10,7,3]
        for i,q in enumerate(pat):put(pluck(m(r+12+q)),t+i*B/2,(.34 if i%2 else .46)*(1 if b>1 else .6),.3 if i%2 else .62)
        put(drum(58,.28),t,.95);put(drum(58,.24),t+B*2.5,.62)
        if b>=4:
            for q,g in((1.,.4),(1.75,.24),(3.,.42),(3.5,.28)):put(drum(96,.14),t+B*q,g,.62)
            for i in range(8):put(bp(nz(.05),5000,None)*ex(T(.05),.010),t+i*B/2,.10 if i%2 else .05,.7)
    mel=[(8,0,62,1.5),(8,1.5,65,.5),(8,2,69,2),(9,0,67,1),(9,1,65,1),(9,2,64,2),(10,0,65,1.5),(10,1.5,62,.5),(10,2,58,2),(11,0,60,1),(11,1,64,1),(11,2,67,2),(12,0,69,1.5),(12,1.5,72,.5),(12,2,74,2),(13,0,72,1),(13,1,69,1),(13,2,65,2),(14,0,67,1.5),(14,1.5,70,.5),(14,2,74,1.5),(14,3.5,72,.5),(15,0,73,2),(15,2,69,2)]
    for b,q,nn,L in mel:put(horn(m(nn-12),L*B*.92),b*BAR+q*B,.30,.45)
save('theme',hall(song(BAR*16,theme)),.86,'96k',fade=0)
def jing(L,d):
    def f(put):
        for x,t,g,p in L:put(x,t,g,p)
    y=hall(song(d,f));return y
save('go',jing([(drum(58,.3),0,.9,.5),(horn(m(50),.8),0,.6,.45),(horn(m(57),.8),0,.45,.6)],1.7),.85)
save('win',jing([(drum(58,.3),0,.9,.5),(drum(58,.3),.42,.8,.5),(drum(58,.4),.84,1.,.5)]+[(horn(m(n),L),t,.42,p) for n,t,L,p in((50,0,.36,.4),(57,0,.36,.6),(53,.42,.36,.4),(60,.42,.36,.6),(57,.84,1.9,.35),(62,.84,1.9,.5),(66,.84,1.9,.65),(50,.84,1.9,.5))],3.4),.88)
save('lose',jing([(drum(52,.4),0,.9,.5),(drum(52,.5),.9,.8,.5)]+[(horn(m(n),L,.12),t,.42,p) for n,t,L,p in((50,0,.8,.4),(57,0,.8,.6),(48,.9,.6,.4),(55,.9,.6,.6),(46,1.6,1.5,.4),(53,1.6,1.5,.6),(58,1.6,1.5,.5))],3.6),.85)
save('beep',modes(.16,[(880,.045,1),(1760,.03,.4)]),.5);save('lead',seq(.5,[(modes(.3,[(587,.09,1),(1174,.06,.4)]),0,.8),(modes(.4,[(880,.12,1),(1760,.08,.4)]),.11,1.)]),.5);save('lost',seq(.5,[(modes(.3,[(587,.09,1),(1174,.06,.4)]),0,.8),(modes(.4,[(440,.12,1),(880,.08,.4)]),.11,1.)]),.5)
save('ui',click(1.1,.07)*.6+modes(.07,[(620,.02,.5)]),.45);save('pickup',seq(.6,[(modes(.5,[(1174,.12,1),(2348,.08,.5)]),0,.6),(modes(.5,[(1480,.12,1),(2960,.08,.5)]),.07,.7),(modes(.5,[(1760,.16,1),(3520,.1,.5)]),.14,.9)]),.6)
save('ready',jing([(drum(70,.25),0,.6,.5),(horn(m(57),.25),0,.4,.4),(horn(m(62),.7),.24,.5,.6)],1.4),.75)
# the bases: a flag of ours goes up, one of ours is lost, one is being taken, and the tick of the hoist
save('capg',jing([(drum(72,.28),0,.8,.5),(horn(m(57),.20,.03),0,.4,.4),(horn(m(62),.20,.03),.16,.45,.5),(horn(m(69),.85,.04),.32,.5,.6),(horn(m(66),.85,.04),.32,.3,.4)],1.9),.82)
save('capb',jing([(drum(50,.4),0,.9,.5),(horn(m(57),.22,.04),0,.4,.5),(horn(m(51),.9,.06),.22,.5,.45)],1.7),.72)
save('alarm',jing([(horn(m(62),.14,.03),0,.4,.5),(horn(m(62),.14,.03),.24,.4,.5)],.9),.5)
save('tick',modes(.12,[(720,.030,1),(1440,.020,.4),(2300,.010,.25)])+click(.7,.12)*.25,.5)
print(len(os.listdir(OUT)),'files',sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB')
# ---- the catapult, blows on the ground, a gun that grows, giants
def whoosh(d,lo,hi,pk):t=T(d);return bp(nz(d),lo,hi)*np.exp(-((t-pk*d)/(.26*d))**2)
save('launch',seq(1.5,[(modes(.3,[(140,.06,1),(232,.045,.7),(410,.03,.5)]),0,.5),(click(.6,.1),.03,.6),(thud(.55,.3),.07,1.5),(modes(.5,[(92,.12,1),(151,.09,.7),(305,.05,.5)]),.07,.9),(whoosh(1.3,220,2600,.22),.05,1.0)]),.92)
def slam():t=T(1.3);return np.tanh(sweep(t,110,30,.07)*ex(t,.26)*1.7+bp(nz(1.3),40,900)*ex(t,.09)*1.6+bp(nz(1.3),900,4200)*ex(t,.02)*.7)+tail(1.3,.34,.25,.5)+bp(nz(1.3),500,3000)*(R.random(len(t))<.01)*np.exp(-((t-.3)/.2)**2)*1.6
save('slam',slam(),.95)
save('stomp',seq(.6,[(sweep(T(.6),88,34,.05)*ex(T(.6),.13),0,1.6),(bp(nz(.6),50,500)*ex(T(.6),.06),0,1.2)]),.9)
for i in range(2):save(f'burst{i}',np.tanh(boom(.9,2100+500*i,.42)*1.3),.9)
save('level',jing([(drum(84,.16),0,.5,.5)]+[(modes(.9,[(m(n),.22,1),(m(n)*2,.14,.5),(m(n)*3,.07,.25)]),t,.42,q) for n,t,q in((62,0,.3),(66,.07,.45),(69,.14,.6),(74,.21,.5))]+[(horn(m(62),.5,.03),.21,.3,.4),(horn(m(69),.5,.03),.21,.3,.6)],1.3),.8)
save('titan',seq(2.0,[(sweep(T(.7),40,190,.5)*np.clip(T(.7)/.6,0,1)**2,0,.8),(whoosh(.8,120,1800,.75),0,.9),(slam(),.55,1.2),(horn(m(38),.9,.03),.55,.6),(horn(m(45),.9,.03),.55,.5),(horn(m(50),.9,.03),.55,.4)]),.95)
save('boss',jing([(drum(46,.6),0,1.,.5),(drum(46,.5),.5,.9,.5),(drum(46,.7),1.,1.,.5),(horn(m(34),1.5,.10),0,.7,.4),(horn(m(41),1.5,.10),0,.5,.6),(horn(m(35),1.0,.05),1.,.6,.5),(horn(m(40),1.0,.05),1.,.45,.55)],2.8),.9)
save('small',seq(.6,[(whoosh(.6,150,1600,.25),0,1.),(sweep(T(.5),230,70,.16)*ex(T(.5),.14),0,.6)]),.6)
# ---- a mushroom that throws, the butt of the gun, shields, the chest, coins, rain
save('boing',seq(.7,[(np.sin(2*np.pi*np.cumsum(95+210*(1-ex(T(.6),.13))+22*np.sin(2*np.pi*17*T(.6))*ex(T(.6),.2))/SR)*ex(T(.6),.17),0,1.),(bp(nz(.2),300,2400)*ex(T(.2),.03),0,.5),(whoosh(.6,300,2400,.2),.03,.45)]),.8)
save('bash',seq(.5,[(whoosh(.3,300,3000,.35),0,.45),(sweep(T(.3),190,62,.03)*ex(T(.3),.06),.07,1.6),(modes(.3,[(410,.035,1),(980,.02,.5),(1750,.012,.3)]),.07,.7),(bp(nz(.2),300,4200)*ex(T(.2),.014),.07,.9)]),.92)
for i in range(2):save(f'clang{i}',modes(.6,[(540*(1+.05*i),.10,1),(1310*(1+.04*i),.13,.8),(2240,.09,.7),(3470,.06,.5),(5200,.03,.35)])+bp(nz(.6),1500,8000)*ex(T(.6),.008)*.9,.75)
save('shbreak',seq(.9,[(modes(.8,[(310,.14,1),(720,.12,.8),(1480,.09,.7),(2600,.06,.5)]),0,1.),(bp(nz(.5),300,5200)*ex(T(.5),.05),0,1.1),(modes(.4,[(900,.06,1),(2100,.05,.7)]),.16,.5),(modes(.4,[(760,.06,1),(1900,.05,.7)]),.29,.35),(thud(.4),0,1.)]),.9)
save('gift',jing([(drum(84,.16),0,.5,.5),(modes(.3,[(230,.05,1),(520,.03,.6)]),0,.5,.5)]+[(modes(1.1,[(m(n),.30,1),(m(n)*2,.16,.5),(m(n)*3,.08,.25)]),t,.42,q) for n,t,q in((57,.05,.3),(62,.12,.4),(66,.19,.5),(69,.26,.6),(74,.33,.7),(78,.40,.5))],1.6),.82)
for i in range(2):save(f'coin{i}',seq(.5,[(modes(.45,[(1975*(1+.06*i),.07,1),(3950,.05,.4)]),0,.7),(modes(.45,[(2637*(1+.06*i),.14,1),(5274,.07,.35)]),.065,1.)]),.5)
save('falls',seq(2.2,[(np.sin(2*np.pi*np.cumsum(np.interp(T(2.1),[0,2.1],[1500,420])*(1+.01*np.sin(2*np.pi*9*T(2.1))))/SR)*np.clip(T(2.1)/.5,0,1)*np.clip((2.1-T(2.1))/.1,0,1),0,.5),(whoosh(2.1,200,1500,.9),0,.8)]),.5)
save('rain',looped(lambda d:bp(nz(d),900,7500)*.5+bp(nz(d),200,900)*.28+bp(nz(d)*(R.random(int(d*SR))<.004),1200,6000)*5,5.,.5),.5,'64k')
