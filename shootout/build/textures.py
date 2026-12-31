# Procedural, tileable textures for the battlefield (own work, no third-party images).
# python3 textures.py -> ../data/tex.jpg (512x512 layers stacked vertically), ../data/leaf.png, ../data/noise.png
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
N=512; rng=np.random.default_rng(7)
def spec(beta,lo=1,hi=1e9,seed=0,n=N,ax=1.0):
    r=np.random.default_rng(seed); w=np.fft.fft2(r.normal(size=(n,n)))
    fx=np.fft.fftfreq(n)*n; fy=np.fft.fftfreq(n)*n; X,Y=np.meshgrid(fx*ax,fy); f=np.hypot(X,Y); f[0,0]=1
    a=f**(-beta/2)*(f>=lo)*(f<=hi); a[0,0]=0
    v=np.real(np.fft.ifft2(w*a)); v-=v.mean(); return v/v.std()
def n01(v,k=2.2): return np.clip(v/(2*k)+.5,0,1)
def worley(cells,seed,n=N,k=2,jit=.95):
    r=np.random.default_rng(seed); g=np.arange(cells)
    px=(g[None,:]+.5+(r.random((cells,cells))-.5)*jit)/cells*n; py=(g[:,None]+.5+(r.random((cells,cells))-.5)*jit)/cells*n
    from scipy.spatial import cKDTree
    pts=np.stack([px.ravel(),py.ravel()],1); idv=r.random(len(pts))
    P=[];I=[]
    for dx in(-n,0,n):
        for dy in(-n,0,n): P.append(pts+[dx,dy]); I.append(np.arange(len(pts)))
    P=np.concatenate(P);I=np.concatenate(I); t=cKDTree(P)
    X,Y=np.meshgrid(np.arange(n)+.5,np.arange(n)+.5); d,i=t.query(np.stack([X.ravel(),Y.ravel()],1),k=k)
    return [d[:,j].reshape(n,n) for j in range(k)], I[i[:,0]].reshape(n,n), idv, P[i[:,0]].reshape(n,n,2)
def grad(h):
    return (np.roll(h,-1,1)-np.roll(h,1,1))*.5,(np.roll(h,-1,0)-np.roll(h,1,0))*.5
def light(h,s=1.0,d=(-.55,-.7)):
    gx,gy=grad(h); return -(gx*d[0]+gy*d[1])*-s
def mix(a,b,t): t=np.asarray(t)[...,None]; return np.asarray(a)*(1-t)+np.asarray(b)*t
def col(r,g,b): return np.array([r,g,b],float)/255
def out(c): return np.clip(c,0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def strokes(base,cols,count,ln,w,ang,spread,seed,ss_=2):
    r=np.random.default_rng(seed); M=N*ss_; im=Image.fromarray((out(base)*255).astype('uint8')).resize((M,M),Image.BICUBIC); d=ImageDraw.Draw(im)
    for i in range(count):
        x,y=r.random(2)*M; a=ang+r.normal()*spread; l=ln*ss_*(.6+r.random()*.8); c=np.array(cols[r.integers(len(cols))])*(.82+.36*r.random()*(.3+.7*i/count))
        c=tuple(int(max(0,min(255,v*255))) for v in c); ww=w*ss_*(.6+.8*r.random()); dx,dy=np.cos(a)*l,np.sin(a)*l; nx,ny=-np.sin(a)*ww/2,np.cos(a)*ww/2
        for ox in(-M,0,M):
            for oy in(-M,0,M):
                X,Y=x+ox,y+oy
                if -60<X<M+60 and -60<Y<M+60: d.polygon([(X-nx,Y-ny),(X+nx,Y+ny),(X+dx*.6+nx*.7,Y+dy*.6+ny*.7),(X+dx,Y+dy),(X+dx*.6-nx*.7,Y+dy*.6-ny*.7)],fill=c)
    return np.asarray(im.resize((N,N),Image.LANCZOS),float)/255
L=[]
# 0 grass ground
b=mix(col(58,84,30),col(96,122,44),n01(spec(2.2,2,40,1)))
g=strokes(b,[col(70,104,34),col(104,138,48),col(128,156,60),col(52,82,28)],5200,17,3.4,-1.57,.9,2)
g=mix(g,col(140,140,70),.18*ss(.62,.9,n01(spec(2.4,2,14,5)))); L.append(g)
# 1 dirt / trampled path
h=spec(2.0,3,200,11); (d1,d2),ii,idv,_=worley(26,12); peb=ss(9,3.2,d1)*(idv[ii]>.55)
c=mix(col(122,92,60),col(168,134,90),n01(h)); c=mix(c,mix(col(120,108,94),col(176,164,146),idv[ii]),peb*.8)
hh=nd.gaussian_filter(h*1.2+peb*9,1,mode='wrap'); c=c*(1+np.clip(light(hh,.22),-.35,.35))[...,None]; L.append(out(c))
# 2 cliff rock: faceted slabs
H=np.zeros((N,N))
for cells,amp,s in((4,1.1,21),(9,.6,22),(19,.3,23)):
    (d1,d2),i,idv,p=worley(cells,s); r=np.random.default_rng(s); nx=(r.random(len(idv))-.5)*1.2; ny=(r.random(len(idv))-.5)*1.2
    Y,X=np.mgrid[0:N,0:N]; H+=amp*((X-p[...,0])*nx[i]+(Y-p[...,1])*ny[i]+idv[i]*9)*1.0 - amp*3.5*ss(4,0,d2-d1)*(idv[i]>.5)
H=nd.gaussian_filter(H,1.3,mode='wrap')+spec(1.6,20,220,24)*.8
c=mix(col(112,106,98),col(158,150,136),n01(spec(2.2,2,60,25))); sh=np.clip(light(H,.34),-.45,.42); c=c*(1+sh)[...,None]
c=mix(c,col(104,112,66),.5*ss(.6,.85,n01(spec(2.1,3,60,26)))*ss(.0,.2,sh)); L.append(out(c))
# 3 masonry
def blocks(rows,seed,wmin,wmax,gap,round_):
    r=np.random.default_rng(seed); rh=N/rows; Hh=np.full((N,N),-1.); T=np.zeros((N,N)); Y,X=np.mgrid[0:N,0:N].astype(float)
    for k in range(rows):
        xs=[0]; 
        while xs[-1]<N-wmin: xs.append(xs[-1]+r.uniform(wmin,wmax))
        xs=np.array(xs[:-1] if N-xs[-1]<wmin*.6 else xs); xs=xs/ (xs[-1]+r.uniform(wmin,wmax))*N; off=r.random()*N
        e=np.append(xs,N)
        for a,bb in zip(e[:-1],e[1:]):
            cx=(a+bb)/2+off; cy=(k+.5)*rh; dx=(X-cx+N/2)%N-N/2; dy=(Y-cy+N/2)%N-N/2
            hw=(bb-a)/2-gap; hh=rh/2-gap; q=np.hypot(np.maximum(np.abs(dx)-hw+round_,0),np.maximum(np.abs(dy)-hh+round_,0))-round_
            m=q<0.5; Hh[m]=np.minimum(1,(-q[m]+.5)/7)+ (dx[m]*r.normal()*.004+dy[m]*r.normal()*.006)+r.random()*.2; T[m]=r.random()+.001
    return Hh,T
Hb,T=blocks(8,31,60,130,2.6,7); nz=spec(2.0,4,200,32)
Hh=nd.gaussian_filter(Hb*9,1.1,mode='wrap')+nz*.7
c=mix(col(150,138,118),col(192,180,156),n01(nz)*.5+T*.5); c=mix(c,col(170,140,104),(T>.8)*.35); c=c*(1+np.clip(light(Hh,.16),-.5,.4))[...,None]
c=mix(c,col(84,74,62),(Hb<-.5)*.85); c=mix(c,col(102,112,62),.45*ss(.62,.88,n01(spec(2.3,2,50,33)))); L.append(out(c))
# 4 wood planks (grain along x)
gr=spec(1.9,3,700,41,ax=14); pl=8; rw=N//pl; Y,X=np.mgrid[0:N,0:N]; k=Y//rw; r=np.random.default_rng(42); tone=r.random(pl)[k]; off=(r.random(pl)*N).astype(int)
gr=np.take_along_axis(gr,(X+off[k])%N,1); e=np.minimum(Y%rw,rw-1-Y%rw)
c=mix(col(98,66,40),col(158,114,72),np.clip(n01(gr)*.7+tone*.35,0,1)); c=c*(1-.6*ss(3.5,0,e))[...,None]; c=c*(1+np.clip(light(gr*1.0,.3),-.25,.25))[...,None]
for i in range(pl):
    for x in (off[i]%N,):
        dd=np.abs((X-x+N/2)%N-N/2); c=c*(1-.6*((dd<2)&(k==i)))[...,None]
        for yy in(14,rw-14):
            q=np.hypot((X-x-9+N/2)%N-N/2,Y-(i*rw+yy)); c=mix(c,col(46,40,38),ss(4,2.6,q))
L.append(out(c))
# 5 canvas cloth (near white, tinted by vertex colour)
w=np.sin(X*np.pi/2+.8)*.5*np.sin(Y*np.pi/2+.8); f=spec(2.6,1,20,51); c=np.full((N,N,3),.82)+(.05*w+.05*n01(spec(1,60,250,52))-.02)[...,None]; c=c*(1+np.clip(light(nd.gaussian_filter(f*16,3,mode='wrap'),.12),-.2,.2))[...,None]; L.append(out(c))
# 6 thatch / shingle roof
rows=10; rh=N/rows; b=np.zeros((N,N,3))+col(90,58,44); r=np.random.default_rng(61); Hs=np.zeros((N,N)); tt=np.zeros((N,N))
for kk in range(rows):
    cols_=12; cw=N/cols_
    for j in range(cols_):
        cx=(j+.5*(kk%2)+.5)*cw; dx=(X-cx+N/2)%N-N/2; y0=kk*rh; dy=(Y-y0)%N; m=(np.abs(dx)<cw/2-1.2)&(dy<rh+3+r.uniform(-3,3)); Hs[m]=dy[m]/rh*6+r.random()*2; tt[m]=r.random()
c=mix(col(118,62,46),col(172,98,68),tt); c=c*(.62+.5*np.clip(Hs/7,0,1))[...,None]*(1+.12*spec(1.8,6,200,62)*.5)[...,None]; L.append(out(c))
# 7 plaster / limewash
f=spec(2.2,2,200,71); c=mix(col(206,190,160),col(236,224,200),n01(f)); c=c*(1+np.clip(light(nd.gaussian_filter(f*3,1,mode='wrap'),.2),-.14,.14))[...,None]; cr=ss(1.6,.2,np.abs(spec(2.4,2,30,72))*18)*ss(.5,.8,n01(spec(2.4,1,6,73))); c=mix(c,col(130,112,90),cr*.6); L.append(out(c))
# 8 red sandstone: beds lying on each other, worn by the wind
yy=np.mgrid[0:N,0:N][0]; w=spec(2.4,1,30,101)*5+spec(2.0,6,90,102)*1.2; r=np.random.default_rng(103); T=(yy+w)%N; e=np.sort(r.choice(np.arange(8,N-8,9),26,replace=False)); e=np.concatenate([[0],e,[N]]); kb=np.clip(np.searchsorted(e,T,'right')-1,0,len(e)-2); lo=e[kb];hi=e[kb+1]; u=(T-lo)/(hi-lo); tb=r.random(len(e))[kb]
prof=np.sin(np.pi*np.clip(u,0,1))**.45; h=prof*(3+5*tb)+spec(1.7,8,220,104,ax=.45)*.9; h=nd.gaussian_filter(h,.8,mode='wrap')
c=mix(col(150,76,46),col(214,136,82),np.clip(tb*.75+n01(spec(2.2,2,60,105))*.35,0,1)); c=mix(c,col(236,190,138),ss(.80,.95,tb)*.7); c=mix(c,col(112,52,36),ss(.18,.05,tb)*.6); c=c*(1+np.clip(light(h,.17),-.42,.36))[...,None]; c=c*(.80+.22*prof)[...,None]
cr=ss(1.5,.2,np.abs(spec(2.3,3,40,106,ax=2.2))*16)*ss(.55,.8,n01(spec(2.4,2,8,107))); c=mix(c,col(84,40,28),cr*.7); L.append(out(c))
# 9 basalt: dark, fine, with grey bloom and upright joints
h=spec(1.7,4,250,111); g2=spec(2.3,2,40,112); c=mix(col(58,60,72),col(104,106,120),n01(g2)*.6+n01(h)*.4); c=c*(1+np.clip(light(h*1.4,.3),-.28,.28))[...,None]; pit=ss(.74,.86,n01(spec(1.1,24,160,113))); c=c*(1-.45*pit)[...,None]; c=mix(c,col(150,150,150),ss(.70,.92,n01(spec(2.2,3,60,114)))*.35); j=ss(1.2,.2,np.abs(spec(2.2,2,40,115,ax=.28))*15)*ss(.5,.75,n01(spec(2.4,2,10,116))); c=mix(c,col(26,26,34),j*.7); L.append(out(c))
# 10 old bone: ivory, long cracks, stained hollows
h=spec(1.9,3,240,121,ax=3.2); c=mix(col(196,176,136),col(240,226,194),n01(h)*.6+n01(spec(2.4,1,20,122))*.5); c=c*(1+np.clip(light(h*1.3,.24),-.24,.24))[...,None]; cr=ss(1.1,.15,np.abs(spec(2.2,3,60,123,ax=3.6))*15)*ss(.45,.7,n01(spec(2.3,2,12,124))); c=mix(c,col(96,72,48),cr*.75); c=mix(c,col(150,120,78),ss(.66,.92,n01(spec(2.3,2,20,125)))*.45); L.append(out(c))
# 11 sacking: coarse weave
Y2,X2=np.mgrid[0:N,0:N]; w=np.sin(X2*np.pi/4)*np.sin(Y2*np.pi/4); q=spec(2.2,2,40,131); c=mix(col(150,128,92),col(196,174,132),n01(q)*.7+.3*(w*.5+.5)); c=c*(1+.16*w)[...,None]*(1+np.clip(light(q*2,.2),-.15,.15))[...,None]; L.append(out(c))
Image.fromarray((np.concatenate(L)*255).astype('uint8')).save('../data/tex.jpg',quality=80,optimize=True)
# leaf cluster: r=light variation, a=alpha
S=512; im=Image.new('RGBA',(S,S),(128,128,128,0)); d=ImageDraw.Draw(im); r=np.random.default_rng(81)
for i in range(330):
    t=i/330; R=(1-t*.55)*S*.40*np.sqrt(r.random()); a=r.random()*6.283; x=S/2+np.cos(a)*R; y=S/2+np.sin(a)*R; an=a+r.normal()*.7; l=r.uniform(30,50); wd=l*.36; v=int(90+110*t+r.integers(-22,22))
    p=[]
    for q in np.linspace(0,1,8): p.append((x+np.cos(an)*l*(q-.5)-np.sin(an)*wd*np.sin(np.pi*q**.8)*.5,y+np.sin(an)*l*(q-.5)+np.cos(an)*wd*np.sin(np.pi*q**.8)*.5))
    for q in np.linspace(1,0,8): p.append((x+np.cos(an)*l*(q-.5)+np.sin(an)*wd*np.sin(np.pi*q**.8)*.5,y+np.sin(an)*l*(q-.5)-np.cos(an)*wd*np.sin(np.pi*q**.8)*.5))
    d.polygon(p,fill=(v,v,v,255)); d.line([(x-np.cos(an)*l*.4,y-np.sin(an)*l*.4),(x+np.cos(an)*l*.4,y+np.sin(an)*l*.4)],fill=(min(255,v+26),)*3+(255,),width=2)
im=im.resize((256,256),Image.LANCZOS); a=np.asarray(im); La=Image.fromarray(np.stack([a[...,0],a[...,3]],-1),'LA'); La.save('../data/leaf.png',optimize=True)
# noise: r fbm, g billow clouds, b fine, (tileable 256)
n=256; r0=n01(spec(2.2,1,64,91,n)); r1=n01(spec(2.9,2,100,92,n),2.0); r2=n01(spec(.8,8,128,93,n))
Image.fromarray((np.stack([r0,r1,r2],-1)*255).astype('uint8')).save('../data/noise.png',optimize=True)
prev=np.concatenate([np.concatenate(L[i:i+4],1) for i in (0,4,8)]); Image.fromarray((prev*255).astype('uint8')).resize((1600,1200)).save('/tmp/tex.png'); Image.fromarray(a).save('/tmp/leaf.png')
