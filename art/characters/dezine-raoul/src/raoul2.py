"""RAOUL DUKE v2: creaky, twitchy gonzo-journalist caricature (original design).
Posable rig: every frame is draw(view, hat, pose). Canvas 72x112, feet baseline y=111.
Hands: DRINK (Singapore Sling) in his LEFT hand, BRIEFCASE in his RIGHT hand.
  front view: drink = image right, case = image left.  back view: reversed.
  side view (faces right): drink arm is the near arm, case arm is the far arm."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pixlib import Sprite
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
GRIDS = os.path.join(HERE, 'grids')
W, H = 72, 112
ANCHOR = {'front': 36, 'back': 36, 'side': 34}

FLOWER = ['.u.', 'uvu', '.u.']
FLOWER_MAP = {'u': ('u', 'v'), 'v': ('v', 'v')}

def _chk(rows, w):
    for i, r in enumerate(rows):
        assert len(r) == w, (i, len(r), r)
    return rows

# ---- bald heads (scalp shine W/a top-left, scraggly fringe h, gaunt hollows, stubble) ----
HEAD_F = _chk([
    '......KKKKKKKK......',
    '....KKaWWabbbbKK....',
    '...KaWWabbbbbbbcK...',
    '..KaWabbbbbbbbbbcK..',
    '..KabbbbbbbbbbbbcK..',
    '.KabbbbbbbbbbbbbbcK.',
    '.KbbbbbbbbbbbbbbbcK.',
    'hKbbbbbbbbbbbbbbbcKh',
    'hKhbKKKbbbbbbKKKKhKh',
    '.KhKKKKKKbbKKKKKKhK.',
    'KKKpWppppKKpWppppKKK',
    'KbKpppKppbbppKpppKbK',
    'KbKqqqqqqbbqqqqqqKbK',
    '.KbKqqqqKbcKqqqqKcK.',
    '.KcbbbbbbbcdbbbbbcK.',
    '.KbcbbbbbbbbbbbbcbK.',
    '..KcbbbbbcddddbbcK..',
    '..KcbbcbbbccbbcbcK..',
    '...KcbcbbbbbbcbcK...',
    '.....KKKccccKKK.....',
], 20)
HEAD_S = _chk([
    '......KKKKKKK.........',
    '....KKaWWabbbKK.......',
    '...KaWWabbbbbbbK......',
    '..KaWabbbbbbbbbbK.....',
    '..KabbbbbbbbbbbbbK....',
    '.KabbbbbbbbbbbbbbbK...',
    '.KbbbbbbbbbbbbbbbbK...',
    '.KhbbbbbbbbbKKKKKKK...',
    '.KhhbKKbbbbKpWpppKbK..',
    '.KhhKbbKbbbKppKpqKbbK.',
    '.KhhKbcKbbbbKqqqKbbbbK',
    '..KhKccKbbbbbKKKbbbbbK',
    '..KhhKKbbbbbbbbbbbccdK',
    '...KhbbbcbbbbbbbbbKKK.',
    '...KbbbbbcbbbbbbbcdK..',
    '....KcbbcbbcbbcbbcK...',
    '.....KcbbcbbbcbccK....',
    '.......KKKKKKKK.......',
], 22)
HEAD_B = _chk([
    '......KKKKKKKK......',
    '....KKaWWabbbbKK....',
    '...KaWWabbbbbbbcK...',
    '..KaWabbbbbbbbbbcK..',
    '..KabbbbbbbbbbbbcK..',
    '.KabbbbbbbbbbbbbbcK.',
    '.KbbbbbbbbbbbbbbbcK.',
    'hKbbbbbbbbbbbbbbbcKh',
    'KhhbbbbbbbbbbbbbbchK',
    'KbKhbbbbbbbbbbbbhKcK',
    'KbKhhbbbbbbbbbbhhKcK',
    'KbKhihhhhihhhhihhKcK',
    '.KKKcbbbbbbbbbbcKKK.',
    '..KcbbbbbbbbbbbbcK..',
    '...KcbbbbbbbbbbcK...',
    '....KcbbbbbbbbcK....',
    '.....KKccccccKK.....',
], 20)

BRIEF_LONG = _chk([
    '.........KhhhhK.........',
    '.......Kh......hK.......',
    '......Kh........hK......',
    '......KhhhhhhhhhhK......',
    'KKKKKKKKKKKKKKKKKKKKKKKK',
    'KeffffffffffffffffffhiKK',
    'KfffffffffffffffffffhhiK',
    'KhhhhhhhhhhhhhhhhhhhhiiK',
    'KhqqqfffffffffffqqqhhiiK',
    'KhqqqfffffffffffqqqhhiiK',
    'KffffffffffffffffffffiiK',
    'KffffffffffffffffffffiiK',
    'KhhffffffffffffffffffiiK',
    'KhfihifihifihifihififhiK',
    'KhhhhhhhhhhhhhhhhhhhhiiK',
    'KiiiiiiiiiiiiiiiiiiiiiiK',
    'KKKKKKKKKKKKKKKKKKKKKKKK',
], 24)
BRIEF_ANGLED = _chk([
    '.......KhhhhK.......',
    '.....Kh......hK.....',
    '....Kh........hK....',
    '....KhhhhhhhhhhK....',
    'KKKKKKKKKKKKKKKK.KKK',
    'KeffffffffffffffKKiK',
    'KfffffffffffffffKKiK',
    'KhhhhhhhhhhhhhhhKKKK',
    'KhffffffffffqqqhKKiK',
    'KhffffffffffqqqhKKiK',
    'KfffffffffffffffKKKK',
    'KfffffffffffffffKKiK',
    'KhifihifihifihifKiiK',
    'KhhfffffffffffffKKiK',
    'KhhhhhhhhhhhhhhhKKKK',
    'KiiiiiiiiiiiiiiiKKiK',
    'KKKKKKKKKKKKKKKKKKKK',
], 20)

# ---------------------------------------------------------------- props
def sling(s, x0, y0, slosh=0, garnish=True):
    """Singapore Sling in a tall flared glass. (x0,y0) = top-left of the rim. 7 wide x 17 tall.
    Gradient: L light top -> M -> N deep bottom. slosh -1/0/1 tilts the surface."""
    for y in range(y0, y0 + 16):
        flare = 1 if y < y0 + 3 else 0                     # hurricane-ish flared lip
        s.px(x0 - flare, y, 'K'); s.px(x0 + 6 + flare, y, 'K')
        for x in range(x0 + 1 - flare, x0 + 6 + flare):
            row = y - y0
            surf = 3 + (slosh if x > x0 + 3 else (-slosh if x < x0 + 3 else 0))
            if row < surf:
                ch = 'w' if row > 0 else 'W'
            elif row < 6:
                ch = 'L'
            elif row < 11:
                ch = 'M'
            else:
                ch = 'N'
            s.px(x, y, ch)
        if 3 <= y - y0 <= 13:
            s.px(x0 + 1, y, 'W' if (y - y0) % 4 else 'L')    # glass glint
    s.line([(x, y0 + 16) for x in range(x0, x0 + 7)], 'K')
    s.line([(x, y0) for x in range(x0 - 1, x0 + 8)], 'K')
    s.px(x0 + 3 + slosh, y0 + 3 - abs(slosh), 'W')         # foam fleck
    if garnish:
        for i, ch in enumerate('WuWuWuW'):                     # striped straw, up-right
            s.px(x0 + 3 + (i + 1) // 2, y0 - 1 - i, ch)
        # pineapple wedge on the left rim (yellow triangle, darker rind)
        for (dx, dy, ch) in [(-3, -1, 'q'), (-2, -1, 'p'), (-1, -1, 'p'), (-2, -2, 'p'), (-1, -2, 'p'),
                             (-1, -3, 'p'), (-4, -1, 'K'), (-3, -2, 'K'), (-2, -3, 'K'), (-1, -4, 'K'),
                             (0, -3, 'n'), (0, -4, 'm')]:
            s.px(x0 + dx, y0 + dy, ch)
        # cherry on the right rim, with a highlight and a stem
        for (dx, dy, ch) in [(5, -3, 'L'), (6, -3, 'M'), (5, -2, 'M'), (6, -2, 'N'), (7, -2, 'K'), (7, -3, 'K'),
                             (5, -4, 'K'), (6, -4, 'K'), (6, -5, 'K'), (7, -6, 'K')]:
            s.px(x0 + dx, y0 + dy, ch)

def swoosh(s, fx):
    """Speed arc + 'gnat' specks for swat frames: fx = (cx, cy, r, a0, a1) in degrees."""
    import math
    if not fx:
        return
    cx, cy, r, a0, a1 = fx
    for k, a in enumerate(range(a0, a1, 6 if a1 > a0 else -6) if a1 > a0 else range(a0, a1, -6)):
        x = round(cx + r * math.cos(math.radians(a))); y = round(cy + r * math.sin(math.radians(a)))
        if 0 <= x < s.w and 0 <= y < s.h and s.g[y][x] == '.':
            s.g[y][x] = 'W' if k % 3 else 'w'
    for gx, gy in ((cx - r - 3, cy - r // 2), (cx - r + 1, cy - r - 2), (cx - r - 1, cy - r - 5)):  # the "bats"
        if 0 <= gx < s.w and 0 <= gy < s.h and s.g[gy][gx] == '.':
            s.g[gy][gx] = 'K'

def holder(s, x, y, d=1, n=8):
    """Cigarette holder straight out from the mouth. d=+1 right, -1 left."""
    for i in range(n):
        s.px(x + d * i, y, 'K')
    s.px(x + d * (n // 2), y, 'q')
    for i in range(3):
        s.px(x + d * (n + i), y, 'W')
    s.px(x + d * (n + 3), y, 'D')

def smoke(s, x, y, d=1, ph=0):
    pts = [(0, -2), (1, -3), (1, -4), (2, -5), (1, -6)]
    for i, (dx, dy) in enumerate(pts):
        if (i + ph) % 5 != 4:
            s.px(x + d * (dx + (ph % 2)), y + dy - ph % 2, 'g' if i < 3 else 'w')

# ---------------------------------------------------------------- hats
def hat_front(s, hat, hx, hy):
    if hat == 'visor':
        # band low on the forehead so the shiny bald dome stays visible above it
        s.fill(s.poly([(hx + 2, hy + 3), (hx + 17, hy + 3), (hx + 18, hy + 5), (hx + 1, hy + 5)]), 'visor',
               shade='flatlight')
        s.fill(s.poly([(hx, hy + 5), (hx + 19, hy + 5), (hx + 24, hy + 9), (hx - 5, hy + 9)]), 'visor',
               shade='flatlight', dark='K')
        s.line([(x, hy + 7) for x in range(hx - 2, hx + 22)], 'n')
        s.line([(x, hy + 8) for x in range(hx - 3, hx + 23)], 'o')
        s.line([(x, hy + 6) for x in range(hx + 13, hx + 20)], 'n')          # right side of the bill turns away
    else:   # floppy crumpled bucket hat
        s.fill(s.poly([(hx + 3, hy - 3), (hx + 9, hy - 4), (hx + 16, hy - 2), (hx + 18, hy + 4), (hx + 1, hy + 4)]),
               'hat', st=0.7)
        s.line([(hx + 8, hy - 3), (hx + 9, hy - 2), (hx + 10, hy - 2), (hx + 11, hy - 3)], 'U')   # crown dent
        s.line([(hx + 5, hy), (hx + 6, hy + 1)], 'U'); s.line([(hx + 14, hy - 1), (hx + 13, hy + 1)], 'U')  # crumples
        s.line([(x, hy + 3) for x in range(hx + 2, hx + 18)], 'U')                                  # band
        s.fill(s.poly([(hx - 1, hy + 4), (hx + 20, hy + 4), (hx + 24, hy + 8), (hx + 21, hy + 10),
                       (hx + 17, hy + 7), (hx + 10, hy + 8), (hx + 2, hy + 7), (hx - 2, hy + 10), (hx - 5, hy + 8)]),
               'hat', light_rows=1)
        s.line([(hx + 3, hy + 7), (hx + 10, hy + 8), (hx + 16, hy + 7)], 'U')
    s.line([(x, hy + 10) for x in range(hx + 3, hx + 17)], 'c') if hat == 'bucket' else None

def hat_side(s, hat, hx, hy):
    if hat == 'visor':
        s.fill(s.poly([(hx + 2, hy + 4), (hx + 16, hy + 3), (hx + 16, hy + 5), (hx + 2, hy + 6)]), 'visor',
               shade='flatlight', outline=None)
        s.line([(hx + 1, hy + 4), (hx + 1, hy + 5), (hx + 1, hy + 6)], 'K')
        s.line([(x, hy + 6) for x in range(hx + 3, hx + 14)], 'n')
        s.fill(s.poly([(hx + 12, hy + 3), (hx + 22, hy + 4), (hx + 31, hy + 7), (hx + 30, hy + 9), (hx + 14, hy + 7)]),
               'visor', shade='flatlight')
        s.line([(x, hy + 7) for x in range(hx + 17, hx + 30)], 'n')
        s.line([(x, hy + 8) for x in range(hx + 23, hx + 30)], 'o')
    else:
        s.fill(s.poly([(hx + 4, hy - 3), (hx + 10, hy - 4), (hx + 15, hy - 2), (hx + 17, hy + 4), (hx + 2, hy + 5)]),
               'hat', st=0.72)
        s.line([(hx + 9, hy - 3), (hx + 10, hy - 2), (hx + 11, hy - 2)], 'U')
        s.line([(hx + 7, hy - 1), (hx + 8, hy + 1)], 'U')
        s.line([(x, hy + 3) for x in range(hx + 3, hx + 17)], 'U')
        s.fill(s.poly([(hx - 3, hy + 6), (hx, hy + 4), (hx + 20, hy + 4), (hx + 24, hy + 7), (hx + 21, hy + 9),
                       (hx + 16, hy + 7), (hx + 2, hy + 7), (hx - 2, hy + 10)]), 'hat', light_rows=1)

def hat_back(s, hat, hx, hy):
    if hat == 'visor':
        s.fill(s.poly([(hx + 2, hy + 4), (hx + 17, hy + 4), (hx + 18, hy + 6), (hx + 1, hy + 6)]), 'visor', outline=None)
        s.line([(x, hy + 6) for x in range(hx + 2, hx + 18)], 'o')
        s.fill(s.poly([(hx - 4, hy + 5), (hx + 2, hy + 4), (hx + 2, hy + 7), (hx - 3, hy + 7)]), 'visor')
        s.fill(s.poly([(hx + 17, hy + 4), (hx + 23, hy + 5), (hx + 22, hy + 7), (hx + 17, hy + 7)]), 'visor')
        s.line([(x, hy + 5) for x in range(hx + 8, hx + 12)], 'K')          # adjuster strap
    else:
        hat_front(s, 'bucket', hx, hy)

# ---------------------------------------------------------------- pose defaults
BASE = dict(bob=0, lean=0, hdx=0, hdy=0, sh=0, slosh=0, ddx=0, ddy=0,
            lL=0, lR=0, kL=1, kR=1, fxL=0, fxR=0, case=None, swing=0, smoke=0, fx=None,
            nearA=0, nearL=0, farA=0, farL=0)

def P(**kw):
    d = dict(BASE); d.update(kw); return d

def _shoe_front(s, ax, ay, side):
    if side < 0:
        pts = [(ax - 6, ay + 7), (ax + 3, ay + 7), (ax + 4, ay + 11), (ax + 4, ay + 14), (ax - 7, ay + 14), (ax - 7, ay + 10)]
    else:
        pts = [(ax + 6, ay + 7), (ax - 3, ay + 7), (ax - 4, ay + 11), (ax - 4, ay + 14), (ax + 7, ay + 14), (ax + 7, ay + 10)]
    s.fill(s.poly(pts), 'white', dark='K')
    s.line([(x, ay + 13) for x in range(ax - 6, ax + 7) if (x, ay + 13) in s.poly(pts)], 'g')
    s.line([(ax - 1, ay + 9), (ax, ay + 9), (ax + 1, ay + 9)], 'g')

def _sock(s, ax, ay, top):
    s.chain([(ax, top), (ax, ay + 7)], 6, 'whiteD', dark='g')
    for y in range(top + 2, ay + 7, 3):                              # slouched rings
        s.line([(ax - 1, y), (ax, y + 1), (ax + 1, y)], 'w')

def front(hat, p, back=False):
    s = Sprite(W, H)
    b, ln = p['bob'], p['lean']
    # ---- legs (knees bent, a bit knock-kneed, asymmetric) ----
    legs = [(-1, (32, 68), (31 - p['kL'], 82), (32 + p['fxL'], 97 - p['lL'])),
            (+1, (40, 68), (42 + p['kR'], 82), (41 + p['fxR'], 97 - p['lR']))]
    for side, hip, knee, ank in legs:
        knee = (knee[0], knee[1] - (p['lL'] if side < 0 else p['lR']) // 2 + b // 2)
        s.chain([hip, knee, ank], 5, 'skinF')
        s.px(knee[0], knee[1], 'c')
        _sock(s, ank[0], ank[1], ank[1] - 4)
        _shoe_front(s, ank[0], ank[1], side if not back else -side)
    # shorts (pelvis + thigh tubes)
    s.fill(s.poly([(29, 56), (44, 56), (46, 66), (27, 66)]), 'khaki')
    for hip, knee in ((legs[0][1], legs[0][2]), (legs[1][1], legs[1][2])):
        m = (hip[0] + (knee[0] - hip[0]) * 0.3, hip[1] + (knee[1] - hip[1]) * 0.3)
        s.chain([(hip[0], hip[1] - 4), (round(m[0]), round(m[1]))], 10, 'khaki')
    s.line([(x, 68) for x in range(34, 39)], 'z')
    if back:
        s.fill(s.rect(30, 59, 34, 63), 'khaki', shade='flat', dark='z')
    # ---- upper body offset ----
    def U(x, y): return (x + ln, y + b)
    # arm geometry
    if not back:
        dS, dE, dH = U(46, 30 + p['sh']), U(51, 44), U(44 + p['ddx'], 41 + p['ddy'])
        cS = U(26, 31)
        cE, cH = (U(23, 45), U(22 + p['swing'], 56)) if p['case'] is None else (U(*p['case'][0]), U(*p['case'][1]))
    else:
        dS, dE, dH = U(26, 30 + p['sh']), U(21, 44), U(27 - p['ddx'], 41 + p['ddy'])
        cS = U(46, 31)
        cE, cH = (U(49, 45), U(50 - p['swing'], 56)) if p['case'] is None else (U(72 - p['case'][0][0], p['case'][0][1]), U(72 - p['case'][1][0], p['case'][1][1]))
    if back:   # drink arm/glass mostly hidden behind the torso -> draw first
        sling(s, dH[0] - 4, dH[1] - 16, p['slosh'])
        s.chain([dS, dE, dH], 4, 'skinF')
    # ---- torso: rumpled, untucked, his right side hangs lower ----
    pts = [U(28, 27), U(44, 26 + p['sh']), U(47, 30 + p['sh']), U(46, 45), U(47, 58), U(43, 57), U(38, 59),
           U(33, 58), U(29, 62), U(25, 61), U(25, 46), U(24, 32)]
    shirt = s.fill(s.poly(pts), 'teal', st=0.76)
    s.pattern(shirt, FLOWER, 7, 6, FLOWER_MAP, ox=1 + ln, oy=3 + b)
    if not back:
        s.fill(s.poly([U(32, 27), U(39, 27), U(38, 58), U(33, 59)]), 'white', outline=None)
        s.line([U(33, 27), U(34, 28), U(35, 28), U(36, 28), U(37, 28), U(38, 27)], 'w')
        s.px(*U(34, 40), 'y'); s.px(*U(35, 41), 'y')                           # tee stain
        s.fill(s.poly([U(30, 26), U(33, 26), U(32, 34), U(30, 30)]), 'teal', shade='flatlight', dark='t')
        s.fill(s.poly([U(38, 26), U(41, 26), U(41, 30), U(39, 34)]), 'teal', shade='flat', dark='t')
        s.line([U(32, y) for y in range(34, 59)], 't'); s.line([U(39, y) for y in range(34, 58)], 'K')
        for q in ((43, 47), (44, 47), (43, 48)):                                 # sling splash on the shirt
            s.px(*U(*q), 'M')
        s.px(*U(44, 48), 'N')
    else:
        s.fill(s.poly([U(29, 25), U(43, 25), U(42, 28), U(30, 28)]), 'teal', shade='flatlight', dark='t')
    s.line([U(27, 50), U(28, 51), U(29, 51)], 't'); s.line([U(42, 36), U(43, 37)], 't')   # wrinkles
    # neck (front: short because the head juts forward toward us)
    hx, hy = 26 + ln + p['hdx'], 8 + b + p['hdy']
    s.chain([U(35, 30), (hx + 10, hy + 18)], 6, 'skinF')
    # sleeves
    for S_, E_ in ((cS, cE), (dS, dE)):
        m = (round(S_[0] + (E_[0] - S_[0]) * 0.55), round(S_[1] + (E_[1] - S_[1]) * 0.55))
        s.chain([S_, m], 7, 'teal', dark='K')
    # case arm + case
    s.chain([cS, cE, cH], 4, 'skinF')
    s.stamp(BRIEF_LONG, cH[0] - 12, cH[1] - 3)
    s.fill(s.ellipse(cH[0] - 3, cH[1] - 3, cH[0] + 2, cH[1] + 2), 'skinF')
    s.px(cH[0] - 1, cH[1] + 1, 'c'); s.px(cH[0], cH[1] + 1, 'c')
    # drink arm + glass (front)
    if not back:
        s.chain([dS, dE, dH], 4, 'skinF')
        sling(s, dH[0] - 3, dH[1] - 16, p['slosh'])
        s.fill(s.ellipse(dH[0] - 3, dH[1] - 2, dH[0] + 2, dH[1] + 3), 'skinF')
        s.line([(dH[0] - 2, dH[1]), (dH[0] - 1, dH[1] + 1)], 'c')
    s.silhouette()
    # head + hat
    s.stamp(HEAD_B if back else HEAD_F, hx, hy)
    (hat_back if back else hat_front)(s, hat, hx, hy)
    if not back:
        holder(s, hx + 14, hy + 16, +1)
        smoke(s, hx + 14 + 12, hy + 16, +1, p['smoke'])
    else:
        holder(s, hx + 6, hy + 16, -1)
        smoke(s, hx + 6 - 12, hy + 16, -1, p['smoke'])
    swoosh(s, p['fx'])
    return s

def side(hat, p):
    s = Sprite(W, H)
    b, ln = p['bob'], p['lean']
    def U(x, y): return (x + ln, y + b)
    # far arm + case first (behind everything)
    cS = U(37, 32)
    if p['case'] is None:
        cE, cH = U(35, 45), U(34 + p['swing'], 56)
    else:
        cE, cH = U(*p['case'][0]), U(*p['case'][1])
    s.chain([cS, cE, cH], 4, 'bcdK')
    s.stamp(BRIEF_ANGLED, cH[0] - 10, cH[1] - 3)
    s.fill(s.ellipse(cH[0] - 2, cH[1] - 3, cH[0] + 2, cH[1] + 1), 'bcdK')
    # legs: stiff, knees bent forward. far leg darker, drawn first.
    def leg(hip, ax, lift, ramp, sockramp):
        ank = (ax, 97 - lift)
        knee = (round((hip[0] + ank[0]) / 2) + 4, round((hip[1] + ank[1]) / 2) + b // 2)
        s.chain([hip, knee, ank], 5, ramp)
        s.chain([(ank[0], ank[1] - 4), (ank[0], ank[1] + 7)], 6, sockramp, dark='g')
        s.line([(ank[0] - 1, ank[1]), (ank[0], ank[1] + 1), (ank[0] + 1, ank[1])], 'w')
        a, y = ank
        s.fill(s.poly([(a - 3, y + 7), (a + 5, y + 7), (a + 9, y + 10), (a + 10, y + 14), (a - 4, y + 14), (a - 4, y + 10)]),
               'white' if ramp == 'skinF' else 'whiteD', dark='K')
        s.line([(x, y + 13) for x in range(a - 3, a + 10)], 'g')
        s.line([(a + 3, y + 8), (a + 4, y + 9), (a + 5, y + 9)], 'g')
        return knee
    leg((33, 68), 32 + p['farA'], p['farL'], 'bcdK', 'whiteD')
    kn = leg((35, 68), 35 + p['nearA'], p['nearL'], 'skinF', 'white')
    s.px(kn[0], kn[1], 'c')
    s.fill(s.poly([(28, 56), (41, 56), (42, 66), (30, 68), (27, 64)]), 'khaki')
    s.chain([(35, 62), (kn[0] - 2, kn[1] - 9)], 10, 'khaki')
    # hunched torso: shoulders forward of the hips, rounded back
    pts = [U(30, 30), U(41, 27), U(46, 31), U(46, 44), U(44, 59), U(39, 58), U(34, 61), U(28, 62), U(26, 50), U(27, 37)]
    shirt = s.fill(s.poly(pts), 'teal', st=0.8)
    s.pattern(shirt, FLOWER, 7, 6, FLOWER_MAP, ox=2 + ln, oy=3 + b)
    s.line([U(45, y) for y in range(32, 46)], 'W'); s.line([U(44, y) for y in range(46, 57)], 'w')
    s.line([U(44, y) for y in range(33, 46)], 't')
    s.line([U(30, 40), U(31, 41)], 't'); s.line([U(36, 52), U(37, 53), U(38, 53)], 't')
    # long neck jutting forward + head
    hx, hy = 38 + ln + p['hdx'], 5 + b + p['hdy']
    s.chain([U(40, 31), (hx + 11, hy + 16)], 6, 'skinF')
    s.fill(s.poly([U(38, 27), U(43, 26), U(45, 31), U(41, 31)]), 'teal', shade='flatlight', dark='t')   # collar
    # near (drink) arm
    dS, dE, dH = U(40, 32 + p['sh']), U(38, 46), U(47 + p['ddx'], 43 + p['ddy'])
    m = (round(dS[0] + (dE[0] - dS[0]) * 0.55), round(dS[1] + (dE[1] - dS[1]) * 0.55))
    s.chain([dS, m], 7, 'teal', dark='K')
    s.pattern(s._pid, FLOWER, 7, 6, FLOWER_MAP, ox=4, oy=1)
    s.chain([m, dE, dH], 4, 'skinF')
    sling(s, dH[0] - 3, dH[1] - 16, p['slosh'])
    s.fill(s.ellipse(dH[0] - 3, dH[1] - 2, dH[0] + 2, dH[1] + 3), 'skinF')
    s.px(dH[0] - 2, dH[1] + 1, 'c')
    s.silhouette()
    s.stamp(HEAD_S, hx, hy)
    hat_side(s, hat, hx, hy)
    holder(s, hx + 19, hy + 14, +1, 7)
    smoke(s, hx + 19 + 11, hy + 14, +1, p['smoke'])
    swoosh(s, p['fx'])
    return s

def draw(view, hat, p):
    if view == 'side':
        return side(hat, p)
    return front(hat, p, back=(view == 'back'))

# ---------------------------------------------------------------- animations
ANIMS = {
    # name: (views, frames[list of pose], durations ms)
    'idle': ([
        P(),
        P(hdx=1, hdy=-1, sh=-2, smoke=1),                 # head tic + drink shoulder hitch
        P(hdx=-1, slosh=1, ddx=1, smoke=2),               # jerk back, slosh
        P(slosh=-1, ddy=-1, smoke=3),
        P(bob=-1, hdy=-2, sh=-1, smoke=4),                # whole-body twitch
        P(ddy=-4, ddx=-1, hdx=1, smoke=0),                # lifts the drink toward his face
    ], [520, 80, 140, 320, 70, 440]),
    'shuffle_side': ([                                    # long stride, ~100ms, feet well apart on the plant
        P(nearA=16, farA=-14, bob=2, hdx=0, lean=1, ddy=-2, smoke=0),
        P(nearA=6, farA=-4, farL=7, bob=0, hdx=2, lean=2, ddy=0, smoke=1),
        P(nearA=-4, farA=6, farL=9, bob=-1, hdx=2, lean=2, ddy=1, smoke=2),
        P(nearA=-12, farA=14, farL=3, bob=1, hdx=-1, lean=1, ddy=-1, slosh=1, smoke=3),
        P(nearA=-16, farA=14, bob=2, hdx=0, lean=1, ddy=-2, smoke=4),
        P(nearA=-6, farA=4, nearL=7, bob=0, hdx=2, lean=2, ddy=0, smoke=0),
        P(nearA=4, farA=-6, nearL=9, bob=-1, hdx=2, lean=2, ddy=1, smoke=1),
        P(nearA=12, farA=-14, nearL=3, bob=1, hdx=-1, lean=1, ddy=-1, slosh=-1, smoke=2),
    ], [100, 100, 100, 100, 100, 100, 100, 100]),
    'shuffle': ([                                         # front/back: a high step, even timing
        P(lL=10, kL=5, fxL=-4, lean=1, bob=0, hdx=1, ddy=0),
        P(lL=6, kL=3, fxL=-1, lean=0, bob=1, hdx=-1, ddy=-1, slosh=1),
        P(bob=2, hdx=0, ddy=-2, sh=-1),
        P(lR=10, kR=5, fxR=4, lean=-1, bob=0, hdx=-1, ddy=0),
        P(lR=6, kR=3, fxR=1, lean=0, bob=1, hdx=1, ddy=-1, slosh=-1),
        P(bob=2, hdx=0, ddy=-2, sh=-1),
    ], [100, 100, 100, 100, 100, 100]),
    'swat_front': ([   # briefcase arm flails at the "bats"; case stays clear of the face
        P(bob=2, hdx=2, kL=3, kR=3, case=((20, 38), (14, 32)), slosh=1, ddx=2),                       # duck, wind-up
        P(bob=1, hdy=-1, hdx=1, case=((18, 24), (14, 12)), slosh=-1, ddx=2, fx=(14, 20, 12, 150, 260)),  # up
        P(bob=0, hdx=-2, case=((17, 18), (13, 6)), slosh=1, ddx=1, sh=-1, fx=(16, 14, 11, 200, 330)),     # whack
        P(bob=3, hdx=3, hdy=1, kL=4, kR=4, case=((19, 32), (12, 24)), slosh=-1, ddx=3),               # flinch down
        P(bob=1, hdx=-1, case=((18, 22), (14, 9)), slosh=1, ddx=1, fx=(14, 18, 12, 120, 240)),         # swat again
        P(bob=0, hdx=1, case=((23, 45), (22, 56)), slosh=0),                                            # recover, glaring
    ], [130, 70, 70, 110, 70, 280]),
    'swat_side': ([
        P(bob=2, hdx=-2, case=((33, 38), (27, 32)), slosh=1, ddx=-1),
        P(bob=1, hdx=-1, hdy=-1, case=((31, 22), (25, 10)), slosh=-1, fx=(26, 16, 12, 160, 280)),
        P(bob=0, hdx=2, case=((33, 18), (27, 6)), slosh=1, ddx=-2, fx=(28, 12, 11, 200, 330)),
        P(bob=3, hdx=-3, hdy=1, case=((33, 30), (25, 26)), slosh=-1, ddx=-1),
        P(bob=1, hdx=1, case=((31, 22), (24, 8)), slosh=1, fx=(25, 14, 12, 140, 260)),
        P(bob=0, hdx=0, case=((35, 45), (34, 56)), slosh=0),
    ], [130, 70, 70, 110, 70, 280]),
}
JOBS = [  # (anim key, view, output name)
    ('idle', 'front', 'idle_front'), ('idle', 'side', 'idle_side'), ('idle', 'back', 'idle_back'),
    ('shuffle_side', 'side', 'shuffle_side'), ('shuffle', 'front', 'shuffle_front'), ('shuffle', 'back', 'shuffle_back'),
    ('swat_front', 'front', 'swat_front'), ('swat_side', 'side', 'swat_side'),
]

def to_img(sp):
    from palette import rgb
    im = Image.new('RGBA', (sp.w, sp.h), (0, 0, 0, 0)); px = im.load()
    for y, r in enumerate(sp.g):
        for x, ch in enumerate(r):
            if ch != '.':
                px[x, y] = rgb(ch) + (255,)
    return im

def export():
    os.makedirs(os.path.join(OUT, 'anim'), exist_ok=True)
    timing = {}
    for hat in ('bucket', 'visor'):
        # idle frame 0 grids for sheet / mockup / hand-editing
        for view in ('front', 'side', 'back'):
            sp = draw(view, hat, P())
            sp.save_grid(os.path.join(GRIDS, f'raoul_{hat}_{view}.txt'),
                         {'name': f'raoul_{hat}_{view}', 'size': f'{W}x{H}',
                          'anchor': f'x={ANCHOR[view]}, y={H - 1} (feet baseline)', 'note': f'v2 idle frame 0, {hat}'})
        for key, view, name in JOBS:
            frames, durs = ANIMS[key]
            ims = [to_img(draw(view, hat, f)) for f in frames]
            strip = Image.new('RGBA', (W * len(ims), H), (0, 0, 0, 0))
            for i, im in enumerate(ims):
                strip.alpha_composite(im, (i * W, 0))
            base = os.path.join(OUT, 'anim', f'raoul_{hat}_{name}')
            strip.save(base + '_strip.png')
            strip.resize((strip.width * 4, H * 4), Image.NEAREST).save(base + '_strip_4x.png')
            gif = []
            for im in ims:
                bg = Image.new('RGBA', (W, H), (58, 66, 92, 255)); bg.alpha_composite(im)
                gif.append(bg.convert('RGB').resize((W * 4, H * 4), Image.NEAREST))
            gif[0].save(base + '_4x.gif', save_all=True, append_images=gif[1:], duration=durs, loop=0, disposal=2)
            timing[name] = (len(ims), durs)
    return timing

if __name__ == '__main__':
    t = export()
    for k, v in t.items():
        print(k, v)
