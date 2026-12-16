import json
RAW = "https://raw.githubusercontent.com/praycrewsergio/PrayCrew-social-media/b9e80b7e704962c2376e24ce631463f33ccc38c1/videos/stories/passage/PrayCrew_Passage_Church_"
EN, ES = "5449351", "5454893"
COLLAB = [{"username": "passage_church", "deleted": False}]
D1, D2 = "2027-01-12", "2027-01-13"
CTA_EN = "📲 PrayCrew is available on the App Store and Google Play."
CTA_ES = "📲 PrayCrew está disponible en App Store y Google Play."

def post(blog, date, time, net, text, vid, fc="", extra=None):
    p = {"autoPublish": True, "draft": False, "descendants": [], "firstCommentText": fc, "hasNotReadNotes": False,
         "media": [RAW + vid + ".mp4"], "mediaAltText": [], "providers": [{"network": net}],
         "publicationDate": {"dateTime": f"{date}T{time}:00", "timezone": "America/Chicago"},
         "shortener": False, "smartLinkData": {"ids": []}, "text": text}
    p.update(extra or {})
    if net == "twitter": assert len(text) <= 280, (len(text), text)
    return {"blogId": blog, "date": f"{date}T{time}:00-06:00", "info": json.dumps(p, ensure_ascii=False)}

reel = lambda: {"instagramData": {"type": "REEL", "showReelOnFeed": True, "collaborators": COLLAB, "isAiGenerated": False}}
tt = lambda t: {"tiktokData": {"title": t, "disableComment": False, "disableDuet": False, "disableStitch": False, "privacyOption": "PUBLIC_TO_EVERYONE",
                               "commercialContentThirdParty": False, "commercialContentOwnBrand": False, "autoAddMusic": False, "isAigc": False}}
yt = lambda t: {"youtubeData": {"title": t, "type": "short", "privacy": "public", "tags": ["PrayCrew", "Passage Church", "prayer", "church", "testimony", "prayer ministry"],
                                "category": "NONPROFITS_ACTIVISM", "madeForKids": False, "isAiGeneratedContent": False}}
li = {"linkedinData": {"type": "post", "previewIncluded": True, "publishImagesAsPDF": False}}
tw = {"twitterData": {"tags": []}}

P = []
# ---------------- January 12: video 1 (2,487 prayers, the hospital miracle, the results)
P.append(post(EN, D1, "18:00", "instagram", f"""2,487 prayers in 30 days. 🙏

That's what Pastor James Morris shared with @passage_church in Keller, Texas.

When a woman asked for prayer for her mother on her way to the hospital, 32 people started praying. He calls what happened next "an absolute miracle."

Four months ago, their prayer requests got lost in a group chat. Today:
• 110 prayer requests
• 6,646 prayers offered
• 100% of requests followed up

This is what a culture of intentional prayer looks like. 💙

{CTA_EN}

#PrayCrew #Prayer #ChurchLeaders #PrayerMinistry #CultureOfPrayer""", "social_EN",
    "Pastors: how does your church follow up on prayer requests today? 👇", reel()))
t = "2,487 prayers in 30 days 🙏 32 people prayed for one request, and Pastor James calls it an absolute miracle. Passage Church, Keller TX #PrayCrew #Prayer #ChurchTok #Testimony #ChurchLeaders"
P.append(post(EN, D1, "18:00", "tiktok", t, "social_EN", extra=tt(t)))
P.append(post(EN, D1, "16:00", "youtube", f"""Pastor James Morris of @PassageChurch in Keller, Texas shares what happens when a church prays for every request: 2,487 prayers in 30 days, and 32 people praying for a mother on her way to the hospital.

In four months with PrayCrew: 110 prayer requests, 6,646 prayers offered, and 100% of requests followed up.

{CTA_EN}

#Shorts #PrayCrew #Prayer""", "social_EN", extra=yt("2,487 Prayers in 30 Days | Passage Church + PrayCrew #Shorts")))
P.append(post(EN, D1, "10:00", "linkedin", """Most churches can receive prayer requests. Fewer can follow up on them.

Passage Church in Keller, Texas (about 300 people) used to collect requests on connect cards and share them in a GroupMe chat, where they got buried under everyday messages. People who asked for prayer didn't know anyone was praying, and the team waited until Sunday to hear an update.

After four months with PrayCrew:
→ Requests more than doubled, from 2–3 a week to about 6
→ 6,646 prayers offered over 110 requests
→ 100% of requests followed up with a comment
→ About 36 minutes, on average, to the first prayer

In the last 30 days alone, the church prayed 2,487 times. When a woman asked for prayer for her mother on her way to the hospital, 32 people started praying. Pastor James Morris calls what followed "an absolute miracle."

When people feel cared for, they share more. That's a culture of intentional prayer.

#ChurchLeadership #Prayer #Ministry #PrayCrew""", "social_EN", extra=li))
P.append(post(EN, D1, "12:00", "twitter", """2,487 prayers in 30 days. 🙏

At Passage Church in Keller, TX, prayer requests used to get buried in a group chat. Four months with PrayCrew: 110 requests, 6,646 prayers, 100% followed up.

Hear Pastor James Morris:""", "social_EN", extra=tw))
P.append(post(ES, D1, "18:00", "instagram", f"""2,487 oraciones en 30 días. 🙏

Eso compartió el pastor James Morris en @passage_church, en Keller, Texas.

Cuando una mujer pidió oración por su mamá, que iba camino al hospital, 32 personas empezaron a orar. Él lo llama "un milagro absoluto".

Hace cuatro meses, sus peticiones se perdían en un chat grupal. Hoy:
• 110 peticiones de oración
• 6,646 oraciones
• 100% de las peticiones con seguimiento

Así se ve una cultura de oración intencional. 💙

{CTA_ES}

#PrayCrew #Oración #Iglesia #Pastores #CulturaDeOración""", "social_ES",
    "Pastores: ¿cómo le dan seguimiento a las peticiones de oración en su iglesia hoy? 👇", reel()))
P.append(post(ES, D1, "12:00", "twitter", """2,487 oraciones en 30 días. 🙏

En Passage Church (Keller, Texas), las peticiones se perdían en un chat grupal. 4 meses con PrayCrew: 110 peticiones, 6,646 oraciones y 100% con seguimiento.

Escucha al pastor James Morris:""", "social_ES", extra=tw))

# ---------------- January 13: video 2 (two job searches, every request prayed for, the review)
P.append(post(EN, D2, "11:00", "instagram", f""""Our go-to app as a church." 🙏

Two people at @passage_church were looking for a job. Their church prayed, and God answered those prayers.

That's what happens when a team of intercessors prays for every single request that comes in.

"We first wanted to adopt the app as a church to increase our praying culture as a church. However, the app has helped us solve many other problems and is now our go-to app as a church."
— Pastors James & Bridgette Morris, Keller, Texas

Ready to build a culture of intentional prayer in your church? 💙

{CTA_EN}

#PrayCrew #Prayer #ChurchLeaders #PrayerMinistry #AnsweredPrayer""", "social_2_EN",
    "Has your church seen an answered prayer recently? Share it below 👇", reel()))
t = '2 job searches. 1 praying church. God answered 🙏 "Our go-to app as a church." — Pastors James & Bridgette Morris, Passage Church #PrayCrew #AnsweredPrayer #ChurchTok #Prayer #Testimony'
P.append(post(EN, D2, "18:00", "tiktok", t, "social_2_EN", extra=tt(t)))
P.append(post(EN, D2, "16:00", "youtube", f"""Two people at @PassageChurch in Keller, Texas were looking for a job. Their church prayed, and God answered. A team of intercessors at Passage Church prays for every single request that comes in.

"The app has helped us solve many other problems and is now our go-to app as a church." — Pastors James & Bridgette Morris

{CTA_EN}

#Shorts #PrayCrew #AnsweredPrayer""", "social_2_EN", extra=yt("2 Job Searches, 1 Praying Church | Passage Church + PrayCrew #Shorts")))
P.append(post(EN, D2, "10:00", "linkedin", """When a team prays for every single request, people notice.

At Passage Church in Keller, Texas, a group of intercessors prays for every prayer request that comes in. Recently, two people looking for work asked for prayer, and Pastor James Morris told the church that God answered.

The pastors left this review of PrayCrew:

"It is helping our church better communicate, care for each other, and to be a praying church that is continuously praying for each other. […] The app has helped us solve many other problems and is now our go-to app as a church."
— Pastors James & Bridgette Morris

PrayCrew helps churches and ministries receive every request, pray for it together, and follow up until it's answered.

#ChurchLeadership #Prayer #Ministry #PrayCrew""", "social_2_EN", extra=li))
P.append(post(EN, D2, "12:00", "twitter", """2 people were looking for a job. Their church prayed, and God answered. 🙏

"The app has helped us solve many other problems and is now our go-to app as a church." — Pastors James & Bridgette Morris, Passage Church""", "social_2_EN", extra=tw))
P.append(post(ES, D2, "11:00", "instagram", f""""Nuestra app principal como iglesia." 🙏

Dos personas en @passage_church buscaban trabajo. Su iglesia oró, y Dios respondió esas oraciones.

Eso pasa cuando un equipo de intercesores ora por cada petición que llega.

"Primero quisimos adoptar la app como iglesia para fortalecer nuestra cultura de oración. Pero la app nos ha ayudado a resolver muchos otros problemas y ahora es nuestra app principal como iglesia."
— Pastores James y Bridgette Morris, Keller, Texas (reseña traducida del inglés)

¿Listo para crear una cultura de oración intencional en tu iglesia? 💙

{CTA_ES}

#PrayCrew #Oración #Iglesia #Pastores #OraciónContestada""", "social_2_ES",
    "¿Tu iglesia ha visto una oración contestada recientemente? Compártela aquí abajo 👇", reel()))
P.append(post(ES, D2, "12:00", "twitter", """Dos personas buscaban trabajo. Su iglesia oró, y Dios respondió. 🙏

"La app nos ha ayudado a resolver muchos otros problemas y ahora es nuestra app principal como iglesia." — Pastores James y Bridgette Morris, Passage Church""", "social_2_ES", extra=tw))

with open("/home/claude/passage/posts.jsonl", "w") as f:
    for p in P: f.write(json.dumps(p, ensure_ascii=False) + "\n")
print(len(P), "posts")
for p in P:
    i = json.loads(p["info"]); print(p["blogId"], p["date"], i["providers"][0]["network"], i["media"][0].rsplit("_", 2)[-2:])
