/* Green, cracked restroom. Wood door, sink, toilet, marker on the plaster. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function crack(p, x, y, n) {
    for (var i = 0; i < n; i++) p.plot(x + i, y + ((i * 3) % 5) - 2, C.INK, 2);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    p.rect(0, 0, 320, 130, C.GREEN2, 1);
    p.rect(0, 0, 320, 130, C.GREEN, 1);
    for (var y = 8; y < 120; y += 18) p.rect(0, y, 320, 1, C.GREEN2, 1);
    for (var x = 8; x < 320; x += 22) p.rect(x, 0, 1, 120, C.GREEN2, 1);
    crack(p, 40, 20, 30);
    crack(p, 200, 30, 40);
    crack(p, 150, 70, 24);

    RD.drawText(p, "OUT", 22, 16, C.GOLD, 3, 1);
    RD.doorway(p, 14, 28, 44, 124, {
      frame: C.WOODH, slab: C.WOOD, shade: C.WOOD2, sill: C.WOODH
    });

    p.rect(70, 78, 36, 16, C.WHITE, 2);
    p.rect(74, 70, 28, 12, C.WALK, 2);
    p.rect(78, 84, 20, 10, C.TEAL, 2);
    p.rect(82, 96, 12, 16, C.WHITE, 2);

    RD.drawText(p, "NO APE", 130, 16, C.NEONG, 3, 1);
    RD.drawText(p, "ASK LAWYER", 130, 28, C.GOLD, 3, 1);
    RD.drawText(p, "REPTILES", 130, 40, C.TEAL, 3, 1);
    RD.drawText(p, "LEFTY LIES", 130, 52, C.NEON, 3, 1);
    RD.drawText(p, "WASH UP", 130, 64, C.WHITE, 3, 1);

    p.rect(230, 28, 70, 36, C.WALK, 2);
    p.rect(234, 32, 62, 28, C.BLDG2, 2);
    RD.oval(p, 260, 46, 10, 8, C.GREEN, 2);
    p.rect(214, 66, 90, 28, C.WALK2, 2);
    p.rect(230, 62, 50, 12, C.WHITE, 2);
    p.rect(244, 66, 18, 6, C.TEAL, 2);
    p.rect(220, 94, 8, 20, C.GRAY, 2);
    p.rect(290, 94, 8, 20, C.GRAY, 2);

    p.rect(0, 124, 320, 76, C.WALK2, 1);
    for (var gx = 0; gx < 320; gx += 16) p.rect(gx, 124, 1, 76, C.GRAY, 1);
    for (var gy = 124; gy < 200; gy += 16) p.rect(0, gy, 320, 1, C.GRAY, 1);
    return p;
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 12, 140, 296, 54, 1);
    RD.walkRect(m, 214, 140, 90, 30, 0);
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
      { noun: "toilet", x: 70, y: 70, w: 40, h: 46, verb: "use" },
      { noun: "sink", x: 214, y: 60, w: 90, h: 60, verb: "use" },
      { noun: "mirror", x: 230, y: 28, w: 70, h: 36 },
      { noun: "graffiti", x: 128, y: 12, w: 90, h: 64 },
      { noun: "door", x: 12, y: 14, w: 50, h: 112, exit: "hall" }
    ]
  };
})();
