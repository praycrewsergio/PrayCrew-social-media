"""Metricool payloads for the culture-of-prayer series. usage: MEDIA_SHA=<media-stories sha> python3 series_posts.py [dates...]"""
import json, os, sys, datetime
from zoneinfo import ZoneInfo
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import posts, series_copy
posts.C = series_copy.C
posts.RAW = f"https://raw.githubusercontent.com/praycrewsergio/PrayCrew-social-media/{os.environ['MEDIA_SHA']}/videos/stories/"
want = set(sys.argv[1:])
for date_str, name in series_copy.SERIES:
    if want and date_str not in want: continue
    for blog, net, p in posts.payloads(date_str, name):
        d = datetime.datetime.fromisoformat(p["publicationDate"]["dateTime"]).replace(tzinfo=ZoneInfo("America/Chicago")).isoformat()
        print(json.dumps({"blogId": blog, "date": d, "network": net, "name": name, "info": json.dumps(p, ensure_ascii=False)}, ensure_ascii=False))
