import subprocess, numpy as np, sys
from PIL import Image, ImageDraw
SRC, OUT = sys.argv[1], sys.argv[2]
W, H = 1080, 1920
ref = np.asarray(Image.open("fu/6.5.png").convert("RGB")).astype(int)
# (word bbox for presence check), (n letter x0,x1, top y), color, stroke
SPOTS = [((567, 413, 685, 447), (613, 627, 429), (40, 57, 65), 2.6),
         ((655, 650, 758, 675), (697, 709, 658), (45, 48, 52), 2.3)]
def tilde(dr, x0, x1, top, col, sw, S=4):
    pts = []; w = x1 - x0 + 1; cx = x0 - 0.5; y = top - 6.0; amp = 2.2
    for i in range(41):
        t = i / 40; pts.append(((cx + 0.12 * w + t * 0.82 * w) * S, (y - amp * np.sin(t * 2 * np.pi)) * S))
    dr.line(pts, fill=col, width=int(sw * S), joint="curve")
    r = sw * S / 2
    for p in (pts[0], pts[-1]): dr.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=col)
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", SRC, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
fps = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", SRC], capture_output=True, text=True).stdout.strip()
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-framerate", fps, "-i", "-",
                        "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", OUT], stdin=subprocess.PIPE)
n = hits = 0
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    fr = np.frombuffer(buf, np.uint8).reshape(H, W, 3); n += 1; out = None
    for (bx0, by0, bx1, by1), (x0, x1, top), col, sw in SPOTS:
        if np.abs(fr[by0:by1, bx0:bx1].astype(int) - ref[by0:by1, bx0:bx1]).mean() < 7:
            if out is None: out = Image.fromarray(fr.copy())
            S = 4; px, py = x0 - 6, top - 14; pw, ph = (x1 - x0) + 14, 12
            patch = out.crop((px, py, px + pw, py + ph)).resize((pw * S, ph * S), Image.LANCZOS); dr = ImageDraw.Draw(patch)
            tilde(dr, x0 - px, x1 - px, top - py, col, sw, S)
            out.paste(patch.resize((pw, ph), Image.LANCZOS), (px, py)); hits += 1
    enc.stdin.write((np.asarray(out) if out is not None else fr).tobytes())
enc.stdin.close(); enc.wait(); print("frames", n, "patched spots", hits)
