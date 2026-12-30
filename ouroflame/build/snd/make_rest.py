from make_fire import *
def R(p): return L+p
def rp(n): return L+'80-CC0-RPG-SFX/'+n+'.ogg'
def bg(n): return L+'25-CC0-bang-sfx/'+n+'.ogg'
def bh(n): return L+'75-cc0-breaking-falling-hit-sfx/bfh1_'+n+'.ogg'
def wo(n): return L+'Micro Pack - Organic Wooshes/'+n+'.wav'
def sp(n): return L+'40-cc0-water-splash-slime-sfx/'+n+'.ogg'
def put(x,n): save(x,n,OUT)
# ---- voices: pig growl (rough body), cow or bull (throat), pig scream (rasp), slowed down
pig=[('2-158746-A',.05,2.02),('2-158746-A',2.55,3.35),('2-158746-C',.02,.82),('2-158746-A',4.15,4.8)]
cow=[('5-202795',1.2,2.2),('5-202795',2.88,3.92),('4-213915-B',2.4,4.0),('1-202111',3.05,4.4),('5-194899-B',1.35,2.5),('4-213915-A',2.2,3.6)]
scr=[('3-233151',.0,1.55),('1-260640-A',.0,1.95),('1-260640-C',.85,2.4),('1-260640-C',2.85,4.8)]
def glide(x,s,d):
    m=int(len(x)*.3); a=speed(x[:m+int(.06*SR)],s*.84,s*1.12,.8); b=speed(x[m:],s*1.12,s*d,1.1); q=int(.04*SR); a=fade(a,0,.04); b=fade(b,.04,0); z=np.zeros(len(a)-q+len(b)); z[:len(a)]+=a; z[len(a)-q:]+=b; return z
def punch(x,at=0,k=.9,t=.07):
    n=len(x); return x*(1+k*np.exp(-np.maximum(0,np.arange(n)/SR-at)/t))
def voice(n,g,c,s,sg_,sc,ss,gains,T,shape,drop=.82,d=2.2,tail=(.9,.10)):
    N=int(n*SR)
    def lay(src,sp0,hpf,lpf):
        x=seg(*src); x=lp(hp(x,hpf),lpf); x=glide(x,sp0,drop)
        if len(x)<N*.8: y=speed(lp(hp(seg(*src),hpf),lpf),sp0*.86,sp0*drop*.86); q=int(.25*SR); x=fade(x,0,.25); z=np.zeros(len(x)-q+len(y)); z[:len(x)]+=x; z[len(x)-q:]+=fade(y,.25,.1); x=z
        return norm(x,-16)
    a=lay(g,sg_,70,3500);b=lay(c,sc,60,5000);e=lay(s,ss,300,9000)
    lo=norm(lp(speed(seg('2-158746-A',.05,2.02),.5,.4),300),-16)
    x=mix(n,(a,0,gains[0]),(b,.02,gains[1]),(e,.03,gains[2]),(lo,0,gains[3])); x*=env(N,shape)
    x=sat(norm(x,-11),d); x=match(x,T,.85,12); x=room(x,*tail); return x
TR=[-26,-12,-5,-4.5,-6.5,-8.5,-12.5,-19,-27]
TE=[-16,-7,-4,-5.5,-8,-10.5,-15,-22,-30]
TK=[-11,-5,-4.5,-6,-8,-10.5,-14.5,-21,-29]
def sh(n,at=.09,hold=.45,mid=.75): return [(0,0),(at,1),(n*hold,.9),(n*.75,mid*.6),(n,0)]
if __name__=='__main__':
    for k,(g,c,s,a,b,d_,n) in enumerate([(0,0,0,.95,.86,.72,1.35),(1,1,1,.9,.95,.62,1.2),(2,4,2,1.0,.8,.66,1.3),(3,2,3,.92,1.0,.7,1.5)]):
        put(fin(voice(n,pig[g],cow[c],scr[s],a,b,d_,(0,-3,-5,-8),TR,sh(n)),-1.5,-12,fo=.25),f'roar{k}')
    for k,(g,c,s,n) in enumerate([(0,3,0,2.3),(1,2,1,2.1)]):
        put(fin(voice(n,pig[g],cow[c],scr[s],.62,.6,.46,(0,-2,-6,-4),TE,sh(n,.14),tail=(1.2,.13)),-1.5,-11.5,fo=.4),f'elder{k}')
    for k,(g,c,s,n) in enumerate([(0,3,1,3.0)]):
        x=voice(n,pig[g],cow[c],scr[s],.5,.46,.44,(0,-1,-4,-3),TK,sh(n,.2,.5),drop=.75,d=2.6,tail=(1.6,.16))
        t=norm(lp(load('5-156999-C')[:len(x)],160),-20); x[:len(t)]+=t*env(len(t),[(0,0),(.3,1),(n,0)])
        put(fin(x,-1.5,-11,fo=.6),f'king{k}')
    # low growl while a dragon draws breath
    for k,(g,r) in enumerate([(0,.55),(1,.6)]):
        n=1.5;N=int(n*SR);x=speed(seg(*pig[g]),r*.9,r*1.15); x=mix(n,(norm(x,-16),0,0),(norm(lp(speed(seg('4-213915-A',2.2,3.6),.42),900),-16),0,-3))*env(N,[(0,0),(.25,.7),(1.1,1),(1.5,0)])
        put(fin(match(sat(norm(x,-12),1.8),[-16,-6,-3.5,-6,-10,-14,-19,-26,-34],.8),-2,-14,fo=.2),f'growl{k}')
    # wings: a slowed swish for the air, a deep puff for the push
    W=['Classic Swish 1','Gentle Swish','Classic Swish 3','Twirl Smol 2']
    for k,w in enumerate(W):
        n=.62;N=int(n*SR); x=load(wo(w)); i=np.argmax(np.convolve(abs(x),np.ones(400)/400,'same')); x=x[max(0,i-int(.12*SR)):i+int(.2*SR)]; x=speed(x,.45)
        puff=lp(hp(speed(load(bg('cannon_0'+'1423'[k]))[:int(.5*SR)],.7),40),190); aw=load('4-182613-A')[int(k*SR):][:N]*env(N,[(0,0),(.12,1),(.22,.6),(.5,0)])
        x=mix(n,(norm(x,-14),0,0),(norm(puff,-14),.07,1),(norm(aw,-16),0,-1)); x=match(x,[-14,-5,-4,-6,-9,-13,-18,-25,-35],.85); put(fin(x*env(N,[(0,0),(.05,1),(.35,.8),(.6,0)]),-3,-16,fo=.2),f'flap{k}')
    # a fire ball leaves a mouth
    for k,(f,b) in enumerate([('spell_fire_04','fw_01'),('spell_fire_03','cannon_05'),('spell_fire_01','cannon_03')]):
        n=1.0;N=int(n*SR); a=speed(load(rp(f)),.8); i=np.argmax(abs(a)); a=a[max(0,i-int(.08*SR)):]; fl=flame(1.2,50+k)[:N]*env(N,[(0,0),(.03,1.1),(.2,.7),(.6,.2),(1,0)])
        x=mix(n,(norm(fl,-14),0,0),(norm(a,-14),0,-4),(norm(lp(load(bg(b)),900),-14),.01,-1)); put(fin(match(sat(x,1.5),[-16,-7,-4.5,-5,-7.5,-10.5,-13,-16,-24],.7),-1.5,-14,fo=.3),f'shot{k}')
    # it passes your ear
    for k in (0,1):
        n=.75;N=int(n*SR);fl=flame(1.2,60+k); e=env(N,[(0,0),(.22,.35),(.34,1),(.42,.8),(.75,0)]); x=hp(speed(fl,1.35,.8),160)[:N]; x=np.pad(x,(0,N-len(x)))*e+norm(np.pad(speed(load(wo('Swish %d'%(k+2))),.6),(int(.2*SR),N))[:N],-16)*.7
        put(fin(match(x,[-24,-13,-8,-5.5,-5.5,-7.5,-10.5,-14,-22],.7),-2,-14,fo=.2),f'whiz{k}')
    # explosions: a real blast, its low push, stones, the fire that is left
    for k,(e,b,r,off) in enumerate([('2-117615-D','cannon_02','rock_falling_04',.17),('2-117615-E','cannon_01','rock_falling_06',.4),('2-117615-C','bang_09','rock_falling_08',3.33)]):
        n=2.2;N=int(n*SR); a=load(e)[int(off*SR):][:int(1.3*SR)]; i=np.argmax(abs(a[:int(.5*SR)])); a=fade(a[max(0,i-300):],.002,.4); lo=lp(speed(load(bg(b)),.5),140); f=flame(2.4,70+k)[:N]*env(N,[(0,0),(.02,1),(.12,.6),(.6,.2),(1.9,0)])
        th=lp(load('4-156993')[int(.8*SR):][:N],900)*env(N,[(0,.3),(.2,1),(2.1,0)])
        x=mix(n,(norm(a,-10),0,0),(norm(lo,-10),.0,1),(norm(f,-14),.02,0),(norm(load(bh(r)),-20),.22,0),(norm(th,-16),.05,0)); x=match(sat(norm(x,-10),2.2),[-9,-4.5,-4.5,-6.5,-9,-11.5,-14.5,-18,-26],.8); x=punch(x)*env(len(x),[(0,1),(.25,.8),(1.0,.4),(2.2,.1)]); put(fin(room(x,1.0,.1),-1,-11,fo=.6),f'boom{k}')
    # spell: cast (air drawn in, glass, a push), and where it lands
    gl=[load(E+'../audio/2-173559-A-39.wav'),load('5-233605'),load('3-203371')]
    fizz=load('2-117617')
    for k,(gem,w) in enumerate([('item_gem_04','Whistle 2'),('item_gem_03','Whistle 4'),('item_gem_04','Whistle 5')]):
        n=1.3;N=int(n*SR); a=load(wo(w)); i=np.argmax(np.convolve(abs(a),np.ones(500)/500,'same')); a=speed(a[max(0,i-int(.2*SR)):i+int(.25*SR)],.6)
        g=speed(load(rp(gem)),[.5,.44,.57][k]); z=fizz[int((k*1.3+.3)*SR):][:N]*env(N,[(0,0),(.12,.5),(.25,1),(.8,.2),(1.2,0)]); f=flame(1.4,80+k)[:N]*env(N,[(0,0),(.14,1),(.4,.4),(1.1,0)])
        th=lp(speed(load(bg('cannon_04')),.7),220)
        x=mix(n,(norm(a,-13),0,0),(norm(g,-15),.07,0),(norm(hp(z,900),-19),.03,0),(norm(f,-15),0,-2),(norm(th,-13),.12,0)); x=match(x,[-18,-8,-6,-6.5,-7,-7.5,-9,-12,-19],.7); put(fin(room(x,1.0,.2,6000),-1.5,-13.5,fo=.5),f'cast{k}')
    for k,(e,off,g) in enumerate([('2-117616-A',0,1),('2-117615-A',1.7,2)]):
        n=2.0;N=int(n*SR); a=load(e)[int(off*SR):]; i=np.argmax(abs(a[:int(.6*SR)])); a=fade(a[max(0,i-300):][:int(.55*SR)],.002,.35); lo=lp(speed(load(bg('cannon_02')),.55),150); s=gl[g]; i=np.argmax(abs(s)); s=speed(s[max(0,i-200):i+int(1.2*SR)],.62)
        z=hp(fizz[int((1+k*1.7)*SR):][:N],1200)*env(N,[(0,0),(.05,1),(.6,.5),(1.8,0)])
        x=mix(n,(norm(a,-11),0,0),(norm(lo,-11),0,1),(norm(s,-15),.03,0),(norm(z,-19),.02,0)); x=match(sat(norm(x,-11),1.8),[-10,-5,-5.5,-7,-8,-9,-10.5,-13,-20],.75); x=punch(x)*env(len(x),[(0,1),(.3,.75),(2,.25)]); put(fin(room(x,1.2,.18,6000),-1,-11.5,fo=.6),f'burst{k}')
    # lightning of the violet clan
    for k,(e,off) in enumerate([('5-156999-A',1.0),('4-156993',.42)]):
        n=1.9;N=int(n*SR); a=load(e)[int(off*SR):][:N]*env(N,[(0,0),(.01,1),(.7,.7),(1.9,0)]); c=load(bh('wood_breaking_0'+'23'[k])); c2=load(bg('shot_02'))
        x=mix(n,(norm(a,-12),.02,0),(norm(hp(c,900),-13),0,0),(norm(c2,-12),0,0),(norm(hp(fade(fizz[int((2+k)*SR):][:int(.7*SR)],.002,.5),2000),-18),0,0)); x=match(sat(norm(x,-11),1.7),[-13,-7,-6,-6,-7.5,-9,-10,-12.5,-18],.75); put(fin(x,-1,-12,fo=.5),f'zap{k}')
    # hits
    for k,(a,b) in enumerate([('hit_03','cannon_03'),('hit_09','cannon_05'),('hit_12','bang_08')]):
        n=.8;N=int(n*SR);f=flame(1.,90+k)[:N]*env(N,[(0,0),(.01,1),(.12,.35),(.5,0)]); lo=lp(load(bg(b)),180)
        x=mix(n,(norm(load(bh(a)),-12),0,0),(norm(lo,-11),0,1),(norm(f,-14),0,0)); x=match(sat(norm(x,-11),2),[-14,-5.5,-4.5,-5.5,-7.5,-10,-13,-17,-25],.8); x=punch(x,0,1.4,.05)*env(len(x),[(0,1),(.12,.6),(.4,.2),(.8,0)]); put(fin(x,-1.5,-12,fo=.25),f'hit{k}')
    for k,(a,b) in enumerate([('hit_05','rock_hit_01'),('hit_11','rock_falling_05')]):
        n=1.0; lo=lp(speed(load(bg('cannon_04')),.55),200); x=mix(n,(norm(lo,-11),0,0),(norm(speed(load(bh(a)),.7),-13),0,0),(norm(load(bh(b)),-17),.03,0)); put(fin(match(sat(norm(x,-11),1.6),[-9,-3.5,-5,-8,-11,-14,-17,-21,-29],.8),-1.5,-12.5,fo=.3),f'thud{k}')
    # fire on scales
    c=hp(np.concatenate(cr),1400)
    for k in (0,1):
        n=.55;N=int(n*SR);f=hp(flame(1.,95+k)[:N],300)*env(N,[(0,0),(.05,1),(.5,0)]); q=c[int((3+k*6.3)*SR):][:N]; x=norm(f,-18)+q/abs(q).max()*.5; put(fin(match(x,[-30,-20,-13,-9,-7.5,-7,-7,-8,-13],.6),-3,-18,fo=.2),f'sizzle{k}')
    # the mountain answers; water; wind
    x=mix(4.2,(norm(lp(load('5-156999-C'),500),-13),0,0),(norm(load('4-161519')[int(1.8*SR):],-14),0,0),(norm(speed(load(bh('rock_falling_09')),.6),-20),.6,0),(norm(speed(load(bh('rock_falling_07')),.55),-20),1.5,0),(norm(speed(load(bh('rock_falling_04')),.6),-20),2.3,0)); x*=env(len(x),[(0,0),(.35,1),(2.4,.9),(4.2,0)]); put(fin(match(sat(norm(x,-12),1.6),[-6,-4,-6,-9,-13,-17,-21,-26,-34],.8),-1.5,-12,fo=.9),'rumble')
    x=mix(1.6,(norm(fade(speed(load(sp('splash_05')),.6),.002,.5),-13),0,0),(norm(speed(load(sp('splash_12')),.5),-14),.05,0),(norm(lp(speed(load(bg('cannon_01')),.7),160),-13),0,0),(norm(fade(load('5-208810-A')[int(3.9*SR):],.1,.6),-16),.05,0)); put(fin(match(x,[-14,-6.5,-6,-6,-7,-8.5,-11,-14,-21],.75),-1.5,-14,fo=.6),'splash')
    TW=[-20,-9,-5.5,-4.5,-6.5,-11,-17,-24,-34]
    def wind(s): 
        n=10.2;x=norm(hp(carpet(n,[load('5-117773')],2.6,s),70),-18)+norm(hp(carpet(n,[load('5-215447'),load('2-74361')],2.4,s+3),150),-19)+norm(hp(carpet(n,air,2.2,s+7),500),-22); return norm(match(x,TW,1),-18)
    a,b,m=wind(1),wind(2),wind(3); put(lim(norm(looped(np.stack([.7*m+.7*a,.7*m+.7*b],1),9,1.0),-18),-3),'l_wind')

    # what the hands and the menu do
    P='/home/claude/facebookincubator/meta-open-sound/systems/instruments/meta-piano/ogg/INSPiano_Vel0%d_%s_01.ogg'
    def pn(n,v=3): return load(P%(v,n))
    CH=[['D6','A6','D7'],['A5','D6','A6'],['D6','E6','A6']]; LOW=['D2','D3','A3']; HIGH=['D4','A4','D5','Fs5','A5']
    for k,ns in enumerate(CH):
        x=mix(1.5,*[(hp(norm(pn(q),-16),300)[:int(1.4*SR)],.055*i,-1.5*(2-i)) for i,q in enumerate(ns)],(norm(speed(load(rp('item_gem_0'+'143'[k])),[1,.8,.9][k]),-18),0,-1),(norm(hp(load('3-203375')[:int(.5*SR)],2500),-26),.02,0)); put(fin(room(x,1.0,.22,8000),-3,-17,fo=.6),f'gem{k}')
    x=mix(1.2,(norm(pn(CH[0][0]),-16),0,0),(norm(pn(CH[0][2]),-16),.13,0)); put(fin(room(hp(x,200),.8,.18,7000),-4,-18,fo=.5),'ok')
    x=mix(.5,(norm(fade(trim(load(L+'100-CC0-SFX/switch_01.ogg'))[:int(.07*SR)],.001,.04),-16),0,0),(norm(fade(trim(load(rp('item_wood_01')))[:int(.12*SR)],.001,.08),-18),.003,-2)); put(fin(x,-4,-19,fo=.08),'ui')
    x=mix(.7,(norm(lp(speed(load(bh('glass_hit_01')),.6),2500),-16),0,0),(norm(lp(speed(load(wo('Gentle Swish')),.5),1200),-18),0,0)); put(fin(x,-4,-18,fo=.2),'dry')
    x=mix(.8,(norm(load(L+'80-CC0-creature-SFX/eat_02.ogg'),-15),.05,0),(norm(speed(load(bh('wood_breaking_01')),.8),-16),0,0)); put(fin(x,-2,-15,fo=.15),'eat')
    A='/home/claude/flag-guard/assets/sfx/'
    r0,r1=load(A+'round0.m4a'),load(A+'round1.m4a')
    x=mix(3.4,(norm(speed(r1,.86),-12),0,0),(norm(lp(load('4-161519')[int(1.8*SR):],700),-18),.1,0)); put(fin(x*env(len(x),[(0,1),(2.3,1),(3.4,0)]),-1.5,-12,fo=.9),'horn')
    lo,hi=LOW,HIGH
    x=mix(4.2,(norm(r0,-13),0,0),*[(norm(pn(q,4),-17),.0+.0*i,0) for i,q in enumerate(lo)],*[(norm(pn(q,3),-17),.35+.16*i,-1) for i,q in enumerate(hi)],(norm(lp(speed(load(bg('cannon_02')),.5),130),-13),0,0)); x*=env(len(x),[(0,1),(3,1),(4.2,0)]); put(fin(room(x,1.4,.16,6000),-1.5,-13.5,fo=1.2),'win')
