"""Small-group quick guide (year-end social). usage: make_sg.py vo | stills L|V en|es [scenes] | full"""
import sys, os, json, subprocess
from pathlib import Path
HERE = Path(__file__).parent; OUT = Path("/home/claude/sg"); OUT.mkdir(exist_ok=True); REPO = "/home/claude/praycrew-social-media"
mode = sys.argv[1]; LEAD, PAD, TAIL = 0.55, 0.9, 3.53
VOICE = {"en": ("am_michael", "en-us"), "es": ("em_alex", "es")}
MINS = {2: 7, 3: 6, 5: 5.5, 6: 6.5, 7: 6.5, 8: 8, 9: 8.5, 10: 7}
if mode == "vo":
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
    L = json.load(open(HERE / "vo/sg.json")); D = {}
    for lang in ("en", "es"):
        clips = []
        for line in L[lang]:
            au, sr = k.create(line, voice=VOICE[lang][0], speed=0.92, lang=VOICE[lang][1]); clips.append(au / np.abs(au).max() * 0.9)
        d = [round(max(MINS.get(i, 4.0), LEAD + len(c) / sr + PAD), 2) for i, c in enumerate(clips)]
        track = np.zeros(int((sum(d) + TAIL) * sr) + sr); t = 0
        for c, di in zip(clips, d): s0 = int((t + LEAD) * sr); track[s0:s0 + len(c)] += c; t += di
        sf.write(str(HERE / f"vo/sg_{lang}.wav"), track, sr); D[lang] = d
        print(lang, "total", round(sum(d) + TAIL, 1), d)
    (HERE / "vo/sg_durs.js").write_text("const SG_DURS = " + json.dumps(D) + ";\n"); sys.exit()
def page(orient):
    head = open(HERE / ("index_dbu.html" if orient == "L" else "index_ep00.html")).read().split("<script")[0]
    vw = "<script>window.VW=1920;window.VH=1080;</script>" if orient == "L" else ""
    name = f"index_sg{orient}.html"
    (HERE / name).write_text(head + vw + "".join(f'<script src="{s}"></script>' for s in ["flat.js", "series.js", "vo/sg_durs.js", "sg.js"]) + "</head><body></body></html>\n")
    os.environ.update(PAGE=name, VIEW="1920x1080" if orient == "L" else "1080x1920", NOEND="1")
sys.path.insert(0, str(HERE))
if mode == "stills":
    orient, lang = sys.argv[2], sys.argv[3]; page(orient); import render
    from playwright.sync_api import sync_playwright
    from PIL import Image
    only = [int(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else None; shots, errs = [], []
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); pg.on("pageerror", lambda e: errs.append(str(e))); n = pg.evaluate("sceneCount()")
        for i in range(n):
            if only and i not in only: continue
            info = pg.evaluate(f"buildScene({i}, '{lang}')"); pg.evaluate(f"setTime({info['dur'] - (TAIL if i == n - 1 else 0) - 0.6})")
            f = OUT / f"{orient}{lang}{i:02d}.png"; pg.screenshot(path=str(f)); shots.append(f)
        b.close()
    w, h = (480, 270) if orient == "L" else (270, 480); cols = 4 if orient == "L" else 6
    im = Image.new("RGB", (w * cols, h * ((len(shots) + cols - 1) // cols)), "white")
    for i, f in enumerate(shots): im.paste(Image.open(f).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    im.save(OUT / f"sheet_{orient}{lang}.png"); print("errors:", errs[:3]); sys.exit()
D = json.loads((HERE / "vo/sg_durs.js").read_text().split("= ")[1].rstrip(";\n"))
NAMES = {("V", "en"): "PrayCrew_SmallGroup_Guide_Vertical_EN", ("L", "en"): "PrayCrew_SmallGroup_Guide_16x9_EN",
         ("V", "es"): "PrayCrew_GrupoPequeno_Guia_Vertical_ES", ("L", "es"): "PrayCrew_GrupoPequeno_Guia_16x9_ES"}
for lang in ("en", "es"):
    d = D[lang]
    subprocess.run(["python3", f"{REPO}/pipeline/score_series.py", f"sg_{lang}", ",".join(f"{x:g}" for x in d), str(len(d) - 3), "--mood", "soft", "--tmp", str(OUT)], check=True, capture_output=True, text=True)
    for orient in ("L", "V"):
        page(orient)
        raw = OUT / f"sg_{orient}_{lang}_music.mp4"
        r = subprocess.run(["python3", "render.py", lang, str(raw)], cwd=HERE, env=dict(os.environ, MUSIC=f"sg_{lang}"), capture_output=True, text=True); print(orient, lang, r.stdout.strip().splitlines()[-1:], r.stderr[-300:])
        out = OUT / (NAMES[(orient, lang)] + ".mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-i", str(HERE / f"vo/sg_{lang}.wav"), "-filter_complex",
                        "[0:a]volume=0.24[m];[1:a]aresample=48000[v];[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]",
                        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)], check=True)
        print(out)
