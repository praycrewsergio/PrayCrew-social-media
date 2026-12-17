import json, sys
sys.path.insert(0, "/home/claude/passage")
RAW = "https://raw.githubusercontent.com/praycrewsergio/PrayCrew-social-media/1668eceb5356caed3f7c8e7194e79c59bde27d6d/videos/stories/yearend/"
EN, ES, D = "5449351", "5454893", "2026-12-30"
NIV = "Scripture quotations taken from The Holy Bible, New International Version® NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide."

def post(blog, time, net, text, vid, fc="", extra=None):
    p = {"autoPublish": True, "draft": False, "descendants": [], "firstCommentText": fc, "hasNotReadNotes": False,
         "media": [RAW + vid + ".mp4"], "mediaAltText": [], "providers": [{"network": net}],
         "publicationDate": {"dateTime": f"{D}T{time}:00", "timezone": "America/Chicago"},
         "shortener": False, "smartLinkData": {"ids": []}, "text": text}
    p.update(extra or {})
    if net == "twitter": assert len(text) <= 280, (len(text), text)
    return {"blogId": blog, "date": f"{D}T{time}:00-06:00", "info": json.dumps(p, ensure_ascii=False)}

reel = {"instagramData": {"type": "REEL", "showReelOnFeed": True, "collaborators": [], "isAiGenerated": False}}
tt = lambda t: {"tiktokData": {"title": t, "disableComment": False, "disableDuet": False, "disableStitch": False, "privacyOption": "PUBLIC_TO_EVERYONE",
                               "commercialContentThirdParty": False, "commercialContentOwnBrand": False, "autoAddMusic": False, "isAigc": False}}
P = [
 post(EN, "11:00", "instagram", f"""When the answer isn't what we expected. 🤍

As the year ends, it's beautiful to celebrate the prayers God answered. But some of us are carrying other stories into the new year: the doctor's bad news, a job that never came, a son who hasn't come home to God, a marriage that ended.

If that's you, this is for you.

"The LORD is close to the brokenhearted and saves those who are crushed in spirit." — Psalm 34:18 (NIV)

God has not forgotten you. Even when He feels silent, He is walking right beside you.

You don't have to carry it alone. Share your prayer request in the comments, and our team will pray for you. 🙏

{NIV}

#Prayer #Hope #Faith #YearEnd #PrayCrew""", "PrayCrew_YearEnd_Vertical_EN", "What are you carrying into the new year? Share it here and we'll pray for you. 🙏", reel),
 post(EN, "18:00", "tiktok", "When the answer isn't what we expected 🤍 God has not forgotten you. Share your prayer request in the comments and we'll pray for you 🙏 #Prayer #Hope #Faith #ChristianTikTok #PrayCrew",
      "PrayCrew_YearEnd_Vertical_EN", extra=tt("When the answer isn't what we expected 🤍 God has not forgotten you. Share your prayer request in the comments and we'll pray for you 🙏 #Prayer #Hope #Faith #ChristianTikTok #PrayCrew")),
 post(EN, "16:00", "youtube", f"""Not every prayer is answered the way we hoped. If you're ending this year still waiting for a miracle, still fighting, or grieving what you lost, God has not forgotten you.

"The LORD is close to the brokenhearted and saves those who are crushed in spirit." — Psalm 34:18
"In this world you will have trouble. But take heart! I have overcome the world." — John 16:33
"Even though I walk through the darkest valley, I will fear no evil, for you are with me." — Psalm 23:4

Share your prayer request in the comments, and we'll pray for you.

{NIV}

#Shorts #Prayer #Hope""", "PrayCrew_YearEnd_Vertical_EN", "What are you carrying into the new year? Share it here and we'll pray for you. 🙏",
      {"youtubeData": {"title": "When the Answer Isn't What We Expected #Shorts", "type": "short", "privacy": "public",
                       "tags": ["prayer", "hope", "faith", "unanswered prayer", "Psalm 34:18", "PrayCrew"], "category": "NONPROFITS_ACTIVISM", "madeForKids": False, "isAiGeneratedContent": False}}),
 post(EN, "10:00", "linkedin", f"""Year-end reflections tend to celebrate the wins. But in every church and ministry, there are people ending this year with a different story: still waiting on a diagnosis, still looking for work, grieving a marriage or a business that ended.

As leaders, this is a season to see them.

"The LORD is close to the brokenhearted and saves those who are crushed in spirit." — Psalm 34:18 (NIV)

Faith doesn't promise an easy life. It promises that God is near, and that no one has to carry their burden alone. Before the new year begins, reach out to the people in your community who are still waiting on an answer, and pray with them.

{NIV}

#Prayer #Ministry #ChurchLeadership #Faith #PrayCrew""", "PrayCrew_YearEnd_16x9_EN", extra={"linkedinData": {"type": "post", "previewIncluded": True, "publishImagesAsPDF": False}}),
 post(EN, "12:00", "twitter", """Not every prayer this year was answered the way we hoped.

"The LORD is close to the brokenhearted and saves those who are crushed in spirit." — Psalm 34:18 (NIV)

God has not forgotten you. Reply with your prayer request and we'll pray for you. 🙏""", "PrayCrew_YearEnd_16x9_EN", extra={"twitterData": {"tags": []}}),
 post(ES, "11:00", "instagram", """Cuando la respuesta no es la que esperábamos. 🤍

Al terminar el año, es hermoso celebrar las oraciones que Dios respondió. Pero algunos llevamos otras historias al nuevo año: las malas noticias del doctor, el trabajo que no llegó, un hijo que no ha vuelto a Dios, un matrimonio que terminó.

Si eres tú, esto es para ti.

"Cercano está Jehová a los quebrantados de corazón; y salvará a los contritos de espíritu." — Salmo 34:18 (RVR1909)

Dios no se ha olvidado de ti. Aun cuando parece que guarda silencio, Él camina a tu lado.

No tienes que cargarlo solo. Escribe tu petición de oración en los comentarios, y nuestro equipo orará por ti. 🙏

#Oración #Esperanza #Fe #FinDeAño #PrayCrew""", "PrayCrew_FinDeAno_Vertical_ES", "¿Qué cargas al nuevo año? Compártelo aquí y oraremos por ti. 🙏", reel),
 post(ES, "12:00", "twitter", """No todas las oraciones de este año fueron respondidas como esperábamos.

"Cercano está Jehová a los quebrantados de corazón." — Salmo 34:18

Dios no se ha olvidado de ti. Respóndenos con tu petición de oración y oraremos por ti. 🙏""", "PrayCrew_FinDeAno_16x9_ES", extra={"twitterData": {"tags": []}}),
]
for p in P:
    i = json.loads(p["info"]); print(p["blogId"], p["date"], i["providers"][0]["network"], i["media"][0].rsplit("/", 1)[1])
json.dump(P, open("/home/claude/passage/yearend_posts.json", "w"), ensure_ascii=False)
