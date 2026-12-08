"""Landscape (16:9) versions of the culture-of-prayer episodes. usage: make_L.py NAME stills|full [--lang en|es|both]
NAME: ep00, ep03..ep13, culture, share"""
import sys, os, subprocess, argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).parent; OUT = Path("/home/claude/landscape")
ap = argparse.ArgumentParser(); ap.add_argument("name"); ap.add_argument("mode"); ap.add_argument("--lang", default="both"); a = ap.parse_args()
scripts = ["flat.js"] + ([f"scenes_{a.name}.js"] if a.name in ("culture", "share") else ["series.js", f"{a.name}.js"]) + ["landscape.js"]
head = open(HERE / "index_ep00.html").read().split("<script")[0].replace("width:1080px;height:1920px", "width:1920px;height:1080px")
page = f"index_L_{a.name}.html"
(HERE / page).write_text(head + "".join(f'<script src="{s}"></script>' for s in scripts) + "\n</head><body></body></html>\n")
langs = ["en", "es"] if a.lang == "both" else [a.lang]
os.environ.update(PAGE=page, VIEW="1920x1080")
sys.path.insert(0, str(HERE)); import render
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
env = dict(os.environ, NOEND="1", MUSIC=a.name)
procs = [subprocess.Popen(["python3", "render.py", l, str(OUT / f"{a.name}_L_{l}.mp4")], cwd=HERE, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True) for l in langs]
for pr in procs: print(pr.communicate()[0].strip().splitlines()[-1])
