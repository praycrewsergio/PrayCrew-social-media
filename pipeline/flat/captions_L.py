"""Caption files (WebVTT + SRT) timed to the landscape narration. usage: captions_L.py NAME"""
import sys, json, re, numpy as np, soundfile as sf
from pathlib import Path
HERE = Path(__file__).parent; OUT = Path("/home/claude/landscape"); name = sys.argv[1]
lines = json.load(open(HERE / f"vo/{name}.json"))
durs = json.loads(re.search(r"= (.*);", (HERE / f"vo/{name}_durs.js").read_text()).group(1))
def ts(t, sep): h, r = divmod(t, 3600); m, s = divmod(r, 60); return f"{int(h):02d}:{int(m):02d}:{s:06.3f}".replace(".", sep)
def chunks(text, maxc=84):  # sentence-ish pieces, two short lines max on screen
    parts = re.split(r"(?<=[^.][.?!])\s+", text.strip()); out = []
    for p in parts:
        while len(p) > maxc:
            cut = p.rfind(", ", 0, maxc); cut = cut + 1 if cut > 20 else p.rfind(" ", 0, maxc)
            out.append(p[:cut].strip()); p = p[cut:].strip()
        if p: out.append(p)
    return out
for lang in ("en", "es"):
    au, sr = sf.read(str(HERE / f"vo/{name}_{lang}.wav")); env = np.abs(au)
    cues, t = [], 0.0
    for line, d in zip(lines[lang], durs[lang]):
        seg = env[int(t * sr):int((t + d) * sr)]; idx = np.where(seg > 0.02)[0]
        if line and len(idx):
            a, b = t + idx[0] / sr, t + idx[-1] / sr; ps = chunks(line); tot = sum(len(p) for p in ps); x = a
            for p in ps:
                y = x + (b - a) * len(p) / tot; last = p is ps[-1]; cues.append((x, min(y + 0.3, t + d - 0.05) if last else y, p)); x = y
        t += d
    vtt = "WEBVTT\n\n" + "\n".join(f"{ts(a, '.')} --> {ts(b, '.')}\n{p}\n" for a, b, p in cues)
    srt = "\n".join(f"{i}\n{ts(a, ',')} --> {ts(b, ',')}\n{p}\n" for i, (a, b, p) in enumerate(cues, 1))
    (OUT / f"{name}_L_{lang}.vtt").write_text(vtt); (OUT / f"{name}_L_{lang}.srt").write_text(srt)
    print(lang, len(cues), "cues")
