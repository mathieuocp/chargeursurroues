#!/usr/bin/env python3
"""Balayage : trouve les textes visibles qui échappent à l'extracteur (rien ne doit échapper à la révision).

Lit toutes les chaînes de src/*.js et le texte de index.html, garde celles qui ressemblent à du français
rédigé (au moins 4 mots, une lettre minuscule, pas de code), et liste celles qui ne figurent dans aucun texte
de l'extraction (tools/qualite/extraire.mjs).

Usage : python3 tools/qualite/balayage.py <textes.json> [dossier du dépôt]
Sortie : fichier:ligne « chaîne » pour chaque texte non couvert. Zéro ligne = extraction complète.
"""
import json, re, sys, os, glob, html

def norm(s):
    s = s.replace("\\'", "'").replace('\\"', '"').replace('\\n', ' ')   # échappements JS (\' \" \n) : même texte que l'extraction
    s = html.unescape(re.sub(r'<[^>]+>|\*\*|\$\{[^}]*\}|\{[A-Za-z0-9_]+\}', ' ', s))
    return re.sub(r'\s+', ' ', re.sub(r"[^\wÀ-ÿ' ]", ' ', s.lower())).strip()

CODE = re.compile(r'^[\w.#\[\]=:>~ -]*$|function|=>|\bvar\b|\bconst\b|px\b|rgba?\(|querySelector|\.js\b|https?://|^[a-z-]+( [a-z-]+)*$')

REGEX_AVANT = re.compile(r"[(,=:\[!&|?{};+\-*%<>~^]$|(?:^|[^\w$])(?:return|typeof|case|in|of|void)$")

def litteraux(src):
    """Littéraux de chaîne d'un fichier JS ('…', "…", `…${…}…`), commentaires et expressions régulières sautés :
    la lecture ne se désynchronise pas sur une apostrophe d'un commentaire (correctif du chargeur, tour 2)."""
    res = []
    def chaine(i, q):
        j = i + 1
        while j < len(src) and src[j] != q and src[j] != '\n':
            j += 2 if src[j] == '\\' else 1
        res.append((i, src[i + 1:j]))
        return j + 1
    def gabarit(i):
        j, txt = i + 1, ''
        while j < len(src) and src[j] != '`':
            if src[j] == '\\':
                txt += src[j:j + 2]; j += 2; continue
            if src[j] == '$' and src[j + 1:j + 2] == '{':
                txt += '${…}'; j = code(j + 2, True); continue
            txt += src[j]; j += 1
        res.append((i, txt))
        return j + 1
    def code(i, accolade):
        prof, prec = 0, ''
        while i < len(src):
            c = src[i]
            if src.startswith('//', i):
                while i < len(src) and src[i] != '\n': i += 1
                continue
            if src.startswith('/*', i):
                k = src.find('*/', i + 2); i = len(src) if k < 0 else k + 2; continue
            if c in '\'"':
                i = chaine(i, c); prec = 'a'; continue
            if c == '`':
                i = gabarit(i); prec = 'a'; continue
            if c == '/' and REGEX_AVANT.search(prec.rstrip() or '('):
                j, classe = i + 1, False
                while j < len(src) and src[j] != '\n' and (classe or src[j] != '/'):
                    if src[j] == '\\': j += 1
                    elif src[j] == '[': classe = True
                    elif src[j] == ']': classe = False
                    j += 1
                i = j + 1; prec = 'a'; continue
            if accolade:
                if c == '{': prof += 1
                elif c == '}':
                    if prof == 0: return i + 1
                    prof -= 1
            prec = (prec + c)[-12:] if not c.isspace() else prec + c
            i += 1
        return i
    code(0, False)
    return sorted(res)

def chaines(chemin):
    src = open(chemin, encoding='utf-8', errors='replace').read()
    for pos, s in litteraux(src):
        if len(s) < 12:
            continue
        ligne = src.count('\n', 0, pos) + 1
        for morceau in re.split(r'<[^>]+>|\$\{[^}]*\}', s):
            yield ligne, morceau

def html_textes(chemin):
    src = open(chemin, encoding='utf-8', errors='replace').read()
    src = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<!--[\s\S]*?-->', lambda m: '\n' * m.group(0).count('\n'), src)
    for m in re.finditer(r'>([^<>]{12,})<|(?:title|aria-label|placeholder|alt)="([^"]{12,})"', src):
        s = m.group(1) or m.group(2)
        yield src.count('\n', 0, m.start()) + 1, s

def main():
    extr, racine = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else '.')
    data = json.load(open(extr, encoding='utf-8'))
    corpus = ' | '.join(norm(d.get('texte') or d.get('text') or '') for d in data)
    fichiers = sorted(glob.glob(os.path.join(racine, 'src', '**', '*.js'), recursive=True))
    manques = 0
    sources = [(f, chaines(f)) for f in fichiers]
    if os.path.exists(os.path.join(racine, 'index.html')):
        sources.append((os.path.join(racine, 'index.html'), html_textes(os.path.join(racine, 'index.html'))))
    for f, gen in sources:
        for ligne, s in gen:
            s = s.strip()
            n = norm(s)
            if len(n.split()) < 4 or not re.search(r'[a-zà-ÿ]', s) or CODE.search(s.strip()):
                continue
            if not re.search(r'\b(le|la|les|un|une|des|de|du|vous|est|et|à|au|en|pour|sur|avec)\b', n):
                continue
            if n in corpus:
                continue
            manques += 1
            print(f'{os.path.relpath(f, racine)}:{ligne} « {s[:140]} »')
    print(f'\n{manques} texte(s) visible(s) hors de l\'extraction.', file=sys.stderr)

if __name__ == '__main__':
    main()
