# sculpted dragons: signed distance shapes -> marching cubes -> two levels of detail. z forward, skull base at 0, tail tip at -10
import numpy as np,struct,sys
from skimage.measure import marching_cubes
import fast_simplification as fs
from nz import pn
def L(p):return np.sqrt((p*p).sum(-1))
def ell(p,c,r):
    q=(p-np.array(c,np.float32))/np.array(r,np.float32);k0=L(q);k1=L(q/np.array(r,np.float32));return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(p,a,b,ra,rb,sq=(1,1,1)):
    a=np.array(a,np.float32);b=np.array(b,np.float32);s=np.array(sq,np.float32);pa=(p-a)/s;ba=(b-a)/s;h=np.clip((pa@ba)/(ba@ba),0,1);return (L(pa-h[...,None]*ba)-(ra+(rb-ra)*h))*min(sq)
def sm(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def sub(a,b,k):
    h=np.clip(.5-.5*(a+b)/k,0,1);return a*(1-h)+(-b)*h+k*h*(1-h)
def curve(t,x):
    xs,ys=zip(*t);i=np.clip(np.searchsorted(xs,x)-1,0,len(xs)-2);xs=np.array(xs);ys=np.array(ys);u=np.clip((x-xs[i])/(xs[i+1]-xs[i]),0,1);u=u*u*(3-2*u);return ys[i]*(1-u)+ys[i+1]*u
K={'drake':dict(w=1,sn=1.38,sh=.15,br=1,jw=1,R=[(0,.26),(.6,.235),(1.5,.31),(2.6,.52),(3.6,.6),(4.6,.5),(5.6,.38),(7.2,.22),(8.8,.105),(10,.02)],mus=1),
   'brute':dict(w=1.3,sn=1.12,sh=.21,br=1.45,jw=1.35,R=[(0,.36),(.6,.36),(1.5,.48),(2.6,.76),(3.6,.86),(4.6,.72),(5.6,.52),(7.2,.32),(8.8,.17),(10,.05)],mus=1.3),
   'king':dict(w=1.12,sn=1.5,sh=.165,br=1.3,jw=1.15,R=[(0,.3),(.6,.27),(1.5,.36),(2.6,.6),(3.6,.68),(4.6,.55),(5.6,.42),(7.2,.26),(8.8,.13),(10,.02)],mus=1.12)}
def sdf(P,k):
    q=K[k];p=P.copy();p[...,0]=np.abs(p[...,0]);x,y,z=p[...,0],p[...,1],p[...,2];w=q['w'];S=q['sn'];b=q['br'];sh=q['sh']
    d=ell(p,(0,.1,.02),(.31*w,.29,.44))
    d=sm(d,cap(p,(0,.075,.25),(0,.0,S-.12),.235*w,sh*w,(1,.86,1)),.16)
    d=sm(d,ell(p,(0,.035,S-.05),(.17*w,.125,.17)),.08)
    d=sm(d,ell(p,(.075*w,.095,S-.01),(.075,.07,.11)),.05)                      # nostril swell
    d=sm(d,cap(p,(.13*w,.2,.78),(.27*w,.33*1.0,.42),.05*b,.085*b),.07)          # brow
    d=sm(d,cap(p,(.27*w,.33,.42),(.36*w,.3,.02),.085*b,.075*b),.06)
    d=sm(d,ell(p,(.27*w,-.03,-.02),(.17*w,.22*q['jw'],.32)),.1)                 # jaw muscle
    d=sm(d,cap(p,(.235*w,-.045,.35),(.115*w,-.075,S-.03),.055,.05),.05)         # lip
    d=sm(d,cap(p,(.33*w,.05,.36),(.36*w,.0,-.1),.055*b,.06*b),.06)              # cheek bone
    for i in range(6):
        zz=.62+i*(S-.75)/6;d=sm(d,ell(p,(0,.235-i*.024,zz),(.05,.04*b,.06)),.04)
    for i in range(4):
        d=sm(d,ell(p,(.115*w-i*.006,.2-i*.026,.86+i*.13),(.035,.03*b,.045)),.03)
    d=sub(d,ell(p,(.335*w,.165,.43),(.1,.085,.135)),.05)                        # eye socket
    d=sub(d,ell(p,(.098*w,.115,S+.075),(.03,.026,.075)),.025)
    # roof of the mouth is open below
    d=np.where(z>.0,np.maximum(d,np.minimum(-(y+.095),1)*np.clip(z*8,0,1)-np.clip(1-z*8,0,1)*1.),d) if True else d
    # neck, trunk and tail
    s=np.clip(-z,0,10);R=curve(q['R'],s);rr=np.sqrt((x/1.0)**2+((y+.03*0)/np.where(y<0,1.04,.94))**2)-R;rr=np.where(z>0,L(np.stack([x,y,z],-1))-q['R'][0][1],rr)
    B=rr*.92
    m=q['mus'];g=q['R'][4][1]/.6
    B=sm(B,ell(p,(0,-.2*g,-3.0),(.46*g,.62*g,1.15)),.3)                          # keel
    B=sm(B,ell(p,(.42*g,.16*g,-2.75),(.3*m,.27*m,.62)),.22)                      # shoulder of the wing
    B=sm(B,ell(p,(.3*g,.3*g,-3.6),(.2*m,.16*m,.8)),.2)
    B=sm(B,ell(p,(.36*g,-.08,-5.15),(.27*m,.36*m,.62)),.22)
    def limb(B,pts,rad,k):
        for i in range(len(pts)-1):B=sm(B,cap(p,pts[i],pts[i+1],rad[i],rad[i+1]),k if i==0 else .07)
        return B
    B=limb(B,[(.42*g,-.28*g,-2.5),(.74*g,-.62*g,-3.05),(.62*g,-.8*g,-3.75),(.6*g,-.86*g,-4.0)],[.19*m,.13*m,.085*m,.095*m],.16)
    B=limb(B,[(.36*g,-.16,-5.05),(.72*g,-.5*g,-5.5),(.56*g,-.7*g,-6.4),(.55*g,-.74*g,-6.75)],[.3*m,.2*m,.095*m,.1*m],.2)
    d=sm(d,B,.16)
    # skin folds on neck and belly
    f=np.sin(z*19+np.abs(y)*3.)*.012*np.clip(-z/.4,0,1)*np.clip((8+z)/2,0,1)*np.clip(-y*3+.2,0,1);d=d+f
    n=pn(p[...,2]*3.1+7,p[...,1]*3.3+p[...,0]*2.1+3,5)*.018+pn(p[...,2]*8+7,p[...,1]*8+p[...,0]*5+3,6)*.006;return d+n*np.clip(1-(z-.0)*.6,.35,1)
def jaw(P,k):
    q=K[k];p=P.copy();p[...,0]=np.abs(p[...,0]);x,y,z=p[...,0],p[...,1],p[...,2];w=q['w'];S=q['sn'];j=q['jw']
    d=cap(p,(.2*w,-.14,.08),(.105*w,-.155,S-.2),.095*j,.06*j);d=sm(d,cap(p,(0,-.2,.2),(0,-.175,S-.17),.12*j,.075*j,(1,.6,1)),.09);d=sm(d,ell(p,(0,-.165,S-.14),(.12*w,.07*j,.12)),.07)
    for i in range(3):d=sm(d,ell(p,(.13*w-i*.02,-.25*j+i*.02,.35+i*.24),(.04,.05,.09)),.05)
    d=np.maximum(d,(y+.105)*1.0);return d
def mesh(f,lo,hi,h,k,tris):
    ax=[np.arange(a,b+h,h,dtype=np.float32) for a,b in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1);D=f(G,k);v,t,_,_=marching_cubes(D,0,spacing=(h,)*3);v=v.astype(np.float32)+np.array([a[0] for a in ax],np.float32)
    out=[]
    for n in tris:
        V,Tt=(v,t) if len(t)<=n else fs.simplify(v,t.astype(np.int32),target_count=int(n));e=.003;N=np.stack([f(V+np.eye(3,dtype=np.float32)[i]*e,k)-f(V-np.eye(3,dtype=np.float32)[i]*e,k) for i in range(3)],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        a=V[Tt[:,0]];g=np.cross(V[Tt[:,1]]-a,V[Tt[:,2]]-a);flip=(g*N[Tt[:,0]]).sum()<0
        if flip:Tt=Tt[:,::-1]
        ao=np.ones(len(V))
        for r,wt in((.012,.3),(.03,.3),(.065,.25),(.13,.15)):ao-=wt*np.clip(1-f((V+N*r).astype(np.float32),k)/r,0,1)
        out.append((V,N,np.clip(ao,0,1),Tt))
    return out
def pack(m):
    V,N,A,T=m;a=np.concatenate([np.round(V*3000).astype('<i2'),np.round(N*127).astype('<i2')//1],1);b=np.round(A*127).astype('<i2')[:,None];return struct.pack('<II',len(V),len(T))+np.concatenate([a,b],1).astype('<i2').tobytes()+T.astype('<u2').tobytes()
if __name__=='__main__':
    blob=b'';info=[]
    for k in K:
        S=K[k]['sn'];g=K[k]['w'];hd=mesh(sdf,(-.75*g,-.7,-.7),(.75*g,.75,S+.2),.02,k,[7000,1100]);bd=mesh(sdf,(-1.75,-1.7,-10.05),(1.75,1.35,-.6),.045,k,[8000,1600]);jw=mesh(jaw,(-.55*g,-.55,-.1),(.55*g,.0,S+.1),.02,k,[1600,260])
        for i in(0,1):
            for m in(hd[i],bd[i],jw[i]):blob+=pack(m);info.append((len(m[0]),len(m[3])))
    open('dragon.bin','wb').write(blob);print(info,len(blob))
