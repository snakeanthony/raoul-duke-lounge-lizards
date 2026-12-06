"""Tiny palette-grid drawing kit. Everything is chars on a grid; no anti-aliasing ever."""
from PIL import Image, ImageDraw
from palette import RAMPS

class Sprite:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.g = [['.'] * w for _ in range(h)]
        self.part = [[0] * w for _ in range(h)]
        self.lvl = [[-1] * w for _ in range(h)]   # 0 light 1 mid 2 shadow 3 dark
        self._pid = 0

    # ---- masks ----
    def _mask(self, fn):
        im = Image.new('L', (self.w, self.h), 0)
        fn(ImageDraw.Draw(im))
        px = im.load()
        return {(x, y) for y in range(self.h) for x in range(self.w) if px[x, y]}

    def poly(self, pts):
        return self._mask(lambda d: d.polygon(pts, fill=255, outline=255))

    def rect(self, x0, y0, x1, y1):
        return {(x, y) for y in range(max(0, y0), min(self.h, y1 + 1))
                for x in range(max(0, x0), min(self.w, x1 + 1))}

    def ellipse(self, x0, y0, x1, y1):
        return self._mask(lambda d: d.ellipse([x0, y0, x1, y1], fill=255, outline=255))

    # ---- fills ----
    def fill(self, mask, ramp, shade='cyl', outline='all', lt=0.22, st=0.66, light_rows=0,
             dark=None, flip=False):
        """Shade a mask with a ramp. cyl = per-row cylinder (light left, shadow right).
        outline: 'all' | 'sel' (dark only on right/bottom; lit edges keep shadow tone) | None"""
        r = RAMPS.get(ramp, ramp)
        self._pid += 1
        pid = self._pid
        rows = {}
        for x, y in mask:
            rows.setdefault(y, []).append(x)
        ys = sorted(rows)
        runs = {}   # shade each contiguous horizontal run as its own cylinder (legs!)
        for y, xs in rows.items():
            xs = sorted(xs); start = xs[0]
            for i, x in enumerate(xs):
                if i == len(xs) - 1 or xs[i + 1] != x + 1:
                    for xx in range(start, x + 1):
                        runs[(xx, y)] = (start, x)
                    if i < len(xs) - 1:
                        start = xs[i + 1]
        for x, y in mask:
            lo, hi = runs[(x, y)]
            t = 0.5 if hi == lo else (x - lo) / (hi - lo)
            if flip:
                t = 1 - t
            if shade == 'flat':
                L = 1
            elif shade == 'flatlight':
                L = 0
            else:
                L = 0 if t <= lt else (2 if t >= st else 1)
                if light_rows and y < ys[0] + light_rows and L == 1:
                    L = 0
            self._set(x, y, r[L], pid, L)
        if outline:
            d = dark or r[3]
            for x, y in mask:
                nb = {(x - 1, y): 'l', (x + 1, y): 'r', (x, y - 1): 't', (x, y + 1): 'b'}
                out = [s for p, s in nb.items() if p not in mask]
                if not out:
                    continue
                if outline == 'sel' and all(s in 'lt' for s in out):
                    self._set(x, y, r[2], pid, 2)
                else:
                    self._set(x, y, d, pid, 3)
        return pid

    def _set(self, x, y, ch, pid=0, L=1):
        if 0 <= x < self.w and 0 <= y < self.h:
            self.g[y][x] = ch
            self.part[y][x] = pid
            self.lvl[y][x] = L

    def px(self, x, y, ch):
        self._set(x, y, ch, self.part[y][x] if 0 <= y < self.h and 0 <= x < self.w else 0)

    def line(self, pts, ch):
        for p in pts:
            self.px(p[0], p[1], ch)

    def stamp(self, rows, ox, oy, mirror=False):
        n = len(rows[0])
        assert all(len(r) == n for r in rows), [len(r) for r in rows]
        for j, row in enumerate(rows):
            if mirror:
                row = row[::-1]
            for i, ch in enumerate(row):
                if ch != '.':
                    self._set(ox + i, oy + j, ch, -1, 1)

    def pattern(self, pid, motif, sx, sy, colmap, stagger=True, ox=0, oy=0):
        """Overlay a repeating motif on part pid. colmap[ch] = (lit/mid char, shadow char).
        Never paints over the part's dark outline pixels."""
        mh, mw = len(motif), len(motif[0])
        for y in range(self.h):
            for x in range(self.w):
                if self.part[y][x] != pid or self.lvl[y][x] == 3:
                    continue
                row = (y - oy) // sy
                xx = x - ox - ((sx // 2) if (stagger and row % 2) else 0)
                mx, my = xx % sx, (y - oy) % sy
                if mx < mw and my < mh:
                    ch = motif[my][mx]
                    if ch != '.':
                        a, s = colmap[ch]
                        self.g[y][x] = s if self.lvl[y][x] >= 2 else a

    def silhouette(self, ch='K', keep_lit=True):
        """Selective outer outline: pixels on the silhouette edge become K, except
        edges facing only up/left which keep their own dark ramp tone."""
        g = self.g
        out = []
        for y in range(self.h):
            for x in range(self.w):
                if g[y][x] == '.':
                    continue
                def tr(xx, yy):
                    return not (0 <= xx < self.w and 0 <= yy < self.h) or g[yy][xx] == '.'
                sides = [s for s, (xx, yy) in zip('lrtb', [(x-1, y), (x+1, y), (x, y-1), (x, y+1)]) if tr(xx, yy)]
                if sides:
                    out.append((x, y))
        for x, y in out:
            g[y][x] = ch

    def rows(self):
        return [''.join(r) for r in self.g]

    def save_grid(self, path, meta):
        with open(path, 'w') as f:
            for k, v in meta.items():
                f.write(f'# {k}: {v}\n')
            f.write('\n'.join(self.rows()) + '\n')


# ---------- v2: posable limbs ----------
import math as _m

def _seg_dist(px, py, a, b):
    ax, ay = a; bx, by = b
    dx, dy = bx - ax, by - ay
    L2 = dx * dx + dy * dy or 1e-9
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / L2))
    cx, cy = ax + t * dx, ay + t * dy
    return _m.hypot(px - cx, py - cy), (cx, cy), (dx, dy)

def chain(self, pts, w, ramp, outline=True, dark=None):
    """Thick poly-line limb through joints pts (shoulder->elbow->hand etc.).
    Shaded across its width: the side facing upper-left is light, the far side shadow."""
    from palette import RAMPS
    r = RAMPS.get(ramp, ramp)
    self._pid += 1
    pid = self._pid
    rad = w / 2.0
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    mask = {}
    for y in range(max(0, int(min(ys) - rad - 1)), min(self.h, int(max(ys) + rad + 2))):
        for x in range(max(0, int(min(xs) - rad - 1)), min(self.w, int(max(xs) + rad + 2))):
            best = None
            for a, b in zip(pts, pts[1:]):
                d, c, dv = _seg_dist(x + 0.5, y + 0.5, (a[0] + 0.5, a[1] + 0.5), (b[0] + 0.5, b[1] + 0.5))
                if best is None or d < best[0]:
                    best = (d, c, dv)
            d, c, (dx, dy) = best
            if d <= rad:
                n = (-dy, dx)
                if n[0] + n[1] > 0:
                    n = (dy, -dx)
                nl = _m.hypot(*n) or 1
                t = ((x + 0.5 - c[0]) * n[0] + (y + 0.5 - c[1]) * n[1]) / nl / rad
                mask[(x, y)] = 0 if t > 0.3 else (2 if t < -0.35 else 1)
    for (x, y), L in mask.items():
        self._set(x, y, r[L], pid, L)
    if outline:
        dk = dark or r[3]
        for (x, y) in mask:
            if any(q not in mask for q in ((x-1, y), (x+1, y), (x, y-1), (x, y+1))):
                self._set(x, y, dk, pid, 3)
    return pid

Sprite.chain = chain
