#!/usr/bin/env python3
"""Prüft die Website vor jedem PR. Exit-Code 1 bei Fehlern.
    python3 tools/check.py            # alle Seiten
    python3 tools/check.py neu.html   # zusätzlich strenge Prüfung einzelner neuer Seiten
"""
import glob, html, json, os, re, sys, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
errors, warns = [], []
pages = [p for p in glob.glob("*.html") if p != "rezept_template.html" and not p.startswith("yandex_")]
handles = set(open("docs/shop-handles.txt").read().split())
CLAIM = re.compile(r"\b(heilt|heilen|heilung|wundermittel|antibiotikum|senkt (den )?(blutdruck|blutzucker|cholesterin)|"
                   r"stärkt das immunsystem|gegen krebs|bekämpft|entgiftet|detox-kur|lindert|hilft (bei|gegen)|"
                   r"neurodermitis|diabetes|nierensteine?|leberreinigung|blutdrucksenk\w*|blutzuckersenk\w*|harntreibend\w*|diuretisch\w*|"
                   r"antiviral\w*|antibakteriell\w*|entzündungshemmend\w*|krampflösend\w*|immunstärk\w*|immunstimul\w*|entgift\w*|detox\w*|blutreinig\w*)\b", re.I)
sitemap = open("sitemap.xml").read()
for p in pages:
    s = open(p, encoding="utf-8").read()
    t = re.search(r"<title>(.*?)</title>", s, re.S)
    if not t: errors.append(f"{p}: kein <title>")
    elif len(html.unescape(t.group(1).strip())) > 65: warns.append(f"{p}: Titel > 65 Zeichen")
    if not re.search(r'name="description"', s): errors.append(f"{p}: keine Meta-Beschreibung")
    if 'rel="canonical"' not in s: errors.append(f"{p}: kein canonical")
    if p not in sitemap and p != "index.html": errors.append(f"{p}: fehlt in sitemap.xml")
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            o = json.loads(j)
        except Exception as e:
            errors.append(f"{p}: JSON-LD ungültig ({e})"); continue
        txt = json.dumps(o)
        if '"aggregateRating"' in txt and '"Recipe"' not in txt:
            errors.append(f"{p}: aggregateRating außerhalb eines Rezepts")
    for u in re.findall(r'(?:href|src)="([^"#?]+)', s):
        if u.startswith(("http", "mailto:", "tel:", "javascript:", "data:", "//", "${")): 
            continue
        u = urllib.parse.unquote(u.lstrip("/"))
        if u and not os.path.exists(u): errors.append(f"{p}: Link/Datei fehlt: {u}")
    for h in re.findall(r"anadoanaturhaus\.com/products/([^\"?#\s/&']+)", s):
        if h not in handles: errors.append(f"{p}: unbekannter Shop-Handle {h} (docs/shop-handles.txt prüfen)")
for p in sys.argv[1:]:
    s = open(p, encoding="utf-8").read()
    body = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S)
    for m in CLAIM.finditer(html.unescape(re.sub(r"<[^>]+>", " ", body))):
        errors.append(f"{p}: verbotene Gesundheitsaussage? '{m.group(0)}'")
    if '"Anadoa Team"' not in s: errors.append(f"{p}: Autor 'Anadoa Team' fehlt im Schema")
    if "anadoa-byline" not in s: errors.append(f"{p}: sichtbare Byline fehlt")
    if "utm_source=anadoa.com" not in s: errors.append(f"{p}: Shop-Link ohne UTM")
    if "prerender:nav" not in s: errors.append(f"{p}: tools/prerender.py nicht ausgeführt")
for w in warns: print("WARN ", w)
for e in errors: print("FEHLER", e)
print(f"{len(pages)} Seiten geprüft, {len(errors)} Fehler, {len(warns)} Warnungen")
sys.exit(1 if errors else 0)
