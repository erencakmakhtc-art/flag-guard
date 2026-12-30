from fx import *
OUT='/tmp/so'; import os; os.makedirs(OUT,exist_ok=True)
# target, dB per octave band 30..16k : deep and full, with air on top
T=[-15,-7.5,-4.8,-5.2,-7.5,-10.5,-14,-17,-23]
jet=[load('5-215449'),load('5-215445'),load('5-235956')]
low=[load('5-186924'),load('5-213802'),load('4-164661-A')]
air=[load('4-182613-A'),load('5-208810-A'),load('2-133863')]
cr=[load(k) for k in ('4-181563','1-17808-A','1-17808-B','3-145774','4-182369','3-158476')]
def flame(n,seed):
    N=int(n*SR)
    b=lp(hp(carpet(n,[speed(j,.8) for j in jet],1.9,seed),90),1400)*flutter(N,off=seed*1.1,depth=1.75)
    l=lp(carpet(n,low,2.2,seed+5),260)
    a=hp(carpet(n,[speed(j,.85) for j in air],1.4,seed+9),500)*flutter(N,'4-164661-A',off=seed*.7,depth=1.6,hi=40)
    c=hp(carpet(n,cr,2.4,seed+13),1800)
    x=norm(b,-18)+norm(l,-19)+norm(a,-21)
    x=match(x,T,1)
    c=np.sign(c)*abs(c)**.9; c=c/np.percentile(abs(c),99.9)*.22
    return sat(norm(x,-15),1.3)+c
if __name__=='__main__':
    n,xf=8,.9
    L,R=flame(n+xf+.2,1),flame(n+xf+.2,2); M=flame(n+xf+.2,3)
    st=np.stack([.75*M+.6*L,.75*M+.6*R],1); st=looped(st,n,xf); st=lim(norm(st,-17),-2); save(st,'l_fire',OUT)
    for k in (0,1):
        f=flame(1.6,20+k); e=env(len(f),[(0,0),(.03,.35),(.09,1.25),(.22,1.0),(.5,.6),(1.0,.22),(1.5,0)])
        wh=speed(lp(load(L_+'80-CC0-RPG-SFX/spell_fire_07.ogg' if k==0 else L_+'80-CC0-RPG-SFX/spell_fire_06.ogg'),7000),.72) if (L_:=globals()['L_'] if 'L_' in globals() else __import__('lib').L) else 0
        th=lp(speed(load(L_+'25-CC0-bang-sfx/cannon_01.ogg'),.6),170)
        x=mix(1.6,(norm(f,-14)*e,0,0),(norm(wh,-15),.0,0),(norm(th,-13),.03,0)); x=match(x,[-10,-5,-4.5,-5.5,-8,-10,-12.5,-15,-22],.7); save(fin(x,-1.5,-13,fo=.3),f'fire_on{k}',OUT)
        f=flame(1.5,30+k); N=len(f); t=np.arange(N)/SR
        hi=f-lp(f,700); x=lp(f,700)*env(N,[(0,1),(.12,.8),(.5,.25),(1.3,0)])+hi*env(N,[(0,1),(.08,.55),(.3,.18),(.8,.05),(1.3,0)])
        c=hp(np.concatenate(cr)[int((k*3+1)*SR):],1500)[:N]; x=x+c/abs(c).max()*.22*env(N,[(0,0),(.15,1),(1.3,0)]); save(fin(x,-3,-16,fi=.03,fo=.5),f'fire_off{k}',OUT)
