"""Upbeat explainer score for the 2D "share what God is doing" video: marimba, pizzicato, piano, bass and a light groove.
Quiet intro -> drop on "requests get forgotten" -> crash and full groove when PrayCrew appears -> lift for the dashboard -> final chord.
Usage: score_share.py TMPDIR  (writes assets/music/culture.m4a)"""
import os, subprocess, sys
import mido

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "assets", "music", "share.m4a")
TMP = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
TOTAL = 72.13
BAR = (68.6 - 28.4) / 17; BEAT = BAR / 4; REVEAL = 28.4; T0 = REVEAL - 12 * BAR   # bar 12 = Johnny's answered prayer, bar 29 = end screen
TPB = 480
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def chord(n):
    pc = PC[n[0]]; return pc, ([0, 3, 7] if n.endswith('m') else [0, 4, 7])
PROG = ['D', 'A', 'Bm', 'G']
SAD = ['Bm', 'G', 'Em', 'A']
PROG_CH = {0: 12, 1: 45, 2: 0, 3: 33, 4: 48, 5: 9}  # marimba, pizzicato, piano, bass, strings, glockenspiel
ev = []
def note(t, d, c, n, v):
    if t >= TOTAL or t < 0 or d <= 0.02: return
    ev.append((t, 'on', c, n, max(1, min(127, int(v))))); ev.append((min(t + d, TOTAL), 'off', c, n, 0))

def section(k):
    t = T0 + k * BAR
    if t < 10.3: return 'intro'
    if k < 12: return 'build'
    if k < 23: return 'groove'
    if k < 29: return 'lift'
    return 'end'
NBARS = 30

# soft pad before the grid starts
for o in (50, 54, 57, 62): note(0, max(T0, 0) + 2.4, 4, o, 70)
for k in range(NBARS):
    t = T0 + k * BAR; sec = section(k)
    name = (SAD if sec == 'drop' else PROG)[k % 4] if sec != 'end' else 'D'
    if sec == 'lift' and k >= 27: name = ['G', 'A'][k - 27]
    if t < -0.01: continue
    pc, q = chord(name); r = 50 + pc if pc < 6 else 38 + pc + 12 - 12  # keep roots around D3..C#4
    r = 50 + ((pc - 2) % 12)  # root between D3 and C#4
    if sec == 'end':
        if k == 29:
            for o in (-24, -12, 0, 7, 12, 16, 19, 24): note(t, 4.0, 2, r + o, 80)
            for o in (12, 16, 19, 24): note(t, 4.0, 4, r + o, 85); note(t, 4.0, 0, r + 12 + o, 70)
            note(t, 3.0, 9, 49, 100); note(t, 0.5, 9, 36, 110); note(t, 4.0, 3, r - 24, 100)
        continue
    # marimba arpeggio (8ths)
    arp = [0, 7, 12, q[1] + 12, 19, q[1] + 12, 12, 7]
    for i in range(8):
        note(t + i * BEAT / 2, BEAT / 2, 0, r + arp[i], (62 if sec in ('intro', 'drop') else 78) - (8 if i % 2 else 0))
    # pizzicato off-beats
    if sec in ('build', 'drop', 'groove', 'lift'):
        for i in range(4):
            for o in (12, 12 + q[1], 19): note(t + i * BEAT + BEAT / 2, 0.2, 1, r + o, 60 if sec == 'drop' else 72)
    # piano chords on 1 and the "and" of 2
    if sec in ('groove', 'lift'):
        for tt in (0, 1.5 * BEAT, 3 * BEAT):
            for o in (12, 12 + q[1], 19, 24): note(t + tt, BEAT * 1.2, 2, r + o, 66)
    # bass
    if sec in ('build', 'groove', 'lift'):
        for i, (tt, o) in enumerate(((0, 0), (1.5 * BEAT, 0), (2 * BEAT, 7), (3 * BEAT, 12), (3.5 * BEAT, 7))):
            note(t + tt, BEAT * 0.45, 3, r - 24 + o, 95)
    if sec == 'drop':
        note(t, BAR, 3, r - 24, 70)
    # strings pad for the lift (and softly under the drop)
    if sec in ('lift', 'drop'):
        for o in (12, 12 + q[1], 19): note(t, BAR + 0.05, 4, r + o, 82 if sec == 'lift' else 55)
    # glockenspiel sparkle on the reveal and the lift
    if sec == 'lift':
        for i, o in enumerate((24, 24 + q[1], 31, 36)): note(t + i * BEAT / 2, 0.4, 5, r + o, 70)
    # drums
    if sec in ('groove', 'lift'):
        for i in range(4):
            note(t + i * BEAT, 0.1, 9, 36, 100 if i in (0, 2) else 70)
            if i in (1, 3): note(t + i * BEAT, 0.1, 9, 39, 80)
            note(t + i * BEAT + BEAT / 2, 0.05, 9, 42, 55); note(t + i * BEAT, 0.05, 9, 42, 40)
    if sec in ('intro', 'build'):
        for i in range(8): note(t + i * BEAT / 2, 0.05, 9, 70, 40 + (10 if i % 2 == 0 else 0))
    if sec == 'build':
        for i in (0, 2): note(t + i * BEAT, 0.1, 9, 36, 70)
# riser into the reveal: snare roll + crash
t = T0 + 11 * BAR
for i in range(16):
    note(t + 2 * BEAT + i * BEAT / 8, 0.05, 9, 38, 30 + i * 5)
note(REVEAL, 2.5, 9, 49, 115); note(REVEAL, 0.3, 9, 36, 120)
note(T0 + 15 * BAR, 2.0, 9, 49, 100)   # Elena's answered prayer
note(T0 + 23 * BAR, 2.0, 9, 49, 95)    # lift: more people share

mid = mido.MidiFile(ticks_per_beat=TPB); tr = mido.MidiTrack(); mid.tracks.append(tr)
tr.append(mido.MetaMessage('set_tempo', tempo=1_000_000, time=0))
for c, p in PROG_CH.items():
    tr.append(mido.Message('program_change', channel=c, program=p, time=0))
    tr.append(mido.Message('control_change', channel=c, control=91, value=50, time=0))
order = {'off': 0, 'on': 1}; last = 0
for tt, kind, c, a, b in sorted(ev, key=lambda e: (e[0], order[e[1]])):
    tick = int(round(tt * TPB)); dt = tick - last; last = tick
    tr.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=c, note=a, velocity=b if kind == 'on' else 0, time=dt))
mpath = os.path.join(TMP, "groups.mid"); wpath = os.path.join(TMP, "groups.wav"); cpath = os.path.join(TMP, "groups_c.wav")
mid.save(mpath)
subprocess.run(["fluidsynth", "-ni", "-g", "0.6", "-r", "44100", "-F", wpath, SF2, mpath], check=True, capture_output=True)
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", wpath, "-af",
                "volume=14dB,acompressor=threshold=-24dB:ratio=3:attack=30:release=300:knee=6", cpath], check=True)
r = subprocess.run(["ffmpeg", "-nostdin", "-v", "info", "-i", cpath, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
peak = float(r.stderr.split("max_volume:")[1].split("dB")[0])
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", cpath, "-t", str(TOTAL),
                "-af", f"volume={-1 - peak}dB,afade=t=out:st={TOTAL - 1.5}:d=1.5", "-c:a", "aac", "-b:a", "192k", OUT], check=True)
print(OUT)
