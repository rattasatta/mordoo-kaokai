# สร้างรูปพรีวิวลิงก์ (og:image) ของหน้าลูบพุงรับเลขนำโชค: น้องก้าวก่ายนอนหงายบนเบาะ + คำชวน
# ใช้ art/pet/cutout.png ที่ได้จาก tools/pet-cutout.py  ต้องมี Pillow
# ใช้: python tools/make-og-pet.py   ได้ og-pet.jpg ขนาด 1200x630
import pathlib
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
W, H = 1200, 630
PINE, PINE_DEEP = (15, 43, 35), (9, 28, 23)
GOLD, GOLD_SOFT, SNOW = (230, 181, 74), (242, 213, 140), (255, 252, 245)
FONT_B = 'C:/Windows/Fonts/LeelaUIb.ttf'
FONT_R = 'C:/Windows/Fonts/LeelawUI.ttf'

img = Image.new('RGB', (W, H), PINE)
# ไล่แสงจากกลางภาพ
glow = Image.new('L', (W, H), 0)
ImageDraw.Draw(glow).ellipse((150, 140, 1050, 700), fill=120)
glow = glow.filter(ImageFilter.GaussianBlur(120))
img = Image.composite(Image.new('RGB', (W, H), (36, 74, 58)), img, glow)
d = ImageDraw.Draw(img)
# ขอบมืด
vig = Image.new('L', (W, H), 0)
ImageDraw.Draw(vig).rectangle((0, 0, W, H), outline=255, width=60)
vig = vig.filter(ImageFilter.GaussianBlur(60))
img = Image.composite(Image.new('RGB', (W, H), PINE_DEEP), img, vig)

# เบาะ: เงา, ขอบทอง, ผ้าแดง
cx, cy, rx, ry = 600, 412, 440, 160
sh = Image.new('L', (W, H), 0)
ImageDraw.Draw(sh).ellipse((cx - rx, cy - ry + 40, cx + rx, cy + ry + 40), fill=150)
sh = sh.filter(ImageFilter.GaussianBlur(30))
img = Image.composite(Image.new('RGB', (W, H), (4, 14, 11)), img, sh)
d = ImageDraw.Draw(img)
d.ellipse((cx - rx - 12, cy - ry - 12, cx + rx + 12, cy + ry + 12), fill=GOLD)
cush = Image.new('RGB', (2 * rx, 2 * ry), (143, 24, 36))
cm = Image.new('L', (2 * rx, 2 * ry), 0)
ImageDraw.Draw(cm).ellipse((0, 0, 2 * rx - 1, 2 * ry - 1), fill=255)
hl = Image.new('L', (2 * rx, 2 * ry), 0)
ImageDraw.Draw(hl).ellipse((rx * 0.25, ry * 0.15, rx * 1.5, ry * 1.3), fill=255)
hl = hl.filter(ImageFilter.GaussianBlur(90))
cush = Image.composite(Image.new('RGB', cush.size, (200, 50, 63)), cush, hl)
img.paste(cush, (cx - rx, cy - ry), cm)

# น้องก้าวก่าย
cat = Image.open(ROOT / 'art' / 'pet' / 'cutout.png').convert('RGBA')
cw = 760
cat = cat.resize((cw, round(cat.height * cw / cat.width)), Image.LANCZOS)
csh = Image.new('RGBA', cat.size, (0, 0, 0, 0))
csh.putalpha(cat.getchannel('A').point(lambda a: a * 0.45).filter(ImageFilter.GaussianBlur(12)))
base = img.convert('RGBA')
px, py = cx - cw // 2 + 30, cy - cat.height // 2 + 4
base.alpha_composite(csh, (px + 6, py + 16))
base.alpha_composite(cat, (px, py))
img = base.convert('RGB')
d = ImageDraw.Draw(img)

# หัวใจลอย
def heart(x, y, s, col=(245, 143, 152)):
    d.ellipse((x - s, y - s, x, y), fill=col)
    d.ellipse((x, y - s, x + s, y), fill=col)
    d.polygon([(x - s, y - s * 0.45), (x + s, y - s * 0.45), (x, y + s * 0.95)], fill=col)
heart(905, 255, 20); heart(950, 218, 13); heart(872, 214, 10)

# ข้อความ
f1 = ImageFont.truetype(FONT_B, 76)
f2 = ImageFont.truetype(FONT_R, 34)
def center(text, y, font, fill):
    w = d.textlength(text, font=font)
    d.text(((W - w) / 2, y), text, font=font, fill=fill)
center('มาลูบพุงน้องก้าวก่ายกัน', 38, f1, GOLD_SOFT)
center('ลูบนาน ๆ จนน้องฟิน แล้วน้องจะฝันเห็นเลขนำโชคให้', 130, f2, SNOW)

img.save(ROOT / 'og-pet.jpg', quality=88, optimize=True)
print('og-pet.jpg', img.size)
