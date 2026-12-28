# the wizard's staff and the gloved hand that holds it. y runs up the staff, z towards the rider's eyes, 1 = one metre. Writes staff.z
import numpy as np,zlib,struct
from drgs import L,cap,sm,ell,sub,mesh
from nz import pn
def path(d,P,pts,rad,k):
    for i in range(len(pts)-1):d=sm(d,cap(P,pts[i],pts[i+1],rad[i],rad[i+1]),k)
    return d
def bend(y):return .022*np.sin(y*3.1+.6),.016*np.sin(y*2.3+2.)
def wood(P,_):
    x,y,z=P[...,0],P[...,1],P[...,2];bx,bz=bend(y);X=x-bx;Z=z-bz;d=np.full(x.shape,9.,np.float32)
    r=.026+.006*np.sin(y*9)+.012*np.clip((y-.02)/.2,0,1)
    for a in(0,2.09,4.19):
        A=y*7.5+a;o=.017+.006*np.clip((y-.02)/.2,0,1);d=sm(d,np.sqrt((X-np.cos(A)*o)**2+(Z-np.sin(A)*o)**2)-r*.78,.006)
    d=np.maximum(d,y-.2)
    d=sm(d,ell(P,(.02,.02,.0),(.05,.055,.05)),.03)
    for i in range(4):
        a=i*np.pi/2+.55;c,s=np.cos(a),np.sin(a);t=[(.02,.10),(.075,.19),(.128,.30),(.135,.42),(.098,.53),(.045,.585+.03*(i%2))];pts=[(r*np.cos(a+k*.16),h,r*np.sin(a+k*.16)) for k,(r,h) in enumerate(t)];d=path(d,P,pts,[.034,.029,.023,.019,.014,.006],.018)
        d=sm(d,cap(P,pts[2],((r0:=.2)*np.cos(a+.5),.345,r0*np.sin(a+.5)),.013,.004),.012)      # a twig left on
    n=np.abs(pn(np.arctan2(Z,X)*2.6+y*3+9,y*2.2+4,3))*.008+np.abs(pn(np.arctan2(Z,X)*7+y*8+3,y*7+1,5))*.004;return d+n-.002
def gold(P,_):
    x,y,z=P[...,0],P[...,1],P[...,2];d=np.full(x.shape,9.,np.float32)
    for h,w,g in((-.02,.011,.056),(-.055,.007,.05),(-.21,.008,.047),(-.63,.012,.05)):
        bx,bz=bend(h);q=np.sqrt((x-bx)**2+(z-bz)**2);d=np.minimum(d,np.sqrt((q-g)**2+np.maximum(np.abs(y-h)-w,0)**2)-.0075)
    return d
H=-.40
def hand(P,_):
    x,y,z=P[...,0],P[...,1],P[...,2]
    d=ell(P,(.066,H,.018),(.04,.072,.062));d=sm(d,cap(P,(.07,H+.045,-.03),(.074,H-.05,-.028),.026,.022),.03)
    for i,(o,r) in enumerate(((.058,.0195),(.02,.0205),(-.018,.0195),(-.054,.017))):
        h=H+o;d=sm(d,cap(P,(.074,h,-.03),(.036,h-.002,-.066),r*1.06,r),.012);d=sm(d,cap(P,(.036,h-.002,-.066),(-.022,h-.006,-.06),r,r*.96),.006);d=sm(d,cap(P,(-.022,h-.006,-.06),(-.05,h-.01,-.012),r*.97,r*.9),.004);d=sm(d,cap(P,(-.05,h-.01,-.012),(-.034,h-.012,.03),r*.9,r*.8),.004)
    d=sm(d,cap(P,(.062,H+.01,.062),(.03,H+.05,.078),.027,.023),.025);d=sm(d,cap(P,(.03,H+.05,.078),(-.022,H+.078,.064),.0225,.018),.006)
    d=sm(d,cap(P,(.075,H-.02,.04),(.125,H-.085,.15),.04,.042),.04)
    n=np.abs(pn(x*26+3,y*24+z*18,5))*.0035;return d+n-.001
def cuff(P,_):
    a=np.array((.115,H-.075,.135));b=np.array((.40,H-.44,.80));u=(b-a)/L(b-a);p=P-a;t=p@u.astype(np.float32);q=p-t[...,None]*u.astype(np.float32);r=L(q);e1=np.cross(u,(0,1,0));e1/=L(e1);e2=np.cross(e1,u);A=np.arctan2(q@e2.astype(np.float32),q@e1.astype(np.float32))
    R=.068+.10*np.clip(t,0,1)**.8+.012*np.sin(A*5+t*7)*np.clip(t*4+.35,0,1)+.007*np.sin(A*11-t*13)*np.clip(t*3,0,1)+.02*np.exp(-(t/.03)**2)
    s=np.abs(r-R)-.0085;return np.maximum(np.maximum(s,-t),t-.78)
M=[(wood,(-.24,-1.25,-.24),(.24,.66,.24),.0085,9000),(gold,(-.09,-.7,-.09),(.09,.03,.09),.0048,2600),(hand,(-.10,H-.16,-.12),(.19,H+.13,.22),.0065,5200),(cuff,(-.05,-1.12,0),(.75,-.25,1.0),.0115,5200)]
o=b''
for f,lo,hi,h,n in M:
    V,N,A,T=mesh(f,lo,hi,h,0,[n])[0];a=np.concatenate([np.round(V*20000).astype('<i2'),np.round(N*127).astype('<i2'),np.round(A*127).astype('<i2')[:,None]],1).astype('<i2');o+=struct.pack('<II',len(V),len(T))+a.tobytes()+T.astype('<u2').tobytes();print(f.__name__,len(V),len(T))
c=zlib.compressobj(9,8,-15);z=c.compress(o)+c.flush();open('staff.z','wb').write(z);print(len(z))
