/* Behind the red door: green walls, yellow floor, red stairs, the guard. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function keg(p, x, y) {
    RD.oval(p, x + 10, y, 10, 4, C.KEG2, 2);
    p.rect(x, y, 20, 28, C.KEG, 2);
    p.rect(x, y + 8, 20, 2, C.KEG2, 2);
    p.rect(x, y + 18, 20, 2, C.KEG2, 2);
    RD.oval(p, x + 10, y + 28, 10, 4, C.KEG2, 2);
  }

  function build() {
    var p = new RD.Pix(RD.W, RD.H);
    p.rect(0, 0, 320, 110, C.GREEN, 1);
    p.rect(0, 0, 320, 8, C.GREEN2, 1);
    p.rect(0, 100, 320, 100, C.YEL, 1);
    for (var y = 100; y < 200; y += 10) p.rect(0, y, 320, 1, C.YEL2, 1);

    for (var i = 0; i < 7; i++) {
      var yy = 78 - i * 8;
      var inset = i * 8;
      p.rect(100 + inset, yy, 120 - inset * 2, 8, i % 2 ? C.DOOR : C.DOOR2, 2);
      p.rect(100 + inset, yy, 120 - inset * 2, 2, C.WOODH, 2);
    }
    p.rect(96, 22, 4, 60, C.GOLD, 2);
    p.rect(220, 22, 4, 60, C.GOLD, 2);
    RD.drawText(p, "UP", 148, 86, C.GOLD, 3, 1);

    keg(p, 52, 70);
    keg(p, 76, 78);
    keg(p, 64, 96);

    RD.drawText(p, "BAR", 10, 14, C.GOLD, 3, 1);
    RD.doorway(p, 6, 26, 36, 100, {
      frame: C.WOODH, slab: C.WOOD, shade: C.WOOD2, sill: C.WOODH
    });

    p.rect(120, 118, 80, 28, C.WOOD2, 2);
    p.rect(112, 140, 16, 10, C.WOOD, 2);
    p.rect(192, 140, 16, 10, C.WOOD, 2);
    return p;
  }

  function buildWalk() {
    var m = new Uint8Array(RD.W * RD.H);
    RD.walkRect(m, 16, 150, 288, 46, 1);
    return m;
  }

  RD.rooms.back = {
    id: "back",
    build: build,
    buildWalk: buildWalk,
    stairs: { x: 110, y: 120, w: 100, h: 30 },
    exits: [
      { x: 16, y: 156, w: 32, h: 18, to: "bar", spawn: { x: 200, y: 166, dir: "w" } }
    ],
    props: [
      { noun: "stairs", x: 100, y: 22, w: 124, h: 70, verb: "go" },
      { noun: "chair", x: 112, y: 118, w: 96, h: 36 },
      { noun: "keg", x: 50, y: 68, w: 56, h: 64 },
      { noun: "door", x: 4, y: 12, w: 42, h: 92, exit: "bar" }
    ]
  };
})();
