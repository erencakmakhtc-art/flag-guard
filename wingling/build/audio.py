import subprocess,numpy as np,os,sys
FM='dl/sfx/package/sounds';RP='/home/claude/flag-guard/assets/sfx';import glob
ix={os.path.basename(p)[:-5]:p for p in glob.glob(FM+'/*/*.flac')}
SR=44100
def load(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).copy()
def S(n): return load(ix[n]) if n in ix else load(f'{RP}/{n}.m4a')
def rs(x,k): # play k times faster
    t=np.arange(0,len(x)-1,k);i=t.astype(int);f=t-i;return (x[i]*(1-f)+x[i+1]*f).astype(np.float32)
def norm(x,p=.8): return x*(p/max(1e-6,np.abs(x).max()))
def trim(x,db=-50):
    a=np.abs(x);t=np.where(a>10**(db/20)*a.max())[0];return x[max(0,t[0]-60):t[-1]+800] if len(t) else x
def fade(x,o=.03,i=.002):
    x=x.copy();n=int(o*SR);m=int(i*SR);n=min(n,len(x));x[-n:]*=np.linspace(1,0,n);x[:m]*=np.linspace(0,1,m);return x
def out(n,x,br='56k'):
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a',br,f'dist/sfx/{n}.m4a'],input=np.asarray(x,np.float32).tobytes(),check=True)
def mix(*L):
    n=max(int(o*SR)+len(x) for x,g,o in L);r=np.zeros(n,np.float32)
    for x,g,o in L:o=int(o*SR);r[o:o+len(x)]+=norm(x,1)*g
    return norm(r)
def lp(x,fc,hp=False):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);h=1/(1+(f/fc)**4);X*= (1-h) if hp else h;return np.fft.irfft(X,len(x)).astype(np.float32)
def grains(srcs,dur,g=.35,seed=1,step=.09):
    # seamless bed woven from short windows of recorded sounds
    R=np.random.default_rng(seed);N=int(dur*SR);r=np.zeros(N,np.float32);G=int(g*SR);w=np.hanning(G)
    for t in np.arange(0,dur,step):
        s=srcs[R.integers(len(srcs))]
        if len(s)<=G+10:continue
        o=R.integers(0,len(s)-G);q=s[o:o+G];q=q/(np.sqrt((q**2).mean())+1e-4)*.1*w*R.uniform(.7,1)
        p=int((t+R.uniform(0,step))*SR);idx=(np.arange(G)+p)%N;r[idx]+=q.astype(np.float32)
    return r
def core(x,a=.25,b=.75): x=trim(x);return x[int(len(x)*a):int(len(x)*b)]
if __name__=='__main__':
    for i in range(4): out(f'flap{i}',fade(norm(lp(rs(S(f'swoosh{i}'),.62),2600),.75)))
    out('jump',fade(norm(trim(S('swish-soft')),.6)));out('land',fade(norm(trim(S('impact-light-soft')),.7)));out('bump',fade(norm(trim(S('impact-medium-soft')),.7)))
    out('boing',fade(norm(trim(S('move-spring')),.7)));out('gem',fade(norm(trim(S('tone-ding-high')),.6),.2));out('ring',fade(norm(trim(S('shimmer-short-sparkle')),.7),.2))
    out('feather',fade(norm(trim(S('notification-success-flourish'))),.3));out('level',fade(mix((trim(S('transform-grow')),.6,0),(trim(S('notification-success-fanfare')),1,.35)),.3))
    out('hatch',fade(mix((trim(S('sting-airy-long')),1,0),(trim(S('shimmer-long-sparkle')),.5,.15),(trim(S('celebration-confetti')),.35,0)),.5));out('solve',fade(norm(trim(S('notification-success-chime'))),.3))
    out('fail',fade(norm(trim(S('notification-failure-fall')),.6),.2));out('pop',fade(norm(trim(S('pop-large-bubble')))));out('chirp',fade(norm(trim(rs(S('pop-medium-bubble'),1.25)),.7)));out('chirp1',fade(norm(trim(rs(S('pop-small-bubble'),.9)),.7)))
    out('crack',fade(norm(trim(S('xshat0')))));out('crack1',fade(norm(trim(S('shatter1')))));out('ignite',fade(mix((trim(S('whoosh-medium-medium')),1,0),(lp(trim(S('boom-hit-soft')),500),.5,.02)),.2))
    out('beacon',fade(mix((trim(S('whoosh-slow-hard')),.7,0),(trim(S('cinematic-drum-big')),1,.25),(trim(S('shimmer-long-bright')),.4,.5)),.6))
    out('splash',fade(norm(trim(S('props-splash')))));out('spout',fade(norm(lp(trim(S('whoosh-slow-hard')),900,True)),.4));out('thunder',fade(norm(trim(S('cinematic-thunder-big'))),.6));out('slam',fade(norm(trim(S('cinematic-slam-massive')[:int(3*SR)])),.6))
    ro=rs(S('xcry1'),.42);r2=rs(S('charge0'),.45);out('roar',fade(mix((lp(ro,1500),1,0),(lp(r2,900),.7,.05),(trim(S('bass-rumble-medium')),.5,0)),.6))
    out('squawk',fade(norm(trim(rs(S('notification-failure-wobble'),1.5)),.7)));out('zap',fade(norm(trim(S('digital-interference'))[:int(.55*SR)],.6),.2));out('charge',fade(norm(trim(rs(S('riser-1s-soft'),1.1)),.5)))
    out('orb',fade(norm(trim(rs(S('zip-in-medium'),.8)),.6)));out('puff',fade(norm(trim(S('appear-poof')),.7)));out('click',fade(norm(trim(S('click-tap-soft')),.5)));out('open',fade(norm(trim(S('swipe-medium-soft')),.5)));out('sib',fade(mix((trim(rs(S('pop-small-bubble'),1.1)),1,0),(trim(rs(S('pop-small-bubble'),1.45)),1,.11)),.05))
    for i in range(4): out(f'step{i}',fade(norm(lp(trim(S(f'step{i}')),2400),.5)))
    # beds
    wh=[core(S(n)) for n in ['whoosh-slow-soft','whoosh-slow-medium','whoosh-slow-hard','reverse-whoosh-long-soft','reverse-whoosh-long-strong']]
    out('wind',norm(lp(grains(wh,7.6,.9,1,.12),1400),.7),'48k')
    pc=[trim(S(n)) for n in ['foley-paper-touch','foley-paper-slide','foley-plastic-touch','writing-wipe']];f=lp(grains(wh[2:3]+wh[4:],3.4,.30,3,.05),1900);c=lp(grains(pc,3.4,.10,4,.045),1100,True);out('fire',norm(f/np.abs(f).max()+.40*c/np.abs(c).max(),.75),'56k')
    n=11.0;sw=grains(wh[:2]+[core(S('props-splash'))],n,.8,5,.10);t=np.arange(len(sw))/SR;e=(.35+.65*np.maximum(0,np.sin(2*np.pi*t*2/n))**2)*(.75+.25*np.sin(2*np.pi*t*3/n+1));out('sea',norm(lp(sw*e,3200),.7),'48k')
    M='/tmp/tf/mp3'
    for k,f in [('day','The Forest Awakes'),('sky','Find You'),('isle','Lost Islands'),('home','Home'),('boss',"Cyaron's Gate")]:
        subprocess.Popen(['ffmpeg','-v','error','-y','-i',f'{M}/{f}.mp3','-vn','-map_metadata','-1','-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','44100','-c:a','aac','-b:a','80k','-movflags','+faststart',f'dist/music/{k}.m4a']).wait()
