#!/usr/bin/env python3
# The game's sounds, made with ElevenLabs sound generation, then trimmed, levelled and written to assets/sfx/*.m4a.
#   python3 gen.py credits            credits left
#   python3 gen.py gen [name ...]     generate the missing raw takes (raw/<name>_<i>.mp3); add --redo to replace
#   python3 gen.py proc               trim, level, encode -> ../../assets/sfx, prints a table (peak/rms/length)
# The key is read from ~/.elevenlabs_key and is never stored here.
import json, os, subprocess, sys, urllib.error, urllib.request, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); RAW = os.path.join(HERE, 'raw'); OUT = os.path.join(HERE, '..', '..', 'assets', 'sfx')
API = 'https://api.elevenlabs.io/v1'
DRY = ', dry, close microphone, no music, no reverb tail'
# name: (variants, seconds, prompt influence, target peak, text)
S = {
 'swoosh': (3, 0.5, 0.6, 0.55, 'A long steel sword swung fast through the air once, one short sharp whoosh with a faint metallic shimmer' + DRY),
 'heavy':  (2, 0.8, 0.6, 0.7, 'A huge heavy steel greatsword swung with full force through the air, one deep powerful whoosh' + DRY),
 'hit':    (4, 0.6, 0.65, 0.85, 'A steel sword strikes the armour plate of a metal robot: one hard punchy metallic impact, dented sheet metal crunch, short' + DRY),
 'hitbig': (3, 1.0, 0.65, 0.95, 'A heavy steel sword smashes into a big metal robot body: one massive crunching metal impact, plate buckles, a few small bolts and metal fragments scatter, powerful low thump' + DRY),
 'block':  (3, 0.6, 0.65, 0.8, 'A sword blow is stopped by a thick steel blade held firm: one short dull heavy metal clank, hardly any ring' + DRY),
 'clang':  (3, 1.0, 0.65, 0.85, 'Two steel swords clash hard edge to edge: one bright loud metallic clang with a short ringing tail' + DRY),
 'parry':  (3, 1.2, 0.65, 0.9, 'A perfect sword parry: one sharp bright steel-on-steel clash immediately followed by the blade scraping and sliding off with a clean high ringing shing' + DRY),
 'break':  (3, 1.0, 0.65, 0.85, 'A piece of metal armour is torn off a robot: metal snaps and rips, a short electric servo whine cuts out, the plate clatters' + DRY),
 'shatter':(3, 1.6, 0.6, 0.95, 'A metal robot bursts apart into many pieces: one sharp metallic burst, then dozens of steel plates, gears and bolts scatter and clatter over hard sand' + DRY),
 'fall':   (3, 0.9, 0.6, 0.8, 'A heavy armoured metal robot body falls and slams onto packed sand: one heavy thud with rattling armour plates' + DRY),
 'die':    (3, 1.2, 0.6, 0.7, 'A combat robot is destroyed and shuts down: a short distorted low robotic groan while its motor quickly winds down in pitch to silence' + DRY),
 'hurt':   (3, 0.7, 0.6, 0.85, 'A robot knight takes a hard blow: a metal impact with a short pained low robotic grunt through a metal helmet' + DRY),
 'shout':  (3, 1.8, 0.55, 0.9, 'Triumphant war cry of a giant robot knight: a long deep powerful male roar "RAAAAH" with a metallic, vocoded, mechanical voice echoing inside a steel helmet, starts immediately, no music'),
 'cry':    (4, 0.7, 0.55, 0.75, 'Short aggressive attack shout of a robot warrior: one quick deep "HAH!" battle grunt with a metallic synthetic robot voice inside a steel helmet, starts immediately' + DRY),
 'roar':   (2, 2.2, 0.55, 0.95, 'An enormous enraged war robot roars: a very deep monstrous distorted mechanical growl rising into a furious metallic roar, engines revving up, menacing, starts immediately, no music'),
 'dodge':  (3, 0.5, 0.6, 0.5, 'A robot in armour dashes aside very quickly: a short air whoosh with a quick small servo motor whirr and a light armour rattle' + DRY),
 'swap':   (2, 0.7, 0.65, 0.6, 'A steel sword is drawn quickly from a metal scabbard: one sharp ringing shing' + DRY),
 'pick':   (2, 0.7, 0.65, 0.6, 'A robot hand grabs a heavy steel weapon off the ground: metal scrape on sand, then a solid mechanical clamp click' + DRY),
 'step':   (5, 0.5, 0.65, 0.5, 'One single footstep of a heavy metal robot on packed sand: a short low thud with a small metallic clink of armour and a tiny servo tick' + DRY),
 'charge': (2, 1.0, 0.6, 0.6, 'A robot powers up a strike: a short rising electric motor whine building tension, ending in a soft metallic lock click' + DRY),
 'horn':   (2, 3.0, 0.55, 0.8, 'A single long deep war horn blast in a large arena, brassy and ominous, slightly metallic, one note, starts immediately, no music, no drums'),
 'crowd':  (3, 3.5, 0.5, 0.7, 'A large arena crowd suddenly erupts into a loud excited roar and cheer right at the start, then slowly settles, no music, no announcer, no whistles'),
 'stands': (1, 12.0, 0.5, 0.5, 'Constant ambience of a large open-air arena crowd waiting: thousands of spectators murmuring and chattering steadily, even level, no sudden cheers, no announcer, no music, no whistles'),
}

def key(): return open(os.path.expanduser('~/.elevenlabs_key')).read().strip()
def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None, headers={'xi-api-key': key(), 'Content-Type': 'application/json'})
    try: return urllib.request.urlopen(req, timeout=240).read()
    except urllib.error.HTTPError as e: raise RuntimeError('HTTP %d %s' % (e.code, e.read()[:300].decode('utf-8', 'replace')))
def credits():
    d = json.loads(call('/user/subscription')); print('credits left %d / %d' % (d['character_limit'] - d['character_count'], d['character_limit']))
def one(job):
    n, i = job; v, sec, inf, pk, text = S[n]; p = os.path.join(RAW, '%s_%d.mp3' % (n, i))
    try: open(p, 'wb').write(call('/sound-generation', {'text': text, 'duration_seconds': sec, 'prompt_influence': inf})); return '%s_%d ok' % (n, i)
    except Exception as e: return '%s_%d FAILED %s' % (n, i, e)
def gen(names, redo):
    os.makedirs(RAW, exist_ok=True); jobs = []
    for n in names or S:
        if '_' in n: b, i = n.rsplit('_', 1); jobs.append((b, int(i))); continue
        for i in range(S[n][0]):
            if redo or not os.path.exists(os.path.join(RAW, '%s_%d.mp3' % (n, i))): jobs.append((n, i))
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, jobs): print(r)
def load(p):
    w = p[:-4] + '.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', p, w], check=True)
    f = wave.open(w); a = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float64) / 32768; f.close(); os.remove(w); return a
def proc():
    os.makedirs(OUT, exist_ok=True); man = {}; sr = 44100
    for n in S:
        v, sec, inf, pk, text = S[n]; k = 0
        for i in range(v):
            p = os.path.join(RAW, '%s_%d.mp3' % (n, i))
            if not os.path.exists(p): print('%-10s missing' % ('%s_%d' % (n, i))); continue
            a = load(p); peak = np.abs(a).max(); env = np.abs(a); win = int(sr * 0.004); sm = np.convolve(env, np.ones(win) / win, 'same')
            if n != 'stands':
                on = np.argmax(sm > peak * 0.06); a = a[max(0, on - int(sr * 0.003)):]; sm = sm[max(0, on - int(sr * 0.003)):]
                idx = np.nonzero(sm > peak * 0.012)[0]; end = min(len(a), idx[-1] + int(sr * 0.03)) if len(idx) else len(a); a = a[:end]
                f = min(len(a), int(sr * 0.04)); a[-f:] *= np.linspace(1, 0, f); a[:64] *= np.linspace(0, 1, 64)
            rms = np.sqrt((a ** 2).mean()); a = a * (pk / max(peak, 1e-6))
            note = ' <-- nearly EMPTY' if peak < 0.05 or len(a) < sr * 0.08 else ''
            print('%-10s raw peak %.2f rms %.3f  kept %.2fs  attack at %.0f ms%s' % ('%s_%d' % (n, i), peak, rms, len(a) / sr, 1000 * np.argmax(np.abs(a) > 0.5 * pk) / sr, note))
            w = os.path.join(OUT, '_t.wav'); f = wave.open(w, 'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); f.close()
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '80000' if n != 'stands' else '64000', w, os.path.join(OUT, '%s%d.m4a' % (n, k))], check=True); os.remove(w); k += 1
        man[n] = k
    print(json.dumps(man)); print('total bytes', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)))
if __name__ == '__main__':
    c = sys.argv[1] if len(sys.argv) > 1 else ''; rest = [x for x in sys.argv[2:] if not x.startswith('--')]
    if c == 'credits': credits()
    elif c == 'gen': gen(rest, '--redo' in sys.argv); credits()
    elif c == 'proc': proc()
    else: print(__doc__ or 'credits | gen | proc')
