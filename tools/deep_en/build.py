#!/usr/bin/env python3
"""ディープ版（asia-deep/index.html）から英語の入口 asia-deep/en.html を作る。

アジアには元になる英語版クイズがないので、データも画面の文字もこのフォルダの英訳を使う。
- trivia_en.json : 豆知識600件（国コードごと、日本語版と同じ順番）
- tour_en.json   : 自動解説の見出しと説明（TOUR_CATEGORIES と同じ順番）
- ui_en.py       : 画面の文字（/tmp/deep_miss.json の並び）→ dict.json に書き出し済み
- prefill.json   : ほかの英語版から借りた画面の文字
- help_en.html / install_en.html : 遊び方・インストール方法
使い方: python3 tools/deep_en/build.py （どこから実行してもよい）
"""
import json, re, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(ROOT, "asia-deep")
URL = "https://sao8-quiz.github.io/asia-deep/en.html"
D = json.load(open(os.path.join(HERE, "dict.json"), encoding="utf-8"))
REG = {"東アジア": "East Asia", "東南アジア": "Southeast Asia", "南アジア": "South Asia", "中央アジア": "Central Asia"}

src = open(os.path.join(DIR, "index.html"), encoding="utf-8").read()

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
            if q != "`" and not body.count("\\" + q): v = v.replace(q, "\\" + q)
            out.append(q + v + q)
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(code[pos:])
    return "".join(out)

def text_replace(s, table):
    s = re.sub(r">([^<>]*)<", lambda m: ">" + (table[m.group(1).strip()].join(m.group(1).split(m.group(1).strip(), 1)) if m.group(1).strip() in table else m.group(1)) + "<", s)
    s = re.sub(r'((?:aria-label|title|alt|placeholder|content|data-keys)=\\?")([^"\\]*)(\\?")', lambda m: m.group(1) + table.get(m.group(2), m.group(2)) + m.group(3), s)
    return s

def js_lines(code, pairs):
    for x, y in pairs:
        code = must_replace(code, x, y)
    return code

# ---------- 1. データ ----------
L = src.split("\n")
def find(prefix):
    for i, l in enumerate(L):
        if l.startswith(prefix): return i
    sys.exit("not found " + prefix)
i = find("var COUNTRY_DATA = ")
cd = json.loads(L[i][len("var COUNTRY_DATA = "):].rstrip(";"))
for v in cd.values():
    v["name"] = v["romaji"]; v["capital"] = v["capital_romaji"]; v["region"] = REG[v["region"]]
L[i] = "var COUNTRY_DATA = " + json.dumps(cd, ensure_ascii=False, separators=(",", ":")) + ";"
a = find("var TRIVIA_DATA = {"); b = a
while L[b].strip() != "};": b += 1
tr = json.load(open(os.path.join(HERE, "trivia_en.json"), encoding="utf-8"))
L[a:b + 1] = ["var TRIVIA_DATA = " + json.dumps(tr, ensure_ascii=False, indent=0) + ";"]
a = find("var PREVIOUS_TRIVIA = {"); b = a
while L[b].strip() != "};": b += 1
L[a:b + 1] = ["var PREVIOUS_TRIVIA = {};"]
i = find("var TOUR_CATEGORIES = ")
tc = json.loads(L[i][len("var TOUR_CATEGORIES = "):].rstrip(";"))
te = json.load(open(os.path.join(HERE, "tour_en.json"), encoding="utf-8"))
assert len(tc) == len(te)
for c, (t, tip) in zip(tc, te):
    c["title"] = t
    if "tip" in c: c["tip"] = tip
    if "sentence" in c: c["sentence"] = tip
L[i] = "var TOUR_CATEGORIES = " + json.dumps(tc, ensure_ascii=False) + ";"
src = "\n".join(L)
DATA_END = src.index("var JAPAN_OVERLAY_DATA")

# ---------- 2. 文字のつなぎ合わせ（そのまま辞書では置き換えられない行） ----------
MAIN_LINES = [
 ('(info[2] || "🔒「" + info[0] + "」は購入版の機能です")', '(info[2] || "🔒 " + info[0] + " is a full-version feature")'),
 ('els.titleStreak.textContent = "🔥" + st.streak + "日連続";', 'els.titleStreak.textContent = "🔥" + st.streak + (st.streak === 1 ? " day" : " days");'),
 ('(hasAny ? (count + "件") : "未発見")', '(hasAny ? (count + (count === 1 ? " fact" : " facts")) : "Not found yet")'),
 ('capLi.textContent = "首都は「" + info.capital + "」です。";', 'capLi.textContent = "Capital: " + info.capital + ".";'),
 ('if (/^首都は「/.test(li.textContent)) return;', 'if (/^Capital: /.test(li.textContent)) return;'),
 ('els.encySummary.textContent = found + " / " + ALL_CODES.length + "ヶ国・" + totalItems + " / 600件の豆知識を発見";', 'els.encySummary.textContent = found + " / " + ALL_CODES.length + " places · " + totalItems + " / 600 facts found";'),
 ('els.metaText.textContent = info.name + "（" + info.romaji + "）・" + info.region + "・首都: " + info.capital + "（" + info.capital_romaji + "）";', 'els.metaText.textContent = info.name + " · " + info.region + " · Capital: " + info.capital;'),
 ('els.completeTitle.textContent = modeLabel(game.mode) + " 終了！";', 'els.completeTitle.textContent = modeLabel(game.mode) + " — finished!";'),
 ('var fmtSec = function(t){ return Math.floor(t/60) + "分" + (t%60) + "秒"; };', 'var fmtSec = function(t){ return Math.floor(t/60) + ":" + ("0" + (t%60)).slice(-2); };'),
 ('var detail = (miss === 0 ? "🎉 全問正解！　" : "") + "⏱ タイム " + fmtSec(sec) + "　ミス " + miss + "問";', 'var detail = (miss === 0 ? "🎉 Perfect score!  " : "") + "⏱ Time " + fmtSec(sec) + "  Misses " + miss;'),
 ('(prevBest == null ? "🏆 自己ベスト記録！" : "🏆 自己ベスト更新！（前回 " + fmtSec(prevBest) + "）")', '(prevBest == null ? "🏆 Personal best!" : "🏆 New personal best! (last " + fmtSec(prevBest) + ")")'),
 ('detail += "<br>自己ベスト " + fmtSec(prevBest);', 'detail += "<br>Personal best " + fmtSec(prevBest);'),
 ('sentence = cat.sentence || (namesList + "の" + cat.codes.length + "ヶ国です。");', 'sentence = cat.sentence || (namesList + " — " + cat.codes.length + (cat.codes.length === 1 ? " place." : " places."));'),
 ('t._re = new RegExp(g.name + "(?!道)");', 't._re = new RegExp(g.name.split("|")[0]);'),
 ("badge.setAttribute('aria-label','衣装切り替え：現在 '+(secret?secret.name:wardrobeNames[wardrobeIndex]));", "badge.setAttribute('aria-label','Switch outfit: now '+(secret?secret.name:wardrobeNames[wardrobeIndex]));"),
 ('el.setAttribute("aria-label", f.name+"のおみやげ："+it[1]);', 'el.setAttribute("aria-label", "Gift from "+f.name+": "+it[1]);'),
 ('tip.textContent=it[0]+" "+f.name+"のおみやげ："+it[1];', 'tip.textContent=it[0]+" Gift from "+f.name+": "+it[1];'),
 ('("ざんねん… 正解は「"+info.name+"」")', '("Not quite… It\'s " + info.name + ".")'),
]
code = src[DATA_END:]
code = js_lines(code, MAIN_LINES)
code = re.sub(r'metaLabel = cat\.codes\.length \+ "ヶ国";', 'metaLabel = cat.codes.length + (cat.codes.length === 1 ? " place" : " places");', code)
code = code.replace('"By region"', '"Regions"')
code = code.replace('header.innerHTML = "<span>" + info.name + "（" + info.romaji + "）</span>"', 'header.innerHTML = "<span>" + info.name + "</span>"')
code = code.replace('return d ? (d.name + "（" + d.romaji + "）") : c; }).join("・");', 'return d ? d.name : c; }).join(", ");')
src = src[:DATA_END] + code

# 図鑑の記録の名前（英語版は別）
m = re.search(r'load\("([a-z0-9_]*ency[a-z0-9_]*)"', src)
if m:
    key = m.group(1)
    src = src.replace('"%s"' % key, '"%s_en"' % key)
    print("図鑑キー:", key + "_en")
else:
    print("!! 図鑑の記録キーが見つかりません")

# ---------- 3. 辞書（スクリプトとHTML） ----------
parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", src, flags=re.S)
for k in range(len(parts)):
    if k % 2 == 0:
        parts[k] = text_replace(parts[k], D)
    elif parts[k].startswith("<script"):
        parts[k] = lit_replace(parts[k], D)
src = "".join(parts)
src = src.replace("https://sao8-quiz.github.io/asia-deep/' target", URL + "' target")

# 英語版ではローマ字（読み）を出さない・見出しを短く・ボタンの改行位置
for x, y in [("'<span>'+DATA[code].name+'</span><span class=\"kana\">'+DATA[code].romaji+'</span>'", "'<span>'+DATA[code].name+'</span>'"),
             ("'<span>'+info.name+'</span><span class=\"reading\">'+info.romaji+'</span>'", "'<span>'+info.name+'</span>'"),
             ('tspanRomaji.textContent = info.capital_romaji || "";', 'tspanRomaji.textContent = "";'),
             ("<span>Asia Map Quiz with Deep</span>\n", "<span>Asia Map Quiz</span>\n"),
             ("Other<wbr>series", "Other <wbr>series")]:
    src = must_replace(src, x, y)
src = re.sub(r"Official(<wbr>|<br>)links", r"Official \1links", src)
src = re.sub(r"How to(<wbr>|<br>)install", r"How to \1install", src)

# 他のキャラ版へのリンクは英語版へ
for _k in ["japan-sana","usa-muse","europe-rock","asia-deep"]:
    if _k != "asia-deep": src = re.sub(r"https://sao8-quiz\.github\.io/%s/(?=[\"'?])" % _k, "https://sao8-quiz.github.io/%s/en.html" % _k, src)  # OTHER_EN

# ---------- 4. head ----------
TITLE = "Asia Map Quiz with Deep | Free trial"
DESC = "Learn 30 countries and areas of East, Southeast, South and Central Asia on the map with Deep. Name the highlighted country, find it on the map, guess from its shape or flag. Plays in your phone or PC browser."
src = must_replace(src, '<html lang="ja">', '<html lang="en" translate="no">')
src = must_replace(src, '<meta charset="utf-8">', '<meta charset="utf-8"><meta name="google" content="notranslate"><script>window.SAO8_LANG="en";</script>')
src = re.sub(r"<title>[^<]*</title>", "<title>%s</title>" % TITLE, src, count=1)
src = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<link rel="canonical" href="https://sao8-quiz.github.io/asia-deep/">', '<link rel="canonical" href="%s">' % URL)
src = src.replace('<meta property="og:url" content="https://sao8-quiz.github.io/asia-deep/">', '<meta property="og:url" content="%s">' % URL)
src = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="Asia Map Quiz with Deep">', src, count=1)
src = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, src, count=1)
src = re.sub(r'<link rel="manifest" href="[^"]*">', '<link rel="manifest" href="./manifest.en.webmanifest">', src, count=1)
man = json.load(open(os.path.join(DIR, "deep-app.webmanifest"), encoding="utf-8"))
man.update({"id": "/asia-deep/en", "name": "Asia Map Quiz with Deep", "short_name": "Asia Map Quiz", "start_url": "/asia-deep/en.html?app=wink", "lang": "en"})
man.pop("description", None)
json.dump(man, open(os.path.join(DIR, "manifest.en.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

# ---------- 5. 英語版だけの見た目と言語切り替え ----------
EN_CSS = ("#deepTitle .deep-en-title{position:absolute;left:19.129%;top:11.969%;width:62.274%;height:auto;z-index:2;pointer-events:none}"
          ".header .title{flex:none!important;min-width:max-content}"
          "@media (max-width:520px){html[lang=\"en\"] .mode-btn{letter-spacing:-.03em!important;font-size:.6rem!important;padding-left:1px!important;padding-right:1px!important}}"
          "@media (max-width:370px){.header .title>span:first-child{font-size:.86em;letter-spacing:-.02em}}")
src = must_replace(src, "</head>", "<style id=\"en-fit-css\">" + EN_CSS + "</style>\n</head>")
src = must_replace(src, 'src="./title.webp">\n', 'src="./title.webp">\n<img class="deep-en-title" src="title-en.webp?v=1" alt="" aria-hidden="true" width="586" height="326">\n')
src = must_replace(src, '<a class="lang-switch" id="langSwitch" href="en.html" hreflang="en" lang="en">🌐 English</a>',
                   '<a class="lang-switch" id="langSwitch" href="./" hreflang="ja" lang="ja">🌐 日本語</a>')
src = must_replace(src, '<a class="map-lang" id="mapLangSwitch" href="en.html?play=1" hreflang="en" lang="en" aria-label="English version">EN</a>',
                   '<a class="map-lang" id="mapLangSwitch" href="./?play=1" hreflang="ja" lang="ja" aria-label="日本語版">JP</a>')

# ---------- 6. 別ファイルのスクリプト ----------
def en_js(name, extra=()):
    p = open(os.path.join(DIR, name), encoding="utf-8").read()
    for x, y in extra: p = must_replace(p, x, y)
    p = lit_replace(p, D)
    out = name.replace(".js", ".en.js")
    open(os.path.join(DIR, out), "w", encoding="utf-8").write(p)
    return p
gu = en_js("guide-ui.js")
ac = en_js("actor.js", [("'あと'+(item.min-wins)+'問'", "(item.min-wins)+' more to go'")])
st = en_js("secret-trip.js", [("'旅のアニメ図鑑 '+found.size", "'Travel Animations '+found.size"),
                              ("(fresh?'新発見！ ':'')+(e.rare?'✦ ':'')+COUNTRY_DATA[e.code].name+'・'+e.name", "(fresh?'New! ':'')+(e.rare?'✦ ':'')+COUNTRY_DATA[e.code].name+' · '+e.name")])
src = re.sub(r'src="\./guide-ui\.js\?v=[^"]*"', 'src="./guide-ui.en.js?v=1"', src, count=1)
src = re.sub(r'src="\./actor\.js\?v=[^"]*"', 'src="./actor.en.js?v=1"', src, count=1)
src = must_replace(src, 'src="./secret-trip.js"', 'src="./secret-trip.en.js?v=1"')

# ---------- 7. 書き出しと確認 ----------
open(os.path.join(DIR, "en.html"), "w", encoding="utf-8").write(src)
def leftovers(s, name):
    s = re.sub(r"data:[^\"')]+", "", s)
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"(?m)^\s*//.*$|\s//[^\n\"']*$", "", s)
    found = sorted(set(re.findall(r"[^\n\"'<>]{0,30}[ぁ-んァ-ン一-龥][^\n\"'<>]{0,30}", s)))
    print("%s: 日本語が残っている箇所 %d" % (name, len(found)))
    return found
open("/tmp/deep_en_left.txt", "w").write("\n".join(leftovers(src, "en.html") + ["----"] + leftovers(gu + ac + st, "js")))

# ---------- 8. インストール用ページ ----------
INST = {
 "ディープちゃんと行く！アジア地図クイズ - インストール": "Asia Map Quiz with Deep - Install",
 "ディープちゃんと行く！アジア地図クイズ": "Asia Map Quiz with Deep",
 "PCにインストール": "Install on PC",
 "確認画面が表示されるまで少しお待ちください。": "Please wait a moment for the confirmation to appear.",
 "インストール確認が開かない場合": "If the install prompt doesn't open",
 "ChromeまたはEdgeでこのページを開きます。": "Open this page in Chrome or Edge.",
 "アドレス欄のインストールアイコン、または右上のメニューから「アプリをインストール」を選びます。": "Click the install icon in the address bar, or choose “Install app” from the menu at the top right.",
 "確認画面でインストールを選択します。": "Choose Install on the confirmation screen.",
 "アンインストール方法": "How to uninstall",
 "PCの場合": "PC",
 "インストールした地図クイズを起動します。": "Open the installed map quiz.",
 "画面右上の「⋯（︙）」を押し、「アンインストール」を選んで削除を確定します。": "Press ⋯ (⋮) at the top right, choose Uninstall and confirm.",
 "※Edgeで項目が見つからない場合は、アドレス欄に": "* If you can't find it in Edge, type",
 "と入力して対象アプリを削除できます。": "in the address bar and remove the app there.",
 "ホーム画面のアイコンを長押しします。": "Press and hold the icon on the Home Screen.",
 "「ブックマークを削除」または「アプリを削除」など、表示される削除操作を選びます。": "Choose the delete option shown, such as Delete Bookmark or Remove App.",
 "設定のアプリ一覧で地図クイズを選び、アンインストールします。": "In Settings, find the map quiz in your app list and uninstall it.",
 "ショートカットだけの場合は、ホーム画面のアイコンを長押しして取り除きます。": "If it's only a shortcut, press and hold the icon on the Home screen and remove it.",
 "注意：": "Note:",
 "アンインストールすると、学習記録や設定、購入解除状態が消える場合があります。購入時の解除コードは保管してください。": "Uninstalling may erase your progress, settings and unlock status. Keep your unlock code somewhere safe.",
 "ゲームを開く": "Open the game",
 "ディープちゃんと行く！アジア地図クイズのアプリアイコン": "App icon of Asia Map Quiz with Deep",
 "インストール済みです。": "Already installed.",
 "ボタンを押して、ブラウザの確認画面でインストールしてください。": "Press the button, then install from your browser's confirmation screen.",
 "確認画面を開けない場合は、Chrome・Edgeのアドレス欄のインストールアイコン、またはブラウザメニューをご利用ください。": "If the confirmation won't open, use the install icon in the Chrome or Edge address bar, or the browser menu.",
 "インストールをリクエストしました。": "Install requested.",
 "インストールを中止しました。": "Install canceled.",
 "ブラウザのインストールメニューをご利用ください。": "Please use your browser's install menu.",
}
p = open(os.path.join(DIR, "install.html"), encoding="utf-8").read()
parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", p, flags=re.S)
for k in range(len(parts)):
    if k % 2 == 0: parts[k] = text_replace(parts[k], INST)
    elif parts[k].startswith("<script"): parts[k] = lit_replace(parts[k], INST)
p = "".join(parts)
p = p.replace('<html lang="ja"', '<html lang="en" translate="no"')
p = re.sub(r'href="\./(index\.html)?"', 'href="./en.html"', p)
p = p.replace("deep-app.webmanifest", "manifest.en.webmanifest")
open(os.path.join(DIR, "install.en.html"), "w", encoding="utf-8").write(p)
leftovers(p, "install.en.html")
