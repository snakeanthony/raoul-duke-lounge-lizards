/* Green restroom at Raoul's scale: stalls, urinal, sink, and floor that gave up. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function crack(p, x, y, n, col) {
    var ink = col == null ? C.INK : col;
    for (var i = 0; i < n; i++) p.plot(x + i, y + ((i * 3) % 5) - 2, ink, 2);
  }

  function tileCrack(p, x, y) {
    p.plot(x, y, C.GRAY, 1);
    p.plot(x + 1, y + 1, C.INK, 1);
    p.plot(x + 2, y, C.WALK2, 1);
    p.plot(x - 1, y + 2, C.GRAY, 1);
  }

  function crumpledTowel(p, x, y) {
    p.rect(x, y, 7, 3, C.WHITE, 2);
    p.rect(x + 1, y - 1, 4, 2, C.WALK, 2);
    p.plot(x + 6, y + 1, C.WALK2, 2);
    p.plot(x - 1, y + 2, C.WHITE, 2);
  }

  function partition(p, x, top, floorY) {
    var h = floorY - top;
    p.rect(x, top, 3, h, C.KEG2, 3);
    p.rect(x + 1, top, 1, h, C.KEG, 3);
    p.rect(x - 1, top, 5, 2, C.GRAY, 3);
  }

  function stallDoor(p, x, top, floorY, ajar) {
    var h = floorY - top - 4;
    var w = ajar ? 10 : 22;
    var dx = ajar ? x + 12 : x;
    p.rect(dx, top + 2, w, h, C.WOOD, 3);
    p.rect(dx, top + 2, 2, h, C.WOOD2, 3);
    p.rect(dx + w - 2, top + 2, 1, h, C.WOODH, 3);
    p.plot(dx + (ajar ? 2 : w - 4), top + ((h * 0.55) | 0), C.GOLD, 4);
    if (ajar) {
      p.rect(x, top + 2, 2, h, C.WOOD2, 3);
      p.rect(x + 2, floorY - 3, 10, 2, C.WOOD2, 2);
    }
  }

  function toilet(p, x, floorY) {
    /* Tank, bowl, seat, and base. About half Raoul's height. */
    p.rect(x + 2, floorY - 28, 12, 11, C.WHITE, 3);
    p.rect(x + 3, floorY - 27, 10, 9, C.WALK, 3);
    p.rect(x + 5, floorY - 24, 6, 2, C.TEAL, 3);
    p.rect(x + 12, floorY - 22, 2, 4, C.WALK2, 3);
    p.rect(x, floorY - 17, 16, 9, C.WHITE, 3);
    p.rect(x + 1, floorY - 16, 14, 6, C.TEAL, 3);
    p.rect(x + 2, floorY - 18, 12, 2, C.WALK, 3);
    p.rect(x + 3, floorY - 8, 10, 5, C.WHITE, 3);
    p.rect(x + 5, floorY - 3, 6, 3, C.WALK2, 3);
  }

  function toiletPaper(p, x, y) {
    p.rect(x, y, 2, 8, C.GRAY, 4);
    p.rect(x + 2, y + 1, 6, 6, C.WHITE, 4);
    p.rect(x + 3, y + 2, 4, 4, C.WALK, 4);
    p.plot(x + 7, y + 7, C.WHITE, 4);
  }

  function urinal(p, x, floorY) {
    p.rect(x, floorY - 30, 12, 4, C.KEG2, 3);
    p.rect(x + 1, floorY - 26, 10, 16, C.WHITE, 3);
    p.rect(x + 2, floorY - 24, 8, 12, C.WALK, 3);
    p.rect(x + 3, floorY - 12, 6, 4, C.TEAL, 3);
    p.rect(x + 4, floorY - 8, 4, 5, C.WALK2, 3);
    p.rect(x + 2, floorY - 3, 8, 2, C.GRAY, 3);
  }

  function sink(p, x, floorY) {
    p.rect(x, floorY - 22, 24, 5, C.WALK2, 3);
    p.rect(x + 1, floorY - 27, 22, 6, C.WHITE, 3);
    p.rect(x + 3, floorY - 25, 18, 3, C.TEAL, 3);
    p.rect(x + 10, floorY - 31, 3, 5, C.KEG, 3);
    p.rect(x + 8, floorY - 32, 7, 2, C.KEG2, 3);
    p.rect(x + 9, floorY - 17, 6, 14, C.WALK, 3);
    p.rect(x + 7, floorY - 3, 10, 3, C.GRAY, 3);
  }

  function dingyMirror(p, x, y) {
    p.rect(x, y, 22, 20, C.KEG2, 2);
    p.rect(x + 2, y + 2, 18, 16, C.BLDG2, 2);
    p.rect(x + 3, y + 3, 16, 14, C.BLDG, 2);
    p.rect(x + 4, y + 4, 6, 8, C.NIGHT2, 2);
    crack(p, x + 6, y + 6, 10, C.WALK2);
    p.plot(x + 14, y + 5, C.WHITE, 2);
    p.plot(x + 8, y + 12, C.INK, 2);
    p.rect(x + 5, y + 15, 12, 1, C.GRAY, 2);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    var floorY = 128;

    p.rect(0, 0, 320, floorY, C.GREEN, 1);
    p.rect(0, 0, 320, 10, C.GREEN2, 1);
    for (var y = 10; y < floorY; y += 14) p.rect(0, y, 320, 1, C.GREEN2, 1);
    for (var x = 6; x < 320; x += 16) p.rect(x, 10, 1, floorY - 10, C.GREEN2, 1);
    crack(p, 48, 22, 22);
    crack(p, 168, 36, 28);
    crack(p, 250, 18, 18);
    tileCrack(p, 96, 54);
    tileCrack(p, 210, 72);

    p.rect(140, 4, 44, 5, C.KEG2, 2);
    p.rect(146, 5, 32, 3, C.WHITE, 2);
    p.rect(158, 5, 8, 3, C.YEL, 2);

    RD.drawText(p, "OUT", 18, 14, C.GOLD, 3, 1);
    RD.doorway(p, 10, 24, 36, floorY, {
      frame: C.WOODH, slab: C.WOOD, shade: C.WOOD2, sill: C.WOODH
    });

    /* Small notes, scale 1 so they stay low-key. */
    RD.drawText(p, "FOR A GOOD TIME", 52, 16, C.INK, 2, 1);
    RD.drawText(p, "CALL 555-LIZD", 52, 26, C.INK, 2, 1);
    RD.drawText(p, "ASK LAWYER", 200, 16, C.GOLD, 2, 1);
    RD.drawText(p, "REPTILES", 200, 26, C.TEAL, 2, 1);
    RD.drawText(p, "DONT EAT THE", 200, 38, C.NEONG, 2, 1);
    RD.drawText(p, "URINAL CAKES", 200, 48, C.NEONG, 2, 1);

    var stallTop = 48;
    var stallFloor = floorY;
    /* Three stalls along the back wall. */
    partition(p, 58, stallTop, stallFloor);
    partition(p, 98, stallTop, stallFloor);
    partition(p, 138, stallTop, stallFloor);
    partition(p, 178, stallTop, stallFloor);
    p.rect(58, stallTop, 123, 3, C.KEG2, 3);

    stallDoor(p, 61, stallTop, stallFloor, false);
    stallDoor(p, 101, stallTop, stallFloor, true);
    stallDoor(p, 141, stallTop, stallFloor, false);

    toilet(p, 108, stallFloor);
    toiletPaper(p, 128, stallFloor - 36);

    urinal(p, 192, stallFloor);
    p.rect(190, stallFloor - 34, 16, 2, C.KEG, 2);

    dingyMirror(p, 262, 52);
    sink(p, 260, stallFloor);

    p.rect(0, floorY, 320, 200 - floorY, C.WALK2, 1);
    for (var gx = 0; gx < 320; gx += 14) p.rect(gx, floorY, 1, 200 - floorY, C.GRAY, 1);
    for (var gy = floorY; gy < 200; gy += 14) p.rect(0, gy, 320, 1, C.GRAY, 1);

    tileCrack(p, 84, 148);
    tileCrack(p, 86, 149);
    tileCrack(p, 150, 160);
    tileCrack(p, 220, 152);
    tileCrack(p, 268, 170);
    p.rect(110, 156, 18, 4, C.WOOD2, 1);
    p.rect(180, 172, 12, 3, C.GREEN2, 1);
    p.rect(70, 168, 10, 2, C.INK, 1);
    crumpledTowel(p, 96, 178);
    crumpledTowel(p, 158, 186);
    crumpledTowel(p, 236, 164);

    return p;
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 12, 140, 296, 54, 1);
    /* Stall and urinal bases — keep the player in front of the plumbing. */
    RD.walkRect(m, 58, 128, 148, 22, 0);
    /* Sink pedestal. */
    RD.walkRect(m, 258, 128, 36, 20, 0);
    return m;
  }

  RD.rooms.bath = {
    id: "bath",
    build: build,
    buildWalk: buildWalk,
    exits: [
      { x: 12, y: 140, w: 40, h: 20, to: "hall", spawn: { x: 190, y: 164, dir: "w" } }
    ],
    props: [
      { noun: "toilet", x: 104, y: 96, w: 28, h: 34, verb: "use" },
      { noun: "stall", x: 58, y: 48, w: 124, h: 82 },
      { noun: "urinal", x: 188, y: 94, w: 22, h: 36 },
      { noun: "sink", x: 258, y: 96, w: 30, h: 34, verb: "use" },
      { noun: "mirror", x: 260, y: 50, w: 26, h: 24 },
      { noun: "graffiti", x: 50, y: 12, w: 180, h: 48 },
      { noun: "towels", x: 90, y: 170, w: 160, h: 24 },
      { noun: "tpaper", x: 124, y: 88, w: 14, h: 16 },
      { noun: "door", x: 8, y: 14, w: 42, h: 116, exit: "hall" }
    ]
  };
})();
