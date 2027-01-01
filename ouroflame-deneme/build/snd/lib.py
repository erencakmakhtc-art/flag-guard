import numpy as np, subprocess, scipy.signal as S
SR=44100
E='/home/claude/karolpiczak/esc-50/audio/'; L='/home/claude/robj1925/free-sfx-library/sounds/lavender-cc0-sounds/'
import glob
def load(f,mono=True):
    p=f
    if not f.startswith('/'):
        g=glob.glob(E+glob.escape(f)+'*.wav') or glob.glob(L+glob.escape(f)+'*'); assert g,f; p=g[0]
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1' if mono else '2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(b,np.float32).astype(float)
    return x if mono else x.reshape(-1,2)
def db(v): return 20*np.log10(np.maximum(v,1e-9))
BANDS=[(30,60),(60,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,16000)]
def prof(x):
    if x.ndim>1:x=x.mean(1)
    f,p=S.welch(x,SR,nperseg=min(8192,len(x)))
    tot=p.sum()+1e-20
    b=[10*np.log10(p[(f>=a)&(f<c)].sum()/tot+1e-9) for a,c in BANDS]
    cen=(f*p).sum()/tot
    return b,cen
def info(n,x):
    b,c=prof(x); m=x if x.ndim==1 else x.mean(1)
    r=np.sqrt((m**2).mean()); pk=abs(x).max()
    w=int(.03*SR); k=len(m)//w; e=np.sqrt((m[:k*w].reshape(k,w)**2).mean(1)+1e-12)
    mod=e.std()/e.mean()
    on=np.argmax(abs(m)>.05*abs(m).max())/SR; pkt=np.argmax(abs(m))/SR
    print(f"{n[-34:]:34s} {len(m)/SR:5.2f}s rms{db(r):6.1f} pk{db(pk):6.1f} cr{db(pk)-db(r):5.1f} mod{mod:5.2f} on{on:5.2f} pk@{pkt:5.2f} cen{c:6.0f} | "+' '.join(f"{v:4.0f}" for v in b))
