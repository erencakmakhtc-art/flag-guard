#!/usr/bin/env python3
# Step 2 of the game's sound: the chosen source takes (src.py) are cut, layered, turned into machine voices, set in the
# arena and mastered -> ../../assets/sfx/<name><i>.m4a (stereo). Prints the table the game needs (SNDN) and measurements.
#   python3 build.py [name ...]      all, or only the named sounds
#   python3 build.py --wav           also keep wav copies in out/ (for looking at, see src.py sheet)
import json, os, subprocess, sys
import numpy as np, soundfile as sf
from scipy import signal
from src import load, measure, SR

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'sfx'); WAV = os.path.join(HERE, 'out')
rng = np.random.default_rng(7)

# ---------------------------------------------------------------- small tools
def sos(kind, f, order=2): return signal.butter(order, f, kind, fs=SR, output='sos')
def hp(x, f, o=2): return signal.sosfilt(sos('hp', f, o), x, axis=0)
def lp(x, f, o=2): return signal.sosfilt(sos('lp', f, o), x, axis=0)
def bp(x, a, b, o=2): return signal.sosfilt(sos('bp', [a, b], o), x, axis=0)
def peakeq(x, f, db, q=1.0):
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q); b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return signal.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)
def shelf(x, f, db):   # high shelf
    A = 10 ** (db / 40); w = 2 * np.pi * f / SR; c = np.cos(w); al = np.sin(w) / 2 * np.sqrt(2); s = 2 * np.sqrt(A) * al
    b = [A * ((A + 1) + (A - 1) * c + s), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - s)]; a = [(A + 1) - (A - 1) * c + s, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - s]
    return signal.lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0)
def norm(x, pk=1.0): return x * (pk / (np.abs(x).max() + 1e-9))
def rms(x): return float(np.sqrt((x ** 2).mean() + 1e-12))
def env_of(a, ms=3): w = max(1, int(SR * ms / 1000)); return np.sqrt(np.convolve(a * a, np.ones(w) / w, 'same'))
def cut(a, pre=0.002, floor=0.012, tail=0.05, maxlen=None, fade=0.05):
    """From just before the sound starts to where it has died away."""
    e = env_of(a); ep = e.max() + 1e-9; on = int(np.argmax(e > ep * 0.08)); a = a[max(0, on - int(SR * pre)):]; e = e[max(0, on - int(SR * pre)):]
    idx = np.nonzero(e > ep * floor)[0]; end = min(len(a), (idx[-1] if len(idx) else len(a)) + int(SR * tail))
    if maxlen: end = min(end, int(SR * maxlen))
    a = a[:end].copy(); f = min(len(a), int(SR * fade)); a[-f:] *= np.linspace(1, 0, f) ** 2; a[:32] *= np.linspace(0, 1, 32); return a
def pad(a, n): return np.concatenate([a, np.zeros(max(0, n - len(a)))])
def mix(*parts):
    """(signal, gain, offset seconds) ... -> one signal"""
    n = max(len(p[0]) + int(SR * (p[2] if len(p) > 2 else 0)) for p in parts); out = np.zeros(n)
    for p in parts: o = int(SR * (p[2] if len(p) > 2 else 0)); out[o:o + len(p[0])] += p[0] * p[1]
    return out
def rate(a, r): return signal.resample(a, max(8, int(len(a) / r)))   # r > 1: shorter and higher
def punch(a, amount=0.6, ms=9): t = np.arange(len(a)) / SR; return a * (1 + amount * np.exp(-t / (ms / 1000)))
def sub(f0, f1, dur, curve=28):
    """The weight under a blow: a sine that drops as it dies."""
    t = np.arange(int(SR * dur)) / SR; f = f1 + (f0 - f1) * np.exp(-t * curve); ph = 2 * np.pi * np.cumsum(f) / SR; return np.sin(ph) * np.exp(-t * 5.5 / dur) * np.minimum(1, t / 0.002)
def sat(x, drive): return np.tanh(x * drive / (np.abs(x).max() + 1e-9)) / np.tanh(drive)

# ---------------------------------------------------------------- the arena: every sound stands in the same place
def _ir(rt, seed):
    r = np.random.default_rng(seed); n = int(SR * (rt * 1.3 + 0.05)); t = np.arange(n) / SR; out = np.zeros((n, 2))
    for c in range(2):
        x = r.standard_normal(n) * np.exp(-t * 6.91 / rt); x = lp(hp(x, 280), 5200 - 2200 * np.minimum(1, t / rt)[-1] * 0 + 0, 1); d = int(SR * 0.016); y = np.zeros(n); y[d:] = x[:n - d] * np.minimum(1, np.arange(n - d) / (SR * 0.012))
        for k, (ms, g) in enumerate([(9, .5), (14, .42), (21, .36), (29, .3), (37, .22)]):   # the near walls, left and right in turn
            if k % 2 == c: y[int(SR * ms / 1000)] += g * 6
        out[:, c] = lp(y, 6000, 1)
    return out / np.sqrt((out ** 2).sum(axis=0)).mean()
IR = {'short': _ir(0.45, 1), 'ring': _ir(0.85, 2), 'big': _ir(1.6, 3)}
def space(a, send_db=-16, kind='ring', echo=0.0, width=0.0):
    """Mono -> stereo: the dry sound in the middle, the arena around it; echo: a slap back from the far wall."""
    ir = IR[kind]; n = len(a) + len(ir); out = np.zeros((n, 2)); g = 10 ** (send_db / 20)
    for c in range(2): out[:, c] = pad(a, n) + g * pad(signal.fftconvolve(a, ir[:, c]), n)[:n]
    if width: s = hp(pad(a, n), 900) * width; d = int(SR * 0.011); s2 = np.concatenate([np.zeros(d), s[:-d]]); out[:, 0] += s2; out[:, 1] -= s2
    if echo:
        for k, (ms, c) in enumerate([(165, 0), (240, 1)]): d = int(SR * ms / 1000); e = lp(hp(a, 300), 3200) * echo * (0.8 ** k); m = min(len(e), n - d); out[d:d + m, c] += e[:m]; out[d:d + m, 1 - c] += e[:m] * 0.4
    e = np.abs(out).max(axis=1); idx = np.nonzero(e > e.max() * 0.004)[0]; out = out[:idx[-1] + int(SR * 0.03)]; f = min(len(out), int(SR * 0.06)); out[-f:] *= (np.linspace(1, 0, f) ** 2)[:, None]; return out
def master(st, drive=1.6, air=1.5, low=35):
    st = hp(st, low); st = shelf(st, 7000, air); pk = np.abs(st).max() + 1e-9; st = np.tanh(st * drive / pk) / np.tanh(drive); return st * 0.89

# ---------------------------------------------------------------- the machine voice
def robot(x, f0, bend=(1.12, 0.9), slow=1.0, growl=0.0, ring=58, comb_ms=2.9, drive=2.2, dry=0.14, bands=26, contour=None, noisy=0.35):
    """A human throat in, a machine out. A channel vocoder: the voice only shapes the spectrum, the pitch is the machine's own
    (two detuned saws on a fixed, falling pitch), then a ring modulator's rasp and the hollow ring of a steel helmet."""
    if slow != 1.0: x = rate(x, 1 / slow)   # larger body: longer, with lower resonances
    n = len(x); t = np.arange(n) / SR; x = hp(x, 70)
    f = contour(t / (n / SR)) * f0 if contour else f0 * np.linspace(bend[0], bend[1], n)
    car = np.zeros(n)
    for det in (1.0, 1.007):
        ph = 2 * np.pi * np.cumsum(f * det) / SR
        for k in range(1, int(10000 / f.min()) + 1):
            m = (k * f * det) < 10000
            if not m.any(): break
            car += np.sin(k * ph) * m / k
    if growl: car *= 1 + growl * np.sign(np.sin(np.pi * np.cumsum(f) / SR))   # every other cycle louder: an octave below, rough
    nz = rng.standard_normal(n); edges = np.geomspace(85, 10000, bands + 1); out = np.zeros(n); lpe = sos('lp', 38)
    for i in range(bands):
        lo, hi = edges[i], edges[i + 1]; s = sos('bp', [lo, hi]); c = np.sqrt(lo * hi); e = np.maximum(0, signal.sosfilt(lpe, np.abs(signal.sosfilt(s, x))))
        src = car if c < 2600 else car * (1 - noisy) + nz * noisy * 3 if c < 5500 else car * 0.3 + nz * 2   # breath and hiss stay breath and hiss
        cb = signal.sosfilt(s, src); out += cb / (rms(cb) + 1e-9) * e
    out = out / (rms(out) + 1e-9) * rms(x)
    rm = bp(x, 200, 4000) * np.sin(2 * np.pi * ring * t); y = out * 0.8 + rm * 0.3 + hp(x, 1800) * dry * 2
    D = int(SR * comb_ms / 1000); a = np.zeros(D + 1); a[0] = 1; a[D] = -0.58; yc = signal.lfilter([1], a, y); y = y * 0.62 + yc / (rms(yc) + 1e-9) * rms(y) * 0.45   # the helmet
    y = peakeq(peakeq(y, 1150, 4, 1.6), 2900, 3.5, 1.8); y = lp(hp(y, 75), 8200); y = sat(y, drive)
    ev = env_of(x, 8); y *= np.minimum(1, ev / (ev.max() * 0.02 + 1e-9))   # silent where the throat was silent
    return y
def shutdown(y, start=0.35):
    """The voice of a machine going dark: it dulls and stutters as the power leaves it."""
    n = len(y); u = np.clip((np.arange(n) / n - start) / (1 - start), 0, 1); d = lp(y, 500); y = y * (1 - u) + d * u * 1.6
    st = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(26 - 14 * u) / SR)); return y * (1 - 0.75 * u * (1 - st)) * (1 - 0.6 * u ** 2)

# ---------------------------------------------------------------- the machine voice, second kind: the performance is kept
def stretch(x, f, N=2048, H=512):
    """Phase vocoder: f times as long, same pitch."""
    w = np.hanning(N); x = np.concatenate([np.zeros(N), x, np.zeros(N)]); pos = np.arange(0, len(x) - N - H, H / f); out = np.zeros(int(len(pos) * H + N)); ph = None; om = 2 * np.pi * np.arange(N // 2 + 1) * H / N
    for k, p0 in enumerate(pos):
        i = int(p0); A = np.fft.rfft(x[i:i + N] * w); B = np.fft.rfft(x[i + H:i + H + N] * w)
        if ph is None: ph = np.angle(A)
        out[k * H:k * H + N] += np.fft.irfft(np.abs(A) * np.exp(1j * ph)) * w; d = np.angle(B) - np.angle(A) - om; ph = ph + om + (d - 2 * np.pi * np.round(d / (2 * np.pi)))
    return out[int(N * f):int(N * f) + int((len(x) - 2 * N) * f)] * (2 * H / N) * 1.33
def pitch(x, semis): r = 2 ** (semis / 12); y = stretch(x, 1 / r) if abs(semis) > 0.01 else x; return signal.resample(y, len(x))
def flange(y, ms=2.4, depth=0.9, hz=0.7, fb=0.55, seed=0):
    """A short delay that drifts and feeds back: the voice comes out of a metal body."""
    n = len(y); d = (ms + depth * np.sin(2 * np.pi * hz * np.arange(n) / SR + seed)) * SR / 1000; out = np.zeros(n); buf = np.zeros(n)
    for i in range(n):
        j = i - d[i]; k = int(j); v = 0.0
        if k > 0: fr = j - k; v = buf[k] * (1 - fr) + buf[k + 1] * fr if k + 1 < i else buf[k]
        buf[i] = y[i] + fb * v; out[i] = y[i] + 0.85 * v
    return out
def cine(x, semis=-3, big=1.0, sub=0.35, ring=28, ringmix=0.16, grit=2.4, voc=0.22, f0=100, fl=(2.4, 0.9, 0.7), maxlen=None):
    """The film kind of machine voice: the shout itself, lowered and made larger, an octave of itself underneath, spoken
    through steel (flanger and a fixed helmet resonance), a little rasp and a thin synthetic sheen on top."""
    if big != 1.0: x = rate(x, 1 / big)
    x = hp(x, 70); n = len(x); t = np.arange(n) / SR; lo = pitch(x, semis); y = lo + sub * lp(pitch(x, semis - 12), 900) * 1.4
    y = y * (1 - ringmix) + ringmix * 2 * bp(lo, 150, 3500) * np.sin(2 * np.pi * ring * t)
    if voc: v = robot(x, f0, bend=(1.08, 0.92), drive=1.5, dry=0); y = y + voc * v[:n] * rms(y) / (rms(v) + 1e-9)
    y = flange(y, *fl); D = int(SR * 0.0052); a = np.zeros(D + 1); a[0] = 1; a[D] = -0.42; yc = signal.lfilter([1], a, y); y = 0.75 * y + 0.3 * yc * rms(y) / (rms(yc) + 1e-9)
    y = peakeq(peakeq(peakeq(y, 160, 3, 0.8), 1300, 3, 1.4), 3200, 2.5, 1.5); y = lp(y, 7500); y = sat(y, grit)
    if maxlen and len(y) > SR * maxlen: y = y[:int(SR * maxlen)]; f = int(SR * 0.09); y[-f:] *= np.linspace(1, 0, f) ** 2
    return y
def f0_of(x):
    """The pitch of a shout: the median over its loud frames (autocorrelation, 60 to 450 Hz, the longest period that fits)."""
    fs = []; w = int(SR * 0.06); e = env_of(x, 20); xl = lp(x, 1200)
    for c in range(w, len(x) - w, int(SR * 0.03)):
        if e[c] < 0.25 * e.max(): continue
        seg = xl[c - w:c + w]; seg = seg - seg.mean(); ac = np.correlate(seg, seg, 'full')[len(seg) - 1:]; ac /= ac[0] + 1e-9; lo, hi = int(SR / 450), int(SR / 60); k = lo + int(np.argmax(ac[lo:hi]))
        for m in (2, 3):
            if k * m < hi and ac[k * m - 3:k * m + 4].max() > 0.9 * ac[k]: k = k * m - 3 + int(np.argmax(ac[k * m - 3:k * m + 4]))
        fs.append(SR / k)
    return float(np.median(fs)) if fs else 150.0
def spartan(x, target=95, most=-4.0, robo=0.10, grit=1.7, maxlen=None):
    """A Spartan's throat, deep and human; the machine is only a trace in it: the shout is slowed until its pitch sits near
    `target` (never raised, never more than `most` semitones down), given chest, then a thin vocoder sheen, a faint octave
    below and a breath of helmet are mixed in at `robo`."""
    x = hp(x, 60); f = f0_of(x); semis = float(np.clip(12 * np.log2(target / f), most, 0)); y = rate(x, 2 ** (semis / 12)); n = len(y)
    y = peakeq(peakeq(y, 150, 4, 0.8), 2800, 2, 1.2); nat = rms(y)
    if robo:
        v = robot(y, f * 2 ** (semis / 12), bend=(1.04, 0.94), drive=1.4, dry=0)[:n]; o = lp(pitch(y, -12), 700); D = int(SR * 0.0041); a = np.zeros(D + 1); a[0] = 1; a[D] = -0.45; c = signal.lfilter([1], a, y)
        y = y + robo * (1.0 * v / (rms(v) + 1e-9) + 1.2 * o / (rms(o) + 1e-9) + 0.8 * c / (rms(c) + 1e-9)) * nat
    y = sat(lp(y, 9000), grit)
    if maxlen and len(y) > SR * maxlen: y = y[:int(SR * maxlen)]; k = int(SR * 0.1); y[-k:] *= np.linspace(1, 0, k) ** 2
    return y, f, semis
def tts(name):
    """A take of the speech model (tts.py), mono at 44.1 kHz."""
    p = os.path.join(HERE, 'tts', name + '.mp3'); w = p[:-4] + '.tmp.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', p, w], check=True); a, _ = sf.read(w); os.remove(w); return a.astype(np.float64)
def men(picks, send=-17, echo=0.0, ir='ring', under=None, tail=None, **kw):
    """picks: (source, take[, head seconds]): with a head, only the start of a long cry is used, as a short bark."""
    out = []
    for j, pk in enumerate(picks):
        x = cut(tts(pk[0]), floor=0.03) if pk[1] is None else T(pk[0], pk[1], floor=0.02)
        if len(pk) > 2: x = x[:int(SR * pk[2])].copy(); k = int(SR * 0.16); x[-k:] *= np.linspace(1, 0, k) ** 1.5
        y, f, st = spartan(x, **kw); print('   %s  %3.0f Hz -> %3.0f Hz (%.1f st)' % (pk[0] if pk[1] is None else '%s_%d' % (pk[0], pk[1]), f, f * 2 ** (st / 12), st)); parts = [(norm(y), 1, 0.0)]
        if under: u = under[j % len(under)]; parts = [(norm(y), 1, u[2]), (norm(u[0]), u[1], 0)]
        if tail: parts.append((norm(tail[j % len(tail)][0]), tail[j % len(tail)][1], tail[j % len(tail)][2]))
        out.append(master(space(norm(mix(*parts)), send, ir, echo=echo, width=0.05), 1.4, air=0.5))
    return out
def mech(n, i, r=1.0, maxlen=None, lowcut=60):
    a = hp(T(n, i, maxlen=None, floor=0.02), lowcut); a = rate(a, r) if r != 1 else a
    if maxlen and len(a) > SR * maxlen: a = a[:int(SR * maxlen)].copy(); f = int(SR * 0.12); a[-f:] *= np.linspace(1, 0, f) ** 2
    return norm(a)
def hybrid(vn, picks, mn, mpicks, mr=1.0, mgain=0.5, moff=0.0, send=-19, echo=0.0, ir='ring', maxlen=None, under=None, tailfx=None, **kw):
    """The machine voice with the machine itself under it: servo, growl, crackle."""
    out = []
    for j, i in enumerate(picks):
        y = norm(cine(T(vn, i, floor=0.02), maxlen=maxlen, **kw))
        if tailfx: y = norm(tailfx(y))
        parts = [(y, 1, 0.0), (mech(mn, mpicks[j % len(mpicks)], mr, maxlen), mgain, moff)]
        if under: u = under[j % len(under)]; parts = [(y, 1, u[2])] + [(parts[1][0], mgain, u[2] + moff), (norm(u[0]), u[1], 0)]
        out.append(master(space(norm(mix(*parts)), send, ir, echo=echo, width=0.06), 1.5, air=0.5))
    return out
def pure(mn, picks, r=1.0, maxlen=None, send=-18, ir='ring', sb=None):
    out = []
    for i in picks:
        a = mech(mn, i, r, maxlen)
        if sb: a = mix((a, 1), (sub(*sb[:3]), sb[3]))
        out.append(master(space(a, send, ir, width=0.1), 1.7, air=0.5))
    return out

# ---------------------------------------------------------------- the recipes
def T(n, i, **k): return cut(load(n, i), **k)
def steel(n, picks, pk_ms=8, pa=0.5, send=-17, ir='ring', maxlen=None, body=None, width=0.12, drive=1.6, lowcut=60, eq=None, floor=0.012):
    out = []
    for j, i in enumerate(picks):
        a = hp(T(n, i, maxlen=maxlen, floor=floor), lowcut); a = punch(norm(a), pa, pk_ms)
        if eq: a = peakeq(a, *eq)
        if body: a = mix((a, 1), (sub(body[0] * (1 + 0.06 * (j % 3 - 1)), body[1], body[2]), body[3]))
        out.append(master(space(a, send, ir, width=width), drive))
    return out
def voices(n, picks, send=-14, echo=0.10, ir='ring', layer=None, tailfx=None, **kw):
    out = []
    for j, i in enumerate(picks):
        y = robot(T(n, i, floor=0.02), **kw)
        if tailfx: y = tailfx(y)
        if layer: y = mix(*([(norm(y), 1, layer[j % len(layer)][2])] + [(norm(layer[j % len(layer)][0]), layer[j % len(layer)][1], 0)]))
        out.append(master(space(norm(y), send, ir, echo=echo, width=0.06), 1.4, air=0.5))
    return out
def steps():
    out = []
    for i in (0, 1):
        a = load('steps', i); e = env_of(a, 15); h = e[::441]; th = h.max() * 0.3; k = 0; on = []
        while k < len(h):
            if h[k] > th and h[max(0, k - 8):k].max(initial=0) < th * 0.6: on.append(k * 441); k += 25
            else: k += 1
        for o in on:
            s = a[max(0, o - int(SR * 0.012)):o + int(SR * 0.42)]
            if len(s) < SR * 0.3 or np.abs(s).max() < 0.35: continue
            s = cut(s, floor=0.05, maxlen=0.34, fade=0.12); s = lp(hp(norm(s), 45), 7000); s = mix((s, 1), (sub(95, 48, 0.12), 0.35)); out.append(master(space(s, -22, 'short', width=0.05), 1.3, air=0))
    out.sort(key=lambda s: -rms(s)); return out[:7]
def round_start():
    out = []
    for h, d in ((0, 3), (1, 1)):
        horn = T('horn', h, maxlen=2.6, fade=0.5); horn = peakeq(hp(horn, 50), 180, 3, 0.9); drum = norm(hp(T('drum', d, maxlen=1.6), 30)); n = int(SR * 0.012); horn[:n] *= np.linspace(0, 1, n)
        y = mix((drum, 1.0, 0), (sub(70, 38, 0.6, 9), 0.55, 0), (norm(horn), 0.8, 0.05), (drum, 0.6, 0.42), (sub(60, 36, 0.5, 9), 0.3, 0.42))
        out.append(master(space(y, -13, 'big', width=0.08), 1.8, air=1.0, low=28))
    return out
def crowd():
    out = []
    for i in (0, 1, 2, 4):
        a = load('crowd', i); a = a[:int(SR * 4.6)]; f = int(SR * 1.2); a[-f:] *= np.linspace(1, 0, f) ** 2; a[:int(SR * 0.03)] *= np.linspace(0, 1, int(SR * 0.03)); a = hp(a, 120); d = int(SR * 0.019)
        st = np.stack([a, np.concatenate([np.zeros(d), a[:-d]])], 1); st[:, 1] = 0.75 * st[:, 1] + 0.45 * lp(a, 2500); out.append(master(st, 1.2, air=0.5))
    return out
def people(n, picks, length, fade=1.0):
    """A take of the stands, made wide."""
    out = []
    for i in picks:
        a = cut(load(n, i), pre=0.01, floor=0.0, tail=0)[:int(SR * length)].copy(); f = int(SR * fade); a[-f:] *= np.linspace(1, 0, f) ** 2; a[:int(SR * 0.02)] *= np.linspace(0, 1, int(SR * 0.02)); a = hp(a, 120); d = int(SR * 0.019)
        st = np.stack([a, np.concatenate([np.zeros(d), a[:-d]])], 1); st[:, 1] = 0.75 * st[:, 1] + 0.45 * lp(a, 2500); out.append(master(st, 1.2, air=0.5))
    return out
def layers(specs, send=-17, ir='ring', drive=1.7, width=0.1, low=35):
    """Each spec: a list of (signal, gain, offset) parts -> one mastered sound."""
    return [master(space(norm(mix(*[(norm(p[0]), p[1], p[2]) for p in parts])), send, ir, width=width), drive, low=low) for parts in specs]
def stands():
    a = hp(load('stands', 0), 120); d = int(SR * 0.023); st = np.stack([a, np.roll(a, d)], 1); return [norm(st, 0.5)]   # made to loop: left whole

def music():
    # 120 BPM, the first beat at 0.01 s (measured): 28 bars, and half a second more that lies under the next pass (the game starts each pass 56 s after the last)
    p = os.path.join(HERE, 'src', 'music_0.mp3'); w = p[:-4] + '.tmp.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', p, w], check=True); a, sr = sf.read(w); os.remove(w)
    L, X = 56 * SR, SR // 2; a = a[:L + X].copy(); u = np.linspace(0, np.pi / 2, X)[:, None]; a[:X] *= np.sin(u); a[-X:] *= np.cos(u); return [norm(hp(a, 30), 0.8)]
def die_e():
    pd = [cut(load('pdown', i), maxlen=1.3, fade=0.3) for i in (3, 2, 1)]; out = []
    for j, i in enumerate((0, 4, 5, 3)):
        y = robot(T('vdieE', i, floor=0.02), 64, slow=1.2, growl=0.35, drive=2.6, contour=lambda u: 1.15 * np.exp(-1.5 * u)); y = shutdown(norm(y), 0.3)
        y = mix((y, 1, 0), (norm(lp(pd[j % 3], 6000)), 0.28, 0.08)); out.append(master(space(norm(y), -15, 'ring', echo=0.06), 1.4, air=0.5))
    return out
def die_p():
    pd = [cut(load('pdown', i), maxlen=1.8, fade=0.4) for i in (3, 2)]; out = []
    for j, i in enumerate((0, 1)):
        y = robot(T('vdieP', i, floor=0.02), 108, drive=2.0, contour=lambda u: 1.1 * np.exp(-1.25 * u)); y = shutdown(norm(y), 0.4)
        y = mix((y, 1, 0), (norm(lp(pd[j], 6000)), 0.3, 0.15)); out.append(master(space(norm(y), -13, 'big', echo=0.08), 1.4, air=0.5))
    return out

R = {
 'swoosh':  lambda: steel('swoosh', (0, 2, 5, 3), pa=0, send=-24, ir='short', maxlen=0.42, width=0.2, drive=1.2, lowcut=180),
 'heavy':   lambda: steel('heavy', (0, 2, 1), pa=0, send=-22, ir='short', maxlen=0.65, width=0.15, drive=1.3, lowcut=45),
 'hit':     lambda: steel('hit3', (0, 2, 5, 7, 4), pa=0.6, send=-18, maxlen=0.7, body=(150, 62, 0.11, 0.5), drive=1.8),   # real steel on plate (the 'hit' takes were robot armour)
 'hitbig':  lambda: steel('hitbig3', (2, 4, 1, 3), pa=0.7, send=-16, maxlen=1.0, body=(110, 42, 0.28, 0.75), drive=2.0, lowcut=35),
 'block':   lambda: steel('block', (0, 1, 3, 5), pa=0.5, send=-18, maxlen=0.6, body=(210, 95, 0.07, 0.4), drive=1.7, eq=(420, 3, 1.0)),
 'clang':   lambda: steel('clang', (0, 1, 2, 4, 5), pa=0.5, pk_ms=5, send=-15, maxlen=1.5, drive=1.7, width=0.18),
 'parry':   lambda: steel('parry', (0, 3, 4), pa=0.5, pk_ms=5, send=-14, maxlen=1.7, drive=1.6, width=0.2),
 'break':   lambda: steel('break', (3, 4, 2), pa=0.4, send=-17, maxlen=1.3, body=(130, 55, 0.14, 0.4), drive=1.7),
 'shatter': lambda: [master(space(mix((norm(hp(T('shatter', i, maxlen=2.0, fade=0.4), 60)), 1, 0.0), (norm(T('hitbig', h, maxlen=0.5)), 0.75, 0), (sub(105, 40, 0.3), 0.6, 0)), -15, 'ring', width=0.2), 1.9) for i, h in ((2, 2), (1, 3), (3, 1))],
 'fall':    lambda: steel('fall', (0, 5, 3, 4), pa=0.4, pk_ms=14, send=-19, ir='short', maxlen=1.0, body=(85, 40, 0.28, 0.55), drive=1.7, lowcut=35, width=0.08),
 'dodge':   lambda: steel('dodge', (1, 3, 2, 4), pa=0, send=-24, ir='short', maxlen=0.36, width=0.2, drive=1.2, lowcut=150),
 'swap':    lambda: steel('swap', (3, 1), pa=0.2, send=-18, maxlen=0.7, drive=1.3, lowcut=200, width=0.2),
 'pick':    lambda: steel('pick3', (3, 2, 1), pa=0.3, send=-19, ir='short', maxlen=0.6, drive=1.4, lowcut=100),
 'charge':  lambda: steel('charge', (0, 2), pa=0, send=-20, ir='short', maxlen=1.8, drive=1.2, lowcut=150, width=0.2),
 # axes: thick and dull where the sword rings. the captain's great axe is the same, played lower by the game.
 'axsw':    lambda: steel('axsw', (3, 2, 0, 4), pa=0, send=-22, ir='short', maxlen=0.5, width=0.15, drive=1.3, lowcut=50),
 'axhit':   lambda: layers([[(rate(T('axhit', a, maxlen=0.5), r), 1, 0), (lp(rate(T('hit3', h, maxlen=0.4), 0.8), 4500), 0.55, 0), (sub(120, 48, 0.18), 0.7, 0)] for a, h, r in ((1, 0, 1), (6, 2, 1), (5, 5, 1), (1, 7, 0.92), (6, 4, 0.94))], send=-18, drive=2.0),
 'axbig':   lambda: layers([[(T('axbig', a, maxlen=1.1), 1, 0), (lp(rate(T('hitbig3', h, maxlen=0.6), 0.78), 4000), 0.6, 0), (sub(95, 36, 0.34), 0.85, 0)] for a, h in ((0, 2), (2, 4), (5, 1), (4, 3))], send=-16, drive=2.1, low=28),
 'axblock': lambda: layers([[(lp(rate(T('axblock', a, maxlen=0.5), 0.82), 6000), 1, 0), (sub(170, 70, 0.1), 0.55, 0)] for a in (0, 3, 5, 4)], send=-18, drive=1.8),
 'step':    steps,
 'round':   round_start,
 'crowd':   crowd,
 'stands':  stands,
 'music':   music,
 # the fighters' voices: vikings. real throats from the speech model (tts.py, the 'vk' lines: guttural, gravelly, from the chest),
 # not the sound generator. the knight is one rough voice (Jack), set a little lower; the enemies are other throats made larger
 # (slowed until the pitch sits lower), the captain most of all. no machine; a little saturation for the gravel.
 'cryP':    lambda: men([('jack_vkcry2_2', None), ('jack_vkcry3_2', None), ('jack_vkwar1_0', None, 0.6), ('jack_vkwar2_1', None, 0.6), ('jack_vkcry1_1', None)], target=200, most=-4.5, robo=0, grit=1.9, send=-18, maxlen=0.9),
 'effP':    lambda: men([('jack_vkeff1_1', None), ('jack_vkeff1_0', None), ('jack_vkeff2_0', None, 0.45), ('jack_vkeff2_2', None, 0.45)], target=150, most=-4.5, robo=0, grit=1.9, send=-21, ir='short', maxlen=0.5),
 'shoutP':  lambda: men([(n, None) for n in ('jack_vkwar1_0', 'jack_vkwar1_1', 'jack_vkwar2_1')], target=140, most=-3, robo=0, grit=1.9, send=-14, echo=0.10, ir='big'),
 'hurt':    lambda: men([(n, None) for n in ('jack_vkhurt1_0', 'jack_vkhurt1_1', 'jack_vkhurt2_2', 'jack_vkhurt1_2')], target=170, most=-4.5, robo=0, grit=1.9, send=-18, maxlen=0.75, under=[(T('hit3', k, maxlen=0.35), 0.6, 0.02) for k in (7, 2, 0, 5)]),
 'dieP':    lambda: men([(n, None) for n in ('jack_vkdie1_1', 'jack_vkdie1_0')], target=95, most=-3, robo=0, grit=1.9, send=-14, ir='big'),
 'cryE':    lambda: men([(n, None) for n in ('adam_vkcry2_1', 'callum_vkcry3_2', 'harry_vkcry1_2', 'adam_vkcry3_1')], target=150, most=-5, robo=0, grit=2.2, send=-18, maxlen=0.9),
 'effE':    lambda: men([(n, None) for n in ('callum_vkeff2_2', 'adam_vkeff1_1', 'harry_vkeff1_0', 'adam_vkeff2_0')], target=150, most=-6, robo=0, grit=2.2, send=-21, ir='short', maxlen=0.5),
 'shoutE':  lambda: men([(n, None) for n in ('callum_vkwar1_2', 'adam_vkwar1_1', 'harry_vkwar2_2')], target=125, most=-5, robo=0, grit=2.2, send=-14, echo=0.08, ir='big'),
 'roar':    lambda: men([(n, None) for n in ('adam_vkwar1_0', 'harry_vkwar1_1', 'callum_vkwar2_1')], target=110, most=-8, robo=0, grit=2.6, send=-12, echo=0.12, ir='big'),
 'dieE':    lambda: men([(n, None) for n in ('adam_vkdie1_0', 'adam_vkdie1_1', 'callum_vkdie1_1', 'harry_vkdie1_1')], target=90, most=-4, robo=0, grit=2.2, send=-16),
}
# how loud each stands in the mix (the game multiplies by this; every file is mastered to the same peak)
SV = {'swoosh': .45, 'heavy': .6, 'hit': .9, 'hitbig': 1, 'block': .72, 'clang': .78, 'parry': .82, 'break': .75, 'shatter': .95, 'fall': .75, 'dodge': .34, 'swap': .42, 'pick': .48, 'charge': .4, 'step': .5,
      'round': .8, 'crowd': .4, 'stands': 1, 'music': 1, 'cryP': .42, 'cryE': .4, 'shoutP': .55, 'shoutE': .5, 'roar': .65, 'hurt': .55, 'dieP': .55, 'dieE': .48, 'effP': .32, 'effE': .3, 'axsw': .6, 'axhit': .95, 'axbig': 1, 'axblock': .75}

def main():
    names = [x for x in sys.argv[1:] if not x.startswith('--')] or list(R); keep = '--wav' in sys.argv; os.makedirs(OUT, exist_ok=True); os.makedirs(WAV, exist_ok=True); man = {}
    for n in names:
        outs = R[n]()
        for old in os.listdir(OUT):
            if old.rstrip('.m4a').rstrip('0123456789') == n: os.remove(os.path.join(OUT, old))
        for i, st in enumerate(outs):
            st = np.clip(st, -1, 1); w = os.path.join(WAV, '%s%d.wav' % (n, i)); sf.write(w, st, SR, subtype='PCM_16'); m = measure(st.mean(axis=1)); side = rms(st[:, 0] - st[:, 1]) / (rms(st[:, 0] + st[:, 1]) + 1e-9)
            print('%-9s %5.2f s  peak %.2f  rms %.3f  rise %5.1f ms  centroid %5.0f Hz  low %.2f  side %.2f' % ('%s%d' % (n, i), len(st) / SR, np.abs(st).max(), rms(st), m['rise'], m['cen'], m['low'], side))
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '128000' if n not in ('stands', 'music') else '112000', '-q', '127', w, os.path.join(OUT, '%s%d.m4a' % (n, i))], check=True)
            if not keep: os.remove(w)
        man[n] = len(outs)
    print('SNDN', json.dumps(man).replace('"', '')); print('SV', json.dumps({k: SV[k] for k in man if k in SV}).replace('"', ''))
    print('total bytes', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)), 'files', len(os.listdir(OUT)))
if __name__ == '__main__': main()
