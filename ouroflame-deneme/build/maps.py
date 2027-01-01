import numpy as np,json
from nz import *
from PIL import Image
from scipy.ndimage import gaussian_filter as G,zoom,map_coordinates
N=2048;S=5120.;c=S/N;h=np.fromfile('h1.raw',np.float32).reshape(N,N);flow=np.fromfile('flow.raw',np.float32).reshape(N,N);M=np.load('masks.npz');no,ea,so,we=[M[k].astype(np.float32) for k in('north','east','south','west')];vr=M['vr'];tw=M['towers']
h=G(h,.6);t=(np.arange(N)+.5)/N*S-S/2;X,Z=np.meshgrid(t,t);X=X.astype(np.float32);Z=Z.astype(np.float32)
RX=-260+np.sin(Z/310)*150+np.sin(Z/137)*52;rd=np.abs(X-RX)+fbm(X/60,Z/60,400,4)*22;wd=30+34*(1-ss(900,1250,Z));cut=np.where((Z>820)&(Z<1980),-9+np.clip(rd-wd,0,None)*.5+ss(1450,1980,Z)*420+ss(150,420,np.abs(X-RX))*300,1e4);h=np.minimum(h,np.where(cut<h,cut*.9+h*.1,h))
gz,gx=np.gradient(h,c);nl=np.sqrt(gx*gx+gz*gz+1);nx,ny,nz=-gx/nl,1/nl,-gz/nl;slope=np.sqrt(gx*gx+gz*gz)
SUN=np.array([-.80,.46,-.42]);SUN/=np.linalg.norm(SUN);el=SUN[1]/np.hypot(SUN[0],SUN[2]);dx,dz=SUN[0]/np.hypot(SUN[0],SUN[2]),SUN[2]/np.hypot(SUN[0],SUN[2])
# horizon toward the sun
def horizon(h,cx,ax,az,steps):
    n=h.shape[0];hz=np.full(h.shape,-9.,np.float32);I,J=np.mgrid[0:n,0:n].astype(np.float32)
    for d in steps:
        a=map_coordinates(h,[I+az*d/cx,J+ax*d/cx],order=1,mode='nearest');hz=np.maximum(hz,(a-h)/d)
    return hz
h1=zoom(h,.5,order=1);st=list(np.geomspace(7,1500,46));hz=horizon(h1,c*2,dx,dz,st);sun=1-ss(el-.055,el+.045,hz);sun=zoom(sun,2,order=1);fine=horizon(h,c,dx,dz,[3,6,10,15]);sun=np.minimum(sun,1-ss(el-.12,el+.16,fine))
h2=zoom(h,.25,order=1);ao=0
for k in range(10):
    a=k/10*2*np.pi;q=horizon(h2,c*4,np.sin(a),np.cos(a),list(np.geomspace(12,520,10)));q=np.clip(q,0,None);ao=ao+(1-q/np.sqrt(1+q*q))
ao=zoom(np.clip(ao/10,0,1),4,order=1);lap=h-G(h,5);ao=np.clip(ao*(1+np.clip(lap/7,-.35,.16)),.05,1)
# colour of the ground
fl=np.log1p(flow);fl=G(fl,.7);fl=np.clip((fl-1.2)/3.4,0,1);n1=fbm(X/160,Z/160,200,6);n2=fbm(X/38,Z/38,210,5);n3=fbm(X/12,Z/12,220,3);C=lambda *a:np.array(a,np.float32)/255
def mix(a,b,t):return a+(b-a)*np.clip(t,0,1)[...,None]
def col(a,b,t):return mix(np.broadcast_to(C(*a),h.shape+(3,)),np.broadcast_to(C(*b),h.shape+(3,)),t)
strat=np.sin(h/7.5+n1*3)*.5+np.sin(h/2.9+n2*2.5)*.3
rockN=col((92,98,110),(146,146,148),.5+n1*.7+n3*.6+strat*.12);rockE=col((44,44,54),(86,82,90),.45+n1*.7+n3*.6);rockS=col((104,98,86),(158,148,126),.5+n1*.7+n3*.5+strat*.15)
band=np.sin(h/72*2*np.pi)*.35+np.sin(h/11+n1*2.4)*.35+np.sin(h/4.3+n2*2)*.2;rockW=mix(col((128,58,36),(196,112,66),.5+band),np.broadcast_to(C(226,178,128),h.shape+(3,)),ss(.45,.95,band+n1*.5)*.75)
rock=rockN*no[...,None]+rockE*ea[...,None]+rockS*so[...,None]+rockW*we[...,None]
grassS=mix(col((66,92,36),(118,132,52),.5+n1*.9+n2*.5),np.broadcast_to(C(158,142,74),h.shape+(3,)),ss(.1,.6,n1*.9+n3*.6+(h-120)/500));tund=col((78,86,58),(122,118,84),.5+n1+n3*.6);ash=col((58,60,56),(92,90,74),.5+n1+n3*.6);scrub=col((150,98,60),(188,138,84),.5+n1*.8+n3*.7)
soil=tund*no[...,None]+ash*ea[...,None]+grassS*so[...,None]+scrub*we[...,None]
steep=ss(.62,1.05,slope+n3*.25+n2*.1);A=soil*(1-steep[...,None])+rock*steep[...,None]
scree=ss(.42,.62,slope)*(1-steep)*ss(150,330,h);A=mix(A,rock*1.04,scree*.8)
A=mix(A,A*C(150,140,128)*1.2,fl*.75*(1-steep*.4))
# snow lies on what is flat and high, more of it in the north
sl=590-520*no-40*ea+240*we+n1*130;snow=ss(0,110,h-sl)*(1-ss(1.05+.45*no,1.6+.5*no,slope+n2*.35));snow=np.clip(snow*(1-.35*fl*steep),0,1);A=mix(A,col((226,234,246),(250,250,252),.6+n2),snow)
# shores and the bottom
sand=(1-ss(2.5,8,h+n2*4))*(1-ss(.4,.8,slope));A=mix(A,col((176,160,122),(208,190,148),.5+n2)*(1-.25*no[...,None]),sand*(1-.6*snow));wet=1-ss(-.4,1.6,h);A=mix(A,A*.55,wet)
A=mix(A,col((40,72,70),(66,96,84),.5+n1),ss(0,14,-h)*.8)
# the black mountain
v=1-ss(330,470,vr+n1*60);vb=col((34,30,34),(72,62,62),.45+n1*.8+n3*.8+fl*.3);vb=mix(vb,np.broadcast_to(C(122,60,42),h.shape+(3,)),ss(.2,.7,n1+n2*.4)*.45);A=mix(A,vb,v*(1-sand*.4))
# where trees stand
den=ss(-.12,.35,fbm(X/230,Z/230,300,5)+n2*.25)*(1-ss(.5,.85,slope))*ss(5,14,h)*(1-ss(300,430,h-150*so+n1*60))*(1-snow)*(1-v);den*=np.clip(1.15*so+.75*no+.22*ea+.10*we,0,1)
river=(rd<wd+8)&(Z>820)&(Z<1980);den*=1-G(river.astype(np.float32),2)*1.0
for p in tw:den=np.maximum(den,(np.hypot(X-p[0],Z-p[1])<p[2]*1.0)*(slope<.75)*(h>18)*.95)
A=mix(A,col((34,52,24),(58,76,32),.5+n1),den*.55)
A=np.clip(A*(1+n3[...,None]*.16),0,1);A=A*.9+.1*A.mean(-1,keepdims=True)
sv=lambda a,f,q,s=1:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).resize((N//s,N//s),Image.LANCZOS if s>1 else Image.NEAREST).save(f,quality=q,method=6)
sv(A,'alb.webp',80);sv(np.stack([nx*.5+.5,nz*.5+.5,sun],-1),'nrm.webp',84);sv(np.stack([ao,den,snow],-1),'ctl.webp',80,2)
hh=h.reshape(N//2,2,N//2,2).mean((1,3));q=np.clip((hh+64)/1200*65535,0,65535).astype(np.uint16);print('max',hh.max());
d=q.astype(np.int32);p=np.zeros_like(d);p[1:,1:]=d[:-1,1:]+d[1:,:-1]-d[:-1,:-1];p[0,1:]=d[0,:-1];p[1:,0]=d[:-1,0];e=(d-p);z=((e<<1)^(e>>31)).astype(np.uint16);import zlib
co=zlib.compressobj(9,zlib.DEFLATED,-15);raw=(z&255).astype(np.uint8).tobytes()+(z>>8).astype(np.uint8).tobytes();open('hgt.z','wb').write(co.compress(raw)+co.flush())
import os;print({f:os.path.getsize(f) for f in('alb.webp','nrm.webp','ctl.webp','hgt.z')})
L=np.clip(nx*SUN[0]+ny*SUN[1]+nz*SUN[2],0,1)*sun*1.5+.35*ao;im=np.clip(A*L[...,None]*C(255,236,205)*1.1,0,1)**.8;im=np.where((h<0)[...,None],mix(np.broadcast_to(C(40,96,116),im.shape),np.broadcast_to(C(18,48,78),im.shape),-h/40),im);Image.fromarray((im*255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS).save('/tmp/map.png')
i=np.unravel_index(h.argmax(),h.shape);print('peak',X[i],Z[i],h.max())
