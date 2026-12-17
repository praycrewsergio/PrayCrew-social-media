"""Vertical render of a narrated episode built for make_L (same narration, durations and music).
usage: make_V.py NAME stills|full [--lang en|es|both]"""
import sys, os, json, re, subprocess, argparse
from pathlib import Path
HERE = Path(__file__).parent; OUT = Path("/home/claude/landscape"); REPO = "/home/claude/praycrew-social-media"
ap = argparse.ArgumentParser(); ap.add_argument("name"); ap.add_argument("mode"); ap.add_argument("--lang", default="both"); a = ap.parse_args()
langs = ["en", "es"] if a.lang == "both" else [a.lang]
head = open(HERE / "index_ep00.html").read().split("<script")[0]
page = f"index_V_{a.name}.html"
(HERE / page).write_text(head + "".join(f'<script src="{s}"></script>' for s in ["flat.js", "series.js", f"vo/{a.name}_durs.js", f"{a.name}.js"]) + "\n</head><body></body></html>\n")
os.environ.update(PAGE=page, NOEND="1"); os.environ.pop("VIEW", None)
sys.path.insert(0, str(HERE)); import render
durs = json.loads(re.search(r"= (.*);", (HERE / f"vo/{a.name}_durs.js").read_text()).group(1))
if a.mode == "stills":
    from playwright.sync_api import sync_playwright
    from PIL import Image
    shots, errs = [], []
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); pg.on("pageerror", lambda e: errs.append(str(e)))
        for l in langs:
            n = pg.evaluate("sceneCount()")
            for i in range(n):
                info = pg.evaluate(f"buildScene({i}, '{l}')"); pg.evaluate(f"setTime({info['dur'] - (3.53 if i == n - 1 else 0) - 0.6})")
                f = OUT / f"v_{a.name}_{l}{i:02d}.png"; pg.screenshot(path=str(f)); shots.append(f)
        b.close()
    w, h, cols = 270, 480, 11
    im = Image.new("RGB", (w * cols, h * ((len(shots) + cols - 1) // cols)), "white")
    for i, f in enumerate(shots): im.paste(Image.open(f).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    im.save(OUT / f"{a.name}_V_sheet.png"); print("errors:", errs[:3]); sys.exit()
procs = []
for l in langs:
    mname = f"{a.name}L_{l}"
    if not (Path(REPO) / f"pipeline/assets/music/{mname}.m4a").exists():
        subprocess.run(["python3", f"{REPO}/pipeline/score_series.py", mname, ",".join(f"{x:g}" for x in durs[l]), str(len(durs[l]) // 2), "--mood", "soft", "--tmp", str(OUT)], check=True, capture_output=True)
    procs.append((l, subprocess.Popen(["python3", "render.py", l, str(OUT / f"{a.name}_V_{l}_music.mp4")], cwd=HERE, env=dict(os.environ, MUSIC=mname), stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)))
for l, pr in procs:
    print(pr.communicate()[0].strip().splitlines()[-1])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(OUT / f"{a.name}_V_{l}_music.mp4"), "-i", str(HERE / f"vo/{a.name}_{l}.wav"), "-filter_complex",
                    "[0:a]volume=0.22[m];[1:a]aresample=48000,volume=1.0[v];[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]",
                    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(OUT / f"{a.name}_V_{l}.mp4")], check=True)
    print(OUT / f"{a.name}_V_{l}.mp4")
