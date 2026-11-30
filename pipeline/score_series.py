"""Score generator for the culture-of-prayer explainer series, fitted to each episode's scene timing.
usage: score_series.py NAME DURS PEAK [--mood warm|soft] [--drop IDX] [--tmp DIR]
  DURS  comma-separated scene durations (the end screen follows them)
  PEAK  index of the scene whose start gets the crash and the full groove
  --drop  optional scene index where the music thins out before the peak
Writes assets/music/NAME.m4a, length = sum(DURS) + end screen."""
import argparse, os, subprocess
import mido

HERE = os.path.dirname(os.path.abspath(__file__))
SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
END_CARD = 3.53
ap = argparse.ArgumentParser()
ap.add_argument("name"); ap.add_argument("durs"); ap.add_argument("peak", type=int)
ap.add_argument("--mood", default="warm"); ap.add_argument("--drop", type=int, default=None); ap.add_argument("--tmp", default="/tmp")
a = ap.parse_args()
durs = [float(x) for x in a.durs.split(",")]
starts = [sum(durs[:i]) for i in range(len(durs))]
TEND = sum(durs); TOTAL = TEND + END_CARD
TP = starts[a.peak]; TDROP = starts[a.drop] if a.drop is not None else None
SOFT = a.mood == "soft"
target = 3.2 if SOFT else 2.31
N = max(1, round((TEND - TP) / target)); BAR = (TEND - TP) / N; BEAT = BAR / 4
KP = int(TP // BAR); T0 = TP - KP * BAR
KEND = KP + N
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def chord(n): return PC[n[0]], ([0, 3, 7] if n.endswith('m') else [0, 4, 7])
PROG = ['C', 'G', 'Am', 'F'] if SOFT else ['D', 'A', 'Bm', 'G']
SAD = ['Am', 'F', 'C', 'G'] if SOFT else ['Bm', 'G', 'Em', 'A']
HOME = 'C' if SOFT else 'D'
CH = {0: 0 if SOFT else 12, 1: 45, 2: 0, 3: 32 if SOFT else 33, 4: 48 if not SOFT else 49, 5: 9}
ev = []
def note(t, d, c, n, v):
    if t < 0 or t >= TOTAL or d <= 0.02: return
    ev.append((t, 'on', c, n, max(1, min(127, int(v))))); ev.append((min(t + d, TOTAL), 'off', c, n, 0))
def section(k, t):
    if k >= KEND: return 'end'
    if k >= KEND - 3: return 'lift'
    if k >= KP: return 'groove'
    if TDROP is not None and t >= TDROP - 0.01: return 'drop'
    if t < 8: return 'intro'
    return 'build'
r0 = 50 if not SOFT else 48
for o in (0, 4, 7, 12): note(0, max(T0, 0) + 2.4, 4, r0 + o, 60 if SOFT else 70)
for k in range(KEND + 1):
    t = T0 + k * BAR; sec = section(k, t)
    if t < -0.01: continue
    if sec == 'end': name = HOME
    elif sec == 'lift': name = (['F', 'G', 'G'] if SOFT else ['G', 'A', 'A'])[k - (KEND - 3)]
    elif sec == 'drop': name = SAD[k % 4]
    else: name = PROG[k % 4]
    pc, q = chord(name); r = r0 + ((pc - (0 if SOFT else 2)) % 12)
    if sec == 'end':
        for o in (-24, -12, 0, 7, 12, 16, 19, 24): note(t, END_CARD + 0.5, 2, r + o, 70 if SOFT else 80)
        for o in (12, 16, 19): note(t, END_CARD + 0.5, 4, r + o, 80)
        if not SOFT: note(t, 3.0, 9, 49, 95); note(t, 0.5, 9, 36, 110)
        note(t, END_CARD + 0.5, 3, r - 24, 90)
        continue
    quiet = sec in ('intro', 'drop')
    if SOFT:
        arp = [0, 7, 12, q[1] + 12, 19, q[1] + 12]
        step = BAR / 6
        for i in range(6): note(t + i * step, step * 2.5, 0, r + arp[i], (48 if quiet else 58) - (6 if i % 2 else 0))
        note(t, BAR, 0, r - 12, 55)
        if sec != 'intro':
            for o in (12, 12 + q[1], 19): note(t, BAR + 0.1, 4, r + o, 55 if sec == 'drop' else (75 if sec in ('groove', 'lift') else 62))
            note(t, BAR, 3, r - 24, 70)
        if sec in ('groove', 'lift'):
            note(t, BAR * 0.5, 2, r + 24 + q[1], 62); note(t + BAR * 0.5, BAR * 0.5, 2, r + 19 + 12 - 12, 58)
        continue
    arp = [0, 7, 12, q[1] + 12, 19, q[1] + 12, 12, 7]
    for i in range(8): note(t + i * BEAT / 2, BEAT / 2, 0, r + arp[i], (62 if quiet else 78) - (8 if i % 2 else 0))
    if sec in ('build', 'drop', 'groove', 'lift'):
        for i in range(4):
            for o in (12, 12 + q[1], 19): note(t + i * BEAT + BEAT / 2, 0.2, 1, r + o, 58 if sec == 'drop' else 72)
    if sec in ('groove', 'lift'):
        for tt in (0, 1.5 * BEAT, 3 * BEAT):
            for o in (12, 12 + q[1], 19, 24): note(t + tt, BEAT * 1.2, 2, r + o, 66)
    if sec in ('build', 'groove', 'lift'):
        for tt, o in ((0, 0), (1.5 * BEAT, 0), (2 * BEAT, 7), (3 * BEAT, 12), (3.5 * BEAT, 7)): note(t + tt, BEAT * 0.45, 3, r - 24 + o, 95)
    if sec == 'drop': note(t, BAR, 3, r - 24, 70)
    if sec in ('lift', 'drop'):
        for o in (12, 12 + q[1], 19): note(t, BAR + 0.05, 4, r + o, 82 if sec == 'lift' else 55)
    if (sec == 'groove' and k == KP) or sec == 'lift':
        for i, o in enumerate((24, 24 + q[1], 31, 36)): note(t + i * BEAT / 2, 0.4, 5, r + o, 70)
    if sec in ('groove', 'lift'):
        for i in range(4):
            note(t + i * BEAT, 0.1, 9, 36, 100 if i in (0, 2) else 70)
            if i in (1, 3): note(t + i * BEAT, 0.1, 9, 39, 80)
            note(t + i * BEAT + BEAT / 2, 0.05, 9, 42, 55); note(t + i * BEAT, 0.05, 9, 42, 40)
    if sec in ('intro', 'build'):
        for i in range(8): note(t + i * BEAT / 2, 0.05, 9, 70, 40 + (10 if i % 2 == 0 else 0))
    if sec == 'build':
        for i in (0, 2): note(t + i * BEAT, 0.1, 9, 36, 70)
if not SOFT:  # riser into the peak + crash
    tr = T0 + (KP - 1) * BAR
    for i in range(16): note(tr + 2 * BEAT + i * BEAT / 8, 0.05, 9, 38, 30 + i * 5)
    note(TP, 2.5, 9, 49, 115); note(TP, 0.3, 9, 36, 120)
else:
    note(TP, 3.0, 9, 52, 50)  # soft chinese-cymbal swell at the turning point

mid = mido.MidiFile(ticks_per_beat=480); trk = mido.MidiTrack(); mid.tracks.append(trk)
trk.append(mido.MetaMessage('set_tempo', tempo=1_000_000, time=0))
for c, p in CH.items():
    trk.append(mido.Message('program_change', channel=c, program=p, time=0))
    trk.append(mido.Message('control_change', channel=c, control=91, value=70 if SOFT else 50, time=0))
last = 0
for tt, kind, c, n, v in sorted(ev, key=lambda e: (e[0], 0 if e[1] == 'off' else 1)):
    tick = int(round(tt * 480)); dt = tick - last; last = tick
    trk.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=c, note=n, velocity=v if kind == 'on' else 0, time=dt))
base = os.path.join(a.tmp, a.name); mid.save(base + ".mid")
subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", "44100", "-F", base + ".wav", SF2, base + ".mid"], check=True, capture_output=True)
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", base + ".wav", "-af",
                "volume=14dB,acompressor=threshold=-24dB:ratio=3:attack=30:release=300:knee=6", base + "_c.wav"], check=True)
r = subprocess.run(["ffmpeg", "-nostdin", "-v", "info", "-i", base + "_c.wav", "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
peak = float(r.stderr.split("max_volume:")[1].split("dB")[0])
out = os.path.join(HERE, "assets", "music", a.name + ".m4a")
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", base + "_c.wav", "-t", f"{TOTAL:.2f}",
                "-af", f"volume={-1 - peak}dB,afade=t=out:st={TOTAL - 1.5:.2f}:d=1.5", "-c:a", "aac", "-b:a", "192k", out], check=True)
print(out, f"{TOTAL:.2f}s bar={BAR:.2f}")
