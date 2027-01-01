# The sounds of the game: takes that other games of this family already use, and cuts of CC0 recordings (see LICENSES.txt). Nothing is generated.
# usage: python3 build/audio.py <folder with the ESC-50 wav files named below>
import sys,wave,subprocess,os,shutil
import numpy as np
SR=44100;D=sys.argv[1];H=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(H,'..','sfx');G=os.path.join(H,'..','..')
FROM={'last-knight':'break0 break2 clang0 clang1 clang2 block0 block1 block2 block3 hit0 hit1 hit2 hit3 hit4 hitbig0 hitbig1 hitbig2 hitbig3 fall0 fall1 fall2 fall3 heavy0 heavy1 parry0 parry1 parry2 step0 step1 step2 step3 step4 step5 swoosh0 swoosh1 swoosh2 swoosh3 round0 round1 pick0 pick1 hurt0 xhurt0 xhurt2 xhurt3 swap0 music0',
 'ouroflame':'roar0 roar1 growl0 growl1 thud0 thud1 boom0 whiz0 whiz1 flap0 flap1','barrel':'hen0 hen1 hen2 rooster0 pig0 sheep0 sheep1 slurp0 gasp0 laugh0 laugh1 laugh2 clap0 l_birds l_wind l_crick fw0 fw1'}
for g,L in FROM.items():
    for n in L.split():shutil.copy(f'{G}/{g}/sfx/{n}.m4a',f'{OUT}/{n}.m4a')
def clip(f,a,b,fi=.004,fo=.06,sp=1.,db=-12):
    w=wave.open(f'{D}/{f}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;x=x[int(a*SR):int(b*SR)].copy()
    if sp!=1:n=int(len(x)/sp);x=np.interp(np.arange(n)*sp,np.arange(len(x)),x)
    x-=x.mean();w=SR//10;x/=max(1e-4,np.abs(x).max());r=max(np.sqrt((x[i:i+w]**2).mean()) for i in range(0,max(1,len(x)-w//2),w//2));x=np.tanh(x*min(8,10**(db/20)/r)/.95)*.95
    n1,n2=int(fi*SR),int(fo*SR);x[:n1]*=np.linspace(0,1,n1);x[-n2:]*=np.linspace(1,0,n2)**1.5;return x
S={'cheer0':clip('5-221567-A-22',0,4.4,.05,2.6),'cheer1':clip('5-221568-A-22',0,3.6,.05,2.0),'frog0':clip('5-187201-B-4',3.15,3.62,.01,.15,.8),'frog1':clip('5-187201-B-4',.74,1.02,.01,.1,.75)}
for n,x in S.items():
    w=wave.open('/tmp/a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close();subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/a.wav','-c:a','aac','-b:a','80k',f'{OUT}/{n}.m4a'],check=True)
print(len(os.listdir(OUT)),sum(os.path.getsize(f'{OUT}/{n}') for n in os.listdir(OUT))//1024,'KB')
