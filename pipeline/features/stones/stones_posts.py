import json, sys
sys.path.insert(0, "/home/claude/passage")
RAW = "https://raw.githubusercontent.com/praycrewsergio/PrayCrew-social-media/62cdd0d75c238a6633c6cdb05f0df43c8bd95c99/videos/stories/stones/"
EN, ES, D = "5449351", "5454893", "2026-12-29"
NLT = "Scripture quotations are taken from the Holy Bible, New Living Translation, copyright ©1996, 2004, 2015 by Tyndale House Foundation. Used by permission of Tyndale House Publishers, Carol Stream, Illinois 60188. All rights reserved."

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

V67 = '"In the future your children will ask you, \'What do these stones mean?\' Then you can tell them, \'They remind us that the Jordan River stopped flowing.\'" — Joshua 4:6–7 (NLT)'
V24 = '"He did this so all the nations of the earth might know that the LORD\'s hand is powerful, and so you might fear the LORD your God forever." — Joshua 4:24 (NLT)'
FC = "What's one stone on your pile this year? Share it here. 🪨🙏"
TT = "What would you put on your pile of stones this year? 🪨 Salvation first, then everything else. Share one stone in the comments 🙏 #Thankful #Faith #Joshua4 #ChristianTikTok #PrayCrew"
P = [
 post(EN, "11:00", "instagram", f"""Before this year ends, build your pile of stones. 🪨

When God stopped the Jordan River, Joshua had twelve men carry stones from the riverbed and pile them up, so Israel would never forget what God had done.

{V67}

The first stone, and the biggest, is salvation. Everything else comes second. Then the rest: a job, a home, health, healing, a business still standing, a prayer answered.

Thank You, God, for everything You did this year.

What's one stone on your pile? Share it in the comments. 👇

{NLT}

#Thankful #Faith #Joshua4 #YearEnd #PrayCrew""", "PrayCrew_Stones_Vertical_EN", FC, reel),
 post(EN, "18:00", "tiktok", TT, "PrayCrew_Stones_Vertical_EN", extra=tt(TT)),
 post(EN, "16:00", "youtube", f"""When God stopped the Jordan River, Israel piled up twelve stones so they would never forget what He had done. Before this year ends, let's build our own pile: salvation first, and then every blessing God gave us this year.

{V67}
{V24}

What's one stone on your pile this year? Share it in the comments.

{NLT}

#Shorts #Thankful #Faith""", "PrayCrew_Stones_Vertical_EN", FC,
      {"youtubeData": {"title": "Build Your Pile of Stones Before the Year Ends #Shorts", "type": "short", "privacy": "public",
                       "tags": ["thankfulness", "gratitude", "Joshua 4", "remembrance stones", "faith", "PrayCrew"], "category": "NONPROFITS_ACTIVISM", "madeForKids": False, "isAiGeneratedContent": False}}),
 post(EN, "10:00", "linkedin", f"""Before your team or congregation rushes into new-year goals, take a moment to look back.

When Israel crossed the Jordan, Joshua had twelve men pile up stones from the riverbed. The point wasn't the stones. It was remembering: so the next generation would ask, and they could tell the story of what God had done.

{V67}

Gratitude is part of a healthy prayer culture. Answered prayers that go unremembered don't build faith. Before this year ends, invite your people to name their "stones": salvation first, then the jobs, homes, healings and answered prayers of this year.

What's one stone on your pile?

{NLT}

#Gratitude #Prayer #ChurchLeadership #Ministry #PrayCrew""", "PrayCrew_Stones_16x9_EN", extra={"linkedinData": {"type": "post", "previewIncluded": True, "publishImagesAsPDF": False}}),
 post(EN, "12:00", "twitter", """Before this year ends, build your pile of stones. 🪨

Salvation first. Then the job, the home, the healing, the prayer answered.

"They remind us that the Jordan River stopped flowing." — Joshua 4:7 (NLT)

What's one stone on your pile this year?""", "PrayCrew_Stones_16x9_EN", extra={"twitterData": {"tags": []}}),
 post(ES, "11:00", "instagram", """Antes de que termine el año, levanta tu montón de piedras. 🪨

Cuando Dios detuvo el río Jordán, Josué mandó a doce hombres a sacar piedras del fondo del río y apilarlas, para que Israel nunca olvidara lo que Dios había hecho.

"¿Qué os significan estas piedras? Les responderéis: Que las aguas del Jordán fueron partidas delante del arca del pacto de Jehová." — Josué 4:6–7 (RVR1909)

La primera piedra, y la más grande, es la salvación. Todo lo demás viene después: un trabajo, un hogar, la salud, la sanidad, un negocio que sigue en pie, una oración contestada.

Gracias, Dios, por todo lo que hiciste este año.

¿Cuál es una piedra en tu montón? Compártela en los comentarios. 👇

#Gratitud #Fe #Josué4 #FinDeAño #PrayCrew""", "PrayCrew_Piedras_Vertical_ES", "¿Cuál es una piedra en tu montón este año? Compártela aquí. 🪨🙏", reel),
 post(ES, "12:00", "twitter", """Antes de que termine el año, levanta tu montón de piedras. 🪨

Primero la salvación. Después el trabajo, el hogar, la sanidad, la oración contestada.

"¿Qué os significan estas piedras?" — Josué 4:6

¿Cuál es una piedra en tu montón este año?""", "PrayCrew_Piedras_16x9_ES", extra={"twitterData": {"tags": []}}),
]
for p in P:
    i = json.loads(p["info"]); print(p["blogId"], p["date"], i["providers"][0]["network"], i["media"][0].rsplit("/", 1)[1])
json.dump(P, open("/home/claude/passage/stones_posts.json", "w"), ensure_ascii=False)
