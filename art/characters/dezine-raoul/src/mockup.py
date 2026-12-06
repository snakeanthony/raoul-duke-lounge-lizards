"""Scale mockup: a 320x200 background (approximation of the LEFTY'S street) scaled 2x to 640x400,
with the 2x-grid sprites composited at 1:1 on top. This is exactly the recommended runtime pipeline."""
import os
from PIL import Image, ImageDraw, ImageFont

def street_bg():
    W, H = 320, 200
    bg = Image.new('RGB', (W, H), (24, 18, 40))
    d = ImageDraw.Draw(bg)
    # night sky strip
    d.rectangle([0, 0, W, 22], fill=(28, 22, 54))
    for x, y in [(20, 6), (70, 12), (130, 4), (210, 9), (280, 5), (300, 15)]:
        d.point((x, y), fill=(220, 220, 255))
    # brick wall
    d.rectangle([0, 22, W, 160], fill=(122, 48, 40))
    for row, y in enumerate(range(22, 160, 5)):
        d.line([(0, y), (W, y)], fill=(70, 30, 34))
        off = 0 if row % 2 else 6
        for x in range(off, W, 12):
            d.line([(x, y), (x, y + 4)], fill=(70, 30, 34))
        for x in range(off + 1, W, 12):
            d.line([(x, y + 1), (x + 9, y + 1)], fill=(150, 64, 50))
    # door + window
    d.rectangle([196, 92, 236, 160], fill=(40, 26, 30)); d.rectangle([199, 95, 233, 160], fill=(66, 40, 36))
    d.rectangle([203, 100, 229, 122], fill=(240, 190, 90)); d.point((228, 130), fill=(230, 200, 80))
    d.rectangle([40, 80, 120, 130], fill=(30, 20, 34)); d.rectangle([43, 83, 117, 127], fill=(54, 70, 110))
    d.line([(80, 83), (80, 127)], fill=(30, 20, 34))
    # neon sign
    d.rectangle([150, 40, 280, 70], fill=(36, 20, 44), outline=(255, 90, 180))
    txt = Image.new('1', (120, 20), 0)
    ImageDraw.Draw(txt).text((6, 2), "LEFTY'S", fill=1, font=ImageFont.load_default_imagefont() if hasattr(ImageFont, 'load_default_imagefont') else None)
    txt = txt.resize((240, 40), Image.NEAREST).crop((0, 0, 120, 30))
    bg.paste((120, 255, 230), (160, 44), txt)
    # sidewalk, curb, street
    d.rectangle([0, 160, W, 186], fill=(120, 116, 128))
    for x in range(0, W, 32):
        d.line([(x, 160), (x - 8, 186)], fill=(96, 92, 106))
    d.line([(0, 160), (W, 160)], fill=(150, 146, 160))
    d.rectangle([0, 186, W, 189], fill=(170, 166, 176))
    d.rectangle([0, 190, W, H], fill=(44, 44, 56))
    return bg

def build(imgs, out):
    if 'raoul_bucket_front' not in imgs or 'gonzo_front' not in imgs:
        return
    bg = street_bg().resize((640, 400), Image.NEAREST).convert('RGBA')   # scene x2
    base = 362                                                           # feet baseline in 640x400 space
    placements = [('raoul_bucket_front', 120), ('gonzo_front', 215), ('raoul_visor_side', 330), ('gonzo_side', 430), ('raoul_visor_front', 530)]
    for name, cx in placements:
        im, meta = imgs[name]
        ax = int(meta['anchor'].split('x=')[1].split(',')[0])
        bg.alpha_composite(im, (cx - ax, base - (im.height - 1)))       # sprites x1, anchored at feet
    bg.save(os.path.join(out, 'mockup_640x400.png'))
    bg.resize((1280, 800), Image.NEAREST).save(os.path.join(out, 'mockup_640x400_2x.png'))
