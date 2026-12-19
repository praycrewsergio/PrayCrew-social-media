"""Render a flat 2D explainer (same pipeline as the doodle stories). usage: render.py LANG OUT.mp4 [--stills DIR]"""
import subprocess, sys, os, json, tempfile, shutil
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
VID = "/home/claude/praycrew-social-media/videos"
ASSETS = "/home/claude/praycrew-social-media/pipeline/assets"
FPS = 30
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", str(FPS)]
WIN = dict(x=240, y=520, w=600, h=1220)
PAGE = os.environ.get("PAGE", "index.html")
VW, VH = map(int, os.environ.get("VIEW", "1080x1920").split("x"))

def page_ctx(p):
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": VW, "height": VH})
    pg.goto("file://" + os.path.join(HERE, PAGE)); pg.wait_for_function("document.fonts.ready.then(()=>true)")
    for w in (600, 700, 800): pg.evaluate(f"document.fonts.load('{w} 60px Poppins', 'Aáéíóúñ¿¡')")
    return b, pg

def stills(lang, outdir, which=None):
    os.makedirs(outdir, exist_ok=True)
    with sync_playwright() as p:
        b, pg = page_ctx(p)
        n = pg.evaluate("sceneCount()")
        for i in range(n):
            if which and i not in which: continue
            info = pg.evaluate(f"buildScene({i}, '{lang}')")
            pg.evaluate(f"setTime({info['dur'] - 0.05})")
            pg.screenshot(path=f"{outdir}/s{i:02d}.png")
        b.close()

def scene_file(pg, i, lang, tmp):
    info = pg.evaluate(f"buildScene({i}, '{lang}')")
    dur = info["dur"]; nf = int(round(dur * FPS))
    raw = os.path.join(tmp, f"d{i:02d}.mp4")
    ff = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                           *ENC, raw], stdin=subprocess.PIPE)
    for f in range(nf):
        pg.evaluate(f"setTime({f / FPS})")
        ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
    ff.stdin.close(); assert ff.wait() == 0
    app = info["app"]
    if not app: return raw
    out = os.path.join(tmp, f"a{i:02d}.mp4")
    win = app.get("win") or WIN; cx, cy, cw, chh = app.get("crop") or [186, 400, 708, 1440]
    if app.get("image"):
        src = os.path.join(tmp, f"img{i}.mp4"); image_clip(os.path.join(HERE, app["image"]), app["zoom"], win, dur - 0.45, src)
        cx, cy, cw, chh = 0, 0, win["w"], win["h"]; app = dict(app, st={lang: 0})
    elif app.get("rec"):  # raw screen recording: segments fitted to the scene, crop to the phone screen
        src = os.path.join(tmp, f"rec{i}.mp4"); rec_clip(app, dur - 0.45, src)
        cx, cy, cw, chh = app["crop"]; app = dict(app, st={lang: 0})
    else:
        src = os.path.join(VID, f"feature_{app['clip']}_{lang}.mp4")
    rad = app.get("radius", 44)
    mask = os.path.join(tmp, f"mask{i}.png")
    from PIL import Image, ImageDraw
    m = Image.new("L", (win["w"], win["h"]), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, win["w"] - 1, win["h"] - 1), rad, fill=255); m.save(mask)
    st = app["st"][lang]; cd = dur - 0.45
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", raw, "-ss", f"{st:.2f}", "-t", f"{cd:.2f}", "-i", src, "-i", mask, "-filter_complex",
        f"[1:v]fps=30,setpts=PTS-STARTPTS+0.45/TB,crop={cw}:{chh}:{cx}:{cy},scale={win['w']}:{win['h']},format=rgba,fade=t=in:st=0.45:d=0.3:alpha=1,"
        f"fade=t=out:st={dur - 0.62:.2f}:d=0.2:alpha=1[c];[2:v]format=gray[m];[c][m]alphamerge[cm];"
        f"[0:v][cm]overlay={win['x']}:{win['y']}:eof_action=pass,format=yuv420p", *ENC, out], check=True)
    return out

def rec_clip(app, cd, out):
    """Join app['segs'] ([a, b] or [a, b, path]) from app['rec'], speed them up evenly to fit cd seconds
    (never slower than real time), optionally box a region (app['box'] = [x, y, w, h, from_s]), then hold the last frame."""
    segs = app["segs"]; total = sum(s[1] - s[0] for s in segs); lead = 0.35
    sp = max(1.0, total / max(0.5, cd - lead - 0.6))
    ins = []
    for sg in segs:
        ins += ["-ss", f"{sg[0]}", "-t", f"{sg[1] - sg[0]:.3f}", "-i", sg[2] if len(sg) > 2 else app["rec"]]
    parts = "".join(f"[{k}:v]setpts=PTS-STARTPTS,fps=30,format=yuv420p[s{k}];" for k in range(len(segs)))
    cat = "".join(f"[s{k}]" for k in range(len(segs))) + f"concat=n={len(segs)}:v=1:a=0[c];"
    box = ""
    if app.get("box"):
        bx, by, bw, bh, bt = app["box"]; box = f",drawbox=x={bx}:y={by}:w={bw}:h={bh}:color=0xF5C453:t=16:enable='gte(t,{bt})'"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *ins, "-filter_complex",
        parts + cat + f"[c]setpts=PTS/{sp:.4f},fps=30,tpad=start_mode=clone:start_duration={lead}:stop_mode=clone:stop_duration={cd + 1:.2f},trim=0:{cd:.2f},setpts=PTS-STARTPTS{box}[v]",
        "-map", "[v]", *ENC, out], check=True)

def image_clip(path, zoom, win, dur, out):
    from PIL import Image
    im = Image.open(path).convert("RGB"); (a, b) = zoom; n = int(round(dur * FPS))
    ff = subprocess.Popen(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{win['w']}x{win['h']}",
                           "-framerate", str(FPS), "-i", "-", *ENC, out], stdin=subprocess.PIPE)
    for f in range(n):
        p = min(1, max(0, (f / FPS - 0.8) / max(0.1, dur - 1.6))); p = p * p * (3 - 2 * p)
        box = [a[k] + (b[k] - a[k]) * p for k in range(4)]
        fr = im.resize((win["w"], win["h"]), Image.LANCZOS, box=(box[0], box[1], box[0] + box[2], box[1] + box[3]))
        ff.stdin.write(fr.tobytes())
    ff.stdin.close(); assert ff.wait() == 0

def full(lang, out):
    tmp = tempfile.mkdtemp(); parts = []
    with sync_playwright() as p:
        b, pg = page_ctx(p)
        for i in range(pg.evaluate("sceneCount()")):
            parts.append(scene_file(pg, i, lang, tmp)); print("scene", i, flush=True)
        b.close()
    end = os.path.join(tmp, "z_end.mp4")
    if not os.environ.get("NOEND"): subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", "6", "-i", f"{ASSETS}/endcard_{lang}.mp4", "-vf", "scale=1080:1920,setsar=1,fps=30,format=yuv420p", *ENC, end], check=True)
    if not os.environ.get("NOEND"): parts.append(end)
    lst = os.path.join(tmp, "l.txt"); open(lst, "w").write("".join(f"file '{x}'\n" for x in parts))
    joined = os.path.join(tmp, "j.mp4")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", joined], check=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", joined], capture_output=True, text=True).stdout)
    part = out[:-4] + ".part.mp4"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", joined, "-stream_loop", "-1", "-i", music_file(), "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-af", music_filter(dur), "-c:a", "aac", "-b:a", "160k", "-t", f"{dur:.3f}",
                    "-movflags", "+faststart", part], check=True)
    os.replace(part, out); shutil.rmtree(tmp); print(out, round(dur, 1))

def music_file():
    m = os.environ.get('MUSIC', '4')  # a number picks a loop track; a name picks a custom score (e.g. MUSIC=thanks)
    return f"{ASSETS}/music/track{m}.m4a" if m.isdigit() else f"{ASSETS}/music/{m}.m4a"

def music_filter(dur):
    if os.environ.get('MUSIC', '4').isdigit():
        return f"volume=0.8,afade=t=in:d=1,afade=t=out:st={dur - 3:.2f}:d=3"
    return f"afade=t=out:st={dur - 1.5:.2f}:d=1.5"  # scores are already mixed and timed to the scenes

if __name__ == "__main__":
    if "--stills" in sys.argv: stills(sys.argv[1], sys.argv[sys.argv.index("--stills") + 1])
    else: full(sys.argv[1], sys.argv[2])
