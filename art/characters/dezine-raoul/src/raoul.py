"""RAOUL DUKE - original sprite design. 2x character grid (640x400-equivalent).
Height 108 px (feet baseline = last row). Head 19 rows incl. visor = 1/5.7 body.
Revision: longer visor bill, bigger aviators, slim salesman's briefcase."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pixlib import Sprite

GRIDS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'grids')
FLOWER = ['.u.', 'uvu', '.u.']
FLOWER_MAP = {'u': ('u', 'v'), 'v': ('v', 'v')}

def _chk(name, rows, w):
    for i, r in enumerate(rows):
        assert len(r) == w, f'{name} row {i}: {len(r)} != {w} | {r}'

# 24 wide, 19 rows. Open-top visor, 24-px bill, 6x4 teardrop aviators, 1-px pupils.
HEAD_FRONT = [
    '.........KKKKKK.........',  # 0  hair tuft (open top)
    '......KKhhhhhihhKK......',  # 1
    '.....KhhihhhhhhhhiK.....',  # 2
    '....KhhhmmmmmmmmmniK....',  # 3  band, hair at the temples
    '....KhmmmmmmmmmmmmnnK...',  # 4  band
    '...KmmmmmmmmmmmmmmmmnK..',  # 5  bill starts, tips inset (not a slab)
    '.KmmmmmmmmmmmmmmmmmmmnnK',  # 6  bill top, bright, full width
    'KnnmmmmmmmmmmmmmmmmmnnoK',  # 7  bill mid
    '.KKooooooooooooooooKK...',  # 8  underside, tips tapered
    '....KhccccoooocccchK....',  # 9  forehead shadow + 4-px centre dip of the bill
    '....KhKKKKKKbbKKKKKKhK..',  # 10 brows
    '..KKKKpWppppKKpWppppKKK.',  # 11 6x lens tops, glint W, 2-px bridge
    'KbKbbpqKpppbbpKqpppKcKcK',  # 12 1-px pupils through the lenses, ears
    'KbKbbKqqqqKbbKqqqqKcKcK.',  # 13 mid-lens; 2-px skin gap at the bridge
    '....KbKKqqbbbbKqqKcK....',  # 14 teardrop taper, SKIN between the lenses
    '....KabbbbcdbbbccK......',  # 15 small nose (c/d shadow, left cheek a)
    '....KbbbbbbcdcbbccK.....',  # 16 mouth (cdc, smirk right)
    '.....KcbbbbbccbccK......',  # 17 jaw / chin
    '......KKccccccKK........',  # 18 chin outline
]
# 26 wide so the bill wings can stick out further past the head.
HEAD_BACK = [
    '..........KKKKKK..........',
    '.......KKhhhhhihhKK.......',
    '......KhhihhhhhhhhiK......',
    '.....KhhhmmmmmmmmmniK.....',
    '....KmmmmmmmmmmmmmmmnnK...',
    '.KKmmmKhhhhhhhhhhhiKmmmnK.',  # 5  bright bill wings
    'KmmmmnKhhhhhhhhhhhiKnnnnoK',  # 6  5-6 px of visor past the head
    'KnnnnoKhhhhhhhhhhhKoonnnK.',  # 7
    '.KooooKhhhhhhhhhhhiKoooK..',  # 8  underside of the brim tips
    '..KooKhhhhhhhhhhhhhiKoK...',
    '....KhhhhhhhhhhhhhhiK.....',
    '...KKhhhhhhhhhhhhhhiKK....',
    '.KbKhhhhhhhhhhhhhhiiKcK...',
    '.KbKhhhhhhhhhhhhhhiiKcK...',
    '..KKihhhhhhhhhhhhhiiKK....',
    '...KiihhhhhhhhhhhiiK......',
    '...KcbbbbbbbbbbbccK.......',
    '...KcbbbbbbbbbbbccK.......',
    '......KKccccccKK..........',
    '.......KKccccKK...........',
]
# 34 wide. Smooth angled bill, tip ~9 px past the nose, no internal notches.
HEAD_SIDE = [
    '......KKKKKKK.....................',  # 0
    '....KKhhhhhhhKK...................',  # 1
    '...KhhhhihhhhhhhK.................',  # 2
    '..KhhhmmmmmmmmmmnK................',  # 3 band
    '..KhnmmmmmmmmmmmmmmnnK............',  # 4 bill root, already going forward
    '..KhhmmmmmmmmmmmmmmmmmmmK.........',  # 5 bill extends, no K cutting the green
    '..KhhhnnmmmmmmmmmmmmmmmmmmmmK.....',  # 6 long jut
    '..KhhhhKooooommmmmmmmmmmmmmmmK....',  # 7 top surface holds to the tip; underside begins
    '..KhhhhhKoooooooooooooooooooK.....',  # 8 underside to a tapered tip
    '..KhhhhhhhcccccccccK..............',  # 9 forehead shadow only under the head, not the bill
    '..KhhhhhhhbbbbbbbbbcK.............',  # 10
    '..KhhhhhhbbbbbKKKKKKKK............',  # 11 brows / top bar
    '..KhhhhhKKKKKKKpWppppK............',  # 12 6-px lens, glint W
    '..KhhhhKaKbbbbKppqKppK............',  # 13 pupil K toward the front
    '..KhhhhKbcKbbbbKqqqqKK............',  # 14
    '..KhhhhKccKbbbbbKKqbbdK...........',  # 15 teardrop + nose protrudes to ~col 22
    '...KhhhKKbbbbbbbbbbbbdK...........',  # 16 nose tip
    '...KhhbbbbbbbbbbbbcdcK............',  # 17 mouth (cdc) — holder leaves this row
    '......KKcccccccccK................',  # 18 chin
]

_chk('HEAD_FRONT', HEAD_FRONT, 24)
_chk('HEAD_BACK', HEAD_BACK, 26)
_chk('HEAD_SIDE', HEAD_SIDE, 34)

# Long slim salesman's briefcase: 24 x 13 body + 4-row arched handle = 24 x 17.
BRIEF_LONG = [
    '.........KhhhhK.........',  # 0 leather arch
    '.......Kh......hK.......',
    '......Kh........hK......',
    '......KhhhhhhhhhhK......',  # 3 grip bar
    'KKKKKKKKKKKKKKKKKKKKKKKK',
    'KeffffffffffffffffffhiKK',  # 5 sheen on the lid
    'KfffffffffffffffffffhhiK',
    'KhhhhhhhhhhhhhhhhhhhhiiK',  # 7 lid / flap seam
    'KhqqqfffffffffffqqqhhiiK',  # 8 corner latches (at the ends, not eye-spaced)
    'KhqqqfffffffffffqqqhhiiK',  # 9 2-row dark-gold bars
    'KffffffffffffffffffffiiK',
    'KffffffffffffffffffffiiK',
    'KhhffffffffffffffffffiiK',
    'KhfihifihifihifihififhiK',  # 13 dashed stitch in the lower third
    'KhhhhhhhhhhhhhhhhhhhhiiK',
    'KiiiiiiiiiiiiiiiiiiiiiiK',
    'KKKKKKKKKKKKKKKKKKKKKKKK',
]
BRIEF_ANGLED = [
    '.......KhhhhK.......',
    '.....Kh......hK.....',
    '....Kh........hK....',
    '....KhhhhhhhhhhK....',
    'KKKKKKKKKKKKKKKK.KKK',
    'KeffffffffffffffKKiK',
    'KfffffffffffffffKKiK',
    'KhhhhhhhhhhhhhhhKKKK',
    'KhffffffffffqqqhKKiK',  # one corner latch visible
    'KhffffffffffqqqhKKiK',
    'KfffffffffffffffKKKK',
    'KfffffffffffffffKKiK',
    'KhifihifihifihifKiiK',  # dashed stitch
    'KhhfffffffffffffKKiK',
    'KhhhhhhhhhhhhhhhKKKK',
    'KiiiiiiiiiiiiiiiKKiK',
    'KKKKKKKKKKKKKKKKKKKK',
]

_chk('BRIEF_LONG', BRIEF_LONG, 24)
_chk('BRIEF_ANGLED', BRIEF_ANGLED, 20)


def legs_front(s, back=False, ox=0):
    s.fill(s.poly([(15 + ox, 66), (21 + ox, 66), (21 + ox, 89), (16 + ox, 89)]), 'skinF')
    s.fill(s.poly([(26 + ox, 66), (32 + ox, 66), (31 + ox, 89), (26 + ox, 89)]), 'skinF')
    if not back:
        s.px(18 + ox, 77, 'c'); s.px(19 + ox, 77, 'c'); s.px(29 + ox, 77, 'c'); s.px(30 + ox, 77, 'c')
    else:
        s.px(17 + ox, 80, 'c'); s.px(28 + ox, 80, 'c')
    for x0 in (16 + ox, 26 + ox):
        s.fill(s.rect(x0, 89, x0 + 5, 97), 'whiteD', dark='g')
        s.line([(x, 90) for x in range(x0 + 1, x0 + 5)], 'w')
    if back:
        shoes = ([(14 + ox, 98), (21 + ox, 98), (21 + ox, 107), (13 + ox, 107), (13 + ox, 101)],
                 [(33 + ox, 98), (26 + ox, 98), (26 + ox, 107), (34 + ox, 107), (34 + ox, 101)])
    else:
        shoes = ([(13 + ox, 98), (21 + ox, 98), (22 + ox, 102), (22 + ox, 107), (12 + ox, 107), (12 + ox, 102)],
                 [(34 + ox, 98), (26 + ox, 98), (25 + ox, 102), (25 + ox, 107), (35 + ox, 107), (35 + ox, 102)])
    for pts in shoes:
        s.fill(s.poly(pts), 'white', dark='K')
    for x0 in (13 + ox, 26 + ox):
        s.line([(x, 106) for x in range(x0, x0 + 9)], 'g')
        if not back:
            s.line([(x0 + 3, 100), (x0 + 5, 100), (x0 + 4, 101)], 'g')
        else:
            s.line([(x, 104) for x in range(x0 + 2, x0 + 7)], 'w')
    s.fill(s.poly([(14 + ox, 50), (33 + ox, 50), (34 + ox, 66), (25 + ox, 66),
                   (24 + ox, 59), (23 + ox, 59), (22 + ox, 66), (13 + ox, 66)]), 'khaki')
    s.line([(x, 64) for x in range(14 + ox, 22 + ox)] + [(x, 64) for x in range(26 + ox, 34 + ox)], 'z')
    if back:
        s.fill(s.rect(16 + ox, 54, 20 + ox, 58), 'khaki', shade='flat', dark='z')
        s.fill(s.rect(27 + ox, 54, 31 + ox, 58), 'khaki', shade='flat', dark='z')
    else:
        s.line([(16 + ox, 55), (17 + ox, 56), (31 + ox, 55), (30 + ox, 56)], 'z')


def torso_front(s, back=False, ox=0):
    s.fill(s.rect(21 + ox, 15, 26 + ox, 22), 'skinF')
    s.line([(x, 18) for x in range(22 + ox, 26 + ox)], 'c')
    shirt = s.fill(s.poly([(13 + ox, 21), (34 + ox, 21), (35 + ox, 25), (34 + ox, 53),
                           (13 + ox, 53), (12 + ox, 25)]), 'teal', st=0.78)
    s.pattern(shirt, FLOWER, 7, 6, FLOWER_MAP, ox=1, oy=3)
    if back:
        s.fill(s.poly([(17 + ox, 20), (30 + ox, 20), (29 + ox, 23), (18 + ox, 23)]),
               'teal', shade='flatlight', dark='t')
    else:
        s.fill(s.poly([(20 + ox, 21), (27 + ox, 21), (26 + ox, 52), (21 + ox, 52)]), 'white', outline=None)
        s.line([(21 + ox, 21), (22 + ox, 22), (23 + ox, 22), (24 + ox, 22), (25 + ox, 22), (26 + ox, 21)], 'w')
        s.line([(x, 47) for x in range(21 + ox, 27 + ox)], 'w')
        s.fill(s.poly([(18 + ox, 20), (21 + ox, 20), (20 + ox, 28), (18 + ox, 24)]),
               'teal', shade='flatlight', dark='t')
        s.fill(s.poly([(26 + ox, 20), (29 + ox, 20), (29 + ox, 24), (27 + ox, 28)]),
               'teal', shade='flat', dark='t')
        s.line([(20 + ox, y) for y in range(28, 53)], 't')
        s.line([(27 + ox, y) for y in range(28, 53)], 'K')
    s.fill(s.poly([(10 + ox, 22), (13 + ox, 21), (14 + ox, 33), (9 + ox, 33)]), 'teal')
    s.fill(s.poly([(37 + ox, 22), (34 + ox, 21), (33 + ox, 33), (38 + ox, 33)]), 'teal')
    s.fill(s.rect(10 + ox, 34, 13 + ox, 48), 'skinF')
    s.fill(s.rect(34 + ox, 34, 37 + ox, 48), 'skinF')
    s.px(12 + ox, 40, 'c'); s.px(36 + ox, 40, 'c')


def briefcase_long(s, x, y):
    """24x17 slim attache, stamped with the handle at (x, y)."""
    s.stamp(BRIEF_LONG, x, y)


def briefcase_angled(s, x, y):
    s.stamp(BRIEF_ANGLED, x, y)


def front():
    ox, s = 4, Sprite(56, 108)
    legs_front(s, ox=ox)
    torso_front(s, ox=ox)
    s.fill(s.ellipse(33 + ox, 47, 38 + ox, 53), 'skinF')          # left hand (his left)
    briefcase_long(s, 2, 48)                                       # handle ~x=14, hand will grip it
    s.fill(s.ellipse(8 + ox, 48, 13 + ox, 53), 'skinF')             # right hand over the handle
    s.px(9 + ox, 51, 'c'); s.px(10 + ox, 52, 'c'); s.px(11 + ox, 52, 'c')
    # grip bar sits in the fist: redraw the arch top over the fingers
    s.stamp(BRIEF_LONG[:4], 2, 48)
    s.px(12, 51, 'c'); s.px(13, 51, 'b'); s.px(14, 51, 'b'); s.px(15, 51, 'c')  # fingers over the bar
    s.silhouette()
    s.stamp(HEAD_FRONT, 16, 0)                                     # 24-wide head, center ~28
    # holder from the right mouth corner (row 16, ~col 14 of the stamp)
    s.line([(x, 17) for x in range(30, 38)], 'K'); s.px(33, 16, 'q')
    s.line([(38, 16), (39, 16), (40, 16)], 'W'); s.px(41, 16, 'D')
    s.line([(42, 14), (43, 13), (43, 12), (44, 11)], 'g')
    return s


def back():
    ox, s = 4, Sprite(56, 108)
    legs_front(s, back=True, ox=ox)
    torso_front(s, back=True, ox=ox)
    s.fill(s.ellipse(9 + ox, 47, 14 + ox, 53), 'skinF')
    briefcase_long(s, 30, 48)                                      # his right hand is image-right
    s.fill(s.ellipse(34 + ox, 48, 39 + ox, 53), 'skinF')
    s.stamp(BRIEF_LONG[:4], 30, 48)
    s.px(40, 51, 'c'); s.px(41, 51, 'b'); s.px(42, 51, 'b'); s.px(43, 51, 'c')
    s.silhouette()
    s.line([(x, 17) for x in range(8, 16)], 'K'); s.px(12, 16, 'q')
    s.line([(5, 16), (6, 16), (7, 16)], 'W'); s.px(4, 16, 'D')
    s.line([(3, 14), (2, 13), (2, 12), (1, 11)], 'g')
    s.stamp(HEAD_BACK, 15, 0)
    return s


def side():
    s = Sprite(56, 108)
    briefcase_angled(s, 2, 48)                                     # far hand, slightly angled, behind the legs
    s.fill(s.poly([(17, 66), (22, 66), (21, 89), (17, 89)]), 'bcdK')
    s.fill(s.rect(17, 89, 21, 97), 'whiteD', dark='g', shade='flat')
    s.fill(s.poly([(20, 66), (26, 66), (25, 89), (20, 89)]), 'skinF')
    s.px(24, 77, 'c'); s.px(24, 78, 'c')
    s.fill(s.rect(20, 89, 25, 97), 'whiteD', dark='g')
    s.line([(x, 90) for x in range(21, 25)], 'w')
    s.fill(s.poly([(16, 98), (25, 98), (29, 101), (31, 104), (31, 107), (15, 107), (15, 101)]), 'white', dark='K')
    s.line([(x, 106) for x in range(16, 31)], 'g')
    s.line([(24, 99), (25, 100), (26, 100), (27, 101)], 'g')
    s.fill(s.poly([(15, 50), (29, 50), (29, 66), (16, 66)]), 'khaki')
    s.line([(x, 64) for x in range(17, 29)], 'z')
    s.line([(22, 56), (23, 57), (24, 58)], 'z')
    s.fill(s.rect(19, 15, 24, 22), 'skinF')
    s.line([(x, 18) for x in range(19, 23)], 'c')
    shirt = s.fill(s.poly([(17, 21), (26, 21), (28, 25), (28, 52), (16, 53), (15, 25)]), 'teal', st=0.8)
    s.pattern(shirt, FLOWER, 7, 6, FLOWER_MAP, ox=2, oy=3)
    s.line([(27, y) for y in range(23, 38)], 'W'); s.line([(27, y) for y in range(38, 51)], 'w')
    s.line([(26, y) for y in range(25, 52)], 't')
    s.fill(s.poly([(23, 20), (26, 20), (27, 23), (25, 25)]), 'teal', shade='flatlight', dark='t')
    s.fill(s.poly([(18, 22), (23, 21), (25, 33), (18, 33)]), 'teal', st=0.75, outline='sel', dark='t')
    s.pattern(s._pid, FLOWER, 7, 6, FLOWER_MAP, ox=4, oy=1)
    s.line([(x, 33) for x in range(18, 26)], 'K')
    s.fill(s.rect(20, 34, 23, 48), 'skinF')
    s.px(22, 40, 'c')
    s.fill(s.ellipse(19, 47, 24, 53), 'skinF')
    s.px(23, 50, 'c'); s.px(22, 52, 'c')
    s.silhouette()
    s.stamp(HEAD_SIDE, 8, 0)                                       # 34-wide head; bill tip ~ col 8+28
    # holder from the mouth (row 17, nose/mouth around local col 22 → canvas ~30)
    s.line([(x, 17) for x in range(30, 39)], 'K'); s.px(34, 17, 'q')
    s.line([(39, 17), (40, 17), (41, 17)], 'W'); s.px(42, 17, 'D')
    s.line([(43, 15), (44, 14), (44, 13), (45, 12)], 'g')
    return s


def save(s, name, cx, note):
    s.save_grid(os.path.join(GRIDS, name + '.txt'),
                {'name': name, 'size': f'{s.w}x{s.h}',
                 'anchor': f'x={cx}, y={s.h - 1} (feet baseline)', 'note': note})

if __name__ == '__main__':
    save(front(), 'raoul_front', 28, 'idle front')
    save(side(), 'raoul_side', 22, 'idle side, facing right (mirror for left)')
    save(back(), 'raoul_back', 28, 'idle back')
