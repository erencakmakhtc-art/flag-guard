# Cuts the everyday sounds from freesound.org recordings marked CC0 in the ESC-50 list. Nothing is generated.
# usage: python3 build/audio.py <folder with the ESC-50 wav files>   (names below = clip names in github.com/karolpiczak/ESC-50)
import sys,wave,subprocess,os
import numpy as np
SR=44100;D=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx')
# the same loudness for every take: the loudest tenth of a second decides, sharp peaks are rounded off
def level(x,g=.8,db=-10):
    w=SR//10;x=x/max(1e-4,np.abs(x).max());r=max(np.sqrt((x[i:i+w]**2).mean()) for i in range(0,max(1,len(x)-w//2),w//2));k=min(8,10**(db/20)/max(r,1e-4));return np.tanh(x*k/.95)*.95
def clip(f,a,b,fi=.004,fo=.06,sp=1.,g=.8):
    w=wave.open(f'{D}/{f}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768;x=x[int(a*SR):int(b*SR)].copy()
    if sp!=1:n=int(len(x)/sp);x=np.interp(np.arange(n)*sp,np.arange(len(x)),x)
    x-=x.mean();n1,n2=int(fi*SR),int(fo*SR);x=level(x,g);x[:n1]*=np.linspace(0,1,n1);x[-n2:]*=np.linspace(1,0,n2)**1.5;return x
def loop(f,a,b,x=.5,g=.6):
    y=clip(f,a,b,.001,.001);n=int(x*SR);k=np.linspace(0,1,n);y[:n]=y[:n]*np.sqrt(k)+y[-n:]*np.sqrt(1-k);y=y[:-n];r=np.sqrt((y**2).mean());return np.tanh(y*min(10,.10/r)/.9)*.9
S={
 'sneeze0':clip('4-167642-A-21',0,.72),'sneeze1':clip('2-82538-A-21',.27,1.02),'sneeze2':clip('3-156558-A-21',.12,1.08),
 'laugh0':clip('5-244526-A-26',0,1.25),'laugh1':clip('5-263775-B-26',.85,1.62),'laugh2':clip('3-118487-A-26',.95,2.35),
 'snore0':clip('3-151557-B-28',1.44,3.05,.02,.2),'snore1':clip('1-20545-A-28',0,1.02,.02,.15),
 'inh0':clip('1-30709-A-23',.05,1.0,.02,.1),'exh0':clip('1-30709-A-23',1.8,2.8,.01,.2),'gasp0':clip('2-54962-A-23',.06,1.3,.005,.2),
 'hen0':clip('3-187549-B-6',4.30,4.95),'hen1':clip('3-187549-B-6',1.44,2.12),'hen2':clip('4-234879-A-6',3.55,4.32),
 'rooster0':clip('3-154957-A-1',.30,2.68,.004,.15),'rooster1':clip('4-183487-A-1',1.02,2.25,.004,.12),
 'sheep0':clip('3-140199-C-8',.2,1.52),'sheep1':clip('3-197408-B-8',1.8,3.28),'pig0':clip('1-208757-D-2',2.6,3.24),
 'knock0':clip('3-154378-A-30',.03,.36,.001),'knock1':clip('2-118625-A-30',0,.70,.001),'knock2':clip('5-250026-A-30',.73,.90,.001),
 'creak0':clip('1-51805-B-33',.45,1.05,.01,.1),'creak1':clip('2-91912-B-33',.40,1.0,.01,.1),'creak2':clip('2-123712-A-33',0,.46,.01,.1),
 'pot0':clip('2-173607-A-39',.02,.80,.001,.2),'pot1':clip('3-203375-A-39',0,.58,.001,.15),
 'slurp0':clip('1-87565-A-29',4.12,4.45,.005,.05),'gulp0':clip('2-122763-A-29',3.95,4.2,.005,.05),'cough0':clip('2-123896-A-24',0,.46),
 'bell0':clip('4-150364-A-46',1.0,3.4,.002,.9),'clap0':clip('3-130330-A-22',0,2.35,.02,.5),'fw0':clip('2-117616-A-48',0,.62,.001,.2),'fw1':clip('2-117616-A-48',1.9,2.66,.001,.2),
 'flush0':clip('1-28005-A-18',0,2.1,.02,.5),
 'l_birds':loop('3-181132-A-14',0,5),'l_crick':loop('3-134802-A-13',0,5),'l_fire':loop('3-145774-A-12',0,3.8),'l_wind':loop('5-117773-A-16',0,5,1.),'l_water':loop('3-108451-B-17',.1,3.1),'l_bees':loop('3-104761-A-7',.1,3.7)}
os.makedirs(OUT,exist_ok=True)
for k,x in S.items():subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','pipe:0','-c:a','aac','-b:a','56k',f'{OUT}/{k}.m4a'],input=x.astype(np.float32).tobytes(),check=True)
print(len(S),'sounds')
