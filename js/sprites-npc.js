/* Cast at the same scale as Raoul: narrow bodies, small features, one-pixel ink.
   Faces are original. Nobody here is a film actor or a Sierra sprite. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  RD.drawBartender = function (frame) {
    var p = new RD.Pix(22, 48);
    RD.oval(p, 11, 8, 5, 6, C.SKIN, 1);
    p.rect(6, 3, 3, 6, C.HAIR, 1);
    p.rect(14, 3, 3, 6, C.HAIR, 1);
    RD.inkFace(p, 11, 9, frame, "frown");
    p.rect(7, 12, 8, 2, C.HAIR, 1);
    p.rect(6, 15, 10, 12, C.WHITE, 1);
    p.rect(6, 15, 2, 12, C.WALK, 1);
    p.rect(9, 15, 4, 3, C.DOOR, 1);
    p.rect(6, 27, 10, 8, C.VEST, 1);
    var gy = frame % 2 ? 18 : 22;
    p.rect(15, gy, 4, 5, C.WHITE, 1);
    p.rect(16, gy + 1, 2, 3, C.GOLD, 1);
    p.rect(7, 35, 3, 10, C.BLUE2, 1);
    p.rect(12, 35, 3, 10, C.BLUE2, 1);
    return RD.contour(p);
  };

  RD.drawGonzo = function (frame) {
    var p = new RD.Pix(26, 44);
    RD.oval(p, 13, 8, 6, 6, C.SKIN, 1);
    p.rect(8, 2, 10, 5, C.HAIR, 1);
    RD.inkFace(p, 13, 9, frame, "smirk");
    p.rect(8, 11, 10, 3, C.HAIR, 1);
    p.rect(7, 14, 14, 14, C.SHIRT, 1);
    p.rect(7, 14, 3, 14, C.SHIRT2, 1);
    p.rect(10, 16, 6, 8, C.SKIN, 1);
    p.rect(10, 20, 6, 4, C.SKIN2, 1);
    p.plot(11, 17, C.HAIR, 1);
    p.plot(13, 19, C.HAIR, 1);
    p.plot(15, 17, C.HAIR, 1);
    p.plot(12, 16, C.GOLD, 1);
    p.plot(14, 18, C.GOLD, 1);
    p.rect(8, 28, 4, 12, C.BLUE, 1);
    p.rect(15, 28, 4, 12, C.BLUE2, 1);
    p.rect(7, 38, 6, 2, C.INK, 1);
    p.rect(14, 38, 6, 2, C.INK, 1);
    return RD.contour(p);
  };

  RD.drawApe = function (frame, screech) {
    var p = new RD.Pix(24, 42);
    var brow = frame % 2;
    p.rect(2, 8, 3, 6, C.MOOSE, 1);
    p.rect(19, 8, 3, 6, C.MOOSE3, 1);
    RD.oval(p, 12, 12, 6, 7, C.MOOSE, 1);
    RD.oval(p, 12, 14, 4, 4, C.SKIN2, 1);
    p.rect(8, 16, 3, 3, C.MOOSE3, 1);
    p.rect(8, 10 + brow, 4, 1, C.MOOSE3, 1);
    p.rect(13, 10, 4, 1, C.INK, 1);
    p.rect(8, 11, 3, 3, C.WHITE, 1);
    p.rect(14, 11, 3, 3, C.WHITE, 1);
    p.plot(9, 12, C.INK, 1);
    p.plot(15, 12, C.INK, 1);
    p.plot(8, 11, C.SKIN0, 1);
    p.plot(14, 11, C.SKIN0, 1);
    p.plot(12, 14, C.SKIN0, 1);
    if (screech) p.rect(10, 16, 5, 3, C.INK, 1);
    else if (frame % 3 === 2) {
      p.plot(10, 16, C.INK, 1);
      p.rect(11, 17, 3, 1, C.INK, 1);
    } else p.rect(10, 17, 5, 1, C.INK, 1);
    p.rect(7, 20, 10, 10, C.MOOSE, 1);
    p.rect(7, 20, 3, 10, C.MOOSE3, 1);
    var hy = frame % 2 ? 22 : 24;
    p.rect(16, hy, 5, 3, C.TEAL, 1);
    p.rect(8, 30, 3, 8, C.MOOSE, 1);
    p.rect(13, 30, 3, 8, C.MOOSE3, 1);
    return RD.contour(p);
  };

  RD.drawWoman = function (frame) {
    var p = new RD.Pix(18, 50);
    RD.oval(p, 9, 6, 6, 5, C.FLOWER, 1);
    RD.oval(p, 9, 5, 3, 2, C.GOLD, 1);
    RD.oval(p, 9, 12, 4, 5, C.SKIN, 1);
    RD.inkFace(p, 9, 12, frame, "raised");
    p.plot(6, 13, C.GOLD, 1);
    p.plot(12, 13, C.GOLD, 1);
    p.rect(5, 18, 9, 14, C.PINK, 1);
    p.rect(5, 18, 2, 14, C.PINK2, 1);
    p.rect(6, 32, 7, 8, C.BLUE, 1);
    p.rect(6, 32, 2, 8, C.BLUE2, 1);
    p.rect(6, 40, 2, 8, C.SKIN, 1);
    p.rect(11, 40, 2, 8, C.SKIN2, 1);
    p.rect(5, 47, 4, 2, C.INK, 1);
    p.rect(10, 47, 4, 2, C.INK, 1);
    return RD.contour(p);
  };

  /* Seated: horizontal thighs, bent knees, shoes on the rung, stool under him. */
  RD.drawPink = function (frame) {
    var p = new RD.Pix(36, 50);
    p.rect(16, 34, 4, 12, C.KEG, 1);
    p.rect(8, 44, 20, 3, C.KEG2, 1);
    p.rect(6, 40, 24, 2, C.GRAY, 1);
    RD.oval(p, 18, 30, 12, 4, C.INK, 1);
    RD.oval(p, 18, 30, 11, 3, C.PINK, 1);
    p.rect(4, 26, 12, 5, C.BLUE2, 1);
    p.rect(20, 26, 12, 5, C.BLUE, 1);
    p.rect(2, 29, 6, 8, C.BLUE2, 1);
    p.rect(28, 29, 6, 8, C.BLUE, 1);
    p.rect(1, 36, 8, 3, C.INK, 1);
    p.rect(27, 36, 8, 3, C.INK, 1);
    p.rect(10, 16, 16, 12, C.PINK, 1);
    p.rect(10, 16, 4, 12, C.PINK2, 1);
    p.rect(22, 18, 4, 8, C.PINK2, 1);
    p.rect(15, 16, 6, 2, C.WHITE, 1);
    p.rect(17, 18, 2, 6, C.WHITE, 1);
    p.rect(6, 18, 5, 8, C.SKIN, 1);
    p.rect(25, 18, 5, 8, C.SKIN2, 1);
    RD.oval(p, 18, 10, 6, 6, C.SKIN, 1);
    p.rect(13, 3, 10, 4, C.HAIR, 1);
    p.rect(12, 5, 3, 6, C.HAIR, 1);
    p.rect(22, 5, 3, 6, C.HAIR, 1);
    RD.inkFace(p, 18, 10, frame, "squint");
    return RD.contour(p);
  };

  RD.drawBags = function () {
    var p = new RD.Pix(34, 16);
    p.rect(1, 4, 15, 11, C.BAG, 1);
    p.rect(1, 4, 15, 2, C.WOODH, 1);
    p.rect(1, 12, 15, 3, C.BAG2, 1);
    p.rect(1, 4, 2, 11, C.BAG2, 1);
    p.rect(6, 1, 4, 4, C.KEG2, 1);
    p.rect(3, 8, 11, 1, C.GOLD, 1);
    p.plot(8, 9, C.GOLD, 1);
    p.rect(18, 6, 14, 8, C.BAG2, 1);
    p.rect(18, 6, 14, 2, C.WOOD, 1);
    p.rect(18, 12, 14, 2, C.WOOD2, 1);
    p.rect(19, 4, 12, 2, C.WOODH, 1);
    p.rect(23, 3, 4, 2, C.KEG2, 1);
    p.plot(21, 8, C.WOODH, 1);
    p.plot(28, 8, C.WOODH, 1);
    return RD.contour(p);
  };

  RD.drawSuit = function (frame) {
    var p = new RD.Pix(16, 54);
    var squint = (frame | 0) % 4 === 1;
    RD.oval(p, 8, 7, 4, 5, C.SKIN, 1);
    p.plot(5, 9, C.SKIN3, 1);
    p.plot(10, 10, C.SKIN2, 1);
    p.plot(8, 8, C.SKIN0, 1);
    p.rect(5, 2, 7, 4, C.HAIR, 1);
    p.rect(4, 6, 2, 5, C.HAIR, 1);
    p.rect(11, 6, 2, 5, C.HAIR, 1);
    p.rect(5, squint ? 6 : 5, 3, 1, C.HAIR, 1);
    p.rect(9, 5, 3, 1, C.HAIR, 1);
    p.rect(5, 7, 7, squint ? 1 : 2, C.INK, 1);
    p.plot(6, 7, C.WHITE, 1);
    p.plot(10, 7, C.WHITE, 1);
    p.rect(6, 10, 2, 1, C.SKIN3, 1);
    p.plot(9, 9, C.DOOR, 1);
    p.rect(5, 13, 7, 16, C.GREEN, 1);
    p.rect(5, 13, 2, 16, C.GREEN2, 1);
    p.rect(7, 13, 2, 8, C.WHITE, 1);
    p.rect(12, 20, 3, 5, C.TEAL, 1);
    p.rect(5, 29, 2, 18, C.GREEN, 1);
    p.rect(9, 29, 2, 18, C.GREEN2, 1);
    p.rect(4, 46, 4, 2, C.INK, 1);
    p.rect(8, 46, 4, 2, C.INK, 1);
    return RD.contour(p);
  };

  RD.drawGuard = function (frame) {
    var p = new RD.Pix(36, 58);
    RD.oval(p, 18, 9, 7, 7, C.SKIN, 1);
    p.rect(12, 4, 12, 3, C.SKIN2, 1);
    RD.inkFace(p, 18, 10, frame, "frown");
    p.rect(13, 14, 10, 2, C.HAIR, 1);
    p.rect(8, 17, 20, 16, C.PURP, 1);
    p.rect(8, 17, 4, 16, C.NIGHT2, 1);
    p.rect(13, 19, 8, 8, C.TEAL, 1);
    p.rect(3, 19, 5, 8, C.SKIN2, 1);
    p.rect(28, 19, 5, 8, C.SKIN3, 1);
    p.rect(10, 33, 5, 16, C.BLUE2, 1);
    p.rect(20, 33, 5, 16, C.BLUE, 1);
    p.rect(8, 48, 8, 3, C.INK, 1);
    p.rect(18, 48, 8, 3, C.INK, 1);
    return RD.contour(p);
  };

  RD.drawLizard = function (kind, frame) {
    var brute = kind === "brute";
    var p = new RD.Pix(brute ? 28 : 18, brute ? 52 : 40);
    var bx = brute ? 8 : 4;
    var squint = (frame | 0) % 2 === 0;
    p.rect(bx, 8, brute ? 12 : 8, p.h - 18, C.GREEN, 1);
    p.rect(bx, 8, 2, p.h - 18, C.GREEN2, 1);
    RD.oval(p, bx + (brute ? 6 : 4), 8, brute ? 6 : 4, 5, C.GREEN, 1);
    p.rect(bx + 2, squint ? 5 : 4, 3, 1, C.GREEN2, 1);
    p.rect(bx + (brute ? 7 : 5), 4, 3, 1, C.GREEN2, 1);
    p.rect(bx + 3, 6, 2, squint ? 1 : 2, C.FLOWER, 1);
    p.plot(bx + 3, 6, C.WHITE, 1);
    p.plot(bx + 4, 7, C.INK, 1);
    p.rect(bx + (brute ? 8 : 5), 6, 2, squint ? 1 : 2, C.FLOWER, 1);
    p.plot(bx + (brute ? 9 : 6), 7, C.INK, 1);
    p.rect(bx + (brute ? 10 : 6), 11, 5, 1, C.DOOR, 1);
    p.plot(bx + 2, 10, C.GREEN2, 1);
    p.rect(bx, p.h - 12, 3, 10, C.GREEN2, 1);
    p.rect(bx + (brute ? 8 : 5), p.h - 12, 3, 10, C.GREEN, 1);
    p.rect(1, p.h - 16, bx, 2, C.GREEN, 1);
    return RD.contour(p);
  };
})();
