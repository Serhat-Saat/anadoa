#!/usr/bin/env python3
"""Erzeugt llms.txt neu aus dem Suchindex in components/nav.js (Kategorie, Titel, URL)
und den Meta-Beschreibungen der Seiten. Nach jeder neuen Seite ausführen:
    python3 tools/gen_llms.py
"""
import collections, html, json, os, re, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
idx = json.loads(subprocess.run(["node", "-e",
    "const s=require('fs').readFileSync('components/nav.js','utf8');"
    "process.stdout.write(JSON.stringify(eval(s.match(/searchIndex\\s*=\\s*(\\[\\s*\\{[\\s\\S]*?\\n\\s*\\]);/)[1])))"],
    capture_output=True, text=True, check=True).stdout)
handles = set(open("docs/shop-handles.txt").read().split())
def info(p):
    s = open(p, encoding="utf-8").read()
    m = re.search(r'<meta\s+content="([^"]*)"\s+name="description"|<meta\s+name="description"\s+content="([^"]*)"', s, re.S)
    d = html.unescape(re.sub(r"\s+", " ", (m.group(1) or m.group(2)))).strip() if m else ""
    h = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    h1 = html.unescape(re.sub(r"<[^>]+>|\s+", " ", h.group(1))).strip() if h else p
    shop = [x for x in re.findall(r"https://anadoanaturhaus\.com/products/([^\"?#\s/&]+)", s) if x in handles]
    amz = re.findall(r"https://www\.amazon\.de/dp/(B0[A-Z0-9]{8})", s)
    return h1, d, shop[0] if shop else None, amz[0] if amz else None
head = open("llms.txt", encoding="utf-8").read().split("## Kaltgepresste Öle")[0].rstrip("\n")
order = ["Kaltgepresste Öle","Ätherische Öle","Traditionelle Pasten (Macun)","Fruchtmelassen & Sirupe","Lebendige Essige & Säfte",
         "Natürliche Tees & Kräuter","Gewürze & Vorratskammer","Naturkosmetik, Seifen & Pflege","Naturprodukte","Spezial-Elixiere",
         "Kategorien Übersicht","Rezepte & Kulinarik","Ratgeber & Wissen","Über Anadoa"]
groups = collections.OrderedDict((k, []) for k in order)
for e in idx:
    if os.path.exists(e["url"]): groups.setdefault(e["category"], []).append(e)
B = "https://www.anadoa.com/"; out = [head, ""]
for cat, items in groups.items():
    if not items: continue
    out += [f"## {cat}", ""]
    for e in sorted(items, key=lambda e: e["h1"].lower()):
        h1, d, shop, amz = info(e["url"]); line = f"- [{h1}]({B}{e['url']}): {d}"; ex = []
        if shop: ex.append(f"Shop: https://anadoanaturhaus.com/products/{shop}")
        if amz: ex.append(f"Amazon: https://www.amazon.de/dp/{amz}")
        if ex: line += " (" + "; ".join(ex) + ")"
        out.append(line)
    out.append("")
out += ["## Optional", "", f"- [Sitemap]({B}sitemap.xml)", f"- [Anadoa Team]({B}team.html)", f"- [Datenschutz]({B}datenschutz.html)", ""]
open("llms.txt", "w", encoding="utf-8").write("\n".join(out)); print("llms.txt:", len(out), "Zeilen")
