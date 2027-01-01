# the voice of the dragon you ride: nearer, deeper and rougher than the wild ones. Real animals (pig, cow, bull) slowed down, over the CC0 creature packs
from make_rest import *
C1=L+'80-CC0-creature-SFX/';C2=L+'80-CC0-creature-sfx-2/';RP=L+'80-CC0-RPG-SFX/'
TM=[-19,-9,-4.5,-4.5,-6,-7.5,-10.5,-16.5,-25]; TG=[-12,-5,-4,-6,-8.5,-10.5,-15,-22,-32]; TB=[-34,-24,-15,-8,-5,-4.5,-7,-11,-17]
def rasp(x,f0,f1,d,seed=1):
    """the rattle of a big throat: uneven pulses, slowing down"""
    n=len(x);r=np.random.default_rng(seed);f=np.linspace(f0,f1,n)*(1+.18*lp(r.standard_normal(n),9)/lp(r.standard_normal(n),9).std())
    p=np.cumsum(f)/SR;w=(.5+.5*np.cos(2*np.pi*p))**1.7;return x*(1-d+d*w*1.7)
def under(f,sp,n): x=speed(load(f),sp,sp*.8);x=fade(x,.03,.2);return norm(x,-16)[:int(n*SR)]
def me(n,g,c,s,rates,gains,T,shape,u=None,r=(34,24,.45),seed=1,tail=(1.0,.12),d=2.4,drop=.8):
    x=voice(n,pig[g],cow[c],scr[s],*rates,gains,T,shape,drop=drop,d=d,tail=(.1,0.0))[:int(n*SR)]
    x=norm(x,-15)
    if u:x=x+mix(n,(under(u[0],u[1],n),u[2],u[3]))[:len(x)]
    x=rasp(x,r[0],r[1],r[2],seed); x=sat(norm(x,-11),1.8); x=match(x,T,.8,11); return room(x*env(len(x),shape),*tail)
OUT='/tmp/sm'
def put(x,n): save(x,n,OUT)
import os;os.makedirs(OUT,exist_ok=True)
if __name__=='__main__':
    # the roar: starts like a bark, opens, rolls out
    for k,(g,c,s,rt,u,n) in enumerate([(0,3,2,(.72,.66,.56),(C2+'roar_04.ogg',.55,.05,-4),2.1),(1,5,1,(.66,.7,.5),(C2+'roar_05.ogg',.6,.0,-3),2.3),(2,2,3,(.75,.6,.6),(C2+'roar_06.ogg',.5,.08,-4),1.9),(3,0,0,(.68,.64,.66),(RP+'creature_roar_03.ogg',.6,.05,-5),2.2)]):
        put(fin(me(n,g,c,s,rt,(0,-2,-5,-5),TM,[(0,0),(.05,1),(.22,.72),(.55,1),(n*.72,.6),(n,0)],u,(38,26,.42),k+1),-1.5,-11,fo=.35),f'my_roar{k}')
    # the great roar over a fallen castle
    for k,(g,c,s,u,n) in enumerate([(0,2,0,C2+'roar_05.ogg',3.4),(1,3,3,C2+'monster_20.ogg',3.1)]):
        put(fin(me(n,g,c,s,(.58,.56,.5),(0,-1,-4,-3),TM,[(0,0),(.12,.9),(.5,.7),(1.1,1),(n*.7,.8),(n,0)],(u,.42,.15,-3),(33,20,.45),k+9,(1.6,.18),2.8,.74),-1.5,-10.5,fo=.6),f'my_big{k}')
    # deep in the chest, calm or while it waits
    for k,(g,c,n,a) in enumerate([(0,3,1.7,.52),(1,0,1.4,.56),(2,5,1.6,.5),(3,2,1.5,.58)]):
        put(fin(me(n,g,c,0,(a,a*.95,.4),(0,-5,-16,-4),TG,[(0,0),(.25,1),(n*.6,.8),(n,0)],(C1+['monster_06','grunt_01','grunt_03','monster_07'][k]+'.ogg',.5,.1,-5),(27,19,.72),k+20,(.8,.1),1.8),-3,-14,fo=.3),f'my_growl{k}')
    # breath: in through the nose, out through the jaws
    for k,(a,b,n) in enumerate([(C1+'breath.ogg',C2+'snore_02.ogg',1.9),(C2+'breath_02.ogg',C1+'snore.ogg',1.7),(C1+'snore.ogg',C2+'breath_02.ogg',2.0)]):
        N=int(n*SR);air=flame(n+.2,70+k)[:N] if 'flame' in globals() else load('4-182613-A')[:N];air=hp(air,250)
        i=norm(hp(speed(load(a),.38),150),-16);o=norm(hp(speed(load(b),.42),90),-16)
        x=mix(n,(norm(air,-17)*env(N,[(0,0),(.35,.5),(.6,.1),(.75,.15),(.95,1),(1.3,.5),(n,0)]),0,0),(fade(i,.08,.2)[:int(.75*SR)],0,-4),(fade(o,.05,.3),.72,-1))
        x=rasp(x,24,17,.35,k+40);put(fin(room(match(x,TB,.75,12),.5,.08),-3,-16,fi=.05,fo=.4),f'my_breath{k}')
    # a snort through the nostrils
    for k,f in enumerate([C1+'grunt_04.ogg',C1+'grunt_05.ogg',C2+'breath_02.ogg']):
        n=.75;N=int(n*SR);air=hp(load('4-182613-A'),200)[int(k*SR):][:N]*env(N,[(0,0),(.03,1),(.16,.6),(.5,0)])
        x=mix(n,(norm(speed(load(f),.5),-15),0,0),(norm(air,-15),.02,-2));put(fin(room(match(x,[-26,-14,-7,-5,-6,-6.5,-8,-13,-20],.7),.4,.07),-3,-14,fo=.15),f'my_snort{k}')
    # hurt: short, higher, angry
    for k,(g,c,s,n) in enumerate([(2,4,0,.95),(1,0,2,.85),(3,1,1,1.0)]):
        put(fin(me(n,g,c,s,(1.0,.92,.8),(-2,-3,-1,-9),[-28,-14,-6.5,-4.5,-5,-6.5,-9.5,-15,-23],[(0,0),(.025,1),(.3,.8),(n,0)],(C1+['hurt_02','hurt_04','hurt_01'][k]+'.ogg',.55,0,-5),(42,30,.3),k+30,(.7,.1),2.4,.62),-1.5,-11.5,fo=.2),f'my_hurt{k}')
    # what rides on the first breath of fire
    for k,(g,c,s,n) in enumerate([(0,5,1,1.15),(3,2,3,1.05),(1,3,0,1.2)]):
        put(fin(me(n,g,c,s,(.8,.72,.7),(0,-3,-4,-6),TM,[(0,0),(.09,1),(.5,.7),(n,0)],None,(36,30,.4),k+50,(.6,.08)),-1.5,-12,fo=.3),f'my_fire{k}')
    # the scream of a dive, falling with it
    for k,(s,c,n) in enumerate([(3,4,1.9),(1,0,1.7)]):
        put(fin(me(n,0,c,s,(.9,.95,.95),(-7,-4,0,-12),[-30,-18,-9,-6,-4.5,-5.5,-8,-13,-21],[(0,0),(.18,.8),(.6,1),(n*.7,.6),(n,0)],None,(46,28,.3),k+60,(1.4,.2),2.2,.55),-1.5,-12,fo=.5),f'my_dive{k}')
    for f in sorted(os.listdir(OUT)): info(f,load(OUT+'/'+f))
    print('before');[info(f,load('/tmp/so/'+f)) for f in['roar0.wav','roar1.wav','elder0.wav','growl0.wav','flap0.wav','fire_on0.wav']]
