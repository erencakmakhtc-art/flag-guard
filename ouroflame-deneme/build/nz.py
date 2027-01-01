import numpy as np
from scipy.ndimage import gaussian_filter as G, zoom
def vn(N,f,seed):  # value-gradient noise, f cells across
    r=np.random.RandomState(seed);f=int(f);a=r.rand(f+4,f+4)*2*np.pi;gx,gy=np.cos(a),np.sin(a)
    t=np.linspace(0,f,N,endpoint=False).astype(np.float32);X,Y=np.meshgrid(t,t);return pn(X,Y,seed)
_p={}
def pn(X,Y,seed):
    if seed not in _p:
        r=np.random.RandomState(seed);a=r.rand(256,256)*2*np.pi;_p[seed]=(np.cos(a).astype(np.float32),np.sin(a).astype(np.float32))
    gx,gy=_p[seed];xi=np.floor(X).astype(np.int32);yi=np.floor(Y).astype(np.int32);fx=X-xi;fy=Y-yi
    u=fx*fx*fx*(fx*(fx*6-15)+10);v=fy*fy*fy*(fy*(fy*6-15)+10)
    def d(i,j):
        a=(yi+j)&255;b=(xi+i)&255;return gx[a,b]*(fx-i)+gy[a,b]*(fy-j)
    return ((d(0,0)*(1-u)+d(1,0)*u)*(1-v)+(d(0,1)*(1-u)+d(1,1)*u)*v)*1.5
def fbm(X,Y,seed,o=6,g=.5,l=2.03):
    s=0;a=1;t=0
    for i in range(o): s=s+a*pn(X,Y,seed+i);t+=a;a*=g;X=X*l+13.7;Y=Y*l+7.3
    return s/t
def ridge(X,Y,seed,o=7,g=.5,l=2.07):
    s=0;a=1;t=0;w=1
    for i in range(o):
        n=1-np.abs(pn(X,Y,seed+i))*1.35;n=np.clip(n,0,1)**2*w;w=np.clip(n*1.8,0,1);s=s+a*n;t+=a;a*=g;X=X*l+5.1;Y=Y*l+3.9
    return s/t
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
