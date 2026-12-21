#!/usr/bin/env python3
"""英語版タイトル画面の題字（japan-sana/title-en.webp）を作る。

元の絵（title-normal.webp）の日本語の題字の部分だけを周りの色で塗りつぶし、
英語の題字を金色で描き直した「上に重ねる画像」を書き出す。
ポーズ違いのタイトル絵も題字部分は同じなので、この1枚を重ねれば全部に使える。
"""
import os
import cairocffi as cairo
import numpy as np
import cv2
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, "japan-sana/title-normal.webp")
OUT = os.path.join(ROOT, "japan-sana/title-en.webp")
X0, Y0, X1, Y1 = 115, 160, 830, 480          # 重ねる画像の範囲（元の絵の座標）
BOXES = [(281, 186, 670, 246), (132, 246, 812, 341), (176, 334, 772, 452)]  # 日本語の題字

img = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float32)
H, W = img.shape[:2]

# 1) 日本語の題字の上に、英語版用の題字プレート（濃い紫に金のふち）を置く。
#    プレートにかかる桜の花びらは、元の絵からあとで上に戻す。
PX0, PY0, PX1, PY1, PR = 126, 168, 816, 454, 32
plate = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
pc = cairo.Context(plate)
def rrect(c, x0, y0, x1, y1, r):
    c.new_path(); c.arc(x1 - r, y0 + r, r, -1.5708, 0); c.arc(x1 - r, y1 - r, r, 0, 1.5708)
    c.arc(x0 + r, y1 - r, r, 1.5708, 3.1416); c.arc(x0 + r, y0 + r, r, 3.1416, 4.7124); c.close_path()
g = cairo.RadialGradient((PX0 + PX1) / 2, (PY0 + PY1) / 2, 30, (PX0 + PX1) / 2, (PY0 + PY1) / 2, 360)
g.add_color_stop_rgb(0, 0.42, 0.10, 0.30); g.add_color_stop_rgb(1, 0.20, 0.04, 0.15)
rrect(pc, PX0, PY0, PX1, PY1, PR); pc.set_source(g); pc.fill_preserve()
pc.set_line_width(5); pc.set_source_rgb(0.86, 0.66, 0.30); pc.stroke()
rrect(pc, PX0 + 9, PY0 + 9, PX1 - 9, PY1 - 9, PR - 8); pc.set_line_width(1.6); pc.set_source_rgba(1.0, 0.86, 0.5, 0.8); pc.stroke()
plate.flush()
pb = np.frombuffer(plate.get_data(), np.uint8).reshape(H, plate.get_stride() // 4, 4)[:, :W]
pa = pb[..., 3:4].astype(np.float32) / 255.0
prgb = pb[..., [2, 1, 0]].astype(np.float32)
shadow = cv2.GaussianBlur(pa[..., 0], (0, 0), 10)[..., None]
fill = img * (1 - 0.45 * shadow)
fill = fill * (1 - pa) + prgb
# 桜（明るいピンクの花）をプレートの上に戻す
hsv = cv2.cvtColor(img.astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.int32)
hue, sat, val = hsv[..., 0] * 2, hsv[..., 1], hsv[..., 2]
flower = (((hue >= 300) | (hue <= 8)) & (val > 175) & (sat >= 40) & (sat < 150)).astype(np.uint8)
yy, xx = np.mgrid[0:H, 0:W]
edge = (xx < 262) | (xx > 684)
flower = flower & edge.astype(np.uint8)
flower = cv2.morphologyEx(flower, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(flower)
flower = np.isin(lab, [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] >= 400]).astype(np.uint8)
flower = cv2.morphologyEx(flower, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
flower = cv2.dilate(flower, np.ones((3, 3), np.uint8))
fm = cv2.GaussianBlur(flower.astype(np.float32), (0, 0), 1.2)[..., None]
fill = fill * (1 - fm) + img * fm
hole = np.clip(np.maximum(pa[..., 0], shadow[..., 0] * 1.5), 0, 1)

# 2) 英語の題字を描く（cairo）
cw, ch = X1 - X0, Y1 - Y0
surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, cw, ch)
ctx = cairo.Context(surf)

from collections import namedtuple
Ext = namedtuple("Ext", "x_bearing y_bearing width height x_advance y_advance")

def text_path(txt, font, weight, size, cx, base, max_w, slant=cairo.FONT_SLANT_NORMAL):
    ctx.select_font_face(font, slant, weight)
    ctx.set_font_size(size)
    e = Ext(*ctx.text_extents(txt))
    if e.width > max_w:
        size = size * max_w / e.width
        ctx.set_font_size(size)
        e = Ext(*ctx.text_extents(txt))
    ctx.new_path()
    ctx.move_to(cx - e.width / 2 - e.x_bearing, base)
    ctx.text_path(txt)
    return e, size

def gold(y0, y1):
    g = cairo.LinearGradient(0, y0, 0, y1)
    g.add_color_stop_rgb(0.00, 1.00, 0.98, 0.85)
    g.add_color_stop_rgb(0.35, 1.00, 0.86, 0.36)
    g.add_color_stop_rgb(0.62, 0.90, 0.58, 0.10)
    g.add_color_stop_rgb(0.85, 1.00, 0.82, 0.30)
    g.add_color_stop_rgb(1.00, 1.00, 0.95, 0.70)
    return g

def draw(txt, font, weight, size, cx, base, max_w, outline, slant=cairo.FONT_SLANT_NORMAL, plain=None):
    e, size = text_path(txt, font, weight, size, cx, base, max_w, slant)
    top = base + e.y_bearing; bot = base + e.y_bearing + e.height
    path = ctx.copy_path()
    # 外側の濃い縁どり（2段）
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.append_path(path); ctx.set_source_rgba(0.18, 0.03, 0.10, 0.85); ctx.set_line_width(outline * 2.1); ctx.stroke()
    ctx.append_path(path); ctx.set_source_rgb(0.33, 0.10, 0.04); ctx.set_line_width(outline); ctx.stroke()
    ctx.append_path(path); ctx.set_source_rgb(1.0, 0.86, 0.45); ctx.set_line_width(outline * 0.28); ctx.stroke()
    ctx.append_path(path)
    ctx.set_source(plain if plain is not None else gold(top, bot)); ctx.fill()

cx = cw / 2
draw("Travel with Sana!", "Fira Sans", cairo.FONT_WEIGHT_BOLD, 52, cx, 238 - Y0 - 6, 360, 7,
     slant=cairo.FONT_SLANT_ITALIC, plain=cairo.SolidPattern(1.0, 0.97, 0.88))
draw("JAPAN 47 PREFECTURES", "Anton", cairo.FONT_WEIGHT_NORMAL, 92, cx, 333 - Y0, 640, 12)
draw("MAP QUIZ", "Anton", cairo.FONT_WEIGHT_NORMAL, 112, cx, 438 - Y0, 520, 13)
surf.flush()
buf = np.frombuffer(surf.get_data(), np.uint8).reshape(ch, surf.get_stride() // 4, 4)[:, :cw]
ta = buf[..., 3:4].astype(np.float32) / 255.0
trgb = buf[..., [2, 1, 0]].astype(np.float32)          # premultiplied
# 文字のまわりに淡い光
glow = cv2.GaussianBlur(ta[..., 0], (0, 0), 9)[..., None]

crop = fill[Y0:Y1, X0:X1]
crop = crop * (1 - 0.35 * glow) + np.array([255, 190, 90], np.float32) * 0.35 * glow * 0.6
out = crop * (1 - ta) + trgb
alpha = np.maximum(hole[Y0:Y1, X0:X1], np.clip(ta[..., 0] + glow[..., 0], 0, 1))
alpha = np.clip(alpha * 1.15, 0, 1)
rgba = np.dstack([np.clip(out, 0, 255), alpha * 255]).astype(np.uint8)
Image.fromarray(rgba, "RGBA").save(OUT, "WEBP", quality=88, method=6)

# 確認用：元の絵に重ねた見本
base = Image.open(SRC).convert("RGBA")
ov = Image.open(OUT)
base.alpha_composite(ov, (X0, Y0))
base.convert("RGB").crop((0, 0, 941, 620)).save("/tmp/title_en_preview.png")
print("saved", OUT, os.path.getsize(OUT), "bytes; css left %.3f%% top %.3f%% width %.3f%%" % (X0 / W * 100, Y0 / H * 100, (X1 - X0) / W * 100))
