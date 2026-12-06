/* Bar cast at the 2x grid. Original costumes, the spec's ramps, 4px eyes. */
(function () {
  var RD = window.RD = window.RD || {};

  function Spr(w, h) {
    this.w = w;
    this.h = h;
    this.g = [];
    var y, x, row;
    for (y = 0; y < h; y++) {
      row = new Array(w);
      for (x = 0; x < w; x++) row[x] = ".";
      this.g.push(row);
    }
  }
  Spr.prototype.plot = function (x, y, ch) {
    x = x | 0; y = y | 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.g[y][x] = ch;
  };
  Spr.prototype.fill = function (x, y, w, h, light, mid, shadow, edge) {
    var yy, xx, t, ch;
    for (yy = 0; yy < h; yy++) {
      for (xx = 0; xx < w; xx++) {
        t = w <= 1 ? 0.5 : xx / (w - 1);
        ch = t < 0.22 ? light : t > 0.68 ? shadow : mid;
        if (xx === 0 || xx === w - 1 || yy === 0 || yy === h - 1) ch = edge;
        this.plot(x + xx, y + yy, ch);
      }
    }
  };
  Spr.prototype.outline = function () {
    var y, x, n, empty;
    var src = this.g.map(function (r) { return r.slice(); });
    for (y = 0; y < this.h; y++) {
      for (x = 0; x < this.w; x++) {
        if (src[y][x] === ".") continue;
        empty = false;
        for (n = 0; n < 4; n++) {
          var nx = x + [1, -1, 0, 0][n];
          var ny = y + [0, 0, 1, -1][n];
          if (nx < 0 || ny < 0 || nx >= this.w || ny >= this.h || src[ny][nx] === ".") empty = true;
        }
        if (empty) this.g[y][x] = "K";
      }
    }
  };
  function eye(s, x, y) {
    var i;
    for (i = 0; i < 4; i++) s.plot(x + i, y, "K");
    s.plot(x, y + 1, "W");
    s.plot(x + 1, y + 1, "K");
    s.plot(x + 2, y + 1, "K");
    s.plot(x + 3, y + 1, "W");
    s.plot(x, y + 2, "c");
    s.plot(x + 1, y + 2, "c");
    s.plot(x + 2, y + 2, "d");
    s.plot(x + 3, y + 2, "c");
  }
  function nose(s, x, y) {
    s.plot(x, y, "c");
    s.plot(x + 1, y, "c");
    s.plot(x, y + 1, "d");
    s.plot(x + 1, y + 1, "d");
  }
  function sheet(s, ax) {
    s.outline();
    return { w: s.w, h: s.h, ax: ax, ay: s.h - 1, rows: s.g.map(function (r) { return r.join(""); }) };
  }

  function bartender() {
    var s = new Spr(40, 106);
    s.fill(12, 4, 16, 16, "b", "b", "c", "d");
    s.fill(14, 0, 12, 6, "l", "l", "K", "K");
    eye(s, 14, 8);
    eye(s, 22, 8);
    nose(s, 19, 12);
    s.plot(18, 16, "c"); s.plot(19, 16, "d"); s.plot(20, 16, "d"); s.plot(21, 16, "c");
    s.fill(16, 18, 8, 4, "l", "K", "K", "K");
    s.fill(10, 22, 20, 48, "W", "W", "w", "g");
    s.fill(8, 24, 6, 14, "W", "w", "g", "g");
    s.fill(26, 24, 6, 14, "W", "w", "g", "g");
    s.fill(14, 26, 4, 3, "E", "E", "E", "K");
    s.fill(22, 26, 4, 3, "E", "E", "E", "K");
    s.plot(19, 27, "E"); s.plot(20, 27, "K");
    s.fill(12, 70, 7, 28, "H", "G", "H", "K");
    s.fill(21, 70, 7, 28, "H", "G", "H", "K");
    s.fill(11, 96, 9, 10, "i", "h", "i", "K");
    s.fill(20, 96, 9, 10, "i", "h", "i", "K");
    return sheet(s, 20);
  }

  function suit() {
    var s = new Spr(40, 100);
    s.fill(12, 6, 16, 16, "b", "b", "c", "d");
    s.fill(13, 1, 14, 7, "h", "h", "i", "K");
    eye(s, 14, 10);
    eye(s, 22, 10);
    s.fill(15, 9, 4, 2, "K", "K", "K", "K");
    s.fill(23, 9, 4, 2, "K", "K", "K", "K");
    s.plot(16, 10, "w"); s.plot(24, 10, "W");
    nose(s, 19, 14);
    s.plot(18, 18, "c"); s.plot(19, 18, "d"); s.plot(20, 18, "d"); s.plot(21, 18, "c");
    s.fill(8, 22, 24, 46, "m", "n", "o", "K");
    s.fill(16, 24, 8, 10, "W", "W", "w", "g");
    s.fill(19, 28, 2, 12, "p", "q", "q", "q");
    s.fill(6, 24, 5, 16, "m", "n", "o", "K");
    s.fill(29, 24, 5, 16, "m", "n", "o", "K");
    s.fill(10, 66, 9, 26, "n", "o", "o", "K");
    s.fill(21, 66, 9, 26, "n", "o", "o", "K");
    s.fill(9, 90, 11, 10, "i", "h", "i", "K");
    s.fill(20, 90, 11, 10, "i", "h", "i", "K");
    return sheet(s, 20);
  }

  function pink() {
    var s = new Spr(36, 104);
    s.fill(10, 8, 16, 16, "e", "f", "h", "i");
    s.fill(11, 0, 14, 10, "l", "K", "K", "K");
    eye(s, 12, 12);
    eye(s, 20, 12);
    nose(s, 17, 16);
    s.plot(16, 20, "h"); s.plot(17, 20, "i"); s.plot(18, 20, "i"); s.plot(19, 20, "h");
    s.fill(8, 24, 20, 40, "u", "v", "v", "K");
    s.fill(14, 26, 8, 8, "e", "f", "h", "i");
    s.plot(15, 28, "p"); s.plot(17, 30, "p"); s.plot(19, 28, "q");
    s.fill(6, 26, 4, 14, "u", "v", "v", "K");
    s.fill(26, 26, 4, 14, "u", "v", "v", "K");
    s.fill(10, 62, 7, 32, "G", "H", "H", "K");
    s.fill(19, 62, 7, 32, "G", "H", "H", "K");
    s.fill(9, 92, 9, 12, "W", "w", "g", "K");
    s.fill(18, 92, 9, 12, "W", "w", "g", "K");
    return sheet(s, 18);
  }

  function woman() {
    var s = new Spr(36, 102);
    s.fill(10, 10, 16, 15, "a", "b", "c", "d");
    s.fill(6, 2, 22, 12, "p", "q", "q", "i");
    eye(s, 12, 14);
    eye(s, 20, 14);
    s.plot(11, 15, "K"); s.plot(24, 15, "K");
    nose(s, 17, 18);
    s.plot(16, 22, "v"); s.plot(17, 22, "v"); s.plot(18, 22, "u"); s.plot(19, 22, "v");
    s.fill(10, 26, 16, 28, "u", "v", "v", "K");
    s.fill(12, 54, 12, 22, "G", "H", "H", "K");
    s.fill(12, 76, 5, 20, "a", "b", "c", "d");
    s.fill(19, 76, 5, 20, "a", "b", "c", "d");
    s.fill(11, 94, 6, 8, "u", "v", "v", "K");
    s.fill(19, 94, 6, 8, "u", "v", "v", "K");
    return sheet(s, 18);
  }

  function ape() {
    var s = new Spr(40, 70);
    s.fill(8, 4, 24, 18, "f", "h", "i", "K");
    s.fill(12, 10, 16, 12, "a", "b", "c", "d");
    s.fill(10, 6, 6, 8, "f", "h", "i", "K");
    s.fill(24, 6, 6, 8, "f", "h", "i", "K");
    s.plot(14, 14, "W"); s.plot(15, 14, "K"); s.plot(16, 14, "K");
    s.plot(22, 14, "W"); s.plot(23, 14, "K"); s.plot(24, 14, "K");
    s.plot(18, 18, "d"); s.plot(19, 18, "K"); s.plot(20, 18, "d");
    s.fill(10, 22, 20, 24, "f", "h", "i", "K");
    s.fill(2, 24, 8, 22, "h", "i", "i", "K");
    s.fill(30, 24, 8, 22, "h", "i", "i", "K");
    s.fill(12, 44, 7, 18, "h", "i", "i", "K");
    s.fill(21, 44, 7, 18, "h", "i", "i", "K");
    s.fill(16, 30, 6, 8, "q", "p", "q", "K");
    s.plot(17, 31, "W"); s.plot(18, 31, "W");
    return sheet(s, 20);
  }

  function guard() {
    var s = new Spr(52, 110);
    s.fill(14, 8, 24, 18, "b", "b", "c", "d");
    s.fill(16, 2, 20, 8, "h", "i", "i", "K");
    eye(s, 18, 12);
    eye(s, 28, 12);
    nose(s, 24, 16);
    s.fill(16, 20, 20, 8, "h", "i", "i", "K");
    s.plot(24, 22, "i"); s.plot(25, 22, "i"); s.plot(26, 22, "i");
    s.fill(8, 28, 36, 44, "E", "E", "K", "K");
    var x, y;
    for (y = 64; y < 72; y++) for (x = 10; x < 42; x += 3) s.plot(x, y, "K");
    s.fill(6, 30, 8, 20, "E", "K", "K", "K");
    s.fill(38, 30, 8, 20, "E", "K", "K", "K");
    s.fill(12, 70, 12, 30, "G", "H", "H", "K");
    s.fill(28, 70, 12, 30, "G", "H", "H", "K");
    s.fill(12, 98, 14, 12, "i", "h", "i", "K");
    s.fill(26, 98, 14, 12, "i", "h", "i", "K");
    return sheet(s, 26);
  }

  function sideOf(frontName) {
    var src = RD.HDsheet[frontName];
    var s = new Spr(src.w, src.h);
    var y, x, row, ch;
    for (y = 0; y < src.h; y++) {
      row = src.rows[y];
      for (x = 0; x < src.w; x++) {
        ch = row.charAt(x);
        if (ch !== "." && x >= ((src.w * 0.28) | 0) && x <= ((src.w * 0.72) | 0)) s.plot(x, y, ch);
      }
    }
    return sheet(s, (src.w * 0.45) | 0);
  }

  var map = {
    bartender: bartender(),
    suit: suit(),
    pink: pink(),
    woman: woman(),
    ape: ape(),
    guard: guard()
  };
  Object.keys(map).forEach(function (id) {
    RD.HDsheet[id] = map[id];
    RD.HDsheet[id + "_side"] = sideOf(id);
  });
  RD.npcSheet = {
    bartender: "bartender",
    suit: "suit",
    pink: "pink",
    woman: "woman",
    ape: "ape",
    guard: "guard"
  };
})();
