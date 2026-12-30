from lib import *
rng=np.random.default_rng(7)
def seg(n,a,b,fi=.01,fo=.03):
    x=load(n)[int(a*SR):int(b*SR)].copy(); return fade(x,fi,fo)
def fade(x,fi=.005,fo=.03):
    x=np.array(x,float); a,b=int(fi*SR),int(fo*SR)
    sh=(slice(None),)+(None,)*(x.ndim-1)
    if a: x[:a]*=(np.sin(np.linspace(0,np.pi/2,a))**2)[sh]
    if b: x[-b:]*=(np.cos(np.linspace(0,np.pi/2,b))**2)[sh]
    return x
def speed(x,r0,r1=None,curve=1):
    """play faster or slower; r0 to r1 over the sound"""
    if r1 is None or r1==r0:
        n=int(len(x)/r0); pos=np.arange(n)*r0
    else:
        n=int(len(x)/((r0+r1)/2)*1.05); t=np.linspace(0,1,n)**curve; pos=np.cumsum(r0+(r1-r0)*t); pos=pos[pos<len(x)-1]
    if max(r0,r1 or 0)>1.02: x=lp(x,SR*.45/max(r0,r1 or 0))
    i=pos.astype(int); f=pos-i; X=np.pad(x,(1,3)); i+=1
    a,b,c,d=X[i-1],X[i],X[i+1],X[i+2]
    return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
def lp(x,f,o=2): return S.sosfiltfilt(S.butter(o,min(f,SR*.49),'low',fs=SR,output='sos'),x,axis=0)
def hp(x,f,o=2): return S.sosfiltfilt(S.butter(o,f,'high',fs=SR,output='sos'),x,axis=0)
def norm(x,r=-18):
    m=x if x.ndim==1 else x.mean(1); w=int(.05*SR); 
    e=np.sqrt(np.convolve(m**2,np.ones(w)/w,'same')); return x*10**(r/20)/(np.percentile(e,95)+1e-9)
CF=[42,85,177,354,707,1414,2828,5657,11314]
def match(x,target,amt=1,lim=14):
    """bend the long-time spectrum towards target (dB per octave band)"""
    b,_=prof(x); t=np.array(target,float); g=(t-10*np.log10(np.sum(10**(t/10))))-np.array(b); g=np.clip(g*amt,-lim,lim)
    n=len(x); f=np.fft.rfftfreq(n,1/SR); G=np.interp(np.log(np.maximum(f,20)),np.log(CF),g)
    X=np.fft.rfft(x,axis=0); X*= (10**(G/20)) if x.ndim==1 else (10**(G/20))[:,None]
    X[f<28]=0; return np.fft.irfft(X,n,axis=0)
def env(n,pts):
    t,v=zip(*pts); return np.interp(np.arange(n)/SR,t,v)
def mix(n,*ls):
    """n seconds; layers (x,start s,gain dB[,pan])"""
    o=np.zeros(int(n*SR))
    for x,s,g in ls:
        i=int(s*SR); m=min(len(x),len(o)-i); 
        if m>0:o[i:i+m]+=x[:m]*10**(g/20)
    return o
def sat(x,d=1.5): return np.tanh(x*d)/np.tanh(d)
def room(x,sec=.8,wet=.12,dark=3500,pre=.012):
    """a short outdoor tail"""
    n=int(sec*SR); r=np.random.default_rng(3).standard_normal(n)*np.exp(-np.linspace(0,6.5,n)); r=lp(r,dark); r/=np.sqrt((r**2).sum())
    y=np.concatenate([x,np.zeros(n)]); w=S.fftconvolve(x,r)[:len(y)]; w=np.pad(w,(int(pre*SR),0))[:len(y)]; return y+wet*w
def lim(x,pk=-1.5,drive=0):
    x=x*10**(drive/20); c=10**(pk/20); a=abs(x) if x.ndim==1 else abs(x).max(1); w=int(.004*SR)
    from scipy.ndimage import maximum_filter1d,uniform_filter1d
    p=maximum_filter1d(a,2*w+1); g=np.minimum(1,c/np.maximum(p,1e-9)); g=uniform_filter1d(g,w); return x*(g if x.ndim==1 else g[:,None])
def trim(x,th=-50,tail=.03):
    a=abs(x) if x.ndim==1 else abs(x).max(1); k=np.nonzero(a>a.max()*10**(th/20))[0]; return x[max(0,k[0]-int(.002*SR)):k[-1]+int(tail*SR)]
def fin(x,pk=-1.5,loud=None,fi=.002,fo=.06):
    x=trim(x); x=fade(x,fi,min(fo,len(x)/SR*.4)); 
    if loud is not None: x=norm(x,loud)
    else: x=x/abs(x).max()*10**(pk/20)
    return lim(x,pk)
def flutter(n,src='5-213802',lo=5,hi=28,depth=1.,off=0):
    """the flicker of a real fire, as a gain curve"""
    x=load(src); x=np.roll(x,-int(off*SR)); e=np.sqrt(S.sosfiltfilt(S.butter(2,hi,'low',fs=SR,output='sos'),lp(hp(x,40),260)**2).clip(1e-9)); e/=e.mean(); e=np.tile(e,-(-n//len(e)))[:n]
    return np.clip(1+(e-1)*depth,.12,3)
def looped(x,n,xf):
    """n seconds that run into themselves"""
    N,X=int(n*SR),int(xf*SR); y=x[:N].copy(); t=np.linspace(0,np.pi/2,X); sh=(slice(None),)+(None,)*(x.ndim-1)
    y[:X]=x[:X]*np.sin(t)[sh]+x[N:N+X]*np.cos(t)[sh]; return y
def carpet(n,srcs,sec=1.6,seed=1):
    """a long bed from overlapping pieces of recordings, no piece twice in a row"""
    r=np.random.default_rng(seed); N=int(n*SR); W=int(sec*SR); H=W//2; o=np.zeros(N+W); win=np.sin(np.linspace(0,np.pi,W)); k=0;last=-1
    xs=[norm(s,-20) for s in srcs]
    for i in range(0,N,H):
        j=r.integers(len(xs)); 
        if len(xs)>1 and j==last:j=(j+1)%len(xs)
        last=j; x=xs[j]; a=r.integers(0,max(1,len(x)-W)); p=x[a:a+W]; o[i:i+len(p)]+=p*win[:len(p)]
    return o[:N]
def save(x,name,out,kb=80):
    ch=1 if x.ndim==1 else 2
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-',f'{out}/{name}.wav'],input=x.astype(np.float32).tobytes(),check=True)
