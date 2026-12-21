#!/usr/bin/env python3
"""ミュー版（usa-muse/index.html）から英語の入口 usa-muse/en.html を作る。

中身は日本語版と同じファイルを元にして、文字だけ英語に置き換える（サナ版 tools/sana_en/build.py と同じ考え方）。
- 州のデータ（名前・州都・ニックネーム・豆知識）は usa-en（英語版の全米50州クイズ）のものを使う
- メインの処理の文字は、usa-en の同じ行（posmap.json）と、このファイルの MAIN_LINES で置き換える
- 画面の文字は html_dict.json、ミューちゃんの動き・お散歩などは js_dict.json、
  タイトル画面・遊び方は title_dict.json（title-ui.en.js を作る）
使い方: python3 tools/muse_en/build.py （リポジトリの一番上で実行）
"""
import json, re, os, sys, difflib

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
J = lambda n: json.load(open(os.path.join(HERE, n), encoding="utf-8"))
JPRE = re.compile(r"[ぁ-んァ-ン一-龥]")
URL = "https://sao8-quiz.github.io/usa-muse/en.html"

src = open(os.path.join(ROOT, "usa-muse/index.html"), encoding="utf-8").read()
en_src = open(os.path.join(ROOT, "usa-en/index.html"), encoding="utf-8").read()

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
            if q != "`":
                v = v.replace(q, "\\" + q)
            out.append(q + v + q)
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(code[pos:])
    return "".join(out)

# ---------- 1. メインの処理 ----------
MAIN_START = '\n(function(){\n  // ---------- 体験版/購入版ビルド分岐'
def main_block(s):
    a = s.index(MAIN_START); b = s.index("</script>", a); return a, b
a, b = main_block(src)
ea, eb = main_block(en_src)
M = src[a:b].split("\n"); E = en_src[ea:eb].split("\n")

def cj(l): return bool(JPRE.search(re.sub(r"(^|\s)//.*$", "", l)))
def skel(l): return re.sub(r'"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'|`[^`]*`', '""', re.sub(r"\s//.*$", "", l)).strip()
pos = {}
for t, i1, i2, j1, j2 in difflib.SequenceMatcher(None, M, E, autojunk=False).get_opcodes():
    if t != "replace": continue
    A, B = M[i1:i2], E[j1:j2]
    if len(A) == len(B) and all(skel(x) == skel(y) for x, y in zip(A, B)):
        for k, (x, y) in enumerate(zip(A, B)):
            if cj(x) and not cj(y): pos[i1 + k] = y
        continue
    for k, x in enumerate(A):
        if not cj(x): continue
        c = [y for y in B if skel(y) == skel(x) and not cj(y)]
        if len(set(c)) == 1: pos[i1 + k] = c[0]
for i, l in pos.items(): M[i] = l
main = "\n".join(M)

# 州のデータは英語版のものに（window.museStates はミューちゃんの動きでも使う）
en_data = [l for l in E if l.lstrip().startswith("var DATA = {")][0]
main = re.sub(r"(?m)^(\s*)var DATA = window\.museStates = \{.*$", lambda m: m.group(1) + en_data.strip().replace("var DATA = {", "var DATA = window.museStates = {", 1), main, count=1)

# 「州の成り立ち」の補足（日本語のみ）は英語版では使わない。英語版の説明文にもともと含まれている
main = re.sub(r"var STATEHOOD_MORE = \{.*?\n\s*\};", "var STATEHOOD_MORE = {};", main, count=1, flags=re.S)

MAIN_LINES = [
 ("alert('購入状態を変更できませんでした。ブラウザの設定を確認してください。')", "alert('Couldn\\'t change the purchase state. Please check your browser settings.')"),
 ('msgEl.textContent="6桁の数字を入力してください。"', 'msgEl.textContent="Please enter the 6-digit code."'),
 ('msgEl.textContent="端末に保存できませんでした。"', 'msgEl.textContent="Couldn\'t save on this device."'),
 ("els.streakBadge.textContent = s.streak >= 1 ? ('🔥' + s.streak + '日連続') : '';", "els.streakBadge.textContent = s.streak >= 1 ? ('🔥' + s.streak + (s.streak === 1 ? ' day' : ' days')) : '';"),
 ("  { title: '🌊 太平洋に面する州', abbrs: ['WA','OR','CA','AK','HI'], note: ", "  { title: '🌊 States on the Pacific Ocean', abbrs: ['WA','OR','CA','AK','HI'], note_ja: "),
 ("{ title: '🌊 メキシコ湾に面する州', abbrs: ['TX','LA','MS','AL','FL'] }", "{ title: '🌊 States on the Gulf of Mexico', abbrs: ['TX','LA','MS','AL','FL'] }"),
 ("{ title: '🗽 独立13州：北部4州の覚え方', abbrs: ['NH','MA','RI','CT'], note: ", "{ title: '🗽 The 13 colonies: the 4 in the north', abbrs: ['NH','MA','RI','CT'], note_ja: "),
 ("{ title: '🗽 独立13州：中部4州の覚え方', abbrs: ['NY','NJ','PA','DE'], note: ", "{ title: '🗽 The 13 colonies: the 4 in the middle', abbrs: ['NY','NJ','PA','DE'], note_ja: "),
 ("{ title: '🗽 独立13州：南部5州の覚え方', abbrs: ['MD','VA','NC','SC','GA'], note: ", "{ title: '🗽 The 13 colonies: the 5 in the south', abbrs: ['MD','VA','NC','SC','GA'], note_ja: "),
 ("{ title: '🍁 ニューイングランド6州の覚え方', abbrs: ['ME','VT','NH','MA','RI','CT'], note: ", "{ title: '🍁 The 6 New England states', abbrs: ['ME','VT','NH','MA','RI','CT'], note_ja: "),
 ("return { title: '🏛️ 州の成り立ち '+(i+1)+'番目：'+DATA[s[0]].nameJa+'州', abbrs: [s[0]], statehood: i+1, date: s[1], note: s[2].replace('州旗：', (STATEHOOD_MORE[s[0]] || '') + '州旗：') };",
  "return { title: '🏛️ Statehood #'+(i+1)+': '+DATA[s[0]].name, abbrs: [s[0]], statehood: i+1, date: s[1], note: s[2] };"),
 ("{ t: '大西洋', x: 904, y: 345, k: 'sea', s: 24 }", "{ t: 'Atlantic Ocean', x: 904, y: 345, k: 'sea', s: 20, a: 'end' }"),
 ("if (rest.charAt(0) !== '湾' && rest.indexOf('標準時') !== 0){ hit = true; break; }", "var before = text.slice(0, i);\n        if (!/(Gulf of|New) $/.test(before)){ hit = true; break; }"),
 ("img.alt = info ? (info.nameJa+'州旗') : (abbr+'の州旗');", "img.alt = (info ? info.name : abbr) + ' flag';"),
 ("els.mapPrompt.textContent = 'この州都がある州はどこ?';", "els.mapPrompt.textContent = 'Which state has this capital?';"),
 ("cl.className = 'cap-l'; cl.textContent = '州都';", "cl.className = 'cap-l'; cl.textContent = 'STATE CAPITAL';"),
 ("els.verdictText.textContent = (isStudyModeAnswer || isCorrect) ? '' : '正解は '+info.name+'（'+info.nameJa+'）・また後で出題されます';", "els.verdictText.textContent = (isStudyModeAnswer || isCorrect) ? '' : 'The answer is '+info.name+' · it will come up again later';"),
 ("els.metaText.textContent = info.name+'（'+info.nameJa+'・'+currentAbbr+'）・ニックネーム: '+info.nickname+'・州都: '+info.capital;", "els.metaText.textContent = info.name+' ('+currentAbbr+') · Nickname: '+info.nickname+' · Capital: '+info.capital;"),
 ("els.mapPrompt.textContent = 'ヒント: 州都は「'+DATA[currentAbbr].capital+'」';", "els.mapPrompt.textContent = 'Hint: the capital is '+DATA[currentAbbr].capital;"),
 ("(hasAny ? (count+'件') : '未発見')", "(hasAny ? (count+(count === 1 ? ' fact' : ' facts')) : 'Not found yet')"),
 ("det.textContent = DATA[ab].nameJa+'（'+ab+'）：'+(lv2 === 0 ? 'まだ答えていません' : '正解 '+(m[0]||0)+'回・まちがい '+(m[1]||0)+'回（'+['','苦手','練習中','習得'][lv2]+'）');",
  "det.textContent = DATA[ab].name+' ('+ab+'): '+(lv2 === 0 ? 'not answered yet' : (m[0]||0)+' right, '+(m[1]||0)+' wrong ('+['','needs work','practicing','mastered'][lv2]+')');"),
 ("det.textContent = '州をタップすると、正解とまちがいの回数が出ます。';", "det.textContent = 'Tap a state to see how many times you got it right and wrong.';"),
 ("els.metaText.textContent = (cat.statehood ? cat.date+'　'+cat.statehood+'/50州 ' : cat.abbrs.length+'州 ')+'('+((autoTourIdx % AUTO_TOUR_CATEGORIES.length)+1)+' / '+AUTO_TOUR_CATEGORIES.length+')';",
  "els.metaText.textContent = (cat.statehood ? cat.date+' · '+cat.statehood+'/50 ' : cat.abbrs.length+' states ')+'('+((autoTourIdx % AUTO_TOUR_CATEGORIES.length)+1)+' / '+AUTO_TOUR_CATEGORIES.length+')';"),
 ("btn.innerHTML = '<span>'+DATA[ab].name+'<span class=\"kana\">（'+DATA[ab].nameJa+'）</span></span><span class=\"abbr\">'+ab+'</span>';",
  "btn.innerHTML = '<span>'+DATA[ab].name+'</span><span class=\"abbr\">'+ab+'</span>';"),
 # 豆知識図鑑は文章そのもので記録するので、英語版は別の記録にする（日本語版の記録と混ざらないように）
 ("localStorage.getItem('cheer_usq_encyclopedia_v1')", "localStorage.getItem('cheer_usq_encyclopedia_v1_en')"),
 ("localStorage.setItem('cheer_usq_encyclopedia_v1', JSON.stringify(enc))", "localStorage.setItem('cheer_usq_encyclopedia_v1_en', JSON.stringify(enc))"),
]
for x, y in MAIN_LINES:
    main = must_replace(main, x, y)
# 英語版では州名のあとに日本語名（英語版ではもう英語）を（）で付けない
main = re.sub(r"\s*\+\s*'（'\s*\+\s*([A-Za-z_.\[\]]+?)\.nameJa\s*\+\s*'）'", "", main)
main = main.replace("+'（'+info.nameJa+'）</span>'", "+'</span>'")
main = main.replace("'By region'", "'Regions'").replace("'By region ('", "'Regions ('")
# 覚え方（日本語のごろ合わせ）は英語版では出さない
main = re.sub(r"note_ja: '(?:[^'\\]|\\.)*' \}", "}", main)
src = src[:a] + main + src[b:]

# ---------- 2. ミューちゃんの動き・シェア文など（ページ内のほかのスクリプト） ----------
JS = J("js_dict.json")
def script_replace(s, start_marker):
    i = s.index(start_marker); j = s.index("</script>", i)
    return s[:i] + lit_replace(s[i:j], JS) + s[j:]
src = script_replace(src, "window.buddy=(()=>{")
src = script_replace(src, "(function(){\nvar RM=['reverseEasy'")

# ---------- 3. 画面（HTML）の文字 ----------
HTML = J("html_dict.json")
def html_text_replace(s):
    parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", s, flags=re.S)
    for k in range(0, len(parts), 2):
        p = parts[k]
        p = re.sub(r">([^<>]*)<", lambda m: ">" + (HTML[m.group(1).strip()].join(m.group(1).split(m.group(1).strip(), 1)) if m.group(1).strip() in HTML else m.group(1)) + "<", p)
        p = re.sub(r'((?:aria-label|title|alt|placeholder)=")([^"]*)(")', lambda m: m.group(1) + HTML.get(m.group(2), m.group(2)) + m.group(3), p)
        parts[k] = p
    return "".join(parts)
body_at = src.index("<body")
src = src[:body_at] + html_text_replace(src[body_at:])
# 自己紹介の物語（<template> の中）
src = html_text_replace(src)

# 他のキャラ版へのリンクは英語版へ
for _k in ["japan-sana","usa-muse","europe-rock","asia-deep"]:
    if _k != "usa-muse": src = re.sub(r"https://sao8-quiz\.github\.io/%s/(?=[\"'?])" % _k, "https://sao8-quiz.github.io/%s/en.html" % _k, src)  # OTHER_EN

# ---------- 4. head ----------
TITLE = "USA 50 States Map Quiz with Mu | Free trial"
DESC = "Learn all 50 US states on the map with Mu. Name the highlighted state, find it on the map, guess from its shape or flag, and learn the capitals. Plays right in your phone or PC browser."
src = must_replace(src, '<html lang="ja">', '<html lang="en" translate="no">')
src = must_replace(src, '<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="google" content="notranslate">\n<script>window.SAO8_LANG="en";</script>')
src = re.sub(r"<title>[^<]*</title>", "<title>%s</title>" % TITLE, src, count=1)
src = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">\n<link rel="canonical" href="%s">' % (DESC, URL), src, count=1)
src = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % TITLE, src, count=1)
src = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<meta property="og:site_name" content="sao8 地図クイズ">', '<meta property="og:site_name" content="sao8 Map Quiz">\n<meta property="og:url" content="%s">' % URL)
src = must_replace(src, '<meta name="apple-mobile-web-app-title" content="全米地図クイズ">', '<meta name="apple-mobile-web-app-title" content="USA Map Quiz">')

# ---------- 5. 体験版の設定（ロック画面の説明など） ----------
LOCK_EN = {
 "alpha": ["Learn A–Z", "Go through all 50 states in alphabetical order, one at a time, and learn their neighbors too."],
 "kana": ["Learn A–Z (Japanese order)", "Go through all 50 states in Japanese order."],
 "weak": ["Review", "Practice only the states you got wrong. Watch your weak spots shrink."],
 "capital": ["Capitals quiz", "See a capital and guess its state. Handy for US news and travel."],
 "reverseBlock": ["Find Lv.2", "See a state's name and find it within its region. The next step after Lv.1."],
 "reverseMid": ["Find Lv.3", "No hints — find it anywhere on the US map. Wrong taps are fine; keep trying."],
 "reverse": ["Find Lv.4", "No hints and only one tap. Get them all right and you know all 50 states."],
 "mastery": ["Mastery map", "See at a glance, by color, which states you know and which you don't."],
 "ency": ["Fact book", "Facts about every state you answer correctly are collected here."],
 "flag": ["Flags", "The full version lets you try all 50 state flags. In the free trial you get 5 more tomorrow.", "🔒 More flag questions in the full version (free trial: 5 a day)"],
 "silhouette": ["Silhouette", "The full version lets you try all 50 shapes. In the free trial you get 5 more tomorrow.", "🔒 More shape questions in the full version (free trial: 5 a day)"],
}
m = re.search(r"window\.TB_CONFIG=(\{.*?\});window\.TB_CONFIG\.openLock", src, re.S)
cfg = json.loads(m.group(1))
cfg["hostName"] = "Mu"
cfg["nextText"] = "Next step: Find Lv.2–4. Finding states on the map by name is in the full version."
cfg["lockInfo"] = LOCK_EN
src = src[:m.start(1)] + json.dumps(cfg, ensure_ascii=False) + src[m.end(1):]

# ---------- 6. 英語版だけの見た目（題字・ボタンの詰め・50音順は出さない） ----------
EN_CSS = ("#museTitle .muse-en-title{position:absolute;left:18.066%;top:5.266%;width:64.293%;height:auto;z-index:2;pointer-events:none}"
          ".mode-btn[data-mode=\"kana\"]{display:none!important}"
          ".header .title{flex:none!important;min-width:max-content}"
          "@media (max-width:520px){html[lang=\"en\"] .mode-btn{letter-spacing:-.03em!important;font-size:.6rem!important;padding-left:1px!important;padding-right:1px!important}}")
src = must_replace(src, "</head>", "<style id=\"en-fit-css\">" + EN_CSS + "</style>\n</head>")
src = must_replace(src, '<nav class="muse-splash-menu"', '<img class="muse-en-title" src="title-en.webp?v=1" alt="" aria-hidden="true" width="605" height="357">\n<nav class="muse-splash-menu"')

# ---------- 7. 言語の切り替え（タイトル右上・地図の左上） ----------
src = must_replace(src, '<a class="lang-switch" id="langSwitch" href="en.html" hreflang="en" lang="en">🌐 English</a>',
                   '<a class="lang-switch" id="langSwitch" href="./" hreflang="ja" lang="ja">🌐 日本語</a>')
src = must_replace(src, '<a class="sound-toggle map-lang" id="mapLangSwitch" href="en.html" hreflang="en" lang="en" aria-label="English version">EN</a>',
                   '<a class="sound-toggle map-lang" id="mapLangSwitch" href="./" hreflang="ja" lang="ja" aria-label="日本語版">JP</a>')

# ---------- 8. 別ファイル（タイトル画面・お散歩・インストール） ----------
TT = J("title_dict.json")
t = open(os.path.join(ROOT, "usa-muse/title-ui.js"), encoding="utf-8").read()
hs = t.index(', html="') + 8 if ', html="' in t else -1
if hs > 0:
    he = hs
    while True:
        he = t.index('"', he)
        if t[he - 1] != "\\": break
        he += 1
    h = json.loads('"' + t[hs:he] + '"')
    h = re.sub(r">([^<>]*)<", lambda mm: ">" + (TT[mm.group(1).strip()].join(mm.group(1).split(mm.group(1).strip(), 1)) if mm.group(1).strip() in TT else mm.group(1)) + "<", h)
    h = re.sub(r'((?:aria-label|title|alt|placeholder)=")([^"]*)(")', lambda mm: mm.group(1) + TT.get(mm.group(2), mm.group(2)) + mm.group(3), h)
    h = h.replace("https://sao8-quiz.github.io/usa-muse/", URL).replace('href="./install.html"', 'href="./install.en.html"')
    t = t[:hs] + json.dumps(h, ensure_ascii=False)[1:-1] + t[he:]
TT2 = dict(TT)
TT2['<summary id="mapQuizTitleInstallToggle" class="official-link-trigger" aria-controls="mapQuizTitleInstallPanel">インストール方法 <span class="official-link-caret" aria-hidden="true">▶</span></summary><section id="mapQuizTitleInstallPanel" class="map-help-panel" aria-label="インストール方法"><h2 class="map-help-title">インストール方法</h2></section>'] = \
    '<summary id="mapQuizTitleInstallToggle" class="official-link-trigger" aria-controls="mapQuizTitleInstallPanel">Install <span class="official-link-caret" aria-hidden="true">▶</span></summary><section id="mapQuizTitleInstallPanel" class="map-help-panel" aria-label="Install"><h2 class="map-help-title">Install</h2></section>'
t = lit_replace(t, TT2)
open(os.path.join(ROOT, "usa-muse/title-ui.en.js"), "w", encoding="utf-8").write(t)
src = must_replace(src, 'src="title-ui.js?v=story1"', 'src="title-ui.en.js?v=1"')

adv = open(os.path.join(ROOT, "usa-muse/muse-adventure.js"), encoding="utf-8").read()
open(os.path.join(ROOT, "usa-muse/muse-adventure.en.js"), "w", encoding="utf-8").write(lit_replace(adv, JS))
src = must_replace(src, 'src="muse-adventure.js?v=5"', 'src="muse-adventure.en.js?v=1"')

INST = dict((k, v.strip()) for k, v in TT.items())
INST.update({
 "ミューちゃんと行く！全米50州地図クイズ - インストール": "US 50 States Map Quiz with Mu - Install",
 "ミューちゃんと行く！全米50州地図クイズ": "US 50 States Map Quiz with Mu",
 "PCにインストール": "Install on PC",
 "確認画面が表示されるまで少しお待ちください。": "Please wait a moment for the install prompt to appear.",
 "インストール確認が開かない場合": "If the install prompt doesn't open",
 "ChromeまたはEdgeでこのページを開きます。": "Open this page in Chrome or Edge.",
 "アドレス欄のインストールアイコン、または右上のメニューから「アプリをインストール」を選びます。": "Click the install icon in the address bar, or choose “Install app” from the menu at the top right.",
 "確認画面でインストールを選択します。": "Choose Install in the prompt.",
 "アンインストール方法": "How to uninstall",
 "ゲームを開く": "Open the game",
 "ブラウザのインストールメニューをご利用ください。": "Please use your browser's install menu.",
 "確認画面を開けない場合は、Chrome・Edgeのアドレス欄のインストールアイコン、またはブラウザメニューをご利用ください。": "If the prompt won't open, use the install icon in the Chrome or Edge address bar, or the browser menu.",
 "ボタンを押して、ブラウザの確認画面でインストールしてください。": "Press the button, then confirm the install in your browser.",
 "インストール済みです。": "Already installed.",
 "インストールをリクエストしました。": "Install requested.",
})
ins = open(os.path.join(ROOT, "usa-muse/install.html"), encoding="utf-8").read()
ins = ins.replace('<html lang="ja"', '<html lang="en" translate="no"', 1)
parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", ins, flags=re.S)
for k in range(len(parts)):
    p = parts[k]
    if k % 2 == 0:
        p = re.sub(r">([^<>]*)<", lambda mm: ">" + (INST[mm.group(1).strip()].join(mm.group(1).split(mm.group(1).strip(), 1)) if mm.group(1).strip() in INST else mm.group(1)) + "<", p)
        p = re.sub(r'((?:aria-label|title|alt|content)=")([^"]*)(")', lambda mm: mm.group(1) + INST.get(mm.group(2), mm.group(2)) + mm.group(3), p)
    else:
        p = lit_replace(p, INST)
    parts[k] = p
ins = "".join(parts)
ins = re.sub(r'href="\./manifest\.webmanifest[^"]*"', 'href="./manifest.en.webmanifest?v=1"', ins)
ins = ins.replace('href="./"', 'href="./en.html"')
open(os.path.join(ROOT, "usa-muse/install.en.html"), "w", encoding="utf-8").write(ins)
man = json.load(open(os.path.join(ROOT, "usa-muse/manifest.webmanifest"), encoding="utf-8"))
man.update({"id": "/usa-muse/en.html", "name": "US 50 States Map Quiz with Mu", "short_name": "USA Map Quiz", "start_url": "./en.html", "lang": "en"})
json.dump(man, open(os.path.join(ROOT, "usa-muse/manifest.en.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

# ---------- 9. 書き出しと残りの日本語の確認 ----------
open(os.path.join(ROOT, "usa-muse/en.html"), "w", encoding="utf-8").write(src)
def leftovers(s, name):
    s = re.sub(r"data:[^\"')]+", "", s)
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    s = re.sub(r"(?m)^\s*//.*$|\s//[^\n\"']*$", "", s)
    found = sorted(set(re.findall(r"[^\n\"'<>]{0,30}[ぁ-んァ-ン一-龥][^\n\"'<>]{0,30}", s)))
    print("%s: 日本語が残っている箇所 %d" % (name, len(found)))
    return found
open("/tmp/muse_en_left.txt", "w").write("\n".join(leftovers(src, "en.html")))
open("/tmp/muse_en_left_title.txt", "w").write("\n".join(leftovers(t, "title-ui.en.js") + leftovers(ins, "install.en.html")))
