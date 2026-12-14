#!/usr/bin/env python3
"""
Bettet Navigation, Footer und die Blöcke "Neueste Artikel/Rezepte" als statisches
HTML in jede Seite ein, damit Suchmaschinen und KI-Crawler (die oft kein JavaScript
ausführen) alle internen Links sehen.

Quelle der Wahrheit bleiben die Dateien in components/*.js. Nach jeder Änderung an
diesen Dateien oder nach dem Anlegen neuer Seiten einfach erneut ausführen:

    python3 tools/prerender.py

Das Skript ist idempotent: bereits eingebettete Blöcke (zwischen den
<!--prerender:...--> Markern) werden ersetzt.
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SKIP = {"rezept_template.html"}


def template(path, pattern):
    src = open(path, encoding="utf-8").read()
    m = re.search(pattern, src, re.S)
    if not m:
        sys.exit(f"Template in {path} nicht gefunden")
    html = m.group(1)
    if "${" in html:
        sys.exit(f"Template in {path} enthält ${{}} – kann nicht statisch eingebettet werden")
    return html.strip("\n")


NAV = template("components/nav.js", r"const navHTML = `(.*?)`;")
FOOTER = template("components/footer.js", r"const footerHTML = `(.*?)`;")
BLOGS = template("components/latest-blogs.js", r"placeholder\.innerHTML = `(.*?)`;")
RECIPES = template("components/latest-recipes.js", r"placeholder\.innerHTML = `(.*?)`;")


def block(name, html):
    return f"<!--prerender:{name}-->\n{html}\n<!--/prerender:{name}-->"


def replace_outer(s, name, placeholder_id, html):
    marked = re.compile(rf"<!--prerender:{name}-->.*?<!--/prerender:{name}-->", re.S)
    if marked.search(s):
        return marked.sub(lambda _: block(name, html), s, count=1)
    return s.replace(f'<div id="{placeholder_id}"></div>', block(name, html), 1)


def fill_inner(s, name, placeholder_id, html):
    marked = re.compile(rf"<!--prerender:{name}-->.*?<!--/prerender:{name}-->", re.S)
    if marked.search(s):
        return marked.sub(lambda _: block(name, html), s, count=1)
    return s.replace(f'<div id="{placeholder_id}"></div>',
                     f'<div id="{placeholder_id}">{block(name, html)}</div>', 1)


changed = 0
for page in sorted(glob.glob("*.html")):
    if page in SKIP or page.startswith("yandex_"):
        continue
    s = open(page, encoding="utf-8").read()
    t = replace_outer(s, "nav", "nav-placeholder", NAV)
    t = replace_outer(t, "footer", "footer-placeholder", FOOTER)
    t = fill_inner(t, "latest-blogs", "latest-blogs-placeholder", BLOGS)
    t = fill_inner(t, "latest-recipes", "latest-recipes-placeholder", RECIPES)
    if t != s:
        open(page, "w", encoding="utf-8").write(t)
        changed += 1
print(f"{changed} Seiten aktualisiert")
