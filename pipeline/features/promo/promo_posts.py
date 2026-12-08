import json, re
SHA = "c3b5ce17056945dc8610d0381fa7de6dca8f963f"
RAW = f"https://raw.githubusercontent.com/praycrewsergio/PrayCrew-social-media/{SHA}/videos/stories/"
EN, ES = "5449351", "5454893"
md = open("/home/claude/praycrew-social-media/pipeline/features/promo/Captions_CultureOfPrayer_promo.md").read()
def sec(title):
    m = re.search(r"\*\*" + re.escape(title) + r"[^*]*\*\*\n(.*?)(?=\n\*\*|\n---|\Z)", md, re.S); return m.group(1).strip()
def split_fc(t):
    a, _, b = t.partition("\n\nFirst comment: ") if "First comment:" in t else t.partition("\n\nPrimer comentario: ")
    return a.strip(), b.strip()
def base(date, time, net, text, media, fc=""):
    return {"autoPublish": True, "draft": False, "descendants": [], "firstCommentText": fc, "hasNotReadNotes": False,
            "media": media, "mediaAltText": [], "providers": [{"network": net}],
            "publicationDate": {"dateTime": f"{date}T{time}", "timezone": "America/Chicago"}, "shortener": False,
            "smartLinkData": {"ids": []}, "text": text}
reel = {"type": "REEL", "showReelOnFeed": True, "collaborators": [], "isAiGenerated": False}
out = []
D1, D2 = "2026-12-21", "2026-12-28"
v = lambda l: [f"{RAW}promo_cop_{l}.mp4"]
t, fc = split_fc(sec("Instagram EN (Reel, 18:00)")); p = base(D1, "18:00:00", "instagram", t, v("en"), fc); p["instagramData"] = reel; out.append((EN, p))
tk = sec("TikTok EN (18:00)"); p = base(D1, "18:00:00", "tiktok", tk, v("en"))
p["tiktokData"] = {"title": tk[:2200], "disableComment": False, "disableDuet": False, "disableStitch": False, "privacyOption": "PUBLIC_TO_EVERYONE",
                   "commercialContentThirdParty": False, "commercialContentOwnBrand": False, "autoAddMusic": False, "isAigc": False}; out.append((EN, p))
yt = sec("YouTube Short (16:00)"); title = yt.split("\n")[0].replace("Title: ", ""); desc = yt.split("Description: ", 1)[1]
p = base(D1, "16:00:00", "youtube", desc + "\n\n#Shorts #PrayCrew #Prayer", v("en"))
p["youtubeData"] = {"title": title, "type": "short", "privacy": "public", "tags": ["PrayCrew", "culture of prayer", "prayer ministry", "church", "church leaders"],
                    "category": "NONPROFITS_ACTIVISM", "madeForKids": False, "isAiGeneratedContent": False}; out.append((EN, p))
p = base(D1, "12:00:00", "twitter", sec("X EN (12:00)"), v("en")); p["twitterData"] = {"tags": []}; out.append((EN, p))
p = base(D1, "13:00:00", "linkedin", sec("LinkedIn (13:00)"), v("en")); p["linkedinData"] = {"type": "post", "previewIncluded": True, "publishImagesAsPDF": False}; out.append((EN, p))
t, fc = split_fc(sec("Instagram ES (Reel, 18:00)")); p = base(D1, "18:00:00", "instagram", t, v("es"), fc); p["instagramData"] = reel; out.append((ES, p))
p = base(D1, "12:00:00", "twitter", sec("X ES (12:00)"), v("es")); p["twitterData"] = {"tags": []}; out.append((ES, p))
imgs = lambda l: [f"{RAW}carousel_cop/{l}_{i}.jpg" for i in range(1, 7)]
car = {"type": "POST", "collaborators": [], "isAiGenerated": False}
p = base(D2, "18:00:00", "instagram", sec("Instagram EN (18:00)"), imgs("en")); p["instagramData"] = car; out.append((EN, p))
p = base(D2, "13:00:00", "linkedin", sec("LinkedIn (13:00, as a PDF document post)"), imgs("en"))
p["linkedinData"] = {"type": "post", "previewIncluded": False, "publishImagesAsPDF": True, "documentTitle": "A free series on building a culture of prayer"}; out.append((EN, p))
p = base(D2, "18:00:00", "instagram", sec("Instagram ES (18:00)"), imgs("es")); p["instagramData"] = car; out.append((ES, p))
for b, p in out:
    if p["providers"][0]["network"] == "twitter": assert len(p["text"]) <= 280, len(p["text"])
    print(json.dumps({"blogId": b, "date": p["publicationDate"]["dateTime"] + "-06:00", "info": json.dumps(p, ensure_ascii=False)}, ensure_ascii=False))
