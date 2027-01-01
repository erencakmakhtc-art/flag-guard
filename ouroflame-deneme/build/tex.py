import numpy as np
from PIL import Image
from nz import ss
from scipy.ndimage import gaussian_filter
def tp(n,f,seed,ox=0,oy=0):
    r=np.random.RandomState(seed);a=r.rand(f,f)*2*np.pi;gx,gy=np.cos(a),np.sin(a);t=np.arange(n)/n*f;X,Y=np.meshgrid(t,t);X=X+ox;Y=Y+oy;xi=np.floor(X).astype(int);yi=np.floor(Y).astype(int);fx=X-xi;fy=Y-yi;u=fx**3*(fx*(fx*6-15)+10);v=fy**3*(fy*(fy*6-15)+10)
    d=lambda i,j:gx[(yi+j)%f,(xi+i)%f]*(fx-i)+gy[(yi+j)%f,(xi+i)%f]*(fy-j);return 1.5*((d(0,0)*(1-u)+d(1,0)*u)*(1-v)+(d(0,1)*(1-u)+d(1,1)*u)*v)
def tf(n,f,seed,o=5,g=.5,ox=0,oy=0,rid=0):
    s=0;a=1;t=0
    for i in range(o):
        if f>=n:break
        q=tp(n,f,seed+i,ox*f/8,oy*f/8);q=1-2*np.abs(q) if rid else q;s=s+a*q;t+=a;a*=g;f*=2
    return s/t
def nrm(h,k):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.5*k;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*.5*k;l=np.sqrt(gx*gx+gy*gy+1);return -gx/l,-gy/l
def worley(n,f,seed):
    r=np.random.RandomState(seed);P=r.rand(f,f,2);t=np.arange(n)/n*f;X,Y=np.meshgrid(t,t);xi=X.astype(int);yi=Y.astype(int);a=np.full((n,n),9.);b=np.full((n,n),9.)
    for j in(-1,0,1):
        for i in(-1,0,1):
            p=P[(yi+j)%f,(xi+i)%f];d=np.hypot(xi+i+p[...,0]-X,yi+j+p[...,1]-Y);b=np.where(d<a,a,np.minimum(b,d));a=np.minimum(a,d)
    return a,b
n=512
def norm(x):return (x-x.min())/(x.max()-x.min())
# rock: broken faces, cracks and grain
wx=tf(n,4,1,4)*1.2;c1,c2=worley(n,7,3);d1,d2=worley(n,17,4);f=tf(n,4,10,7,.55,wx,tf(n,4,20,4)*1.2,1);f2=tf(n,9,14,6,.6,tf(n,5,22,4)*2,wx,1);rock=norm(f*.9+f2*.55+ss(0,.16,c2-c1)*.16+ss(0,.2,d2-d1)*.07+tf(n,32,30,4)*.3)
# turf: tufts
g1,_=worley(n,46,5);turf=norm(tf(n,8,40,6,.6)*.8-g1*.55+tf(n,64,50,3)*.35)
# snow: wind ripples
yy=np.arange(n)[:,None]/n*2*np.pi;snow=norm(tf(n,4,60,5,.5)*1.2+np.sin(yy*9+tf(n,4,66,3)*7)*.12+tf(n,64,70,2)*.08)
# earth: pebbles
p1,p2=worley(n,30,8);earth=norm(tf(n,8,80,6,.55)*.8+np.clip(.55-p1,0,1)*.9*(tf(n,8,88,2)>-.1))
out=[]
for h,k in((rock,34),(turf,20),(snow,9),(earth,18)):
    nx,ny=nrm(h,k);out.append(np.stack([nx*.5+.5,ny*.5+.5,h],-1))
Image.fromarray((np.concatenate(out,0).clip(0,1)*255).astype(np.uint8)).save('det.webp',quality=82,method=6)
# dragon scales: rows that overlap toward the tail (v)
m=256;t=np.arange(m)/m;U,V=np.meshgrid(t,t);R=8;H=np.zeros((m,m));best=np.full((m,m),-9.)
for row in range(-1,R+2):
    for cx in range(-1,R+2):
        x0=(cx+(row%2)*.5)/R;y0=row/R;dx=(U-x0)*R;dy=(V-y0)*R;w=.62;q=1-np.sqrt((dx/w)**2+(np.where(dy>0,dy/.98,dy/.5))**2);hh=np.where(q>0,np.sqrt(np.clip(q,0,1))*.55+dy*.34+.3-np.abs(dx)*.12,-9);best=np.maximum(best,hh)
best=np.where(best<-5,0,best);H=norm(best)+tf(m,16,3,3)*.05;nx,ny=nrm(gaussian_filter(H,.7,mode='wrap'),9)
Image.fromarray((np.stack([nx*.5+.5,ny*.5+.5,norm(H)],-1).clip(0,1)*255).astype(np.uint8)).save('scale.png')
# general noise: two fbm, one billow
z=np.stack([norm(tf(256,4,100,6)),norm(tf(256,8,110,5)),norm(np.abs(tf(256,6,120,1))+.5*np.abs(tf(256,12,121,1))+.25*np.abs(tf(256,24,122,1)))],-1);Image.fromarray((z*255).astype(np.uint8)).save('noise.png')
# clouds: real light through a volume, from six sides
import nz as Z
S=128;A=[];Bk=[]
for c in range(8):
    r=np.random.RandomState(40+c);ax=np.linspace(-1,1,S,dtype=np.float32);y,x,zz=np.meshgrid(ax[::-1],ax,ax,indexing='ij');d=np.full(x.shape,9.,np.float32)
    for i in range(16 if c<6 else 9):
        a=r.uniform(-.62,.62);b=r.uniform(-.45,.45)*(1-abs(a));w=r.uniform(.17,.36)*(1-abs(a)*.55);h=-.38+w*.55+r.uniform(0,.42)*(1-abs(a)*1.3);h=max(h,-.42+w*.5)
        if c>=6:h*=.35;w*=.8
        d=np.minimum(d,np.sqrt((x-a)**2+(y-h)**2*1.15+(zz-b)**2)-w)
    def n3(f,s):return (Z.pn(x*f+zz*f*.71+s,y*f+zz*f*.37,s)+Z.pn(zz*f-y*f*.4+s,x*f*.5+y*f+9,s+1))*.5
    er=n3(2.6,3+c)*.16+np.abs(n3(5.5,13+c))*.17+np.abs(n3(12,23+c))*.075+np.abs(n3(25,33+c))*.04
    den=np.clip((-d-er+.05)/.13,0,1)*ss(-.52,-.34,y+n3(4,50)*.1)
    den*=1-ss(.86,.99,np.maximum(np.abs(x),np.abs(y)));k=.17;T=lambda a:np.exp(-k*a*.62)*.8+np.exp(-k*a*.13)*.2;cs=np.cumsum
    rt=T(cs(den[:,::-1],1)[:,::-1]);lt=T(cs(den,1));up=T(cs(den,0));dn=T(cs(den[::-1],0)[::-1]);bk=T(cs(den[...,::-1],2)[...,::-1])
    v=np.exp(-k*(cs(den,2)-den));al=1-np.exp(-k*den);W=v*al;a=W.sum(2);f=lambda L:(W*L).sum(2)/np.maximum(a,1e-4)
    # far side light glows through the thin edges
    bl=np.exp(-k*den.sum(2)*.55);A.append(np.stack([f(rt),f(lt),f(up)],-1));Bk.append(np.stack([f(dn),bl,a],-1))
def atlas(l):return np.concatenate([np.concatenate(l[:4],1),np.concatenate(l[4:],1)],0)
for im,nme in((atlas(A),'cl0.webp'),(atlas(Bk),'cl1.webp')):Image.fromarray((im.clip(0,1)*255).astype(np.uint8)).resize((1024,512),Image.LANCZOS).save(nme,quality=88,method=6)
