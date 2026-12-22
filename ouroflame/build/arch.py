# rock arch, sculpted once and set in several places; same file format as the dragons
import numpy as np
from drg import L,cap,sm,mesh,pack
from nz import pn
def arch(P,k):
    x,y,z=P[...,0],P[...,1],P[...,2];a=np.arctan2(y+.1,x);R=1.0+.12*np.sin(a*2+.6);r=np.sqrt(x*x/1.15+(y+.1)**2);d=np.sqrt((r-R)**2+z*z*.8)-(.2+.12*np.abs(np.cos(a))**2+.05*np.sin(a*3))
    d=sm(d,cap(P,(-1.1,-1.2,.0),(-1.1,.1,.05),.5,.24),.25);d=sm(d,cap(P,(1.15,-1.2,.0),(1.1,.1,-.05),.62,.27),.25)
    n=np.abs(pn(x*2.1+z*1.3+5,y*2.3+z*.7+9,1))*.16+np.abs(pn(x*5+z*3+5,y*4.6+z*2+3,2))*.08+np.abs(pn(x*11+z*7,y*10+z*5,3))*.035;st=np.sin(y*21+pn(x*2,z*2,4)*3)*.018;return d+n-.06+st
m=mesh(arch,(-2,-1.5,-.95),(2.1,1.5,.95),.035,0,[9000,1500]);open('arch.bin','wb').write(pack(m[0])+pack(m[1]));print(len(m[0][0]),len(m[1][0]))
import zlib
d=open('dragon.bin','rb').read()+open('arch.bin','rb').read();c=zlib.compressobj(9,8,-15);o=c.compress(d)+c.flush();open('dragon.z','wb').write(o);print(len(o))
