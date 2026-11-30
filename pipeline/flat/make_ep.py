"""Build one episode of the culture-of-prayer series.
usage: python3 make_ep.py EP stills|full [--peak N] [--drop N] [--mood warm|soft]
EP is the script number (0, 3, 4 ... 13); scenes live in ep{EP:02d}.js."""
import argparse, json, os, subprocess, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = "/home/claude/praycrew-social-media"
SCRATCH = "/tmp/claude-0/-home-claude/f034a200-8395-54cc-8734-f5041c3e2e6a/scratchpad"
ap = argparse.ArgumentParser(); ap.add_argument("ep", type=int); ap.add_argument("mode")
ap.add_argument("--peak", type=int, default=None); ap.add_argument("--drop", type=int, default=None); ap.add_argument("--mood", default="warm")
ap.add_argument("--lang", default="en")
a = ap.parse_args()
name = f"ep{a.ep:02d}"
html = open(os.path.join(HERE, "index_groups.html")).read().replace('<script src="scenes_groups.js"></script>',
    f'<script src="series.js"></script><script src="{name}.js"></script>')
open(os.path.join(HERE, f"index_{name}.html"), "w").write(html)
os.environ["PAGE"] = f"index_{name}.html"
sys.path.insert(0, HERE)
import render
from playwright.sync_api import sync_playwright

if a.mode == "stills":
    out = os.path.join(SCRATCH, name); os.makedirs(out, exist_ok=True)
    shots = []
    with sync_playwright() as p:
        b, pg = render.page_ctx(p); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for lang in a.lang.split(","):
            for i in range(pg.evaluate("sceneCount()")):
                info = pg.evaluate(f"buildScene({i}, '{lang}')")
                pg.evaluate(f"setTime({info['dur'] - 0.6})"); f = f"{out}/{lang}{i:02d}.png"; pg.screenshot(path=f); shots.append(f)
        b.close()
    W, H = 270, 480; cols = 9
    im = Image.new("RGB", (W * cols, H * ((len(shots) + cols - 1) // cols)), "white")
    for i, f in enumerate(shots): im.paste(Image.open(f).convert("RGB").resize((W, H)), ((i % cols) * W, (i // cols) * H))
    im.save(os.path.join(SCRATCH, f"{name}_sheet.png")); print("errors:", errs[:3]); sys.exit()

with sync_playwright() as p:
    b, pg = render.page_ctx(p); durs = pg.evaluate("V.durs()"); b.close()
peak = a.peak if a.peak is not None else len(durs) // 2
cmd = ["python3", f"{REPO}/pipeline/score_series.py", name, ",".join(f"{d:g}" for d in durs), str(peak), "--mood", a.mood, "--tmp", SCRATCH]
if a.drop is not None: cmd += ["--drop", str(a.drop)]
print(subprocess.run(cmd, check=True, capture_output=True, text=True).stdout.strip())
env = dict(os.environ, PAGE=f"index_{name}.html", MUSIC=name)
procs = [subprocess.Popen(["python3", "render.py", lang, f"{REPO}/videos/series_{name}_{lang}.mp4"], cwd=HERE, env=env,
                          stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True) for lang in ("en", "es")]
for pr in procs: print(pr.communicate()[0].strip().splitlines()[-1])
