# ตัดพื้นหลังรูปน้องก้าวก่ายนอนหงาย (art/pet ไม่เข้า git) แล้วทำไฟล์เว็บพื้นใสใน img/pet
#   belly.webp    กว้าง 1200 รูปหลักในหน้าลูบพุงขอเลข
#   belly-s.webp  กว้าง 300 รูปย่อบนโต๊ะหมอดู
# ต้องมี rembg ก่อน: python -m pip install --user "rembg[cpu]" (ครั้งแรกจะโหลดโมเดล u2net ~176 MB)
# ใช้: python tools/pet-cutout.py art/pet/<ไฟล์รูป>
import sys, pathlib
from rembg import remove, new_session
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1])
img = Image.open(src).convert('RGB')
cut = remove(img, session=new_session('u2net'), alpha_matting=True,
             alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15,
             alpha_matting_erode_size=8)

# ลบเส้นขยุกขยิกที่วาดติดมาข้างแก้ม (ตำแหน่งในรูปต้นฉบับ 1448x1086)
a = cut.getchannel('A')
ImageDraw.Draw(a).rectangle((745, 620, 805, 690), fill=0)
cut.putalpha(a)

box = cut.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
pad = 20
box = (max(0, box[0] - pad), max(0, box[1] - pad), min(cut.width, box[2] + pad), min(cut.height, box[3] + pad))
cut = cut.crop(box)
(ROOT / 'art' / 'pet' / 'cutout.png').parent.mkdir(parents=True, exist_ok=True)
cut.save(ROOT / 'art' / 'pet' / 'cutout.png')

out = ROOT / 'img' / 'pet'
out.mkdir(parents=True, exist_ok=True)
for w, name, q in ((1200, 'belly.webp', 86), (300, 'belly-s.webp', 80)):
    h = round(cut.height * w / cut.width)
    cut.resize((w, h), Image.LANCZOS).save(out / name, 'WEBP', quality=q, method=6)
    print(name, w, h)
print('crop box in original', box)
