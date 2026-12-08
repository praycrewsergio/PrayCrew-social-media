"""Landscape (16:9) versions of the culture-of-prayer episodes. usage: make_L.py NAME stills|full [--lang en|es|both]
NAME: ep00, ep03..ep13, culture, share"""
import sys, os, subprocess, argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).parent; OUT = Path("/home/claude/landscape")
ap = argparse.ArgumentParser(); ap.add_argument("name"); ap.add_argument("mode"); ap.add_argument("--lang", default="both"); a = ap.parse_args()
scripts = ["flat.js"] + ([f"scenes_{a.name}.js"] if a.name in ("culture", "share") else ["series.js", f"{a.name}.js"])
if (HERE / f"L_{a.name}.js").exists(): scripts.append(f"L_{a.name}.js")
if a.mode != "vo" and (HERE / f"vo/{a.name}_durs.js").exists(): scripts.append(f"vo/{a.name}_durs.js")
scripts.append("landscape.js")
head = open(HERE / "index_ep00.html").read().split("<script")[0].replace("width:1080px;height:1920px", "width:1920px;height:1080px")
page = f"index_L_{a.name}.html"
(HERE / page).write_text(head + "".join(f'<script src="{s}"></script>' for s in scripts) + "\n</head><body></body></html>\n")
langs = ["en", "es"] if a.lang == "both" else [a.lang]
os.environ.update(PAGE=page, VIEW="1920x1080")
sys.path.insert(0, str(HERE)); import render
TAIL, LEAD, PAD = 3.53, 0.55, 0.9
VOICE = {"en": ("am_michael", "en-us"), "es": ("em_alex", "es")}
if a.mode == "vo":
    import json, numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
    lines = json.load(open(HERE / f"vo/{a.name}.json"))
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); n = pg.evaluate("sceneCount()")
        orig = [pg.evaluate(f"buildScene({i}, 'en')")["dur"] for i in range(n)]; b.close()
    orig[-1] -= TAIL
    assert all(len(lines[l]) == n for l in ("en", "es")), f"need {n} lines per language"
    durs = {}
    for l in ("en", "es"):
        v, code = VOICE[l]; clips = []
        for i, line in enumerate(lines[l]):
            if line: au, sr = k.create(line, voice=v, speed=0.92, lang=code); au = au / max(1e-6, np.abs(au).max()) * 0.9
            else: au, sr = np.zeros(1), 24000
            clips.append(au)
        d = [round(max(orig[i], LEAD + len(c) / sr + PAD), 2) for i, c in enumerate(clips)]
        track = np.zeros(int((sum(d) + TAIL) * sr) + sr); t = 0
        for c, di in zip(clips, d): s0 = int((t + LEAD) * sr); track[s0:s0 + len(c)] += c; t += di
        sf.write(str(HERE / f"vo/{a.name}_{l}.wav"), track, sr); durs[l] = d
        print(l, "total", round(sum(d) + TAIL, 1), d)
    (HERE / f"vo/{a.name}_durs.js").write_text("const DUR_OVERRIDE = " + json.dumps(durs) + ";\n")
    sys.exit()
if a.mode == "stills":
    from PIL import Image
    shots, errs = [], []
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang in langs:
            for i in range(pg.evaluate("sceneCount()")):
                info = pg.evaluate(f"buildScene({i}, '{lang}')")
                t = min(info["dur"], info["dur"] - (3.53 if i == pg.evaluate("sceneCount()") - 1 else 0)) - 0.6
                pg.evaluate(f"setTime({t})"); f = OUT / f"st_{a.name}_{lang}{i:02d}.png"; pg.screenshot(path=str(f)); shots.append((f, info))
        b.close()
    W, H, cols = 480, 270, 4
    im = Image.new("RGB", (W * cols, H * ((len(shots) + cols - 1) // cols)), "white")
    for i, (f, info) in enumerate(shots):
        t = Image.open(f).convert("RGB").resize((W, H))
        if info.get("app"):
            from PIL import ImageDraw
            w = info["app"]["win"]; ImageDraw.Draw(t).rectangle([w["x"] / 4, w["y"] / 4, (w["x"] + w["w"]) / 4, (w["y"] + w["h"]) / 4], outline="red", width=2)
        im.paste(t, ((i % cols) * W, (i // cols) * H))
    im.save(OUT / f"{a.name}_L_sheet.png"); print("errors:", errs[:3]); sys.exit()
import json, re
REPO = "/home/claude/praycrew-social-media"
durs = json.loads(re.search(r"= (.*);", (HERE / f"vo/{a.name}_durs.js").read_text()).group(1))
procs = []
for l in langs:
    mname = f"{a.name}L_{l}"
    subprocess.run(["python3", f"{REPO}/pipeline/score_series.py", mname, ",".join(f"{x:g}" for x in durs[l]), str(len(durs[l]) // 2), "--mood", "soft", "--tmp", str(OUT)], check=True, capture_output=True)
    env = dict(os.environ, NOEND="1", MUSIC=mname)
    procs.append((l, subprocess.Popen(["python3", "render.py", l, str(OUT / f"{a.name}_L_{l}_music.mp4")], cwd=HERE, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)))
for l, pr in procs:
    print(pr.communicate()[0].strip().splitlines()[-1])
    src, out = OUT / f"{a.name}_L_{l}_music.mp4", OUT / f"{a.name}_L_{l}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-i", str(HERE / f"vo/{a.name}_{l}.wav"), "-filter_complex",
                    "[0:a]volume=0.22[m];[1:a]aresample=48000,volume=1.0[v];[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(out)], check=True)
    print(out)
