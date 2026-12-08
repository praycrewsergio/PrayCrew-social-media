import re, unicodedata
ORDER = ["ep00", "ep09", "culture", "ep03", "ep04", "ep10", "ep05", "ep06", "share", "ep08", "ep11", "ep07", "ep12", "ep13"]
EN = ['Why culture beats technology', "The pastor's role", 'The key to a culture of intentional prayer', 'Equipping your prayer warriors', 'Protecting trust',
      'Inviting people to share', 'Walking with someone until the end', "When the answer isn't what we hoped", 'Share what God is doing', 'A crew for every ministry',
      'Praying beyond your walls', 'Caring for the people who pray', 'Your prayer culture health check', 'Your first 30 days']
ES = ['Por qué la cultura le gana a la tecnología', 'El papel del pastor', 'La clave de una cultura de oración intencional', 'Equipa a tus guerreros de oración', 'Proteger la confianza',
      'Invita a la gente a compartir', 'Caminar con alguien hasta el final', 'Cuando la respuesta no es la esperada', 'Comparte lo que Dios está haciendo', 'Un equipo para cada ministerio',
      'Orar más allá de tus paredes', 'Cuida a quienes oran', 'Revisa la salud de tu cultura de oración', 'Tus primeros 30 días']
def slug(s): s = s.replace("'", ""); s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode(); return "".join(w.capitalize() for w in re.findall(r"[A-Za-z0-9]+", s))
def fname(name, lang):
    i = ORDER.index(name); t = (EN if lang == "en" else ES)[i]
    return f"{i + 1:02d}_{slug(t)}_{lang.upper()}"
if __name__ == "__main__":
    for n in ORDER: print(fname(n, "en"), "|", fname(n, "es"))
