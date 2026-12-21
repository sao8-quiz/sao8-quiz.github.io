#!/usr/bin/env python3
"""サナちゃん版（japan-sana/index.html）から英語の入口 japan-sana/en.html を作る。

中身は日本語版と同じファイルを元にして、文字だけ英語に置き換える。
- 都道府県データと豆知識は japan-en（英語版の日本地図クイズ）のものを使う
- 画面の文字は html_dict.json / main_dict / pairs_main.json / linemap.json で置き換える
- タイトル画面の文字は title_dict.json から title-ui.en.js を作る
使い方: python3 tools/sana_en/build.py （リポジトリの一番上で実行）
"""
import json, re, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
J = lambda n: json.load(open(os.path.join(HERE, n), encoding="utf-8"))
JP = re.compile(r"[ぁ-んァ-ン一-龥]")

src = open(os.path.join(ROOT, "japan-sana/index.html"), encoding="utf-8").read()
en_src = open(os.path.join(ROOT, "japan-en/index.html"), encoding="utf-8").read()

def must_replace(s, a, b, count=1):
    n = s.count(a)
    if n != count:
        sys.exit("置き換え先が見つかりません(%d): %r" % (n, a[:80]))
    return s.replace(a, b)

# ---------- 1. データ（PREF_DATA / TRIVIA_DATA）を英語版のものに差し替え ----------
def data_block(s):
    i = s.index("<script>\nvar PREF_DATA = {")
    j = s.index("</script>", i)
    return i, j
i, j = data_block(src)
ei, ej = data_block(en_src)
src = src[:i] + en_src[ei:ej] + src[j:]

# ---------- 2. メインの処理の文字 ----------
a = src.index('<script>(function () {\n  "use strict";')
b = src.index("</script>", a)
main = src[a:b]
linemap = J("linemap.json")
main = "\n".join(linemap.get(l, l) for l in main.split("\n"))

MAIN = {
 # 衣装
 "桜色の浴衣": "Pink yukata", "水色の浴衣": "Light-blue yukata", "藤色の浴衣": "Wisteria yukata",
 "和風メイド服": "Japanese maid outfit",
 "逆引きLv.1を全国クリア": "Clear Find Lv.1 for all of Japan",
 "ランダムクイズを全国クリア": "Clear the Random quiz for all of Japan",
 "購入版で全47都道府県のクイズをクリア": "Clear all 47 prefectures in the full version",
 "衣装素材の読み込みに失敗しました。再読み込みしてください。": "Couldn't load the outfit. Please reload the page.",
 "🔒 未解放：": "🔒 Locked: ", "✓ 選択中": "✓ Wearing", "着替える": "Wear", "解放済み・着替える": "Unlocked · Wear",
 "自動お散歩：ON（押すと停止）": "Auto walk: ON (tap to stop)",
 "自動お散歩：OFF（押すと開始）": "Auto walk: OFF (tap to start)",
 # 保存・コード
 "保存情報を変更できませんでした。ブラウザの設定を確認してください。": "Couldn't change your saved data. Please check your browser settings.",
 "6桁の数字を入力してください。": "Please enter the 6-digit code.",
 "このブラウザでは確認できません": "This browser can't check the code.",
 "保存できません。ブラウザの設定を確認してください。": "Couldn't save. Please check your browser settings.",
 "コードが違います。もう一度お確かめください": "That code doesn't match. Please check it and try again.",
 # 入力のヒント
 "惜しい！名前が似ています。もう一度どうぞ": "Close! The name is similar. Try again.",
 "惜しい！読みが少し違います。もう一度どうぞ": "Almost! Check the spelling and try again.",
 # 習得マップ
 "都道府県をタップすると記録が見られます": "Tap a prefecture to see your record",
 # 県旗の自動解説
 "🔡 ひらがなを図案化した県旗": "🔡 Flags made from hiragana",
 "宮城と三重の「み」、福島の「ふ」、愛知の「あ」、富山・鳥取・高知の「と」など、県名のひらがなを形にした県旗です。":
   "These flags are designed from a hiragana letter of the prefecture's name — for example “mi” for Miyagi and Mie, “fu” for Fukushima, “a” for Aichi and “to” for Toyama, Tottori and Kochi.",
 "🈁 漢字を図案化した県旗": "🈁 Flags made from kanji",
 "秋田の「ア」、長野と奈良の「ナ」、和歌山の「ワ」、熊本の「ク」など、県名のカタカナを形にした県旗です。":
   "These flags are designed from a katakana letter of the prefecture's name — for example ア (a) for Akita, ナ (na) for Nagano and Nara, ワ (wa) for Wakayama and ク (ku) for Kumamoto.",
 "鳥取の「と」、山口の「山口」、徳島の「とく」、長崎の「N」は、どれも飛ぶ鳥の形に図案化されています。":
   "Tottori's と (to), Yamaguchi's 山口, Tokushima's とく (toku) and Nagasaki's “N” are all drawn as birds in flight.",
 "岩手の「岩」、神奈川の「神」、岐阜の「岐」、兵庫の「兵」、大分の「大」など、県名の漢字を形にした県旗です。":
   "These flags are designed from a kanji character in the prefecture's name — for example 岩 for Iwate, 神 for Kanagawa, 岐 for Gifu, 兵 for Hyogo and 大 for Oita.",
}
MAIN.update(J("pairs_main.json"))

def lit_replace(code, table):
    out = []
    pat = re.compile(r"\"((?:[^\"\\\n]|\\.)*)\"|'((?:[^'\\\n]|\\.)*)'")
    pos = 0
    for m in pat.finditer(code):
        out.append(code[pos:m.start()])
        q = '"' if m.group(1) is not None else "'"
        body = m.group(1) if m.group(1) is not None else m.group(2)
        if body in table:
            v = table[body].replace("\\", "\\\\").replace(q, "\\" + q)
            out.append(q + v + q)
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(code[pos:])
    return "".join(out)

# 先に、語順が変わる行・処理そのものを置き換える
LINES = [
 ('return n + (SUFFIX[code] !== undefined ? SUFFIX[code] : "県");', 'return n;'),
 ("yukataNotice.textContent=sanaYukataNew.length?'🌸 '+sanaYukataNew.join('・')+'を解放！ ハンガーから着替えられます。':'';",
  "yukataNotice.textContent=sanaYukataNew.length?'🌸 '+sanaYukataNew.join(', ')+' unlocked! Change clothes from the hanger.':'';"),
 ('els.metaText.textContent = info.name + "（" + info.kana + "／" + info.romaji + "）・地方: " + info.region + "・県庁所在地: " + info.capital;',
  'els.metaText.textContent = info.name + " · Region: " + info.region + " · Capital: " + info.capital;'),
 ('var MASTERY_LABEL = { ok: "習得", mid: "練習中", weak: "苦手", none: "まだ" };',
  'var MASTERY_LABEL = { ok: "Mastered", mid: "Practicing", weak: "Weak", none: "Not yet" };'),
 ('detail.textContent = fullName(c) + "：正解" + (r[0] || 0) + "回・まちがい" + (r[1] || 0) + "回（" + MASTERY_LABEL[lv] + "）";',
  'detail.textContent = fullName(c) + ": " + (r[0] || 0) + " correct, " + (r[1] || 0) + " wrong (" + MASTERY_LABEL[lv] + ")";'),
 ('sum.textContent = "習得 " + tally.ok + " / " + codes.length + "都道府県（練習中 " + tally.mid + "・苦手 " + tally.weak + "・まだ " + tally.none + "）";',
  'sum.textContent = "Mastered " + tally.ok + " / " + codes.length + " prefectures (practicing " + tally.mid + ", weak " + tally.weak + ", not yet " + tally.none + ")";'),
 ('cnt.textContent = facts.length + "件";', 'cnt.textContent = facts.length + (facts.length === 1 ? " fact" : " facts");'),
]
for x, y in LINES:
    main = must_replace(main, x, y)

# 入力モードの判定は英語版（japan-en）の処理を使う（大文字小文字・つづりの近さで判定）
def fn(t, name):
    i = t.index("function " + name + "("); j = t.index("{", i); d = 0
    for k in range(j, len(t)):
        if t[k] == "{": d += 1
        elif t[k] == "}":
            d -= 1
            if d == 0: return t[i:k + 1]
en_main = en_src[en_src.index('<script>(function () {\n  "use strict";'):]
for name in ["codeFromTyped", "nearMiss"]:
    main = must_replace(main, fn(main, name), fn(en_main, name))
main = must_replace(main, fn(main, "normPrefInput"), fn(en_main, "normPrefInput") + "\n  " + fn(en_main, "editDist"))
main = must_replace(main, """els.mapInstruction.innerHTML = target.name + '<span class="reading">（' + target.kana + "／" + target.romaji + "）</span>";""",
                    "els.mapInstruction.textContent = target.name;")
main = must_replace(main, """btn.innerHTML = "<span>" + DATA[c].name + '<span class="kana">（' + DATA[c].kana + "／" + DATA[c].romaji + "）</span></span>";""",
                    'btn.innerHTML = "<span>" + DATA[c].name + "</span>";')
main = must_replace(main, 'nm.textContent = DATA[c].name + "（" + DATA[c].romaji + "）";', 'nm.textContent = DATA[c].name;')
main = must_replace(main, 'var wrongAnswerLabel = isCapitalAnswer ? (info.name + "の県庁所在地「" + info.capital + "」") : info.name;',
                    'var wrongAnswerLabel = isCapitalAnswer ? (info.capital + " (the capital of " + info.name + ")") : info.name;')
# 「1都6県」のような数え方 → 「7 prefectures」
main = re.sub(r'var tally = \{ "都": 0, "道": 0, "府": 0, "県": 0 \};\s*cat\.codes\.forEach\(function \(c\) \{ var k = DATA\[c\]\.name\.slice\(-1\); if \(k in tally\) tally\[k\]\+\+; \}\);\s*setTourCount\(\["都", "道", "府", "県"\]\.filter\(function \(k\) \{ return tally\[k\]; \}\)\s*\.map\(function \(k\) \{ return tally\[k\] \+ k; \}\)\.join\(""\)\);',
              'setTourCount(cat.codes.length + (cat.codes.length === 1 ? " prefecture" : " prefectures"));', main)
# 名前に「川」「島」「山」の字が入る県（漢字の話なので英語版では出さない）
n0 = len(main)
main = re.sub(r'cats\.push\(\{\s*title: "[^"]*名前に「[川島山]」の字が入る県",\s*codes: codesWhere\([^\n]*\n[^\n]*\n\s*\}\);\n', '', main)
if len(main) == n0:
    sys.exit("川・島・山の解説が消せません")
# 読みがな・ローマ字（日本語の入力用）は英語版では使わない
main = re.sub(r"var CAPITAL_KANA = \{[^\n]*\};", "var CAPITAL_KANA = {};", main)
main = re.sub(r"var CAPITAL_ROMAJI = \{[^\n]*\};", "var CAPITAL_ROMAJI = {};", main)
main = lit_replace(main, MAIN)
src = src[:a] + main + src[b:]

# ---------- 3. 画面（HTML）の文字 ----------
HTML = J("html_dict.json")
HTML.update({
 "サナちゃんと行く！日本全国47都道府県地図クイズ｜無料体験版": "Japan 47 Prefectures Map Quiz with Sana | Free trial",
})
def html_text_replace(s):
    # script / style の中は触らない
    parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", s, flags=re.S)
    for k in range(0, len(parts), 2):
        p = parts[k]
        p = re.sub(r">([^<>]*)<", lambda m: ">" + (lambda t: m.group(1).replace(t, HTML[t]) if t in HTML else m.group(1))(m.group(1).strip()) + "<", p)
        p = re.sub(r'((?:aria-label|title|alt|placeholder)=")([^"]*)(")',
                   lambda m: m.group(1) + HTML.get(m.group(2), m.group(2)) + m.group(3), p)
        parts[k] = p
    return "".join(parts)
src = html_text_replace(src)
for jp_, en_ in [("北海道地方","Hokkaido"),("東北","Tohoku"),("関東","Kanto"),("中部","Chubu"),("近畿","Kinki"),
                 ("中国","Chugoku"),("四国","Shikoku"),("九州","Kyushu"),("沖縄","Okinawa")]:
    src = src.replace('<option value="%s">' % jp_, '<option value="%s">' % en_)

src = must_replace(src, '<a class="lang-switch" id="langSwitch" href="en.html" hreflang="en" lang="en">🌐 English</a>',
                   '<a class="lang-switch" id="langSwitch" href="./" hreflang="ja" lang="ja">🌐 日本語</a>')
src = must_replace(src, '<link rel="alternate" hreflang="ja" href="https://sao8-quiz.github.io/japan-sana/">\n<link rel="alternate" hreflang="en" href="https://sao8-quiz.github.io/japan-sana/en.html">\n', '')
src = must_replace(src, 'aria-pressed="false" hidden><span>Full version</span></button>', 'aria-pressed="false" hidden><span>Full</span></button>')
# タイトル画面の題字を英語に（日本語の題字の上に英語の題字プレートを重ねる。作り方は make_title.py）
src = must_replace(src, '<div class="sana-splash-menu"',
                   '<img class="sana-en-title" src="title-en.webp?v=1" alt="" aria-hidden="true" width="715" height="320">\n<div class="sana-splash-menu"')
EN_CSS_TITLE = "#sanaTitle .sana-en-title{position:absolute;left:12.221%;top:9.569%;width:75.983%;height:auto;z-index:2;pointer-events:none}"
src = must_replace(src, '<a class="icon-btn map-lang" id="mapLangSwitch" href="en.html?play=1" hreflang="en" lang="en" aria-label="English version">🌐 EN</a>',
                   '<a class="icon-btn map-lang" id="mapLangSwitch" href="./?play=1" hreflang="ja" lang="ja" aria-label="日本語版">🌐 JP</a>')
# ---------- 4. head（言語・題名・説明・正規URL） ----------
TITLE = "Japan Map Quiz with Sana — 47 Prefectures | Free trial"
DESC = "Learn all 47 prefectures of Japan on the map with Sana. Name the prefecture, find it on the map, guess from its shape or flag, and learn the capitals. Plays right in your phone or PC browser."
URL = "https://sao8-quiz.github.io/japan-sana/en.html"
src = must_replace(src, '<html lang="ja">', '<html lang="en" translate="no">')
# Chromeの自動翻訳で英語ページが日本語に訳されてしまうのを防ぐ
src = must_replace(src, '<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="google" content="notranslate">')
src = re.sub(r"<title>[^<]*</title>", "<title>%s</title>" % TITLE, src, count=1)
src = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<link rel="canonical" href="https://sao8-quiz.github.io/japan-sana/">',
                   '<link rel="canonical" href="%s">\n<link rel="alternate" hreflang="ja" href="https://sao8-quiz.github.io/japan-sana/">\n<link rel="alternate" hreflang="en" href="%s">' % (URL, URL))
src = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % TITLE, src, count=1)
src = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<meta property="og:url" content="https://sao8-quiz.github.io/japan-sana/">', '<meta property="og:url" content="%s">' % URL)
src = must_replace(src, '<meta property="og:site_name" content="sao8 地図クイズ">', '<meta property="og:site_name" content="sao8 Map Quiz">')
src = must_replace(src, '<meta name="apple-mobile-web-app-title" content="日本地図クイズ">', '<meta name="apple-mobile-web-app-title" content="Japan Map Quiz">')
src = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="%s">' % DESC, src, count=1)
src = must_replace(src, '<meta charset="utf-8">', '<meta charset="utf-8">\n<script>window.SAO8_LANG="en";</script>')

# 英語は単語が長いので、上部のボタンと見出しだけ少し詰める
EN_CSS = 'html[lang="en"] .mode-btn{letter-spacing:-.03em!important;font-size:.6rem!important;padding-left:1px!important;padding-right:1px!important} html[lang="en"] .mode-btn[data-mode^="reverse"]{font-size:.56rem!important;letter-spacing:-.06em!important} html[lang="en"] .header .title{flex:none!important;min-width:max-content} html[lang="en"] .header .title-main{font-size:10px!important;letter-spacing:-.02em} html[lang="en"] .header .stat .lbl{letter-spacing:-.04em}'
src = must_replace(src, "</head>", "<style id=\"en-fit-css\">@media (max-width:520px){" + EN_CSS + "}" + EN_CSS_TITLE + "</style>\n</head>")

# 名物シーンの名前（sana-local-items.js が英語名を使う）
src = must_replace(src, '<script>window.SAO8_LANG="en";</script>',
                   '<script>window.SAO8_LANG="en";window.SANA_LOCAL_NAMES_EN=' + json.dumps(J("local_names.json"), ensure_ascii=False) + ';</script>')

# ---------- 5. 体験版の設定（ロック画面の説明など） ----------
LOCK_EN = {
 "capitalRandom": ["Capitals quiz", "Guess the prefecture from its capital city. You learn the name and the place together."],
 "capitalKana": ["Capitals A–Z", "Capitals in small groups, a few at a time, so they really stick."],
 "capitalWeak": ["Capitals review", "Practice only the capitals you got wrong, again and again."],
 "capitalReverse": ["Find the capital", "See a capital's name and find its prefecture on the map."],
 "kana": ["Learn A–Z", "Go through all 47 prefectures one at a time."],
 "weak": ["Review", "Practice only the prefectures you got wrong. Watch your weak spots shrink."],
 "autoTour": ["Auto tour", "Just watch the map — it walks you through each region's sights and features."],
 "reverseBlock": ["Find Lv.2", "See a prefecture's name and find it within its region. The next step after Lv.1."],
 "reverseMid": ["Find Lv.3", "No hints — find it anywhere on the map of Japan. Wrong taps are fine; keep trying."],
 "reverse": ["Find Lv.4", "No hints and only one tap. Get them all right and you know the map of Japan perfectly."],
 "mastery": ["Mastery map", "See at a glance, by color, which prefectures you know and which you don't."],
 "ency": ["Fact book", "Facts about every prefecture you answer correctly are collected here."],
 "flag": ["Flags", "The full version lets you try all 47 prefectural flags. In the free trial you get 5 more tomorrow.", "🔒 More flag questions in the full version (free trial: 5 a day)"],
 "silhouette": ["Silhouette", "The full version lets you try all 47 shapes. In the free trial you get 5 more tomorrow.", "🔒 More shape questions in the full version (free trial: 5 a day)"],
}
m = re.search(r"window\.TB_CONFIG=(\{.*?\});window\.TB_CONFIG\.openLock", src, re.S)
cfg = json.loads(m.group(1))
cfg["hostName"] = "Sana"
cfg["nextText"] = "Next step: Find Lv.2–4. Finding prefectures on the map by name is in the full version."
cfg["lockInfo"] = LOCK_EN
cfg["friendKeys"] = []
src = src[:m.start(1)] + json.dumps(cfg, ensure_ascii=False) + src[m.end(1):]

# ---------- 6. タイトル画面用スクリプト（英語版） ----------
TT = J("title_dict.json")
t = open(os.path.join(ROOT, "japan-sana/title-ui.js"), encoding="utf-8").read()
hs = t.index(', html="') + 8
he = hs
while True:
    he = t.index('"', he)
    if t[he - 1] != "\\":
        break
    he += 1
h = json.loads('"' + t[hs:he] + '"')
h = re.sub(r">([^<>]*)<", lambda mm: ">" + (TT[mm.group(1).strip()].join(mm.group(1).split(mm.group(1).strip(), 1)) if mm.group(1).strip() in TT else mm.group(1)) + "<", h)
h = re.sub(r'((?:aria-label|title|alt|placeholder)=")([^"]*)(")', lambda mm: mm.group(1) + TT.get(mm.group(2), mm.group(2)) + mm.group(3), h)
h = h.replace("https://sao8-quiz.github.io/japan-sana/", URL).replace('href="./install.html"', 'href="./install.en.html"')
t = t[:hs] + json.dumps(h, ensure_ascii=False)[1:-1] + t[he:]
for k in sorted(TT, key=len, reverse=True):
    if k.startswith("<"):
        continue
    t = t.replace("'" + k + "'", "'" + TT[k].replace("'", "\\'") + "'")
t = t.replace(">インストール方法 <", ">Install <").replace('aria-label="インストール方法"', 'aria-label="Install"').replace(
    '<h2 class="map-help-title">インストール方法</h2>', '<h2 class="map-help-title">Install</h2>')
open(os.path.join(ROOT, "japan-sana/title-ui.en.js"), "w", encoding="utf-8").write(t)
src = must_replace(src, 'src="title-ui.js?v=copy1"', 'src="title-ui.en.js?v=1"')

def leftovers(s, name):
    s = re.sub(r"data:[^\"')]+", "", s)
    s = re.sub(r"/\*.*?\*/", "", s, flags=re.S)
    s = re.sub(r"(?m)^\s*//.*$|\s//[^\n\"']*$", "", s)
    found = sorted(set(re.findall(r"[^\n\"'<>]{0,30}[ぁ-んァ-ン一-龥][^\n\"'<>]{0,30}", s)))
    print("%s: 日本語が残っている箇所 %d" % (name, len(found)))
    return found

# ---------- 6b. インストール専用ページ（英語版）と英語版用の manifest ----------
INST = {
 "サナちゃんと行く！日本全国47都道府県地図クイズ - インストール": "Japan Map Quiz with Sana - Install",
 "サナちゃんと行く！日本全国47都道府県地図クイズ": "Japan Map Quiz with Sana",
 "サナちゃんと行く！日本全国47都道府県地図クイズのアプリアイコン": "App icon for Japan Map Quiz with Sana",
 "PCにインストール": "Install on PC",
 "確認画面が表示されるまで少しお待ちください。": "Please wait a moment for the install prompt to appear.",
 "インストール確認が開かない場合": "If the install prompt doesn't open",
 "ChromeまたはEdgeでこのページを開きます。": "Open this page in Chrome or Edge.",
 "アドレス欄のインストールアイコン、または右上のメニューから「アプリをインストール」を選びます。": "Click the install icon in the address bar, or choose “Install app” from the menu at the top right.",
 "確認画面でインストールを選択します。": "Choose Install in the prompt.",
 "アンインストール方法": "How to uninstall",
 "ゲームを開く": "Open the game",
 "ブラウザのインストールメニューをご利用ください。": "Please use your browser's install menu.",
 "インストールを中止しました。": "Install canceled.",
 "確認画面を開けない場合は、Chrome・Edgeのアドレス欄のインストールアイコン、またはブラウザメニューをご利用ください。": "If the prompt won't open, use the install icon in the Chrome or Edge address bar, or the browser menu.",
 "ボタンを押して、ブラウザの確認画面でインストールしてください。": "Press the button, then confirm the install in your browser.",
 "インストール済みです。": "Already installed.",
 "インストールをリクエストしました。": "Install requested.",
}
for k, v in TT.items():
    INST.setdefault(k, v.strip())
ins = open(os.path.join(ROOT, "japan-sana/install.html"), encoding="utf-8").read()
ins = ins.replace('<html lang="ja"', '<html lang="en" translate="no"', 1)
parts = re.split(r"(<script\b.*?</script>|<style\b.*?</style>)", ins, flags=re.S)
for k in range(len(parts)):
    p = parts[k]
    if k % 2 == 0:
        p = re.sub(r">([^<>]*)<", lambda m: ">" + (INST[m.group(1).strip()].join(m.group(1).split(m.group(1).strip(), 1)) if m.group(1).strip() in INST else m.group(1)) + "<", p)
        p = re.sub(r'((?:aria-label|title|alt|content)=")([^"]*)(")', lambda m: m.group(1) + INST.get(m.group(2), m.group(2)) + m.group(3), p)
    else:
        for a_, b_ in INST.items():
            p = p.replace("'" + a_ + "'", "'" + b_.replace("'", "\\'") + "'").replace('"' + a_ + '"', '"' + b_.replace('"', '\\"') + '"')
    parts[k] = p
ins = "".join(parts)
ins = ins.replace('href="./manifest.webmanifest?v=2"', 'href="./manifest.en.webmanifest?v=1"').replace('href="./"', 'href="./en.html"')
open(os.path.join(ROOT, "japan-sana/install.en.html"), "w", encoding="utf-8").write(ins)
man = json.load(open(os.path.join(ROOT, "japan-sana/manifest.webmanifest"), encoding="utf-8"))
man.update({"id": "/japan-sana/en.html", "name": "Japan Map Quiz with Sana", "short_name": "Japan Map Quiz", "start_url": "./en.html", "lang": "en"})
json.dump(man, open(os.path.join(ROOT, "japan-sana/manifest.en.webmanifest"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)
leftovers(ins, "install.en.html")

# ---------- 7. 書き出しと残りの日本語の確認 ----------
open(os.path.join(ROOT, "japan-sana/en.html"), "w", encoding="utf-8").write(src)

lf = leftovers(src, "en.html")
open("/tmp/sana_en_left.txt", "w").write("\n".join(lf))
lt = leftovers(t, "title-ui.en.js")
open("/tmp/sana_en_left_title.txt", "w").write("\n".join(lt))
