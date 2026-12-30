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
# 8 cobbled square: rounded setts in shifted rows
def setts(rows,seed,wmin,wmax,gap,round_):
    Hh,T=blocks(rows,seed,wmin,wmax,gap,round_); return Hh,T
Hb,T=setts(12,131,34,58,2.2,13); nz=spec(2.0,4,220,132)
Hh=nd.gaussian_filter(np.sqrt(np.clip(Hb,0,1))*11,1.4,mode='wrap')+nz*.45
c=mix(col(132,122,108),col(196,184,162),n01(nz)*.4+T*.6); c=mix(c,col(168,128,96),(T>.86)*.4); c=c*(1+np.clip(light(Hh,.19),-.5,.42))[...,None]
c=mix(c,col(92,76,56),(Hb<-.5)*.9); c=mix(c,col(98,110,56),.55*ss(.62,.86,n01(spec(2.3,2,40,133)))*(Hb<.12)); L.append(out(c))
# 9 straw: long strands, for thatch, bales and litter
b=mix(col(176,138,66),col(206,168,86),n01(spec(2.0,2,40,141)))
g=strokes(b,[col(222,186,98),col(240,208,122),col(190,148,70),col(158,116,52)],4200,34,3.0,-1.57,.22,142); g=strokes(g,[col(250,222,140),col(140,100,46)],500,30,2.6,-1.57,.55,143); L.append(out(g))
# 10 wicker: over and under weave
Y,X=np.mgrid[0:N,0:N].astype(float); cw=N/16; ch=N/32; ci=np.floor(X/cw); ri=np.floor(Y/ch); u=(X/cw)%1; v=(Y/ch)%1; over=((ci+ri)%2)
hb=np.sin(np.pi*v)*(.45+.55*np.where(over>0,np.sin(np.pi*u),1-np.sin(np.pi*u))); st=np.where(over>0,0,np.exp(-((u-.5)/.17)**2)*.5); hh=np.maximum(hb,st); r=np.random.default_rng(151); tn=r.random((32,16))[ri.astype(int)%32,ci.astype(int)%16]
c=mix(col(112,74,38),col(198,148,88),np.clip(hh*.75+tn*.3,0,1)); c=c*(1+np.clip(light(nd.gaussian_filter(hh*8,.8,mode='wrap'),.2),-.45,.35))[...,None]; L.append(out(c))
# 11 clipped hedge: small leaves in layers (greyish green, tinted by vertex colour)
b=mix(col(46,58,34),col(74,92,50),n01(spec(1.8,3,60,161)))
def leaves(base,cols,count,seed,l0,l1):
    r=np.random.default_rng(seed); M=N*2; im=Image.fromarray((out(base)*255).astype('uint8')).resize((M,M),Image.BICUBIC); d=ImageDraw.Draw(im)
    for i in range(count):
        x,y=r.random(2)*M; an=r.random()*6.283; l=r.uniform(l0,l1)*2; wd=l*.52; k=.55+.75*(i/count)*(.7+.6*r.random()); c0=np.array(cols[r.integers(len(cols))])*k; c1=tuple(int(max(0,min(255,v*255))) for v in c0); c2=tuple(int(max(0,min(255,v*255*1.18))) for v in c0)
        for ox in(-M,0,M):
            for oy in(-M,0,M):
                X0,Y0=x+ox,y+oy
                if not(-60<X0<M+60 and -60<Y0<M+60): continue
                p=[];q=[]
                for t in np.linspace(0,1,7): p.append((X0+np.cos(an)*l*(t-.5)-np.sin(an)*wd*np.sin(np.pi*t**.8)*.5,Y0+np.sin(an)*l*(t-.5)+np.cos(an)*wd*np.sin(np.pi*t**.8)*.5))
                for t in np.linspace(1,0,7): q.append((X0+np.cos(an)*l*(t-.5)+np.sin(an)*wd*np.sin(np.pi*t**.8)*.5,Y0+np.sin(an)*l*(t-.5)-np.cos(an)*wd*np.sin(np.pi*t**.8)*.5))
                d.polygon(p+q,fill=c1); d.polygon(p+[(X0+np.cos(an)*l*.5,Y0+np.sin(an)*l*.5),(X0-np.cos(an)*l*.5,Y0-np.sin(an)*l*.5)],fill=c2)
    return np.asarray(im.resize((N,N),Image.LANCZOS),float)/255
L.append(leaves(b,[col(150,176,110),col(172,194,124),col(128,156,96)],3600,162,13,20))
Image.fromarray((np.concatenate(L)*255).astype('uint8')).save('../data/tex.jpg',quality=82,optimize=True)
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
prev=np.concatenate([np.concatenate(L[:6],1),np.concatenate(L[6:],1)]); Image.fromarray((prev*255).astype('uint8')).resize((1536,512)).save('/tmp/tex.png'); Image.fromarray(a).save('/tmp/leaf.png')
