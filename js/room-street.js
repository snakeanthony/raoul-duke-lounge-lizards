/* Sidewalk outside Lefty's. Night, periwinkle front, orange awning, red door. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  /* Tilted neon over the door. Lists are built once; a frame only replots them. */
  var SHEAR = 0.1;
  var sign = null;
  var flick = { on: true, next: 0 };

  function sectionLit(now) {
    if (now < flick.next) return flick.on;
    if (flick.on) {
      var r = Math.random();
      if (r < 0.62) {
        flick.on = true;
        flick.next = now + 480 + Math.random() * 1100;
      } else if (r < 0.86) {
        flick.on = false;
        flick.next = now + 40 + Math.random() * 90;
      } else {
        flick.on = false;
        flick.next = now + 420 + Math.random() * 200;
      }
    } else {
      flick.on = true;
      flick.next = now + 320 + Math.random() * 800;
    }
    return flick.on;
  }

  function dedupe(pts) {
    var seen = {};
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      var k = pts[i][1] * 400 + pts[i][0];
      if (seen[k]) continue;
      seen[k] = 1;
      out.push(pts[i]);
    }
    return out;
  }

  function expand(cores) {
    var on = {};
    var i;
    for (i = 0; i < cores.length; i++) on[cores[i][1] * 400 + cores[i][0]] = 1;
    var mid = [];
    var edge = [];
    var md = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    var ed = [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (i = 0; i < cores.length; i++) {
      var x = cores[i][0];
      var y = cores[i][1];
      var d;
      for (d = 0; d < md.length; d++) {
        var mx = x + md[d][0];
        var my = y + md[d][1];
        if (!on[my * 400 + mx]) mid.push([mx, my]);
      }
      for (d = 0; d < ed.length; d++) {
        var ex = x + ed[d][0];
        var ey = y + ed[d][1];
        if (!on[ey * 400 + ex]) edge.push([ex, ey]);
      }
    }
    return { core: cores, mid: dedupe(mid), edge: dedupe(edge) };
  }

  function glyphCores(ch, x, y) {
    var g = RD.FONT[ch];
    var cores = [];
    if (!g) return cores;
    for (var gy = 0; gy < g.length; gy++) {
      var row = g[gy];
      for (var gx = 0; gx < row.length; gx++) {
        if (row.charAt(gx) !== "1") continue;
        cores.push([x + gx * 2, y + gy * 2]);
        cores.push([x + gx * 2 + 1, y + gy * 2]);
        cores.push([x + gx * 2, y + gy * 2 + 1]);
        cores.push([x + gx * 2 + 1, y + gy * 2 + 1]);
      }
    }
    return cores;
  }

  function martiniCores(x, y) {
    var cores = [];
    var i;
    for (i = 0; i < 14; i++) cores.push([x + i, y]);
    var side = [[0, 1], [13, 1], [1, 2], [12, 2], [2, 3], [11, 3], [3, 4], [10, 4], [4, 5], [9, 5], [5, 6], [8, 6], [6, 7], [7, 7]];
    for (i = 0; i < side.length; i++) cores.push([x + side[i][0], y + side[i][1]]);
    for (i = 8; i < 12; i++) cores.push([x + 7, y + i]);
    for (i = 3; i < 12; i++) cores.push([x + i, y + 12]);
    cores.push([x + 11, y - 1]);
    cores.push([x + 12, y - 2]);
    cores.push([x + 13, y - 3]);
    return cores;
  }

  function oliveCores(x, y) {
    var cores = [];
    var pts = [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]];
    for (var i = 0; i < pts.length; i++) cores.push([x + pts[i][0], y + pts[i][1]]);
    return cores;
  }

  function shearAll(groups, originX, originY, cx) {
    var out = {};
    Object.keys(groups).forEach(function (name) {
      var src = groups[name];
      var dst = new Array(src.length);
      for (var i = 0; i < src.length; i++) {
        var x = src[i][0];
        var y = src[i][1] + Math.round((x - cx) * SHEAR);
        dst[i] = [originX + x, originY + y];
      }
      out[name] = dst;
    });
    return out;
  }

  function buildSign() {
    var word = "LEFTY'S";
    var scaleAdvance = 12;
    var textW = (word.length - 1) * scaleAdvance + 10;
    var glassX = 6 + textW + 8;
    var glassY = 14;
    var w = glassX + 28;
    var clips = [
      [16, 9], [17, 9], [16, 10], [17, 10],
      [50, 9], [51, 9], [50, 10], [51, 10],
      [glassX + 6, 11], [glassX + 7, 11], [glassX + 6, 12], [glassX + 7, 12]
    ];
    var steady = [];
    var broken = [];
    var x = 6;
    for (var i = 0; i < word.length; i++) {
      var cores = glyphCores(word.charAt(i), x, 12);
      var glow = expand(cores);
      var bucket = (i === 4 || i === 6) ? broken : steady;
      bucket.push(glow);
      x += scaleAdvance;
    }
    function cat(parts, key) {
      var all = [];
      for (var p = 0; p < parts.length; p++) all = all.concat(parts[p][key]);
      return dedupe(all);
    }
    var glass = expand(martiniCores(glassX, glassY));
    var olive = expand(oliveCores(glassX + 14, glassY - 6));
    var pip = [[glassX + 15, glassY - 5], [glassX + 16, glassY - 4]];
    var originX = 151 - (w / 2);
    var originY = 36;
    var sheared = shearAll({
      sEdge: cat(steady, "edge"),
      sMid: cat(steady, "mid"),
      sCore: cat(steady, "core"),
      bEdge: cat(broken, "edge"),
      bMid: cat(broken, "mid"),
      bCore: cat(broken, "core"),
      gEdge: glass.edge.concat(olive.edge),
      gMid: glass.mid.concat(olive.mid),
      gCore: glass.core.concat(olive.core),
      pip: pip,
      clips: clips
    }, originX, originY, w / 2);
    return sheared;
  }

  function paint(dest, pts, color, pri) {
    for (var i = 0; i < pts.length; i++) dest.plot(pts[i][0], pts[i][1], color, pri);
  }

  function star(p, x, y, c) {
    p.plot(x, y, c, 1);
  }

  function skyline(p) {
    var blocks = [
      [0, 16, 22, 30], [20, 8, 18, 30], [40, 14, 26, 30], [68, 6, 16, 30],
      [188, 10, 22, 30], [212, 4, 18, 30], [248, 12, 28, 30], [278, 7, 20, 30],
      [300, 15, 20, 30]
    ];
    var i;
    var x;
    var y;
    for (i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      p.rect(b[0], b[1], b[2], b[3] - b[1], C.BLK, 1);
      p.rect(b[0], b[1], b[2], 2, C.NIGHT, 1);
    }
    var wins = [
      [6, 20, C.GOLD], [12, 24, C.WHITE], [26, 14, C.NEON], [48, 20, C.TEAL],
      [74, 12, C.GOLD], [194, 16, C.WHITE], [206, 22, C.AWN], [218, 10, C.GOLD],
      [256, 18, C.TEAL], [286, 12, C.WHITE], [306, 20, C.GOLD]
    ];
    for (i = 0; i < wins.length; i++) p.plot(wins[i][0], wins[i][1], wins[i][2], 1);
    for (x = 0; x < 320; x += 46) p.rect(x, 28, 2, 4, C.BLK, 1);
  }

  function sash(p, x, y, w, h, lit) {
    p.rect(x - 1, y - 1, w + 2, h + 3, C.GRAY, 2);
    p.rect(x, y, w, h, C.WOOD2, 2);
    p.rect(x + 2, y + 2, w - 4, h - 4, lit ? C.GOLD : C.NIGHT, 2);
    var topH = ((h - 6) / 2) | 0;
    p.rect(x + 2, y + 2, w - 4, topH, C.NIGHT2, 2);
    p.rect(x + 2, y + 2 + topH, w - 4, 2, C.WOOD, 2);
    p.rect(x + ((w / 2) | 0) - 1, y + 2, 2, h - 4, C.WOOD, 2);
    p.plot(x + 4, y + 4, C.WHITE, 2);
    p.plot(x + 5, y + 5, C.BLDG, 2);
    if (lit) {
      p.plot(x + w - 6, y + h - 7, C.YEL, 2);
      p.plot(x + w - 8, y + h - 9, C.AWN, 2);
    }
    p.rect(x - 1, y + h, w + 2, 2, C.WALK, 2);
  }

  /* Red brick, running bond, with a few pale chips. */
  function brickWall(p, x, y, w, h) {
    p.rect(x, y, w, h, C.BRICK, 1);
    var rowH = 5;
    var brickW = 11;
    var row = 0;
    var yy;
    for (yy = y; yy < y + h; yy += rowH, row++) {
      p.rect(x, yy, w, 1, C.BRICK2, 1);
      var off = (row & 1) ? 5 : 0;
      var xx;
      for (xx = x - brickW + off; xx < x + w; xx += brickW) {
        if (xx > x && xx < x + w) p.rect(xx, yy, 1, rowH, C.BRICK2, 1);
      }
    }
    p.rect(x, y, w, 2, C.BRICK2, 1);
    p.rect(x, y, w, 1, C.WOODH, 1);
    var marks = [
      [18, 16, 4, 1], [44, 40, 1, 3], [64, 24, 3, 1],
      [88, 58, 5, 1], [150, 18, 2, 1], [176, 46, 4, 1],
      [206, 14, 1, 3], [230, 36, 3, 1], [24, 78, 4, 1],
      [168, 86, 1, 3], [246, 22, 3, 1]
    ];
    var i;
    for (i = 0; i < marks.length; i++) {
      var m = marks[i];
      p.rect(x + m[0], y + m[1], m[2], m[3], i % 2 ? C.WOODH : C.AWN2, 1);
    }
  }

  /* The door sits back. Left jamb catches the lamp; the right one stays dark. */
  function recess(p) {
    var x = 122;
    var y = 68;
    var w = 58;
    var h = 72;
    p.rect(x, y, w, h, C.INK, 2);
    p.rect(x, y, 8, h, C.WOODH, 2);
    p.rect(x, y, 2, h, C.WOOD, 2);
    p.rect(x + 6, y, 2, h, C.WOOD2, 2);
    p.rect(x + w - 8, y, 8, h, C.WOOD2, 2);
    p.rect(x + w - 2, y, 2, h, C.INK, 2);
    p.rect(x, y, w, 8, C.WOOD, 2);
    p.rect(x, y, w, 2, C.WOOD2, 2);
    p.rect(x, y + 6, w, 2, C.INK, 2);
    p.rect(x + 8, y + 8, w - 16, h - 8, C.NIGHT, 2);
    p.rect(x + 12, y + 12, w - 24, h - 12, C.DOOR2, 2);
    p.rect(x + 14, y + 14, w - 28, h - 14, C.DOOR, 2);
    p.rect(x + 14, y + 14, 3, h - 14, C.DOOR2, 2);
    p.rect(x + 18, y + 20, 8, 11, C.NIGHT2, 2);
    p.rect(x + 32, y + 20, 8, 11, C.NIGHT2, 2);
    p.plot(x + 19, y + 21, C.WHITE, 2);
    p.plot(x + 33, y + 21, C.BLDG, 2);
    p.plot(x + w - 18, y + 44, C.GOLD, 3);
    p.rect(x - 3, y + h - 4, w + 6, 4, C.WOOD2, 2);
    p.rect(x + 6, y + h - 1, w - 12, 2, C.INK, 2);
  }

  function wire(p, y0, sag) {
    for (var x = 20; x < 320; x++) {
      var t = (x - 170) / 170;
      var y = y0 + Math.round((1 - t * t) * sag);
      p.plot(x, y, C.INK, 2);
    }
  }

  function lampPool(p) {
    var cx = 54;
    var cy = 154;
    var rx = 36;
    var ry = 10;
    for (var y = cy - ry; y <= cy + ry; y++) {
      for (var x = cx - rx; x <= cx + rx; x++) {
        var nx = (x - cx) / rx;
        var ny = (y - cy) / ry;
        var d = nx * nx + ny * ny;
        if (d > 1) continue;
        if (d < 0.35) p.plot(x, y, ((x + y) & 1) ? C.GOLD : C.AWN, 2);
        else if (((x + y) & 1) === 0) p.plot(x, y, C.WALK, 2);
      }
    }
  }

  function trashCan(p, x, y) {
    RD.oval(p, x + 6, y, 6, 2, C.KEG2, 2);
    p.rect(x, y, 12, 16, C.KEG, 2);
    p.rect(x, y, 2, 16, C.GRAY, 2);
    p.rect(x, y + 5, 12, 2, C.KEG2, 2);
    p.rect(x, y + 11, 12, 2, C.INK, 2);
    RD.oval(p, x + 6, y + 16, 6, 2, C.KEG2, 2);
  }

  /* Raised arm, one thumb across the fingers. No mark in the palm. */
  function fistPoster(p, x, y) {
    var bump = "..##.##.##.##.";
    var head = [
      bump,
      bump,
      "##############",
      "##############",
      "##############",
      "##############",
      "##############",
      "##........####",
      "##.######.####",
      "##........####",
      "##############",
      ".############."
    ];
    var arm = "..#########...";
    var paperW = 16;
    var paperH = 30;
    function plot(dx, dy, col) {
      var lean = dy > 0 ? (dy / 7) | 0 : 0;
      p.plot(x + dx + lean, y + dy, col, 3);
    }
    var dy;
    var dx;
    for (dy = 0; dy < paperH; dy++) {
      for (dx = 0; dx < paperW; dx++) {
        var torn = (dx >= 13 && dy >= paperH - 5) || (dx >= 14 && dy >= paperH - 7) || (dx >= 15 && dy >= paperH - 9);
        if (torn) continue;
        plot(dx, dy, C.WHITE);
      }
    }
    plot(14, paperH - 8, C.WHITE);
    plot(15, paperH - 9, C.WALK);
    plot(6, -1, C.WALK);
    plot(7, -1, C.WALK);
    plot(8, 0, C.GRAY);
    plot(1, 1, C.INK);
    plot(1, 2, C.GRAY);
    function stamp(line, ox, oy) {
      var i;
      for (i = 0; i < line.length; i++) {
        if (line.charAt(i) === "#") plot(ox + i, oy, C.SHIRT);
      }
    }
    for (dy = 0; dy < head.length; dy++) stamp(head[dy], 1, dy + 2);
    for (dy = head.length + 2; dy < paperH; dy++) stamp(arm, 1, dy);
  }

  function hotelSign(p, x, y) {
    var letters = ["H", "O", "T", "E", "L"];
    for (var i = 0; i < letters.length; i++) {
      var ly = y + i * 14;
      RD.drawText(p, letters[i], x - 1, ly, C.BLUE, 2, 1);
      RD.drawText(p, letters[i], x + 1, ly, C.BLUE, 2, 1);
      RD.drawText(p, letters[i], x, ly + 1, C.NIGHT2, 2, 1);
      RD.drawText(p, letters[i], x, ly, C.BLDG, 3, 1);
    }
  }

  function crack(p, pts) {
    var i;
    for (i = 1; i < pts.length; i++) {
      var x0 = pts[i - 1][0];
      var y0 = pts[i - 1][1];
      var x1 = pts[i][0];
      var y1 = pts[i][1];
      var steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      var s;
      for (s = 0; s <= steps; s++) {
        var x = x0 + Math.round((x1 - x0) * s / steps);
        var y = y0 + Math.round((y1 - y0) * s / steps);
        p.plot(x, y, C.INK, 2);
        if (s % 3 === 0) p.plot(x, y + 1, C.GRAY, 2);
      }
    }
  }

  function crushedCan(p, x, y) {
    p.rect(x, y + 1, 8, 2, C.KEG, 2);
    p.rect(x + 1, y, 6, 1, C.KEG2, 2);
    p.rect(x, y + 3, 8, 1, C.GRAY, 2);
    p.plot(x + 2, y + 1, C.WHITE, 2);
    p.plot(x + 5, y + 2, C.DOOR, 2);
  }

  function wrapper(p, x, y) {
    p.plot(x, y, C.WHITE, 2);
    p.plot(x + 1, y + 1, C.GOLD, 2);
    p.plot(x + 2, y, C.WHITE, 2);
    p.plot(x + 3, y + 1, C.YEL, 2);
    p.plot(x + 4, y, C.WHITE, 2);
    p.plot(x + 2, y + 1, C.WALK, 2);
    p.plot(x + 5, y + 1, C.WHITE, 2);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    p.rect(0, 0, 320, 200, C.NIGHT, 1);
    p.rect(0, 22, 320, 16, C.NIGHT2, 1);
    star(p, 12, 6, C.WHITE);
    star(p, 40, 11, C.WALK);
    star(p, 96, 5, C.WHITE);
    star(p, 150, 9, C.WALK);
    star(p, 210, 4, C.WHITE);
    star(p, 268, 8, C.WALK);
    star(p, 304, 13, C.WHITE);
    skyline(p);

    brickWall(p, 16, 28, 262, 112);
    sash(p, 36, 34, 36, 22, false);
    sash(p, 214, 36, 36, 30, true);
    sash(p, 36, 78, 58, 52, true);
    sash(p, 192, 78, 56, 52, false);
    recess(p);
    fistPoster(p, 100, 82);
    hotelSign(p, 256, 40);

    p.rect(282, 48, 38, 92, C.BLK, 1);
    var plank;
    for (plank = 0; plank < 5; plank++) {
      p.rect(286 + plank * 6, 108, 4, 32, plank % 2 ? C.WOOD : C.WOOD2, 2);
    }
    p.rect(286, 116, 28, 2, C.WOODH, 2);
    p.rect(286, 128, 28, 2, C.WOODH, 2);
    trashCan(p, 290, 118);
    trashCan(p, 304, 122);

    wire(p, 58, 3);
    wire(p, 61, 4);
    wire(p, 64, 2);

    p.rect(0, 140, 320, 24, C.WALK2, 1);
    p.rect(0, 140, 320, 2, C.WALK, 1);
    var sx;
    for (sx = 8; sx < 320; sx += 36) {
      var lean = ((sx - 160) / 22) | 0;
      p.rect(sx + lean, 142, 1, 20, C.GRAY, 1);
      if (((sx / 36) | 0) % 2 === 0) p.plot(sx + lean + 1, 151, C.GRAY, 1);
    }
    p.rect(0, 149, 320, 1, C.GRAY, 1);
    p.rect(0, 158, 320, 1, C.NIGHT2, 1);
    crack(p, [[72, 146], [80, 147], [86, 150], [92, 150], [97, 153]]);
    crack(p, [[176, 154], [184, 152], [190, 153], [198, 156]]);
    crack(p, [[236, 145], [241, 147], [246, 147], [250, 150]]);
    crushedCan(p, 206, 150);
    wrapper(p, 98, 154);
    p.rect(0, 164, 320, 4, C.GRAY, 1);
    p.rect(0, 168, 320, 32, C.STREET, 1);
    p.rect(0, 168, 320, 2, C.STREET2, 1);
    p.rect(0, 184, 320, 3, C.GOLD, 1);
    lampPool(p);

    p.rect(12, 38, 5, 108, C.WOOD2, 2);
    p.rect(14, 38, 2, 108, C.WOOD, 2);
    p.rect(4, 40, 28, 3, C.WOOD2, 2);
    p.rect(16, 64, 34, 2, C.KEG2, 2);
    p.rect(46, 60, 12, 8, C.AWN2, 2);
    p.rect(47, 61, 10, 5, C.GOLD, 2);
    p.rect(50, 62, 4, 2, C.WHITE, 2);
    p.rect(50, 68, 2, 3, C.AWN, 2);
    p.rect(10, 96, 11, 14, C.GOLD, 2);
    p.rect(11, 98, 9, 1, C.INK, 2);
    p.rect(11, 101, 7, 1, C.INK, 2);
    p.rect(11, 104, 8, 1, C.INK, 2);
    return p;
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 36, 142, 250, 24, 1);
    return m;
  }

  function drawNeon(dest, now) {
    if (!sign) sign = buildSign();
    var lit = sectionLit(now);
    var pulse = Math.sin(now / 700) > 0 ? C.HALO : C.PINK2;
    paint(dest, sign.clips, C.INK, 4);
    paint(dest, sign.sEdge, C.HALO2, 4);
    paint(dest, sign.sMid, pulse, 4);
    paint(dest, sign.gEdge, C.NEONG3, 4);
    paint(dest, sign.gMid, C.NEONG2, 4);
    if (lit) {
      paint(dest, sign.bEdge, C.HALO2, 4);
      paint(dest, sign.bMid, C.HALO, 4);
    }
    paint(dest, sign.sCore, C.NEON, 4);
    paint(dest, sign.gCore, C.NEONG, 4);
    paint(dest, sign.pip, C.DOOR, 4);
    if (lit) paint(dest, sign.bCore, C.NEON, 4);
    else paint(dest, sign.bCore, C.HALO2, 4);
  }

  RD.rooms = RD.rooms || {};
  RD.rooms.street = {
    id: "street",
    build: build,
    buildWalk: buildWalk,
    neon: drawNeon,
    exits: [
      { x: 136, y: 142, w: 36, h: 12, to: "bar", spawn: { x: 240, y: 160, dir: "n" } }
    ],
    props: [
      { noun: "wires", x: 20, y: 58, w: 280, h: 20 },
      { noun: "door", x: 122, y: 68, w: 58, h: 72, exit: "bar" },
      { noun: "sign", x: 84, y: 28, w: 136, h: 52 },
      { noun: "street", x: 0, y: 168, w: 320, h: 32 },
      { noun: "alley", x: 282, y: 70, w: 38, h: 70 },
      { noun: "sidewalk", x: 0, y: 140, w: 320, h: 28 },
      { noun: "pole", x: 4, y: 36, w: 30, h: 108 },
      { noun: "lamp", x: 14, y: 58, w: 48, h: 18 },
      { noun: "lamp", x: 28, y: 146, w: 48, h: 16 },
      { noun: "hotel", x: 250, y: 36, w: 22, h: 74 },
      { noun: "blocks", x: 34, y: 32, w: 40, h: 26 },
      { noun: "blocks", x: 212, y: 34, w: 40, h: 34 },
      { noun: "blocks", x: 34, y: 76, w: 62, h: 56 },
      { noun: "blocks", x: 190, y: 76, w: 60, h: 56 },
      { noun: "trash", x: 286, y: 112, w: 32, h: 30 },
      { noun: "poster", x: 98, y: 78, w: 24, h: 38 }
    ]
  };
})();
