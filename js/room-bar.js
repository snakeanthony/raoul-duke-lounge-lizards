/* Lefty's inside: blue walls, green tile, a dark wood bar across the room. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function tiles(p, y0, y1) {
    for (var y = y0; y < y1; y++) {
      for (var x = 0; x < 320; x++) {
        var grout = (x % 10 === 0) || (y % 10 === 0);
        p.plot(x, y, grout ? C.FLOOR2 : C.FLOOR, 1);
      }
    }
  }

  function mooseHead(p) {
    var z = 2;
    p.rect(198, 32, 54, 18, C.WOOD2, z);
    p.rect(201, 35, 48, 12, C.WOOD, z);
    p.rect(204, 38, 42, 6, C.WOODH, z);
    p.plot(206, 40, C.GOLD, z);
    p.plot(242, 40, C.GOLD, z);
    p.rect(216, 24, 16, 10, C.MOOSE3, z);
    p.rect(219, 22, 10, 8, C.MOOSE, z);
    p.rect(221, 30, 6, 6, C.MOOSE3, z);
    p.rect(222, 35, 4, 4, C.MOOSE, z);
    p.plot(223, 39, C.MOOSE3, z);
    RD.oval(p, 224, 16, 12, 8, C.MOOSE3, z);
    RD.oval(p, 225, 16, 11, 7, C.MOOSE, z);
    RD.oval(p, 226, 18, 7, 4, C.MOOSE2, z);
    RD.oval(p, 216, 15, 3, 3, C.MOOSE3, z);
    p.rect(222, 19, 8, 3, C.NOSE, z);
    p.plot(223, 19, C.SKIN0, z);
    p.plot(223, 21, C.INK, z);
    p.plot(228, 21, C.INK, z);
    p.rect(216, 13, 3, 2, C.WHITE, z);
    p.rect(230, 13, 3, 2, C.WHITE, z);
    p.plot(217, 14, C.INK, z);
    p.plot(231, 14, C.INK, z);
    p.plot(216, 13, C.WHITE, z);
    p.plot(230, 13, C.WHITE, z);
    p.rect(210, 14, 3, 4, C.MOOSE3, z);
    p.rect(234, 14, 3, 4, C.MOOSE2, z);
    /* Palms sit on the skull. Tines rise off each palm. */
    p.rect(204, 11, 14, 2, C.WOOD2, z);
    p.rect(206, 10, 12, 2, C.WOODH, z);
    p.rect(206, 6, 2, 6, C.WOOD, z);
    p.rect(210, 4, 2, 8, C.WOODH, z);
    p.rect(214, 7, 2, 5, C.WOOD, z);
    p.rect(202, 8, 2, 4, C.WOOD2, z);
    p.rect(230, 11, 14, 2, C.WOOD2, z);
    p.rect(230, 10, 12, 2, C.WOODH, z);
    p.rect(232, 5, 2, 7, C.WOOD, z);
    p.rect(236, 3, 2, 9, C.WOODH, z);
    p.rect(240, 6, 2, 6, C.WOOD, z);
    p.rect(244, 8, 2, 4, C.WOOD2, z);
  }

  function stool(p, x, y, seat) {
    RD.oval(p, x, y, 7, 3, C.INK, 1);
    RD.oval(p, x, y, 6, 2, seat, 1);
    p.rect(x - 1, y + 2, 2, 12, C.KEG, 1);
    p.rect(x - 5, y + 13, 10, 2, C.KEG2, 1);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    p.rect(0, 0, 320, 200, C.WALL, 1);
    p.rect(0, 0, 320, 8, C.WALL2, 1);
    tiles(p, 112, 200);

    RD.drawText(p, "HALL", 8, 12, C.GOLD, 3, 1);
    RD.doorway(p, 6, 22, 34, 112, {
      frame: C.WOODH, slab: C.NIGHT, shade: C.NIGHT2, sill: C.WOODH, arch: true, knob: false
    });

    RD.doorway(p, 274, 34, 36, 112, {
      frame: C.DOOR2, slab: C.DOOR, shade: C.DOOR2, sill: C.WOODH, windows: true
    });

    p.rect(118, 14, 70, 28, C.WOOD2, 2);
    p.rect(121, 17, 64, 22, C.BLDG, 2);
    p.rect(128, 22, 28, 5, C.PINK, 2);
    p.rect(136, 30, 18, 4, C.GREEN, 2);

    mooseHead(p);

    var bp = RD.yPri(118);
    p.rect(78, 78, 150, 8, C.WOODH, bp);
    p.rect(74, 86, 158, 24, C.WOOD, bp);
    p.rect(82, 90, 16, 14, C.WOOD2, bp);
    p.rect(106, 90, 16, 14, C.WOOD2, bp);
    p.rect(130, 90, 16, 14, C.WOOD2, bp);
    p.rect(154, 90, 16, 14, C.WOOD2, bp);
    p.rect(178, 90, 16, 14, C.WOOD2, bp);
    p.rect(202, 90, 16, 14, C.WOOD2, bp);
    p.rect(74, 108, 158, 3, C.GOLD, bp);

    var bottles = [C.GREEN, C.NEONG, C.GOLD, C.DOOR, C.BLUE, C.TEAL, C.PINK, C.WHITE, C.GREEN, C.GOLD];
    for (var i = 0; i < bottles.length; i++) {
      p.rect(84 + i * 12, 64, 4, 12, bottles[i], 2);
      p.rect(85 + i * 12, 60, 2, 5, C.WALK, 2);
      p.plot(85 + i * 12, 66, C.WHITE, 2);
    }

    stool(p, 156, 118, C.BLUE);
    stool(p, 204, 118, C.TEAL);

    var jp = RD.yPri(188);
    p.rect(8, 124, 28, 62, C.WOOD2, jp);
    p.rect(11, 130, 22, 28, C.BLUE2, jp);
    p.rect(11, 160, 22, 12, C.PURP, jp);
    p.rect(14, 174, 16, 6, C.GOLD, jp);

    return p;
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 8, 136, 304, 60, 1);
    RD.walkRect(m, 8, 148, 30, 50, 0);
    RD.walkRect(m, 60, 150, 28, 16, 0);
    RD.walkRect(m, 90, 156, 26, 12, 0);
    return m;
  }

  RD.rooms.bar = {
    id: "bar",
    build: build,
    buildWalk: buildWalk,
    exits: [
      { x: 140, y: 188, w: 40, h: 12, to: "street", spawn: { x: 200, y: 158, dir: "s" } },
      { x: 6, y: 136, w: 30, h: 16, to: "hall", spawn: { x: 140, y: 164, dir: "e" } },
      { x: 278, y: 136, w: 34, h: 18, to: "back", spawn: { x: 120, y: 176, dir: "e" } }
    ],
    props: [
      { noun: "jukebox", x: 6, y: 108, w: 40, h: 78 },
      { noun: "bar", x: 60, y: 70, w: 184, h: 52 },
      { noun: "bottles", x: 74, y: 50, w: 140, h: 20 },
      { noun: "seats", x: 80, y: 120, w: 150, h: 30 },
      { noun: "moose", x: 190, y: 2, w: 68, h: 50 },
      { noun: "painting", x: 108, y: 8, w: 80, h: 36 },
      { noun: "door", x: 272, y: 32, w: 42, h: 82, exit: "back" },
      { noun: "hall", x: 4, y: 10, w: 40, h: 104, exit: "hall" },
      { noun: "bags", x: 76, y: 142, w: 34, h: 22 },
      { noun: "floor", x: 80, y: 160, w: 160, h: 30 }
    ],
    tv: null,
    juke: { x: 14, y: 120, w: 24, h: 28 },
    luggage: { x: 64, y: 150 }
  };
})();
