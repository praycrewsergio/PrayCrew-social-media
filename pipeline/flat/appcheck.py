import sys, json, re, subprocess
from PIL import Image
name = sys.argv[1]; F = "/home/claude/flat"
d = json.loads(re.search(r"= (.*);", open(f"{F}/vo/{name}_durs.js").read()).group(1))
apps = [i for i, s in enumerate(json.load(open(f"dump_ep10.json" if name in ("ep10","ep05","ep06") else ("dump_share.json" if name in ("share","ep08","ep11","ep07","ep12","ep13") else "dump.json")))[name]) if s["app"]]
tiles = []
for l in ("en", "es"):
    for i in apps:
        t = sum(d[l][:i]) + d[l][i] - 0.7
        f = f"/tmp/ac_{name}_{l}{i}.png"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", f"{name}_L_{l}.mp4", "-frames:v", "1", f], check=True)
        tiles.append(Image.open(f).resize((480, 270)))
s = Image.new("RGB", (480 * min(4, len(tiles)), 270 * ((len(tiles) + 3) // 4)), "white")
for k, t in enumerate(tiles): s.paste(t, ((k % 4) * 480, (k // 4) * 270))
s.save(f"appcheck_{name}.png"); print(name, "app scenes", apps)
