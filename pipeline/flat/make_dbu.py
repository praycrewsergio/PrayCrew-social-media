"""DBU landscape explainer. usage: python3 make_dbu.py stills|full [--peak N] [--drop N]"""
import argparse, os, subprocess, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = "/home/claude/praycrew-social-media"; OUT = "/home/claude/dbu"
os.environ.update(PAGE="index_dbu.html", VIEW="1920x1080", NOEND="1")
ap = argparse.ArgumentParser(); ap.add_argument("mode"); ap.add_argument("--peak", type=int, default=13); ap.add_argument("--drop", type=int, default=2); a = ap.parse_args()
sys.path.insert(0, HERE); import render
from playwright.sync_api import sync_playwright
if a.mode == "stills":
    shots = []
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        for i in range(pg.evaluate("sceneCount()")):
            info = pg.evaluate(f"buildScene({i}, 'en')"); pg.evaluate(f"setTime({info['dur'] - 0.6})")
            f = f"{OUT}/s{i:02d}.png"; pg.screenshot(path=f); shots.append(f)
        b.close()
    w, h, cols = 480, 270, 4
    im = Image.new("RGB", (w * cols, h * ((len(shots) + cols - 1) // cols)), "white")
    for i, f in enumerate(shots): im.paste(Image.open(f).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    im.save(f"{OUT}/sheet.png"); print("errors:", errs[:3]); sys.exit()
with sync_playwright() as p:
    b, pg = render.page_ctx(p); durs = pg.evaluate("V.durs()"); b.close()
print(subprocess.run(["python3", f"{REPO}/pipeline/score_series.py", "dbu", ",".join(f"{d:g}" for d in durs), str(a.peak), "--drop", str(a.drop), "--tmp", OUT], check=True, capture_output=True, text=True).stdout.strip())
env = dict(os.environ, MUSIC="dbu")
print(subprocess.run(["python3", "render.py", "en", f"{OUT}/PrayCrew_DBU_explainer.mp4"], cwd=HERE, env=env, capture_output=True, text=True).stdout.strip().splitlines()[-1])
