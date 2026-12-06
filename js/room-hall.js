/* Dim corridor between the bar and the restroom. Original layout. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function peel(p, x, y, w, h) {
    p.rect(x, y, w, h, C.BRICK2, 2);
    p.rect(x, y, w, 1, C.KHAKI, 2);
    p.rect(x, y, 1, h, C.KHAKI2, 2);
    p.plot(x + w - 1, y + 1, C.INK, 2);
  }

  function payPhone(p, x, y) {
    p.rect(x, y, 26, 52, C.KEG2, 2);
    p.rect(x + 2, y + 2, 22, 16, C.NIGHT, 2);
    p.rect(x + 4, y + 4, 18, 8, C.BLUE2, 2);
    p.plot(x + 6, y + 6, C.NEONG, 2);
    p.rect(x + 5, y + 20, 16, 4, C.INK, 2);
    p.rect(x + 5, y + 20, 3, 12, C.INK, 2);
    p.rect(x + 18, y + 20, 3, 12, C.INK, 2);
    p.rect(x + 5, y + 30, 16, 3, C.GRAY, 2);
    p.plot(x + 8, y + 34, C.INK, 2);
    p.plot(x + 6, y + 40, C.INK, 2);
    p.plot(x + 9, y + 46, C.INK, 2);
    p.rect(x + 9, y + 38, 8, 8, C.WOODH, 2);
    p.plot(x + 12, y + 41, C.GOLD, 3);
  }

  function smokes(p, x, y) {
    p.rect(x, y, 42, 78, C.DOOR2, 2);
    p.rect(x + 3, y + 3, 36, 44, C.NIGHT, 2);
    var cols = [C.WHITE, C.GOLD, C.GREEN, C.PINK, C.KHAKI, C.TEAL, C.AWN, C.BLDG, C.YEL];
    var r, c;
    for (r = 0; r < 3; r++) {
      for (c = 0; c < 3; c++) p.rect(x + 6 + c * 11, y + 7 + r * 13, 8, 9, cols[r * 3 + c], 2);
    }
    p.rect(x + 8, y + 50, 26, 8, C.KEG, 2);
    p.rect(x + 16, y + 52, 10, 4, C.INK, 2);
    p.rect(x + 6, y + 64, 30, 8, C.GOLD, 2);
    RD.drawText(p, "CIGS", x + 8, y - 12, C.YEL, 3, 1);
  }

  function tacky(p, x, y) {
    p.rect(x, y, 42, 34, C.GOLD, 2);
    p.rect(x + 2, y + 2, 38, 30, C.WOOD2, 2);
    p.rect(x + 3, y + 3, 36, 12, C.AWN, 2);
    p.rect(x + 3, y + 15, 36, 8, C.YEL, 2);
    p.rect(x + 3, y + 23, 36, 8, C.TEAL2, 2);
    p.rect(x + 8, y + 16, 7, 5, C.DOOR, 2);
    p.plot(x + 26, y + 8, C.INK, 2);
    p.plot(x + 28, y + 7, C.INK, 2);
    p.plot(x + 27, y + 9, C.INK, 2);
  }

  function officeDoor(p, x, y) {
    p.rect(x, y, 46, 90, C.WOOD2, 2);
    p.rect(x + 3, y + 3, 40, 84, C.WOOD, 2);
    p.rect(x + 5, y + 5, 10, 80, C.WOOD2, 2);
    p.rect(x + 6, y + 16, 28, 22, C.NIGHT2, 2);
    p.rect(x + 6, y + 16, 28, 2, C.WOODH, 2);
    p.plot(x + 34, y + 52, C.GOLD, 3);
    RD.drawText(p, "OFFICE", x + 4, y - 12, C.GOLD, 3, 1);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    p.rect(0, 0, 320, 200, C.INK, 1);
    p.rect(0, 18, 320, 110, C.KHAKI2, 1);
    var x;
    for (x = 0; x < 320; x += 9) p.rect(x, 18, 1, 100, C.WOOD2, 1);
    p.rect(0, 78, 320, 3, C.WOOD, 2);
    p.rect(0, 112, 320, 16, C.WOOD2, 2);
    p.rect(0, 124, 320, 4, C.WOODH, 2);
    peel(p, 70, 28, 16, 12);
    peel(p, 128, 46, 20, 14);
    peel(p, 236, 34, 14, 18);
    peel(p, 188, 86, 18, 10);

    p.rect(0, 0, 320, 18, C.INK, 1);
    p.rect(0, 16, 320, 2, C.WOOD2, 2);
    p.rect(154, 2, 2, 6, C.GRAY, 2);
    p.rect(144, 6, 22, 5, C.KEG2, 2);

    RD.doorway(p, 8, 30, 36, 128, {
      frame: C.WOODH, slab: C.NIGHT, shade: C.NIGHT2, sill: C.WOODH, arch: true, knob: false
    });
    RD.drawText(p, "BAR", 16, 20, C.GOLD, 3, 1);

    payPhone(p, 54, 40);
    smokes(p, 100, 46);
    tacky(p, 156, 32);
    officeDoor(p, 208, 38);

    RD.doorway(p, 270, 34, 40, 128, {
      frame: C.WOOD, slab: C.DOOR, shade: C.DOOR2, sill: C.WOODH
    });
    RD.drawText(p, "RESTROOM", 266, 22, C.WHITE, 3, 1);

    p.rect(0, 128, 320, 72, C.STREET, 1);
    p.rect(18, 150, 284, 34, C.DOOR2, 1);
    p.rect(18, 150, 284, 2, C.DOOR, 1);
    p.rect(18, 182, 284, 2, C.WOOD2, 1);
    p.rect(64, 160, 22, 8, C.STREET2, 1);
    p.rect(168, 166, 26, 7, C.WOOD2, 1);
    p.plot(196, 174, C.WHITE, 1);
    p.plot(197, 174, C.YEL2, 1);
    p.plot(230, 158, C.GRAY, 1);
    return p;
  }

  function bulb(dest, now) {
    var blink = ((now / 70) | 0) % 11 === 0;
    var hot = !blink && Math.sin(now / 80) > -0.2;
    dest.rect(146, 8, 18, 6, hot ? C.GOLD : C.YEL2, 3);
    dest.rect(150, 9, 10, 4, hot ? C.WHITE : C.KHAKI2, 3);
    if (hot && Math.sin(now / 40) > 0.4) {
      dest.plot(145, 10, C.YEL, 3);
      dest.plot(164, 10, C.YEL, 3);
    }
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 8, 140, 304, 54, 1);
    return m;
  }

  RD.rooms.hall = {
    id: "hall",
    build: build,
    buildWalk: buildWalk,
    exits: [
      { x: 4, y: 146, w: 34, h: 22, to: "bar", spawn: { x: 150, y: 166, dir: "e" } },
      { x: 278, y: 146, w: 36, h: 22, to: "bath", spawn: { x: 120, y: 176, dir: "e" } }
    ],
    props: [
      { noun: "door", x: 6, y: 18, w: 42, h: 112, exit: "bar" },
      { noun: "restroom", x: 260, y: 16, w: 58, h: 114, exit: "bath" },
      { noun: "office", x: 206, y: 26, w: 50, h: 104 },
      { noun: "phone", x: 52, y: 36, w: 32, h: 70 },
      { noun: "machine", x: 98, y: 34, w: 46, h: 96 },
      { noun: "painting", x: 154, y: 28, w: 46, h: 42 },
      { noun: "light", x: 140, y: 0, w: 28, h: 18 },
      { noun: "carpet", x: 16, y: 148, w: 288, h: 40 },
      { noun: "wallpaper", x: 64, y: 24, w: 30, h: 24 }
    ],
    neon: bulb
  };
})();
