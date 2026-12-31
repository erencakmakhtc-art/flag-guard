# The land round the arena is the world of "Absurd Arena: Dragons" itself: its height map and colours, seen from one spot in its lake
# and stored round that spot (angle x distance), so near and far shores are equally sharp.
# python3 backdrop.py -> ../data/bd.z (heights), ../data/bd.webp (top half colour, bottom half slope x, slope z, trees)
import numpy as np,zlib,os
from PIL import Image
here=os.path.dirname(os.path.abspath(__file__));D=here+'/../../ouroflame/data/'
CX,CZ,K,SQ=-120.,790.,.70,.80;R0,R1=86.,1560.;A,B=1024,64;W,H=3072,384;S=5120.
raw=np.frombuffer(zlib.decompress(open(D+'hgt.z','rb').read(),-15),np.uint8);N=1024;M=N*N
z=raw[:M].astype(np.int64)|raw[M:2*M].astype(np.int64)<<8;e=((z>>1)^-(z&1)).reshape(N,N);h=(np.cumsum(np.cumsum(e,0),1)&65535)/65535*1200-64
def samp(a,x,z):
    n=a.shape[0];u=np.clip((x+S/2)/S*n-.5,0,n-1.001);v=np.clip((z+S/2)/S*n-.5,0,n-1.001);i=u.astype(int);j=v.astype(int);f=u-i;g=v-j
    if a.ndim==3:f=f[...,None];g=g[...,None]
    return (a[j,i]*(1-f)+a[j,i+1]*f)*(1-g)+(a[j+1,i]*(1-f)+a[j+1,i+1]*f)*g
def polar(na,nb,half=0.):
    a=(np.arange(na)+half)/na*2*np.pi;t=(np.arange(nb)+half)/(nb if half else nb-1);r=R0*(R1/R0)**t;R,T=np.meshgrid(r,a,indexing='ij');return CX+np.sin(T)*R/K,CZ+np.cos(T)*R/K
x,zz=polar(A,B);y=samp(h,x,zz);q=np.clip(np.round((y+64)*10),0,65535).astype(np.int64);p=np.zeros_like(q);p[1:]=q[:-1];d=q-p;d=((d<<1)^(d>>63))&65535
co=zlib.compressobj(9,zlib.DEFLATED,-15);b=(d&255).astype(np.uint8).tobytes()+(d>>8).astype(np.uint8).tobytes();open(here+'/../data/bd.z','wb').write(co.compress(b)+co.flush())
load=lambda f:np.asarray(Image.open(D+f).convert('RGB'),float)/255
al,nr,ct=load('alb.webp'),load('nrm.webp'),load('ctl.webp');x,zz=polar(W,H,.5)
c=samp(al,x,zz);n=samp(nr,x,zz);t=samp(ct,x,zz);o=np.stack([n[...,0],n[...,1],t[...,1]],-1)
im=np.concatenate([c,o])[::1];Image.fromarray((np.clip(im,0,1)*255+.5).astype('uint8')).save(here+'/../data/bd.webp',quality=84,method=6)
print(y.min(),y.max(),{f:os.path.getsize(here+'/../data/'+f) for f in('bd.z','bd.webp')})
