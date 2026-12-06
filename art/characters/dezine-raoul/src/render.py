"""Render every grid in src/grids/ to PNGs. Re-run after editing any .txt grid by hand.
Outputs (in /workspace/dezine-raoul/):
  <name>.png (1x, RGBA, transparent bg)   <name>_4x.png (nearest-neighbour preview)
  sheet_4x.png  palette.png  mockup_640x400.png  mockup_640x400_2x.png"""
import os, glob, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from palette import PALETTE, rgb

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
ORDER = ['raoul_bucket_front', 'raoul_bucket_side', 'raoul_bucket_back',
         'raoul_visor_front', 'raoul_visor_side', 'raoul_visor_back', 'gonzo_front', 'gonzo_side', 'gonzo_back']

def load(name):
    meta, rows = {}, []
    for line in open(os.path.join(HERE, 'grids', name + '.txt')):
        line = line.rstrip('\n')
        if line.startswith('#'):
            k, _, v = line[1:].partition(':'); meta[k.strip()] = v.strip()
        elif line:
            rows.append(line)
    return meta, rows

def to_img(rows):
    h, w = len(rows), len(rows[0])
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    p = im.load()
    for y, r in enumerate(rows):
        for x, ch in enumerate(r):
            if ch != '.':
                p[x, y] = rgb(ch) + (255,)
    return im

def up(im, k):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)

def main():
    imgs = {}
    for path in sorted(glob.glob(os.path.join(HERE, 'grids', '*.txt'))):
        name = os.path.basename(path)[:-4]
        meta, rows = load(name)
        im = to_img(rows)
        im.save(os.path.join(OUT, name + '.png'))
        up(im, 4).save(os.path.join(OUT, name + '_4x.png'))
        imgs[name] = (im, meta)
    # sheet: all six side by side on a mid-tone checker-free backdrop, shared baseline
    names = [n for n in ORDER if n in imgs]
    if names:
        pad = 6
        H = max(imgs[n][0].height for n in names) + 2 * pad + 10
        W = sum(imgs[n][0].width + pad for n in names) + pad
        sheet = Image.new('RGBA', (W, H), (58, 66, 92, 255))
        d = ImageDraw.Draw(sheet)
        x = pad
        base = H - pad - 4
        for n in names:
            im = imgs[n][0]
            sheet.alpha_composite(im, (x, base - im.height))
            x += im.width + pad
        d.line([(0, base), (W, base)], fill=(90, 100, 130, 255))
        up(sheet, 4).save(os.path.join(OUT, 'sheet_4x.png'))
        up(sheet, 4).save(os.path.join(OUT, 'raoul_v2_sheet_4x.png'))
    # palette swatch
    keys = list(PALETTE)
    sw = Image.new('RGB', (8 * 72, ((len(keys) + 7) // 8) * 40), (30, 30, 36))
    d = ImageDraw.Draw(sw)
    for i, k in enumerate(keys):
        cx, cy = (i % 8) * 72, (i // 8) * 40
        d.rectangle([cx + 2, cy + 2, cx + 69, cy + 25], fill=rgb(k))
        d.text((cx + 4, cy + 27), f"{k} {PALETTE[k]}", fill=(230, 230, 230))
    sw.save(os.path.join(OUT, 'palette.png'))
    up(sw, 2).save(os.path.join(OUT, 'palette_2x.png'))
    # mockup
    import mockup
    mockup.build(imgs, OUT)

if __name__ == '__main__':
    main()
