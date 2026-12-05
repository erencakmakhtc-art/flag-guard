#!/usr/bin/env python3
# Step 1 of the game's sound: the source takes (ElevenLabs sound generation) and a way to look at them.
#   python3 src.py credits
#   python3 src.py gen [name ...] [--redo]     missing takes -> src/<name>_<i>.mp3
#   python3 src.py sheet [name ...]            spectrogram sheets -> sheet/<name>.png, and a table of measurements
# The key is read from ~/.elevenlabs_key and is never stored here. Step 2 is build.py.
import json, os, subprocess, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'src'); SHEET = os.path.join(HERE, 'sheet')
API = 'https://api.elevenlabs.io/v1'; SR = 44100
Q = ', high quality cinematic game sound effect, isolated single sound, close and clean, no music, no voice'
VQ = ', dry studio recording, close microphone, isolated single voice, no music, no reverb, no other sounds'
# name: (takes, seconds, prompt influence, text[, loop])
S = {
 # steel
 'swoosh':  (6, 1.0, 0.5, 'Single fast sword swing through the air, one sharp tight whoosh of a thin steel blade' + Q),
 'heavy':   (4, 1.5, 0.5, 'Single huge heavy greatsword swing through the air, one deep powerful low whoosh with weight' + Q),
 'hit':     (8, 1.5, 0.5, 'Single sword strike hitting the thick steel armor plate of a combat robot, one hard punchy metallic impact with a crunch' + Q),
 'hitbig':  (6, 2.0, 0.5, 'Single massive greatsword blow smashing into a steel robot chassis, one huge crunching metal impact with a deep boom and small metal debris' + Q),
 'block':   (6, 1.5, 0.5, 'Single sword blow blocked by a thick steel blade, one short heavy dull metal clank' + Q),
 'clang':   (8, 2.0, 0.5, 'Single sword clash, two steel blades colliding hard, bright ringing metallic clang' + Q),
 'parry':   (6, 2.0, 0.5, 'Sword parry: one sharp steel clash, then the blade slides off with a clean high ringing shing' + Q),
 'break':   (6, 2.0, 0.5, 'An armor plate is ripped off a robot: metal snapping and tearing, a brief electric short circuit crackle' + Q),
 'shatter': (6, 3.0, 0.5, 'A metal robot bursts into pieces: one sharp metallic burst, then many steel plates, gears and bolts scatter and clatter on hard ground' + Q),
 'fall':    (6, 2.0, 0.5, 'A heavy armored metal robot body crashes down onto sandy ground, one heavy thud with rattling metal plates' + Q),
 'dodge':   (5, 1.0, 0.5, 'One quick dash whoosh with a short fast robotic servo motor whirr' + Q),
 'swap':    (4, 1.5, 0.5, 'A sword is drawn fast from a metal scabbard, one sharp ringing unsheathe shing' + Q),
 'pick':    (4, 1.5, 0.5, 'A robotic metal hand grabs a steel weapon: short metal scrape, then a solid mechanical clamp lock click' + Q),
 'steps':   (3, 6.0, 0.5, 'A heavy armored robot walks slowly on packed sand: six separate heavy footsteps, each a low thud with a small hydraulic hiss and metal clink, clear silence between steps' + Q),
 'charge':  (4, 2.0, 0.5, 'A robot powers up a strike: a rising electric servo whine building tension, ending with a mechanical lock click' + Q),
 'pdown':   (4, 2.0, 0.5, 'A robot shuts down: its electric motor whines down in pitch to silence, power down' + Q),
 # throats: plain human voices, made into machines by build.py
 'vcryP':   (6, 1.0, 0.5, 'A male warrior gives one short powerful attack shout "HA!", strong heroic voice' + VQ),
 'vcryE':   (6, 1.0, 0.5, 'A brutal deep-voiced male warrior gives one short aggressive guttural attack shout "HRAH!"' + VQ),
 'vshoutP': (5, 2.5, 0.5, 'A male warrior gives one long triumphant victory battle cry, a powerful heroic roar "AAAAAH"' + VQ),
 'vshoutE': (5, 2.5, 0.5, 'A deep-voiced brutal male warrior gives one long menacing angry war cry, a roar' + VQ),
 'vroar':   (4, 3.0, 0.5, 'A giant enraged man gives one very deep long furious roar that grows louder, monstrous' + VQ),
 'vhurt':   (6, 1.0, 0.5, 'A male warrior is hit hard and gives one short pained grunt "UGH!"' + VQ),
 'vdieP':   (4, 2.0, 0.5, 'A male warrior dies: one long falling groan that fades out' + VQ),
 'vdieE':   (6, 1.5, 0.5, 'A deep-voiced male warrior is killed: one short choked death grunt' + VQ),
 # second round: voices with no human throat in them at all, and a weightier pick-up
 'mcry':    (6, 1.5, 0.55, 'A combat robot attacks: one short aggressive synthetic mechanical bark, a deep distorted digital growl burst with a fast servo surge, powerful sci-fi mech, starts immediately' + Q),
 'mshout':  (5, 3.0, 0.55, 'A giant war robot roars in triumph: one long deep synthetic mechanical roar, a distorted metallic horn-like growl with an engine revving up, sci-fi mech, starts immediately' + Q),
 'mhurt':   (6, 1.5, 0.55, 'A combat robot takes damage: one short glitching distorted digital grunt with an electric crackle and stressed metal, starts immediately' + Q),
 'mdie':    (6, 2.5, 0.55, 'A combat robot is destroyed and powers down: a distorted synthetic groan falling in pitch, systems failing, electrical fizz, shutdown' + Q),
 'pick2':   (6, 1.5, 0.55, 'A heavy steel sword is picked up from the ground and gripped: a short solid metallic scrape and a firm low clunk with a soft blade ring' + Q),
 # third round: Spartan throats (deep, human; build.py adds only a trace of machine) and real steel on real armour
 'scryP':   (6, 1.0, 0.55, 'An ancient Spartan warrior gives one short fierce battle shout "HA!", very deep bass male voice, powerful chest voice' + VQ),
 'scryE':   (6, 1.0, 0.55, 'A huge brutal barbarian warrior gives one short savage attack roar "RAAH!", extremely deep bass gravelly male voice' + VQ),
 'sshoutP': (5, 2.5, 0.55, 'An ancient Spartan hoplite gives one long triumphant war cry "AH-OOH!", very deep bass powerful male voice, proud' + VQ),
 'sshoutE': (5, 2.5, 0.55, 'A huge brutal warrior gives one long menacing war cry roar, extremely deep bass gravelly male voice, furious' + VQ),
 'shurt':   (6, 1.0, 0.55, 'A deep-voiced Spartan warrior is struck hard and gives one short pained grunt "UNGH!", very deep bass male voice' + VQ),
 'sdie':    (8, 1.8, 0.55, 'A deep-voiced warrior is killed in battle: one dying groan that falls away, very deep bass male voice' + VQ),
 'hit3':    (8, 1.5, 0.55, 'Single sword strike hitting a knight in steel plate armor, one hard punchy metal impact, real medieval sword combat' + Q),
 'hitbig3': (6, 2.0, 0.55, 'Single massive two-handed sword blow smashing into steel plate armor, one huge heavy metal impact with a deep thud, real medieval combat' + Q),
 'pick3':   (5, 1.5, 0.55, 'A knight picks up a steel sword from stony ground: a short blade scrape on stone and a firm grip on the hilt with a soft steel ring' + Q),
 # deeper throats: most shouts above come out high; these are asked low, and build.py takes only the ones measured low
 'dcry':    (10, 1.0, 0.6, 'A giant Spartan warrior grunts one short deep battle shout "HOOH!", very low-pitched bass voice from the chest, a low growl, not high-pitched, not screaming' + VQ),
 'dshout':  (8, 2.5, 0.6, 'A giant Spartan warrior gives one long deep war cry "AH-OOOH", very low-pitched bass voice, a chest roar like a lion, not high-pitched, not screaming' + VQ),
 'dhurt':   (8, 1.0, 0.6, 'A giant deep-voiced warrior is struck and gives one short low grunt of pain "UGH", very low-pitched bass voice, not high-pitched' + VQ),
 'ddie':    (8, 1.8, 0.6, 'A giant deep-voiced warrior dies with one low groan that sinks and fades, very low-pitched bass voice, not high-pitched' + VQ),
 # fourth round: no throats at all. the fighters speak through armour and steel, the people through the stands.
 'lunge':    (6, 1.0, 0.55, 'A knight in full plate armor lunges forward: one quick heavy armor rattle with a leather creak and chainmail shake, no voice' + Q),
 'bang':     (5, 1.5, 0.55, 'A warrior beats his sword twice against his steel shield as a threat: two loud heavy metal clangs, no voice' + Q),
 'flourish': (5, 2.0, 0.55, 'A sword is raised high in triumph and flourished: a bright ringing steel shing with a swish through the air, no voice' + Q),
 'bodyhit':  (6, 1.0, 0.55, 'A heavy blow lands on a man in plate armor: one deep body thud with an armor rattle, no voice' + Q),
 'collapse': (5, 2.0, 0.55, 'A knight in full plate armor collapses to the ground: a heavy body fall with clattering armor plates, no voice' + Q),
 'gasp':     (5, 2.5, 0.5, 'A huge arena crowd gasps and shouts "OOOH!" together in shock at a brutal hit, starts immediately, no music, no announcer, no whistles'),
 'groan':    (3, 3.0, 0.5, 'A huge arena crowd groans together in disappointment "AWWW" as their champion falls, starts immediately, no music, no announcer, no whistles'),
 # fifth round: the breath of a blow, for when a fighter swings
 'effort':  (14, 1.0, 0.6, 'A deep-voiced warrior swings a heavy sword and gives one short sharp grunt of effort "HUH!", very low-pitched bass voice, not high-pitched, not screaming' + VQ),
 # axes: not a sword's ring but a thick, dull weight
 'axsw':    (5, 1.2, 0.55, 'Single heavy battle axe swung through the air, one deep thick heavy whoosh, low and weighty' + Q),
 'axhit':   (8, 1.5, 0.55, 'Single battle axe chop into steel plate armor, one heavy dull thick metal thunk with a deep impact, not ringing, real medieval combat' + Q),
 'axbig':   (6, 2.0, 0.55, 'Single massive great axe blow crushing steel plate armor, one huge deep heavy crunching thud, very low and thick, real medieval combat' + Q),
 'axblock': (6, 1.5, 0.55, 'A heavy axe blow stopped by a steel blade, one deep dull heavy clank, thick and short, not ringing' + Q),
 # the ring
 'drum':    (4, 3.0, 0.5, 'One single massive deep cinematic war drum hit, a huge taiko boom with a long low tail, no music'),
 'horn':    (4, 4.0, 0.5, 'One single long deep epic war horn blast, powerful low brass, ominous, cinematic, one note, starts immediately, no music, no drums'),
 'crowd':   (5, 5.0, 0.45, 'A huge arena crowd erupts at once into a loud roar and cheering, then slowly settles, no music, no announcer, no whistles'),
 'stands':  (1, 22.0, 0.45, 'Ambience of a large open-air arena: thousands of spectators murmuring steadily, constant even level, no cheers, no announcer, no music, no whistles', True),
}

def key(): return open(os.path.expanduser('~/.elevenlabs_key')).read().strip()
def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None, headers={'xi-api-key': key(), 'Content-Type': 'application/json'})
    try: return urllib.request.urlopen(req, timeout=300).read()
    except urllib.error.HTTPError as e: raise RuntimeError('HTTP %d %s' % (e.code, e.read()[:300].decode('utf-8', 'replace')))
def credits():
    d = json.loads(call('/user/subscription')); print('credits left %d / %d' % (d['character_limit'] - d['character_count'], d['character_limit']))
def one(job):
    n, i = job; e = S[n]; p = os.path.join(SRC, '%s_%d.mp3' % (n, i)); body = {'text': e[3], 'duration_seconds': e[1], 'prompt_influence': e[2], 'model_id': 'eleven_text_to_sound_v2'}
    if len(e) > 4: body['loop'] = True
    for k in range(3):
        try: open(p, 'wb').write(call('/sound-generation?output_format=mp3_44100_192', body)); return '%s_%d ok' % (n, i)
        except Exception as ex: err = ex
    return '%s_%d FAILED %s' % (n, i, err)
def gen(names, redo):
    os.makedirs(SRC, exist_ok=True); jobs = []
    for n in names or S:
        if n not in S: b, i = n.rsplit('_', 1); jobs.append((b, int(i))); continue
        for i in range(S[n][0]):
            if redo or not os.path.exists(os.path.join(SRC, '%s_%d.mp3' % (n, i))): jobs.append((n, i))
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, jobs): print(r, flush=True)

def load(n, i=None):
    """A source take as mono float at 44.1 kHz."""
    p = os.path.join(SRC, n if i is None else '%s_%d.mp3' % (n, i)); w = p[:-4] + '.tmp.wav'
    subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', p, w], check=True); a, sr = sf.read(w); os.remove(w); return a.astype(np.float64)
def measure(a):
    """What can be told without ears: where it starts, how fast it rises, how bright it is, how long it rings, how many separate events."""
    pk = np.abs(a).max() + 1e-9; win = int(SR * 0.003); env = np.sqrt(np.convolve(a * a, np.ones(win) / win, 'same')); ep = env.max() + 1e-9
    on = int(np.argmax(env > ep * 0.1)); top = int(np.argmax(env > ep * 0.9)); rise = (top - on) / SR * 1000
    pre = np.sqrt((a[:max(1, on - int(SR * 0.005))] ** 2).mean()) / ep if on > SR * 0.02 else 0
    seg = a[on:on + int(SR * 0.25)]; sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))); fr = np.fft.rfftfreq(len(seg), 1 / SR); cen = (sp * fr).sum() / (sp.sum() + 1e-9); low = (sp[fr < 150] ** 2).sum() / ((sp ** 2).sum() + 1e-12)
    idx = np.nonzero(env > ep * 0.03)[0]; length = (idx[-1] - on) / SR if len(idx) else 0
    e2 = np.convolve(np.abs(a), np.ones(int(SR * 0.02)) / int(SR * 0.02), 'same'); h = e2[::int(SR * 0.01)]; ev = 0; last = -99
    for k in range(2, len(h)):
        if h[k] > 0.25 * h.max() and h[k] > 2.2 * (h[max(0, k - 6):k - 1].min() + 0.02 * h.max()) and k - last > 12: ev += 1; last = k
    return dict(peak=pk, on=on / SR * 1000, rise=rise, pre=pre, cen=cen, low=low, len=length, events=ev)
def sheet(names):
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    os.makedirs(SHEET, exist_ok=True)
    for n in names or S:
        k = S[n][0] if n in S else 1; fig, ax = plt.subplots(2, k, figsize=(3.2 * k, 5), squeeze=False)
        for i in range(k):
            try: a = load(n, i)
            except Exception: continue
            m = measure(a); print('%-10s peak %.2f  on %4.0f ms  rise %5.1f ms  pre %.3f  centroid %5.0f Hz  low %.2f  len %.2f s  events %d' % ('%s_%d' % (n, i), m['peak'], m['on'], m['rise'], m['pre'], m['cen'], m['low'], m['len'], m['events']))
            t = np.arange(len(a)) / SR; ax[0][i].plot(t, a, lw=0.4); ax[0][i].set_ylim(-1, 1); ax[0][i].set_title('%s_%d' % (n, i), fontsize=9)
            ax[1][i].specgram(a + 1e-9, NFFT=1024, Fs=SR, noverlap=768, cmap='magma', vmin=-110, vmax=-30); ax[1][i].set_ylim(0, 12000)
        fig.tight_layout(); fig.savefig(os.path.join(SHEET, n + '.png'), dpi=70); plt.close(fig)
if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''; rest = [x for x in sys.argv[2:] if not x.startswith('--')]
    if c == 'credits': credits()
    elif c == 'gen': gen(rest, '--redo' in sys.argv); credits()
    elif c == 'sheet': sheet(rest)
    else: print('credits | gen | sheet')
