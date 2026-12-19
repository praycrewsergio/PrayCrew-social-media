"""Jesus.net demo (16:9). usage: make_gala.py vo|stills|full"""
import sys, os, json, subprocess
from pathlib import Path
HERE = Path(__file__).parent; OUT = Path("/home/claude/jesusnet"); REPO = "/home/claude/praycrew-social-media"
mode = sys.argv[1]; LEAD, PAD, TAIL = 0.55, 0.9, 3.53
if mode == "vo":
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro("/home/claude/tts/kokoro-v1.0.onnx", "/home/claude/tts/voices-v1.0.bin")
    lines = json.load(open(HERE / "vo/jn.json"))["en"]; clips = []
    for line in lines:
        if line: au, sr = k.create(line, voice="am_michael", speed=0.92, lang="en-us"); au = au / np.abs(au).max() * 0.9
        else: au, sr = np.zeros(1), 24000
        clips.append(au)
    MINS = {3: 9.5, 8: 5.0, 9: 7.5, 10: 10, 11: 9, 14: 11, 15: 11, 16: 6.5, 17: 9, 18: 10, 19: 11, 23: 9, 24: 10, 27: 9, 28: 9, 29: 9, 31: 8, 1: 9.0, len(clips) - 1: 9.0}
    d = [round(max(MINS.get(i, 4.0), LEAD + len(c) / sr + PAD), 2) for i, c in enumerate(clips)]
    track = np.zeros(int((sum(d) + TAIL) * sr) + sr); t = 0
    for c, di in zip(clips, d): s0 = int((t + LEAD) * sr); track[s0:s0 + len(c)] += c; t += di
    sf.write(str(HERE / "vo/jn_en.wav"), track, sr)
    (HERE / "vo/jn_durs.js").write_text("const JN_DURS = " + json.dumps(d) + ";\n")
    print("total", round(sum(d) + TAIL, 1), d); sys.exit()
head = open(HERE / "index_dbu.html").read().split("<script")[0]
(HERE / "index_jn.html").write_text(head + "<script>window.VW=1920;window.VH=1080;</script>" + "".join(f'<script src="{s}"></script>' for s in ["flat.js", "series.js", "vo/jn_durs.js", "map_data.js", "jn.js"]) + "</head><body></body></html>\n")
os.environ.update(PAGE="index_jn.html", VIEW="1920x1080", NOEND="1")
sys.path.insert(0, str(HERE)); import render
from playwright.sync_api import sync_playwright
if mode == "stills":
    from PIL import Image
    shots, errs = [], []
    only = [int(x) for x in sys.argv[2].split(",")] if len(sys.argv) > 2 else None
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); pg.on("pageerror", lambda e: errs.append(str(e)))
        for i in range(pg.evaluate("sceneCount()")):
            if only and i not in only: continue
            info = pg.evaluate(f"buildScene({i}, 'en')"); pg.evaluate(f"setTime({info['dur'] - (TAIL if i == pg.evaluate('sceneCount()') - 1 else 0) - 0.6})")
            f = OUT / f"s{i:02d}.png"; pg.screenshot(path=str(f)); shots.append(f)
        b.close()
    w, h, cols = 480, 270, 4
    im = Image.new("RGB", (w * cols, h * ((len(shots) + cols - 1) // cols)), "white")
    for i, f in enumerate(shots): im.paste(Image.open(f).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    im.save(OUT / "sheet.png"); print("errors:", errs[:3]); sys.exit()
d = json.loads((HERE / "vo/jn_durs.js").read_text().split("= ")[1].rstrip(";\n"))
print(subprocess.run(["python3", f"{REPO}/pipeline/score_series.py", "jn", ",".join(f"{x:g}" for x in d), str(len(d) - 4), "--mood", "soft", "--tmp", str(OUT)], check=True, capture_output=True, text=True).stdout.strip())
r = subprocess.run(["python3", "render.py", "en", str(OUT / "jn_music.mp4")], cwd=HERE, env=dict(os.environ, MUSIC="jn"), capture_output=True, text=True); print(r.stdout.strip().splitlines()[-1:], r.stderr[-500:])
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(OUT / "jn_music.mp4"), "-i", str(HERE / "vo/jn_en.wav"), "-filter_complex",
                "[0:a]volume=0.24[m];[1:a]aresample=48000[v];[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]",
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(OUT / "PrayCrew_for_Jesusnet.mp4")], check=True)
print(OUT / "PrayCrew_for_Jesusnet.mp4")
