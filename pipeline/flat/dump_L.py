import sys, json, os
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).parent; os.environ.update(VIEW="1920x1080")
sys.path.insert(0, str(HERE)); import render
out = {}
for name in sys.argv[1:]:
    scripts = ["flat.js"] + ([f"scenes_{name}.js"] if name in ("culture", "share") else ["series.js", f"{name}.js"]) + ["landscape.js"]
    head = open(HERE / "index_ep00.html").read().split("<script")[0].replace("width:1080px;height:1920px", "width:1920px;height:1080px")
    (HERE / f"index_L_{name}.html").write_text(head + "".join(f'<script src="{s}"></script>' for s in scripts) + "</head><body></body></html>")
    render.PAGE = f"index_L_{name}.html"
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto(f"file://{HERE}/index_L_{name}.html")
        n = pg.evaluate("sceneCount()"); sc = []
        for i in range(n):
            row = {}
            for l in ("en", "es"):
                info = pg.evaluate(f"buildScene({i}, '{l}')")
                row["dur"] = info["dur"]; row["app"] = bool(info["app"])
                row[l] = pg.evaluate("TXT.map(t => t.str)") + pg.evaluate("[...document.querySelectorAll('svg text')].filter(t=>!t.closest('g[transform]')||true).length") * [0]
                row[l + "_all"] = pg.evaluate("[...VROOT.querySelectorAll('text')].map(t=>t.textContent).filter(s=>s.length>2)")
            sc.append(row)
        b.close()
    out[name] = sc
    print(f"== {name}")
    for i, r in enumerate(sc):
        print(f"[{i}] {r['dur']}s{' APP' if r['app'] else ''}\n  EN: {r['en']}\n     vis: {r['en_all'][:12]}\n  ES: {r['es']}")
json.dump(out, open(f"/home/claude/landscape/dump_{sys.argv[1]}.json", "w"), ensure_ascii=False, indent=1)
