/* Raul at VGA proportion: about a quarter of the screen, narrow, long legs. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;

  function hibiscus(p, x, y) {
    p.plot(x, y, C.NEON, 1);
    p.plot(x + 1, y, C.PINK, 1);
    p.plot(x + 2, y, C.NEON, 1);
    p.plot(x - 1, y + 1, C.PINK, 1);
    p.plot(x, y + 1, C.FLOWER, 1);
    p.plot(x + 1, y + 1, C.PINK, 1);
    p.plot(x + 2, y + 1, C.FLOWER, 1);
    p.plot(x + 3, y + 1, C.PINK, 1);
    p.plot(x, y + 2, C.PINK, 1);
    p.plot(x + 1, y + 2, C.NEON, 1);
    p.plot(x + 2, y + 2, C.PINK, 1);
    p.plot(x + 1, y + 3, C.LEAF, 1);
  }

  function legs(p, x, y, gait, frame) {
    var spread = gait === "stride" ? 5 : 3;
    var a = 0;
    var b = 0;
    if (gait === "walk" || gait === "stride") {
      var amp = gait === "stride" ? 3 : 2;
      if (frame % 4 === 1) { a = -amp; b = amp; }
      if (frame % 4 === 3) { a = amp; b = -amp; }
    }
    limb(p, x - spread, y + a);
    limb(p, x + spread, y + b);
  }

  /* Both shins: face/arm base (SKIN), with the face highlight and shadows. */
  function limb(p, x, y) {
    var row;
    for (row = 0; row < 8; row++) {
      var lit = row < 2 ? C.SKIN0 : (row < 7 ? C.SKIN : C.SKIN2);
      var shade = row < 3 ? C.SKIN : (row < 6 ? C.SKIN2 : C.SKIN3);
      p.plot(x, y + row, lit, 1);
      p.plot(x + 1, y + row, shade, 1);
    }
    p.rect(x, y + 8, 2, 3, C.WHITE, 1);
    p.rect(x - 1, y + 11, 4, 2, C.WHITE, 1);
    p.rect(x - 1, y + 13, 4, 1, C.GRAY, 1);
    p.plot(x, y + 11, C.INK, 1);
  }

  /* Teardrop lenses, a gold top bar, one highlight on each lens. */
  function shadesFront(p, left, y) {
    p.rect(left, y, 10, 1, C.WIRE, 1);
    p.plot(left + 4, y, C.GOLD, 1);
    p.plot(left + 5, y, C.GOLD, 1);
    p.plot(left, y + 1, C.WIRE, 1);
    p.plot(left + 1, y + 1, C.LENS, 1);
    p.plot(left + 2, y + 1, C.LENS, 1);
    p.plot(left + 3, y + 1, C.WIRE, 1);
    p.plot(left, y + 2, C.WIRE, 1);
    p.plot(left + 1, y + 2, C.LENS, 1);
    p.plot(left + 2, y + 2, C.LENS, 1);
    p.plot(left + 3, y + 2, C.WIRE, 1);
    p.plot(left + 1, y + 3, C.WIRE, 1);
    p.plot(left + 2, y + 3, C.LENS, 1);
    p.plot(left + 1, y + 1, C.WHITE, 1);
    p.plot(left + 4, y + 1, C.WIRE, 1);
    var r = left + 6;
    p.plot(r, y + 1, C.WIRE, 1);
    p.plot(r + 1, y + 1, C.LENS, 1);
    p.plot(r + 2, y + 1, C.LENS, 1);
    p.plot(r + 3, y + 1, C.WIRE, 1);
    p.plot(r, y + 2, C.WIRE, 1);
    p.plot(r + 1, y + 2, C.LENS, 1);
    p.plot(r + 2, y + 2, C.LENS, 1);
    p.plot(r + 3, y + 2, C.WIRE, 1);
    p.plot(r + 1, y + 3, C.WIRE, 1);
    p.plot(r + 2, y + 3, C.LENS, 1);
    p.plot(r + 1, y + 1, C.WHITE, 1);
  }

  function shadesSide(p, x, y) {
    p.rect(x, y, 6, 1, C.WIRE, 1);
    p.plot(x + 3, y, C.GOLD, 1);
    p.plot(x + 1, y + 1, C.WIRE, 1);
    p.plot(x + 2, y + 1, C.LENS, 1);
    p.plot(x + 3, y + 1, C.LENS, 1);
    p.plot(x + 4, y + 1, C.LENS, 1);
    p.plot(x + 5, y + 1, C.WIRE, 1);
    p.plot(x + 2, y + 2, C.WIRE, 1);
    p.plot(x + 3, y + 2, C.LENS, 1);
    p.plot(x + 4, y + 2, C.LENS, 1);
    p.plot(x + 5, y + 2, C.WIRE, 1);
    p.plot(x + 3, y + 3, C.WIRE, 1);
    p.plot(x + 4, y + 3, C.LENS, 1);
    p.plot(x + 4, y + 4, C.WIRE, 1);
    p.plot(x + 3, y + 1, C.WHITE, 1);
  }

  /* A wisp on a few beats, then nothing. Time-based so it happens while he stands. */
  function smoke(p, x, y) {
    var f = (Math.floor(Date.now() / 180)) % 10;
    if (f > 2) return;
    p.plot(x, y - 1, f === 2 ? C.WALK : C.GRAY, 1);
    if (f === 0) p.plot(x, y - 2, C.WHITE, 1);
    if (f === 1) {
      p.plot(x + 1, y - 2, C.WALK, 1);
      p.plot(x, y - 3, C.WHITE, 1);
    }
  }

  /* Straight out of the mouth. dir is +1 (right) or -1 (left). */
  function holder(p, x, y, dir) {
    var s = dir < 0 ? -1 : 1;
    var i;
    for (i = 0; i < 6; i++) p.plot(x + s * i, y, i < 2 ? C.GRAY : C.WHITE, 1);
    p.plot(x + s * 6, y, C.AWN, 1);
    p.plot(x + s * 7, y, C.YEL, 1);
    smoke(p, x + s * 7, y);
  }

  function openShirt(p, x, y, w, h) {
    p.rect(x, y, w, h, C.TEAL, 1);
    p.rect(x, y, 1, h, C.TEAL2, 1);
    p.rect(x + w - 1, y, 1, h, C.TEAL2, 1);
  }

  /* White undershirt in a widening opening, neck in the face palette. */
  function undershirt(p, x, y, w, h) {
    var mid = x + (w >> 1);
    var row;
    for (row = 0; row < h; row++) {
      var gap = row > 6 ? 3 : (row > 2 ? 2 : 1);
      var gx = mid - ((gap - 1) >> 1);
      var col;
      for (col = 0; col < gap; col++) {
        var shade = (col === gap - 1 && row % 4 === 3) ? C.WALK : C.WHITE;
        p.plot(gx + col, y + row, shade, 1);
      }
    }
    p.plot(mid - 1, y, C.SKIN, 1);
    p.plot(mid, y, C.SKIN0, 1);
    p.plot(mid + 1, y, C.SKIN, 1);
    p.plot(mid, y + 1, C.SKIN2, 1);
    p.plot(mid - 1, y + 1, C.SKIN, 1);
    p.plot(mid + 1, y + 1, C.SKIN3, 1);
  }

  /* Side view: the front edge hangs open over the undershirt. */
  function openShirtSide(p, x, y, w, h) {
    p.rect(x, y, w, h, C.TEAL, 1);
    p.rect(x, y, 2, h, C.TEAL2, 1);
    var front = x + w - 3;
    p.rect(front, y + 2, 3, h - 2, C.WHITE, 1);
    p.rect(front, y + 2, 1, h - 2, C.TEAL, 1);
    p.plot(front + 2, y + 5, C.WALK, 1);
    p.plot(front + 2, y + 9, C.WALK, 1);
    p.plot(front + 1, y, C.SKIN, 1);
    p.plot(front + 2, y, C.SKIN0, 1);
    p.plot(front + 1, y + 1, C.SKIN2, 1);
    p.plot(front + 2, y + 1, C.SKIN, 1);
  }

  function openShirtBack(p, x, y, w, h) {
    p.rect(x, y, w, h, C.TEAL, 1);
    p.rect(x + w - 2, y, 1, h, C.TEAL2, 1);
  }

  function shirtSlivers(p, x, y, w, h) {
    var row;
    for (row = 2; row < h; row++) {
      p.plot(x, y + row, C.WHITE, 1);
      p.plot(x + w - 1, y + row, row % 4 === 0 ? C.WALK : C.WHITE, 1);
    }
  }

  function holdCase(p, x, y) {
    p.rect(x, y, 8, 7, C.WOODH, 1);
    p.rect(x, y, 8, 1, C.WOOD, 1);
    p.rect(x, y, 1, 7, C.WOOD, 1);
    p.rect(x + 7, y, 1, 7, C.WOOD2, 1);
    p.plot(x + 2, y - 1, C.WOOD2, 1);
    p.plot(x + 3, y - 2, C.WOOD2, 1);
    p.plot(x + 4, y - 2, C.WOOD2, 1);
    p.plot(x + 5, y - 1, C.WOOD2, 1);
    p.plot(x + 3, y - 1, C.SKIN, 1);
    p.plot(x + 4, y - 1, C.SKIN2, 1);
    p.plot(x + 3, y + 3, C.GOLD, 1);
    p.plot(x + 4, y + 3, C.YEL, 1);
  }

  function shorts(p, x, y, w, h) {
    p.rect(x, y, w, h, C.KHAKI, 1);
    p.rect(x, y, 1, h, C.KHAKI2, 1);
    p.rect(x, y + h - 1, w, 1, C.KHAKI2, 1);
    p.plot(x + (w >> 1), y + 1, C.KHAKI2, 1);
    p.plot(x + (w >> 1), y + 2, C.KHAKI2, 1);
  }

  /* Brow, eyes, cheek, jaw. kind picks the idle: squint, frown, smirk, raised. */
  RD.inkFace = function (p, cx, cy, frame, kind) {
    var cycle = (frame | 0) % 4;
    var squint = (kind === "squint" && cycle === 1) || (kind === "frown" && cycle === 2);
    var raised = (kind === "raised" && cycle !== 0) || (kind === "smirk" && cycle === 2);
    var frown = kind === "frown" && cycle !== 1;
    var smirk = kind === "smirk" || (kind === "raised" && cycle === 3);
    p.plot(cx - 4, cy + 2, C.SKIN2, 1);
    p.plot(cx + 4, cy + 2, C.SKIN3, 1);
    p.plot(cx - 3, cy + 3, C.SKIN3, 1);
    p.plot(cx, cy, C.SKIN0, 1);
    p.plot(cx, cy + 1, C.SKIN2, 1);
    p.plot(cx - 2, cy + 5, C.SKIN3, 1);
    p.plot(cx, cy + 5, C.SKIN2, 1);
    p.plot(cx + 2, cy + 5, C.SKIN3, 1);
    var by = cy - 3;
    p.rect(cx - 4, by + (squint ? 1 : 0), 3, 1, C.HAIR, 1);
    p.rect(cx + 1, raised ? by - 1 : by + (squint ? 1 : 0), 3, 1, C.HAIR, 1);
    var eh = squint ? 1 : 2;
    var ey = squint ? cy : cy - 1;
    p.rect(cx - 4, ey, 2, eh, C.WHITE, 1);
    p.rect(cx + 2, ey, 2, eh, C.WHITE, 1);
    p.plot(cx - 3, ey, C.INK, 1);
    p.plot(cx + 3, ey, C.INK, 1);
    if (!squint) {
      p.plot(cx - 4, ey, C.WHITE, 1);
      p.plot(cx + 2, ey, C.WHITE, 1);
    }
    if (frown) {
      p.plot(cx - 3, cy + 2, C.SKIN3, 1);
      p.rect(cx - 2, cy + 3, 4, 1, C.SKIN3, 1);
      p.plot(cx + 2, cy + 2, C.SKIN3, 1);
    } else if (smirk) {
      p.rect(cx - 1, cy + 3, 3, 1, C.SKIN3, 1);
      p.plot(cx + 2, cy + 2, C.DOOR, 1);
    } else {
      p.rect(cx - 2, cy + 3, 4, 1, C.SKIN3, 1);
    }
  };

  function south(gait, frame, pose) {
    var p = new RD.Pix(32, 60);
    var squint = (frame | 0) % 4 === 1;
    RD.oval(p, 13, 8, 5, 6, C.SKIN, 1);
    p.plot(9, 10, C.SKIN2, 1);
    p.plot(17, 10, C.SKIN3, 1);
    p.plot(12, 13, C.SKIN3, 1);
    p.plot(14, 13, C.SKIN2, 1);
    p.plot(13, 9, C.SKIN0, 1);
    p.rect(8, 3, 3, 6, C.HAIR, 1);
    p.rect(16, 3, 3, 6, C.HAIR, 1);
    p.rect(9, squint ? 5 : 4, 4, 1, C.HAIR, 1);
    p.rect(14, 4, 4, 1, C.HAIR, 1);
    p.rect(9, 5, 9, 2, C.VISOR, 1);
    p.plot(9, 6, C.VISOR2, 1);
    p.plot(13, 6, C.VISOR2, 1);
    p.plot(17, 6, C.VISOR2, 1);
    shadesFront(p, 8, 8);
    holder(p, 15, 12, 1);
    openShirt(p, 8, 16, 11, 15);
    hibiscus(p, 9, 19);
    hibiscus(p, 15, 23);
    undershirt(p, 8, 16, 11, 15);
    p.rect(6, 17, 3, 4, C.TEAL, 1);
    p.rect(7, 21, 2, 4, C.SKIN, 1);
    holdCase(p, 0, 26);
    if (pose === "swat") {
      var f = frame % 3;
      var ay = f === 2 ? 5 : f === 1 ? 11 : 17;
      p.rect(18, 17, 3, 4, C.TEAL, 1);
      p.rect(19, ay, 2, 8, C.SKIN, 1);
      p.rect(20, ay, 4, 2, C.SKIN, 1);
    } else {
      var swing = 0;
      if (gait === "walk" || gait === "stride") {
        if (frame % 4 === 1) swing = -2;
        if (frame % 4 === 3) swing = 2;
      }
      p.rect(18, 17, 3, 4, C.TEAL, 1);
      p.rect(19, 21 + swing, 2, 8, C.SKIN, 1);
    }
    shorts(p, 8, 31, 11, 12);
    legs(p, 13, 39, gait, frame);
    return RD.contour(p);
  }

  function east(gait, frame, pose) {
    var p = new RD.Pix(40, 60);
    var lean = gait === "stride" ? 2 : 0;
    var o = 8 + lean;
    var squint = (frame | 0) % 4 === 1;
    RD.oval(p, 12 + o, 8, 5, 6, C.SKIN, 1);
    p.plot(9 + o, 10, C.SKIN3, 1);
    p.plot(14 + o, 13, C.SKIN2, 1);
    p.plot(12 + o, 9, C.SKIN0, 1);
    p.rect(8 + o, 3, 3, 7, C.HAIR, 1);
    p.rect(11 + o, squint ? 5 : 4, 5, 1, C.HAIR, 1);
    p.rect(11 + o, 5, 7, 2, C.VISOR, 1);
    p.plot(11 + o, 6, C.VISOR2, 1);
    p.plot(14 + o, 6, C.VISOR2, 1);
    shadesSide(p, 13 + o, 8);
    holder(p, 14 + o, 13, 1);
    openShirtSide(p, 8 + o, 16, 9, 15);
    hibiscus(p, 10 + o, 20);
    holdCase(p, 6 + lean, 26);
    p.rect(14 + lean, 18, 3, 5, C.TEAL, 1);
    p.rect(10 + lean, 23, 6, 2, C.SKIN, 1);
    if (pose === "swat") {
      var f = frame % 3;
      var ay = f === 2 ? 4 : f === 1 ? 10 : 16;
      p.rect(16 + o, 17, 3, 4, C.TEAL, 1);
      p.rect(17 + o, ay, 2, 8, C.SKIN, 1);
      p.rect(18 + o, ay, 5, 2, C.SKIN, 1);
    } else {
      var swing = 0;
      if (gait === "walk" || gait === "stride") {
        if (frame % 4 === 1) swing = -2;
        if (frame % 4 === 3) swing = 2;
      }
      p.rect(16 + o, 17, 3, 4, C.TEAL, 1);
      p.rect(17 + o, 21 + swing, 2, 8, C.SKIN, 1);
    }
    shorts(p, 8 + o, 31, 9, 12);
    legs(p, 12 + o, 39, gait, frame);
    return RD.contour(p);
  }

  function north(gait, frame, pose) {
    var p = new RD.Pix(36, 60);
    RD.oval(p, 13, 8, 5, 6, C.SKIN, 1);
    p.rect(8, 2, 11, 5, C.HAIR, 1);
    p.rect(9, 6, 9, 3, C.SKIN3, 1);
    p.rect(8, 2, 11, 8, C.HAIR, 1);
    p.rect(10, 3, 5, 2, C.SKIN2, 1);
    p.rect(9, 8, 9, 2, C.VISOR, 1);
    p.plot(9, 9, C.VISOR2, 1);
    p.plot(13, 9, C.VISOR2, 1);
    p.plot(17, 9, C.VISOR2, 1);
    p.plot(7, 10, C.WIRE, 1);
    p.plot(7, 11, C.WIRE, 1);
    p.plot(8, 10, C.LENS, 1);
    p.plot(8, 11, C.LENS, 1);
    p.plot(8, 10, C.WHITE, 1);
    p.plot(17, 10, C.WIRE, 1);
    p.plot(17, 11, C.WIRE, 1);
    p.plot(16, 10, C.LENS, 1);
    p.plot(16, 11, C.LENS, 1);
    p.plot(16, 10, C.WHITE, 1);
    openShirtBack(p, 8, 16, 11, 15);
    hibiscus(p, 10, 20);
    hibiscus(p, 13, 24);
    shirtSlivers(p, 8, 16, 11, 15);
    p.rect(18, 17, 3, 4, C.TEAL, 1);
    p.rect(20, 21, 2, 4, C.SKIN, 1);
    holdCase(p, 22, 26);
    if (pose === "swat") {
      var f = frame % 3;
      var ay = f === 2 ? 5 : f === 1 ? 11 : 17;
      p.rect(5, 17, 3, 4, C.TEAL, 1);
      p.rect(4, ay, 2, 8, C.SKIN, 1);
      p.rect(1, ay, 4, 2, C.SKIN, 1);
    } else {
      var swing = 0;
      if (gait === "walk" || gait === "stride") {
        if (frame % 4 === 1) swing = -2;
        if (frame % 4 === 3) swing = 2;
      }
      p.rect(5, 17, 3, 4, C.TEAL, 1);
      p.rect(5, 21 + swing, 2, 8, C.SKIN, 1);
    }
    holder(p, 16, 12, 1);
    shorts(p, 8, 31, 11, 12);
    legs(p, 13, 39, gait, frame);
    return RD.contour(p);
  }

  RD.drawRaul = function (dir, pose, frame, gait) {
    var g = gait || "stand";
    var pix = dir === "n" ? north(g, frame, pose) : (dir === "e" || dir === "w") ? east(g, frame, pose) : south(g, frame, pose);
    if (dir === "w") pix = pix.mirror();
    if (pose === "peer") pix = RD.lean(pix, dir);
    if (pose === "hic") pix = RD.squash(pix, 0.82);
    return pix;
  };

  RD.drawBat = function (frame) {
    var up = frame % 2 === 0;
    var p = new RD.Pix(11, 7);
    p.rect(4, 2, 3, 2, C.INK, 1);
    p.plot(up ? 1 : 0, up ? 1 : 4, C.GRAY, 1);
    p.plot(up ? 2 : 1, up ? 2 : 3, C.INK, 1);
    p.plot(up ? 8 : 9, up ? 2 : 3, C.INK, 1);
    p.plot(up ? 9 : 10, up ? 1 : 4, C.GRAY, 1);
    return p;
  };
})();
