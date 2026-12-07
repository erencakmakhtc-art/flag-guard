#!/usr/bin/env python3
# The fighters' voices: ElevenLabs speech (eleven_v3, voices made for game characters) asked for shouts, grunts and groans.
#   python3 tts.py gen        missing takes -> tts/<voice>_<line>_<i>.mp3
#   python3 tts.py table      length, pitch and voicing of every take
# The key is read from ~/.elevenlabs_key and is never stored here.
import json, os, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); TTS = os.path.join(HERE, 'tts')
VOICES = {'harry': 'SOYHLrjzK2X1ezoPC6cr', 'adam': 'pNInz6obpgDQGcFmaJgB', 'callum': 'N2lVS1w4EtoT3dr4eOWO', 'brian': 'nPczCjzI2devNBz1zQrb', 'jack': '9tcTk4utUnfBKIK4wGV8'}
LINES = {   # line: (takes, text)
 'cry1':  (3, '[shouts fiercely] HAH!'),
 'cry2':  (3, '[battle cry] HRAAH!'),
 'cry3':  (3, '[shouting with rage] YAAAH!'),
 'eff1':  (3, '[grunts with effort] Hngh!'),
 'eff2':  (3, '[short sharp exhale of effort] Huh!'),
 'eff3':  (4, '[grunts] Hup!'),
 'eff4':  (4, '[sharp grunt of exertion] Hah!'),
 'war1':  (3, '[roaring war cry, very loud] RAAAAAAAAAGH!'),
 'war2':  (3, '[triumphant victory roar] AAAAAAAH-HOOOO!'),
 'hurt1': (3, '[grunts in pain] Ugh!'),
 'hurt2': (3, '[cries out in pain] Aargh!'),
 'die1':  (3, '[dying groan, fading] Aaaaghhh...'),
 # vikings: guttural, gravelly, from the chest (python3 tts.py gen vk harry callum jack adam)
 'natk':    (4, '[a man swinging a sword, one short sharp shout of effort, natural voice] Hah!'),
 'nah':     (4, '[a man struck in a fight, one short natural cry of pain] Ah!'),
 'vkcry1':  (3, '[guttural viking battle roar, deep and gravelly] RAAGH!'),
 'vkcry2':  (3, '[deep savage growling shout] HRUH!'),
 'vkcry3':  (3, '[berserker shout, low and rough] HOOAH!'),
 'vkeff1':  (3, '[deep gruff grunt] Hrmph!'),
 'vkeff2':  (3, '[low guttural grunt of effort] Urgh!'),
 'vkwar1':  (3, '[long deep viking war roar, guttural and gravelly] OOOORRRAAAAAGH!'),
 'vkwar2':  (3, '[berserker victory roar, deep chest voice] HRAAAAAAAAH!'),
 'vkhurt1': (3, '[deep gruff grunt of pain] Urgh!'),
 'vkhurt2': (3, '[low growl of pain] Grrah!'),
 'vkdie1':  (3, '[deep dying growl, fading away] Hrrrraaaghh...'),
 'vkwin1':  (4, '[short triumphant viking shout, guttural] HAAAH!'),
 'vkwin2':  (4, '[short victorious roar, deep and rough] RAAH!'),
}
def key(): return open(os.path.expanduser('~/.elevenlabs_key')).read().strip()
def one(job):
    v, l, i = job; p = os.path.join(TTS, '%s_%s_%d.mp3' % (v, l, i))
    req = urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/%s?output_format=mp3_44100_128' % VOICES[v], data=json.dumps({'text': LINES[l][1], 'model_id': 'eleven_v3'}).encode(), headers={'xi-api-key': key(), 'Content-Type': 'application/json'})
    for k in range(3):
        try: open(p, 'wb').write(urllib.request.urlopen(req, timeout=180).read()); return None
        except urllib.error.HTTPError as e: err = 'HTTP %d %s' % (e.code, e.read()[:200])
        except Exception as e: err = str(e)
    return '%s_%s_%d FAILED %s' % (v, l, i, err)
def gen(voices):
    pre = voices[0] if voices and voices[0] not in VOICES else ''; voices = [v for v in voices if v in VOICES]   # a first word that is no voice: only lines that start with it
    os.makedirs(TTS, exist_ok=True); jobs = [(v, l, i) for v in voices or VOICES for l in LINES if l.startswith(pre) for i in range(LINES[l][0]) if not os.path.exists(os.path.join(TTS, '%s_%s_%d.mp3' % (v, l, i)))]
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, jobs):
            if r: print(r, flush=True)
    print('made', len(jobs))
def table():
    import numpy as np, subprocess, soundfile as sf
    sys.argv = ['x']; from build import f0_of, cut, env_of, SR
    for f in sorted(os.listdir(TTS)):
        if not f.endswith('.mp3'): continue
        p = os.path.join(TTS, f); w = p[:-4] + '.tmp.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', p, w], check=True); a, _ = sf.read(w); os.remove(w); x = cut(a.astype(float), floor=0.03)
        e = env_of(x, 20); gaps = int(((e[1:] < 0.05 * e.max()) & (e[:-1] >= 0.05 * e.max())).sum())
        print('%-18s %.2f s  %3.0f Hz  bursts %d  peak %.2f' % (f[:-4], len(x) / SR, f0_of(x), gaps, np.abs(a).max()))
if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''
    if c == 'gen': gen(sys.argv[2:])
    elif c == 'table': table()
    else: print('gen | table')
