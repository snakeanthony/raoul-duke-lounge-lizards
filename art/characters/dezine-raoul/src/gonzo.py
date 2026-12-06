"""DR. GONZO - original sprite design. 2x character grid (640x400-equivalent).
Height 116 px (8% taller than Raoul), head 19 rows incl. hair = 1/6.1 body. Torso ~1.7x Raoul's width."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pixlib import Sprite

GRIDS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grids')
# Loud 70s shirt: hot orange with purple/yellow "tiki diamond" motif + yellow sparks
DIAMOND = ['..F..', '.FpF.', 'FpEpF', '.FpF.', '..F..']
DIAMOND_MAP = {'F': ('F', 'l'), 'p': ('p', 'q'), 'E': ('E', 'K')}
SPARK = ['p']
SPARK_MAP = {'p': ('p', 'q')}

HEAD_FRONT = [
    '......KKKKKKKK......',
    '....KKllllllllKK....',
    '...KllllKllllllllK..',
    '..KlllllllKlllllllK.',
    '.KlllKKeeeeeeeefKllK',
    '.KllKeeeeeeeeeeffKlK',
    '.KlKelKKKeeKKKlfKlK.',
    '.KlKeffffeefffffKlK.',
    '.KeKeKKKKefKKKKfKhK.',
    '.KeKeWKKWefWKKWfKhK.',
    '.KeKeehheeffhhffKhK.',
    '..KeeeeeeehffffffK..',
    '..KeeeeeefeehffffK..',
    '..KeeeefhKKhhfffhK..',
    '..KeelllllKKKKKfhK..',
    '..KeKKKKKKKKKKKKhK..',
    '..KfeeefhhhhfffhhK..',
    '...KffeeeeeffhhhK...',
    '....KKKhhhhhhKKK....',
]
HEAD_BACK = [
    '......KKKKKKKK......',
    '....KKllllllllKK....',
    '...KllllKllllllllK..',
    '..KlllllllKlllllllK.',
    '.KlllKlllllllllKlllK',
    '.KllllllKllllllllllK',
    '.KlllllllllllKllllK.',
    '.KlKllllllllllllKlK.',
    '.KeKllllllllllllKhK.',
    '.KeKlllllllKllllKhK.',
    '.KeKllllllllllllKhK.',
    '..KKlllllllllllKK...',
    '...KllllllllllllK...',
    '...KfeeeeeeeeeffK...',
    '...KfeeeeeeeeeffK...',
    '..KffeeeeeeeeefhhK..',
    '..KffeeeeeeeefhhhK..',
    '..KfeeeeeeeeeffhhK..',
]
HEAD_SIDE = [
    '......KKKKKKKK........',
    '....KKllllKlllKK......',
    '...KllllllllKlllKK....',
    '..KlllKllllllllllllK..',
    '.KlllllllllKlllllllK..',
    '.KllllllllllllKKeeeK..',
    'KllllllllllKKeeeeeeK..',
    'KlllKlllllKeeeelKKKK..',
    'KllllllllKKeeeeeeKKeK.',
    'KllllllKeKeeeeeeeWKeK.',
    'KllllllKfKeeeeeeeeeefK',
    '.KlllllKhKeeeeeeeeeeeK',
    '.KllllllKKeeeeeeeefhhK',
    '..KllllKeeeeeeeeeKKK..',
    '..KllllKeeeeeeKllllK..',
    '...KlllKeeeeeeKKKKKK..',
    '...KKllKeeeeeefhhhK...',
    '....KKKfeeeeeeeehhK...',
    '......KhhffffffhhK....',
]

def _puff(rows, hair_rows):
    out = []
    for j, r in enumerate(rows):
        r = list('.' + r + '.')
        if j in hair_rows:
            i = next(k for k, c in enumerate(r) if c != '.')
            k = max(k for k, c in enumerate(r) if c != '.')
            if r[i] == 'K':
                r[i - 1], r[i] = 'K', 'l'
            if r[k] == 'K':
                r[k + 1], r[k] = 'K', 'l'
        out.append(''.join(r))
    return out

HEAD_FRONT = _puff(HEAD_FRONT, range(1, 8))
HEAD_BACK = _puff(HEAD_BACK, range(1, 12))

def shirt_pattern(s, pid, ox=0, oy=0):
    s.pattern(pid, DIAMOND, 10, 9, DIAMOND_MAP, ox=ox, oy=oy)
    s.pattern(pid, SPARK, 10, 9, SPARK_MAP, ox=ox + 7, oy=oy + 6)

def lower_front(s, back=False):
    s.fill(s.poly([(15, 62), (48, 62), (49, 108), (34, 108), (33, 77), (30, 77), (29, 108), (14, 108)]), 'slate', lt=0.12)
    s.line([(22, y) for y in range(80, 108)] + [(41, y) for y in range(80, 108)], 'H')     # creases
    s.line([(x, 106) for x in range(15, 29)] + [(x, 106) for x in range(35, 49)], 'H')    # break at hem
    if back:
        s.fill(s.rect(18, 67, 25, 73), 'slate', shade='flat', dark='H')
        s.fill(s.rect(38, 67, 45, 73), 'slate', shade='flat', dark='H')
        shoes = ([(13, 108), (29, 108), (29, 115), (12, 115), (12, 111)],
                 [(50, 108), (34, 108), (34, 115), (51, 115), (51, 111)])
    else:
        shoes = ([(13, 108), (29, 108), (30, 112), (30, 115), (9, 115), (9, 111)],
                 [(50, 108), (34, 108), (33, 112), (33, 115), (54, 115), (54, 111)])
    for pts in shoes:
        s.fill(s.poly(pts), 'leather', light_rows=1)
    s.line([(x, 114) for x in range(10, 30)] + [(x, 114) for x in range(34, 54)], 'i')
    if not back:
        s.line([(14, 110), (15, 110), (16, 110), (47, 110), (48, 110), (49, 110)], 'q')     # loafer bits

def upper_front(s, back=False):
    s.fill(s.rect(25, 15, 38, 24), 'skinT')
    s.line([(x, 19) for x in range(26, 38)], 'h')
    shirt = s.fill(s.poly([(16, 22), (47, 22), (50, 28), (51, 48), (49, 64), (14, 64), (12, 48), (13, 28)]),
                   'orange', st=0.74)
    shirt_pattern(s, shirt, ox=2, oy=1)
    if back:
        s.fill(s.poly([(20, 20), (43, 20), (42, 25), (21, 25)]), 'orange', shade='flatlight', dark='E')
        s.line([(24, 46), (25, 47), (26, 47), (37, 47), (38, 47), (39, 46)], 'E')            # back strain folds
    else:
        # open V: chest + gold chain
        s.fill(s.poly([(25, 21), (38, 21), (32, 42), (31, 42)]), 'skinT', st=0.6, outline=None)
        s.line([(27, 24), (28, 26), (29, 28), (30, 29), (31, 30), (32, 30), (33, 29), (34, 28), (35, 26), (36, 24)], 'q')
        s.px(31, 31, 'p'); s.px(32, 31, 'q')
        s.line([(30, 33), (31, 35), (33, 34)], 'h')                                             # chest hair hint
        # big 70s collar
        s.fill(s.poly([(20, 20), (26, 20), (31, 36), (25, 29)]), 'orange', shade='flatlight', dark='E')
        s.fill(s.poly([(43, 20), (37, 20), (32, 36), (38, 29)]), 'orange', shade='flat', dark='E')
        s.line([(31, y) for y in range(42, 64)], 'E')
        for y in (46, 53, 60):
            s.px(32, y, 'W')                                                                    # buttons
        s.line([(19, 56), (22, 57), (41, 57), (44, 56)], 'E')                                   # belly pull
    # arms
    s.fill(s.poly([(8, 27), (16, 22), (18, 39), (7, 39)]), 'orange')
    shirt_pattern(s, s._pid, ox=3, oy=4)
    s.fill(s.poly([(55, 27), (47, 22), (45, 39), (56, 39)]), 'orange', st=0.6)
    shirt_pattern(s, s._pid, ox=1, oy=4)
    s.fill(s.rect(8, 40, 14, 58), 'skinT')
    s.fill(s.rect(49, 40, 55, 58), 'skinT')
    s.px(12, 47, 'h'); s.px(53, 47, 'h')
    s.fill(s.ellipse(7, 57, 15, 65), 'skinT')
    s.fill(s.ellipse(48, 57, 56, 65), 'skinT')
    if not back:
        s.line([(9, 63), (10, 64), (12, 64)], 'h'); s.line([(50, 63), (51, 64), (53, 64)], 'h')

def front():
    s = Sprite(64, 116)
    lower_front(s)
    upper_front(s)
    s.silhouette()
    s.stamp(HEAD_FRONT, 21, 0)
    return s

def back():
    s = Sprite(64, 116)
    lower_front(s, back=True)
    upper_front(s, back=True)
    s.silhouette()
    s.stamp(HEAD_BACK, 21, 0)
    return s

def side():
    s = Sprite(52, 116)
    s.fill(s.poly([(16, 62), (37, 62), (38, 108), (17, 108), (15, 80)]), 'slate', st=0.75)
    s.line([(29, y) for y in range(78, 108)], 'H')
    s.line([(x, 106) for x in range(18, 37)], 'H')
    s.fill(s.poly([(16, 108), (35, 108), (41, 111), (41, 115), (15, 115), (15, 111)]), 'leather', light_rows=1)
    s.line([(x, 114) for x in range(16, 41)], 'i'); s.line([(35, 110), (36, 110), (37, 110)], 'q')
    s.fill(s.rect(20, 15, 31, 24), 'skinT')
    s.line([(x, 20) for x in range(21, 30)], 'h')
    shirt = s.fill(s.poly([(17, 21), (31, 21), (35, 26), (39, 36), (42, 48), (41, 58), (37, 65), (15, 65), (13, 50), (14, 28)]),
                   'orange', st=0.8)
    shirt_pattern(s, shirt, ox=1, oy=1)
    s.fill(s.poly([(30, 21), (33, 23), (34, 30), (32, 30)]), 'skinT', outline=None)          # open neck
    s.line([(32, 25), (33, 27), (33, 29)], 'q')
    s.fill(s.poly([(26, 20), (31, 20), (34, 31), (30, 27)]), 'orange', shade='flatlight', dark='E')
    s.line([(38, 46), (39, 52), (38, 58)], 'E')
    s.fill(s.poly([(19, 23), (29, 22), (31, 38), (19, 39)]), 'orange', st=0.7, outline='sel', dark='E')
    shirt_pattern(s, s._pid, ox=4, oy=3)
    s.line([(x, 39) for x in range(19, 31)], 'K')
    s.fill(s.rect(21, 40, 27, 58), 'skinT')
    s.px(25, 47, 'h')
    s.fill(s.ellipse(20, 57, 28, 65), 'skinT')
    s.line([(26, 60), (27, 62), (25, 64)], 'h')
    s.silhouette()
    s.stamp(HEAD_SIDE, 12, 0)
    return s

def save(s, name, cx, note):
    s.save_grid(os.path.join(GRIDS, name + '.txt'),
                {'name': name, 'size': f'{s.w}x{s.h}', 'anchor': f'x={cx}, y={s.h - 1} (feet baseline)', 'note': note})

if __name__ == '__main__':
    save(front(), 'gonzo_front', 32, 'idle front')
    save(side(), 'gonzo_side', 26, 'idle side, facing right (mirror for left)')
    save(back(), 'gonzo_back', 32, 'idle back')
