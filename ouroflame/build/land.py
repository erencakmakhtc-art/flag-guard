import numpy as np,subprocess,sys
from nz import *
N=2048;S=5120.;t=(np.arange(N)+.5)/N*S-S/2;X,Z=np.meshgrid(t,t);X=X.astype(np.float32);Z=Z.astype(np.float32)
# warp the plan so nothing reads as a circle
wx=fbm(X/900,Z/900,1,4)*210;wz=fbm(X/900+9,Z/900,5,4)*210;x=X+wx;z=Z+wz;r=np.hypot(x,z);th=np.arctan2(x,-z) # 0 north, + east
def sec(c,w,s=.30): # soft sector weight
    d=np.abs((th-c+np.pi)%(2*np.pi)-np.pi);return 1-ss(w-s,w+s,d)
north=sec(0,.80);east=sec(np.pi/2,.80);south=sec(np.pi,.86);west=sec(-np.pi/2,.76)
tot=north+east+south+west+1e-6;north/=tot;east/=tot;south/=tot;west/=tot
# the rim: a crown of mountains round an inner sea
shore=1010+120*south-90*north+fbm(X/420,Z/420,9,3)*150
up=ss(0,1,(r-shore)/950);crest=np.exp(-((r-2050)/420)**2)
rg=ridge(x/760,z/760,20,8,.52);rg2=ridge(x/330+4,z/330,30,7,.5);soft=fbm(x/520,z/520,40,6)
H=-46+up*0
base=np.where(r<shore,-46*ss(0,260,shore-r),0)+np.clip(r-shore,0,None)*.045
hn=up**1.25*(190+rg*760+rg2*110)+crest*170
# east: black needles
nd=ridge(x/210,z/210,50,5,.45);he=up**1.2*(120+rg*430)+up*np.clip(nd-.42,0,1)**1.25*760*ss(120,420,r-shore)+crest*120
hs=up**1.7*(120+rg*520)+soft*46*ss(30,300,r-shore)+crest*140
# west: stepped mesas
m=np.clip(.5+fbm(x/430,z/430,60,5)*1.15,0,1);m=np.clip((m-.36)/.42,0,1);raw=up**.8*(60+m*430)+crest*200+rg2*30
k=raw/72.;fl=np.floor(k);fr=k-fl;ter=(fl+ss(.52,.98,fr)*.86+fr*.14)*72.;hw=ter*.86+raw*.14
H=base+hn*north+he*east+hs*south+hw*west
# outside the crest the land falls into the sea of clouds
H=H-ss(2180,2560,r)*420
# south: a river valley cut to the lake
rx=-260+np.sin(Z/310)*120+np.sin(Z/137)*36;d=np.abs(X-rx);v=(1-ss(26,300,d))*ss(700,900,Z)*(1-ss(1750,2150,Z));bed=np.clip((Z-1000)*.05-4,-9,90);H=H*(1-v)+(bed+np.clip(d-24,0,None)*.22)*v
# north: a glacier trough
gx=140+np.sin(Z/420)*130;d=np.abs(X-gx);v=(1-ss(90,360,d))*ss(-2150,-1800,Z)*(1-ss(-1100,-820,Z));H=H*(1-v)+(np.clip(-Z-1010,0,None)*.27+4+d*.1)*v
# the lake floor and its stone towers
lake=ss(0,220,shore-r)
def tower(cx,cz,R,h,seed):
    global H
    dx=X-cx;dz=Z-cz;dd=np.hypot(dx,dz)*(1+.35*fbm(X/55+seed,Z/55,70,4));H=np.maximum(H,-46+(h+46)*(1-ss(R*.72,R*1.28,dd))**.8+(fbm(X/30,Z/30,75,4)*14)*(dd<R*1.2))
rs=np.random.RandomState(4);n=0;P=[]
while n<34:
    a=rs.uniform(.9,2.75);q=rs.uniform(520,1080);cx=np.sin(a)*q;cz=-np.cos(a)*q;R=rs.uniform(20,62)
    if all(np.hypot(cx-p[0],cz-p[1])>R+p[2]+46 for p in P): P.append((cx,cz,R));tower(cx,cz,R,rs.uniform(45,150)+R*1.1,n);n+=1
# the mountain of the black one
vr=np.hypot(X+fbm(X/200,Z/200,80,4)*60,Z+fbm(X/200+5,Z/200,84,4)*60);cone=560*np.exp(-vr/300)*1.42-70;cone+=ridge(X/150,Z/150,90,6)*70*np.exp(-((vr-230)/190)**2);rim=150
hv=np.where(vr<rim,np.minimum(cone,238+ss(70,rim,vr)*210),cone);hv=np.where(vr<82,238,hv);H=np.where(vr<620,np.maximum(H,hv),H)
H=np.maximum(H,-60).astype(np.float32)
hard=np.clip(1.0*north+.75*east+1.05*south+.35*west,.25,1.1);hard=np.where(vr<130,.05,hard);hard=np.where(H<-6,.12,hard)
# the towers stay sharp
for p in P: hard=np.where(np.hypot(X-p[0],Z-p[1])<p[2]*1.4,.18,hard)
H.tofile('h0.raw');hard.astype(np.float32).tofile('hard.raw')
subprocess.check_call(['./ero',str(N),'2600000',str(S/N),'h0.raw','hard.raw','h1.raw','flow.raw'])
np.savez_compressed('masks.npz',north=north.astype(np.float16),east=east.astype(np.float16),south=south.astype(np.float16),west=west.astype(np.float16),r=r.astype(np.float32),vr=vr.astype(np.float32),towers=np.array(P))
h=np.fromfile('h1.raw',np.float32).reshape(N,N);print(h.min(),h.max(),np.percentile(h,[5,25,50,75,95]))
