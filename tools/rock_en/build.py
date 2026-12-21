#!/usr/bin/env python3
"""ロック版（europe-rock/index.html）から英語の入口 europe-rock/en.html を作る。

ミュー版（tools/muse_en/build.py）と同じ考え方。
- 国のデータ・豆知識・自動解説の内容（COUNTRY_DATA ほか）は europe-en（英語版のヨーロッパ地図クイズ）のものを使う
- メインの処理は europe-en の同じ行で置き換え、残りは MAIN_LINES
- 画面・ロックちゃんの動き・タイトル画面・遊び方の文字は dict.json
使い方: python3 tools/rock_en/build.py （リポジトリの一番上で実行）
"""
import json, re, os, sys, difflib

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
JPRE = re.compile(r"[ぁ-んァ-ン一-龥]")
URL = "https://sao8-quiz.github.io/europe-rock/en.html"
D = json.load(open(os.path.join(HERE, "dict.json"), encoding="utf-8"))

src = open(os.path.join(ROOT, "europe-rock/index.html"), encoding="utf-8").read()
en_src = open(os.path.join(ROOT, "europe-en/index.html"), encoding="utf-8").read()

def must_replace(s, a, b, count=1):
    n = s.count(a)
    if n != count:
        sys.exit("置き換え先が見つかりません(%d): %r" % (n, a[:90]))
    return s.replace(a, b)

def lit_replace(code, table):
    out, pos = [], 0
    pat = re.compile(r"\"((?:[^\"\\\n]|\\.)*)\"|'((?:[^'\\\n]|\\.)*)'|`([^`]*)`")
    for m in pat.finditer(code):
        out.append(code[pos:m.start()])
        if m.group(1) is not None: q, body = '"', m.group(1)
        elif m.group(2) is not None: q, body = "'", m.group(2)
        else: q, body = "`", m.group(3)
        if body in table:
            v = table[body]
            if q != "`": v = v.replace(q, "\\" + q)
            out.append(q + v + q)
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(code[pos:])
    return "".join(out)

def text_replace(s, table):
    s = re.sub(r">([^<>]*)<", lambda m: ">" + (table[m.group(1).strip()].join(m.group(1).split(m.group(1).strip(), 1)) if m.group(1).strip() in table else m.group(1)) + "<", s)
    s = re.sub(r'((?:aria-label|title|alt|placeholder)=\\?")([^"\\]*)(\\?")', lambda m: m.group(1) + table.get(m.group(2), m.group(2)) + m.group(3), s)
    return s

def block(s, marker):
    a = s.index(marker); b = s.index("</script>", a); return a, b

# ---------- 1. データ（国・豆知識・自動解説）を英語版のものに ----------
a, b = block(src, "\nvar COUNTRY_DATA = {")
ea, eb = block(en_src, "\nvar COUNTRY_DATA = {")
src = src[:a] + en_src[ea:eb] + src[b:]

# ---------- 2. メインの処理 ----------
a, b = block(src, "function rockInitQuiz(){")
ea, eb = block(en_src, '(function(){\n"use strict";\n// ---------- 体験版')
M = src[a:b].split("\n"); E = en_src[ea:eb].split("\n")
def cj(l): return bool(JPRE.search(re.sub(r"(^|\s)//.*$", "", l)))
def skel(l): return re.sub(r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`[^`]*`', '""', re.sub(r"\s//.*$", "", l)).strip()
for t, i1, i2, j1, j2 in difflib.SequenceMatcher(None, M, E, autojunk=False).get_opcodes():
    if t != "replace": continue
    A, B = M[i1:i2], E[j1:j2]
    if len(A) == len(B) and all(skel(x) == skel(y) for x, y in zip(A, B)):
        for k, (x, y) in enumerate(zip(A, B)):
            if cj(x) and not cj(y): M[i1 + k] = y
        continue
    for k, x in enumerate(A):
        if not cj(x): continue
        c = [y for y in B if skel(y) == skel(x) and not cj(y)]
        if len(set(c)) == 1: M[i1 + k] = c[0]
main = "\n".join(M)
MAIN_LINES = [
 ('{name:"大西洋", x:120, y:650},', '{name:"Atlantic Ocean", x:120, y:650, size:16},'),
 ('{name:"北海", x:385, y:478},', '{name:"North Sea", x:385, y:478},'),
 ('{name:"バルト海", x:582, y:508, rot:-68, size:18},', '{name:"Baltic Sea", x:582, y:508, rot:-68, size:16},'),
 ('{name:"地中海", x:575, y:905},', '{name:"Mediterranean Sea", x:575, y:905, size:16},'),
 ('{name:"黒海", x:770, y:735},', '{name:"Black Sea", x:770, y:735},'),
 ('{name:"アドリア海", x:521, y:744, rot:42, size:15}', '{name:"Adriatic Sea", x:521, y:744, rot:42, size:13}'),
 ('els.titleStreak.textContent = "🔥" + st.streak + "日連続";', 'els.titleStreak.textContent = "🔥" + st.streak + (st.streak === 1 ? " day" : " days");'),
 ('(hasAny ? (count + "件") : "未発見")', '(hasAny ? (count + (count === 1 ? " fact" : " facts")) : "Not found yet")'),
 ('els.flagPinToggle.title = "正解国のフラッグ表示：" + (flagPinsOn ? "ON" : "OFF");', 'els.flagPinToggle.title = "Flags on correct countries: " + (flagPinsOn ? "ON" : "OFF");'),
 ('els.verdictText.textContent = isCorrect ? "せいかい！" : ("ざんねん… 正解は「"+info.name+"」");', 'els.verdictText.textContent = isCorrect ? "Correct!" : ("Not quite… It\'s " + info.name + ".");'),
 ('els.metaText.textContent = info.name + "（" + info.romaji + "）・" + info.region + "・首都: " + info.capital + "（" + info.capital_romaji + "）";', 'els.metaText.textContent = info.name + " · " + info.region + " · Capital: " + info.capital;'),
 ('var fmtSec = function(t){ return Math.floor(t/60) + "分" + (t%60) + "秒"; };', 'var fmtSec = function(t){ return Math.floor(t/60) + ":" + ("0" + (t%60)).slice(-2); };'),
 ('var detail = (miss === 0 ? "🎉 全問正解！　" : "") + "⏱ タイム " + fmtSec(sec) + "　ミス " + miss + "問";', 'var detail = (miss === 0 ? "🎉 Perfect score!  " : "") + "⏱ Time " + fmtSec(sec) + "  Misses " + miss;'),
 ('sentence = cat.sentence || (namesList + "の" + cat.codes.length + "ヶ国です。");', 'sentence = cat.sentence || (namesList + " — " + cat.codes.length + (cat.codes.length === 1 ? " country." : " countries."));'),
 ('t._re = new RegExp(g.name + "(?!道)");', 't._re = new RegExp(/^(North|Baltic|Black) Sea$/.test(g.name) ? g.name : g.name.split(" ")[0]);'),
 ('if(els.tourSpeedBtn)els.tourSpeedBtn.textContent="⏱ ふつう";', 'if(els.tourSpeedBtn)els.tourSpeedBtn.textContent="⏱ Normal";'),
 # 豆知識図鑑は文章で記録するので、英語版は別の記録にする
 ('function loadEncyclopedia(){ return load("rock_wq_encyclopedia_v1", {}); }', 'function loadEncyclopedia(){ return load("rock_wq_encyclopedia_v1_en", {}); }'),
 ('function saveEncyclopedia(enc){ save("rock_wq_encyclopedia_v1", enc); }', 'function saveEncyclopedia(enc){ save("rock_wq_encyclopedia_v1_en", enc); }'),
]
for x, y in MAIN_LINES:
    main = must_replace(main, x, y)
main = re.sub(r'metaLabel = cat\.codes\.length \+ "ヶ国";', 'metaLabel = cat.codes.length + (cat.codes.length === 1 ? " country" : " countries");', main)
main = main.replace('"By region"', '"Regions"')
# 英語版ではローマ字（読み）を出さない
main = main.replace('header.innerHTML = "<span>" + info.name + "（" + info.romaji + "）</span>"', 'header.innerHTML = "<span>" + info.name + "</span>"')
main = main.replace('return d ? (d.name + "（" + d.romaji + "）") : c; }).join("・");', 'return d ? d.name : c; }).join(", ");')

main = lit_replace(main, D)
src = src[:a] + main + src[b:]

# ---------- 3. ほかのスクリプト（タイトル・ロックちゃんの動き・シェア） ----------
for marker in ["const titleScreen=document.getElementById('rockTit", "function rockInitAvatar(){", "function rockInitShare(){"]:
    a, b = block(src, marker)
    src = src[:a] + lit_replace(src[a:b], D) + src[b:]
src = src.replace("https://sao8-quiz.github.io/europe-rock/' target", URL + "' target")

# ---------- 4. 画面（HTML） ----------
parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", src, flags=re.S)
for k in range(0, len(parts), 2):
    parts[k] = text_replace(parts[k], D)
src = "".join(parts)
for jp_, en_ in [("地域順", "Regions")]:
    pass

# 他のキャラ版へのリンクは英語版へ
for _k in ["japan-sana","usa-muse","europe-rock","asia-deep"]:
    if _k != "europe-rock": src = re.sub(r"https://sao8-quiz\.github\.io/%s/(?=[\"'?])" % _k, "https://sao8-quiz.github.io/%s/en.html" % _k, src)  # OTHER_EN

# ---------- 5. head ----------
TITLE = "Europe Map Quiz with Rock | Free trial"
DESC = "Learn the countries of Europe on the map with Rock. Name the highlighted country, find it on the map, guess from its shape or flag. Plays right in your phone or PC browser."
src = must_replace(src, '<span>Europe Map Quiz with Rock</span>\n      <span class="title-ver">', '<span>Europe Map Quiz</span>\n      <span class="title-ver">')
src = must_replace(src, '<html lang="ja">', '<html lang="en" translate="no">')
src = must_replace(src, '<meta charset="utf-8">', '<meta charset="utf-8"><meta name="google" content="notranslate"><script>window.SAO8_LANG="en";</script>')
src = must_replace(src, '<meta name="apple-mobile-web-app-title" content="欧州地図クイズ">', '<meta name="apple-mobile-web-app-title" content="Europe Map Quiz">')
src = must_replace(src, '<meta name="application-name" content="欧州地図クイズ">', '<meta name="application-name" content="Europe Map Quiz">')
src = must_replace(src, '<link rel="manifest" href="./manifest.webmanifest">', '<link rel="manifest" href="./manifest.en.webmanifest">')
src = re.sub(r"<title>[^<]*</title>", "<title>%s</title>" % TITLE, src, count=1)
src = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<link rel="canonical" href="https://sao8-quiz.github.io/europe-rock/">', '<link rel="canonical" href="%s">' % URL)
src = src.replace('<meta property="og:url" content="https://sao8-quiz.github.io/europe-rock/">', '<meta property="og:url" content="%s">' % URL)
man = json.load(open(os.path.join(ROOT, "europe-rock/manifest.webmanifest"), encoding="utf-8"))
man.update({"id": "/europe-rock/en.html", "name": "Europe Map Quiz with Rock", "short_name": "Europe Map Quiz", "start_url": "./en.html", "lang": "en"})
json.dump(man, open(os.path.join(ROOT, "europe-rock/manifest.en.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

# ---------- 6. 体験版の設定 ----------
LOCK_EN = {
 "alpha": ["Learn A–Z", "Go through the countries of Europe in alphabetical order, one at a time, and learn their neighbors too."],
 "weak": ["Review", "Practice only the countries you got wrong. Watch your weak spots shrink."],
 "reverseBlock": ["Find Lv.2", "See a country's name and find it within its region. The next step after Lv.1."],
 "reverseMid": ["Find Lv.3", "No hints — find it anywhere on the map of Europe. Wrong taps are fine; keep trying."],
 "reverse": ["Find Lv.4", "No hints and only one tap. Get them all right and you know the map of Europe perfectly."],
 "ency": ["Fact book", "Facts about every country you answer correctly are collected here."],
 "flag": ["Flags", "The full version lets you try every flag, and you'll learn to tell look-alike flags apart. In the free trial you get 5 more tomorrow.", "🔒 More flag questions in the full version (free trial: 5 a day)"],
 "silhouette": ["Silhouette", "The full version lets you try every country's shape. In the free trial you get 5 more tomorrow.", "🔒 More shape questions in the full version (free trial: 5 a day)"],
}
m = re.search(r"window\.TB_CONFIG=(\{.*?\});window\.TB_CONFIG\.openLock", src, re.S)
cfg = json.loads(m.group(1))
cfg["hostName"] = "Rock"
cfg["nextText"] = "Next step: Find Lv.2–4. Finding countries on the map by name is in the full version."
cfg["lockInfo"] = LOCK_EN
src = src[:m.start(1)] + json.dumps(cfg, ensure_ascii=False) + src[m.end(1):]

# ---------- 7. 英語版だけの見た目と言語切り替え ----------
EN_CSS = ("#rockTitle .rock-en-title{position:absolute;left:15.940%;top:9.569%;width:68.225%;height:auto;z-index:2;pointer-events:none}"
          ".header .title{flex:none!important;min-width:max-content}"
          "@media (max-width:520px){html[lang=\"en\"] .mode-btn{letter-spacing:-.03em!important;font-size:.6rem!important;padding-left:1px!important;padding-right:1px!important}}"
          "@media (max-width:370px){.header .title>span:first-child{font-size:.86em;letter-spacing:-.02em}}")
src = must_replace(src, "</head>", "<style id=\"en-fit-css\">" + EN_CSS + "</style>\n</head>")
src = must_replace(src, '<div class="rock-splash-menu" id="rockSplashMenu"', '<img class="rock-en-title" src="title-en.webp?v=1" alt="" aria-hidden="true" width="642" height="330">\n<div class="rock-splash-menu" id="rockSplashMenu"')
src = must_replace(src, '<a class="lang-switch" id="langSwitch" href="en.html" hreflang="en" lang="en">🌐 English</a>',
                   '<a class="lang-switch" id="langSwitch" href="./" hreflang="ja" lang="ja">🌐 日本語</a>')
src = must_replace(src, '<a class="icon-btn map-lang" id="mapLangSwitch" href="en.html?play=1" hreflang="en" lang="en" aria-label="English version">EN</a>',
                   '<a class="icon-btn map-lang" id="mapLangSwitch" href="./?play=1" hreflang="ja" lang="ja" aria-label="日本語版">JP</a>')

# ---------- 8. 自動解説のミニ案内・遊び方（別ファイル） ----------
p = open(os.path.join(ROOT, "europe-rock/rock-tour-presenter.js"), encoding="utf-8").read()
p = text_replace(p, D)
p = lit_replace(p, D)
p = p.replace("https://sao8-quiz.github.io/europe-rock/", URL)
p = p.replace("インストール方法", "Install")
open(os.path.join(ROOT, "europe-rock/rock-tour-presenter.en.js"), "w", encoding="utf-8").write(p)
src = re.sub(r'src="rock-tour-presenter\.js\?v=[^"]*"', 'src="rock-tour-presenter.en.js?v=1"', src, count=1)

# ---------- 9. 書き出しと確認 ----------
open(os.path.join(ROOT, "europe-rock/en.html"), "w", encoding="utf-8").write(src)
def leftovers(s, name):
    s = re.sub(r"data:[^\"')]+", "", s)
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    s = re.sub(r"(?m)^\s*//.*$|\s//[^\n\"']*$", "", s)
    found = sorted(set(re.findall(r"[^\n\"'<>]{0,30}[ぁ-んァ-ン一-龥][^\n\"'<>]{0,30}", s)))
    print("%s: 日本語が残っている箇所 %d" % (name, len(found)))
    return found
open("/tmp/rock_en_left.txt", "w").write("\n".join(leftovers(src, "en.html") + ["----"] + leftovers(p, "rock-tour-presenter.en.js")))
