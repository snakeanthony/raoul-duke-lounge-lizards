/* Tiny indexed-color buffer with AGI-style priority. */
(function () {
  var RD = window.RD = window.RD || {};

  function Pix(w, h) {
    this.w = w;
    this.h = h;
    this.c = new Uint8Array(w * h);
    this.p = new Uint8Array(w * h);
    this.m = new Uint8Array(w * h);
  }

  Pix.prototype.plot = function (x, y, color, pri) {
    x = x | 0;
    y = y | 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    var i = y * this.w + x;
    pri = pri == null ? 1 : pri;
    if (this.m[i] && pri < this.p[i]) return;
    this.c[i] = color;
    this.p[i] = pri;
    this.m[i] = 1;
  };

  Pix.prototype.fill = function (color, pri) {
    this.c.fill(color);
    this.p.fill(pri == null ? 1 : pri);
    this.m.fill(1);
  };

  Pix.prototype.rect = function (x, y, w, h, color, pri) {
    var x0 = Math.round(x);
    var y0 = Math.round(y);
    var x1 = x0 + (w | 0);
    var y1 = y0 + (h | 0);
    for (var yy = y0; yy < y1; yy++) {
      for (var xx = x0; xx < x1; xx++) this.plot(xx, yy, color, pri);
    }
  };

  Pix.prototype.blit = function (dest, dx, dy, pri) {
    dx = dx | 0;
    dy = dy | 0;
    for (var y = 0; y < this.h; y++) {
      for (var x = 0; x < this.w; x++) {
        var i = y * this.w + x;
        if (!this.m[i]) continue;
        dest.plot(dx + x, dy + y, this.c[i], pri);
      }
    }
  };

  Pix.prototype.copyTo = function (dst) {
    dst.c.set(this.c);
    dst.p.set(this.p);
    dst.m.set(this.m);
  };

  Pix.prototype.mirror = function () {
    var n = new Pix(this.w, this.h);
    for (var y = 0; y < this.h; y++) {
      for (var x = 0; x < this.w; x++) {
        var i = y * this.w + x;
        if (!this.m[i]) continue;
        n.plot(this.w - 1 - x, y, this.c[i], 1);
      }
    }
    return n;
  };

  RD.Pix = Pix;

  RD.squash = function (src, amount) {
    var p = new Pix(src.w, src.h);
    var base = src.h - 1;
    for (var y = 0; y < src.h; y++) {
      var ny = Math.round(base - (base - y) * amount);
      for (var x = 0; x < src.w; x++) {
        var i = y * src.w + x;
        if (!src.m[i]) continue;
        p.plot(x, ny, src.c[i], 1);
      }
    }
    return p;
  };

  RD.lean = function (src, dir) {
    var dx = dir === "w" ? -3 : dir === "n" ? 0 : 3;
    var p = new Pix(src.w, src.h);
    var cut = (src.h * 0.62) | 0;
    for (var y = 0; y < src.h; y++) {
      var shift = y < cut ? dx : 0;
      var dy = y < cut ? 2 : 0;
      for (var x = 0; x < src.w; x++) {
        var i = y * src.w + x;
        if (!src.m[i]) continue;
        p.plot(x + shift, y + dy, src.c[i], 1);
      }
    }
    return p;
  };

  /* One-pixel contour, the way VGA sprites were inked. */
  RD.contour = function (src) {
    var ink = RD.C.INK;
    var p = new Pix(src.w + 2, src.h + 2);
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var y = 0; y < src.h; y++) {
      for (var x = 0; x < src.w; x++) {
        if (!src.m[y * src.w + x]) continue;
        for (var d = 0; d < 4; d++) {
          var nx = x + dirs[d][0];
          var ny = y + dirs[d][1];
          if (nx < 0 || ny < 0 || nx >= src.w || ny >= src.h || !src.m[ny * src.w + nx]) {
            p.plot(nx + 1, ny + 1, ink, 1);
          }
        }
      }
    }
    src.blit(p, 1, 1, 1);
    return p;
  };

  RD.glyph = function (rows, map) {
    var w = 0;
    var y;
    for (y = 0; y < rows.length; y++) if (rows[y].length > w) w = rows[y].length;
    var p = new Pix(w, rows.length);
    for (y = 0; y < rows.length; y++) {
      for (var x = 0; x < rows[y].length; x++) {
        var ch = rows[y].charAt(x);
        if (ch === " " || ch === ".") continue;
        if (map[ch] == null) continue;
        p.plot(x, y, map[ch], 1);
      }
    }
    return p;
  };

  RD.oval = function (pix, cx, cy, rx, ry, color, pri) {
    var y0 = Math.ceil(cy - ry);
    var y1 = Math.floor(cy + ry);
    for (var y = y0; y <= y1; y++) {
      var ny = (y - cy) / ry;
      var span = Math.sqrt(Math.max(0, 1 - ny * ny)) * rx;
      var x0 = Math.ceil(cx - span);
      var x1 = Math.floor(cx + span);
      for (var x = x0; x <= x1; x++) pix.plot(x, y, color, pri);
    }
  };

  /* Wall door: frame ends on the floor line, sill sits on the floor. */
  RD.doorway = function (pix, x, top, w, floorY, opt) {
    opt = opt || {};
    var C = RD.C;
    var pri = opt.pri == null ? 2 : opt.pri;
    var frameC = opt.frame == null ? C.WOOD2 : opt.frame;
    var slab = opt.slab == null ? C.WOOD : opt.slab;
    var h = floorY - top;
    if (h < 20) h = 20;
    pix.rect(x, top, w, h, frameC, pri);
    var m = 3;
    pix.rect(x + m, top + 4, w - m * 2, h - 7, slab, pri);
    pix.rect(x + m, top + 4, 2, h - 7, opt.shade || frameC, pri);
    if (opt.windows) {
      var wy = top + 8;
      pix.rect(x + m + 3, wy, 6, 9, C.NIGHT2, pri);
      pix.rect(x + w - m - 9, wy, 6, 9, C.NIGHT2, pri);
      pix.plot(x + m + 4, wy + 1, C.BLDG, pri);
      pix.plot(x + w - m - 8, wy + 1, C.BLDG, pri);
    }
    if (opt.arch) {
      pix.rect(x + m + 2, top + 8, w - m * 2 - 4, h - 16, C.NIGHT, pri);
      pix.rect(x + m + 2, top + 8, w - m * 2 - 4, 2, C.NIGHT2, pri);
    }
    if (opt.knob !== false) {
      var knobX = opt.knobLeft ? x + m + 3 : x + w - m - 4;
      pix.plot(knobX, top + ((h * 0.62) | 0), C.GOLD, Math.max(pri, 3));
    }
    pix.rect(x - 2, floorY - 1, w + 4, 3, opt.sill || C.WOODH, pri);
    pix.rect(x, floorY + 1, w, 1, opt.sillShade || C.WOOD2, pri);
  };

  RD.walkRect = function (mask, x, y, w, h, val) {
    var x0 = Math.floor(x);
    var y0 = Math.floor(y);
    for (var yy = y0; yy < y0 + h; yy++) {
      if (yy < 0 || yy >= RD.H) continue;
      for (var xx = x0; xx < x0 + w; xx++) {
        if (xx < 0 || xx >= RD.W) continue;
        mask[yy * RD.W + xx] = val;
      }
    }
  };
})();
