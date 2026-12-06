/* Game loop, walking, messages, title and end screens. */
(function () {
  var RD = window.RD = window.RD || {};
  var C = RD.C;
  var ctx = null;
  var frame = null;
  var img = null;
  var last = 0;

  RD.mode = "title";
  RD.queue = [];
  RD.current = null;
  RD.echo = null;
  RD.bats = [];
  RD.floatText = null;
  RD.flash = 0;
  RD.exitLock = 0;
  RD.keys = { up: false, down: false, left: false, right: false };
  RD.player = {
    x: 86, y: 150, dir: "s", frame: 0, anim: 0,
    path: null, then: null, moving: false, climbing: false,
    poseLock: null, poseUntil: 0, swatUntil: 0, strideUntil: 0,
    nextQuirk: 0, stuck: 0
  };

  RD.refreshScore = function () {
    var s = RD.state ? RD.state.score : 0;
    var el = document.getElementById("score");
    if (el) el.textContent = "Score: " + s + " of 222";
    var btn = document.getElementById("mute");
    if (btn && RD.audio) btn.textContent = RD.audio.isMuted() ? "SOUND: OFF" : "SOUND: ON";
  };

  RD.award = function (id, pts) {
    if (!RD.state || RD.state.scored[id]) return;
    RD.state.scored[id] = pts;
    RD.state.score += pts;
    RD.refreshScore();
  };

  function isSpeech(m) {
    return !!(m && (m.kind === "raul" || m.kind === "gonzo" || m.kind === "npc" || m.kind === "hic"));
  }

  function fillBox(box, m, includeText) {
    while (box.firstChild) box.removeChild(box.firstChild);
    if (m.command) {
      var c = document.createElement("div");
      c.className = "cmd";
      c.textContent = "> " + m.command;
      box.appendChild(c);
    }
    if (includeText) {
      if (m.speaker) {
        var s = document.createElement("div");
        s.className = "spk " + m.kind;
        s.textContent = m.speaker + ":";
        box.appendChild(s);
      }
      var t = document.createElement("div");
      t.className = "body " + m.kind;
      t.textContent = m.text;
      box.appendChild(t);
    }
    if (m.modal !== false) {
      var more = document.createElement("div");
      more.className = "more";
      more.textContent = "[ENTER]";
      box.appendChild(more);
    }
  }

  RD.renderMsg = function () {
    var box = document.getElementById("msg");
    var bubble = document.getElementById("bubble");
    var bubbleText = document.getElementById("bubble-text");
    if (!box) return;
    var m = RD.current;
    if (!m) {
      box.hidden = true;
      box.textContent = "";
      if (bubble) bubble.hidden = true;
      return;
    }
    if (isSpeech(m) && bubble && bubbleText) {
      bubble.hidden = false;
      bubble.className = m.kind || "npc";
      bubbleText.textContent = m.text;
      if (m.command) {
        box.hidden = false;
        fillBox(box, m, false);
      } else {
        box.hidden = true;
      }
      return;
    }
    if (bubble) bubble.hidden = true;
    box.hidden = false;
    fillBox(box, m, true);
  };

  function speakerBody() {
    var m = RD.current;
    if (!isSpeech(m) || !RD.state) return null;
    if (m.kind === "raul" || m.kind === "hic") return RD.player;
    var who = {
      "Dr. Gonzo": "gonzo",
      "Lefty": "bartender",
      "Woman": "woman",
      "Man in the green suit": "suit",
      "Guard": "guard"
    }[m.speaker];
    var actor = who && RD.actors[who];
    if (!actor || actor.room !== RD.state.room) return RD.player;
    return actor;
  }

  function speechKey(m) {
    if (!m) return "";
    return (m.kind || "") + "\n" + (m.speaker || "") + "\n" + m.text;
  }

  /* Freeze the talker on the frame where the line starts, and keep the
     bubble pinned to that spot until the line goes away. */
  function syncSpeechHold(now) {
    if (!isSpeech(RD.current)) {
      RD._speakHold = null;
      RD._bubblePin = null;
      return;
    }
    var key = speechKey(RD.current);
    if (RD._speakHold && RD._speakHold.key === key) return;
    var who = speakerBody();
    var id = !who ? null : (who === RD.player ? "player" : who.id);
    RD._speakHold = { id: id, key: key, now: now };
    RD._bubblePin = null;
  }

  RD.placeBubble = function () {
    var bubble = document.getElementById("bubble");
    if (!bubble || bubble.hidden) {
      RD._bubblePin = null;
      return;
    }
    var who = speakerBody();
    var canvas = document.getElementById("screen");
    var stage = document.getElementById("stage");
    if (!who || !who.box || !canvas || !stage) return;
    var key = speechKey(RD.current);
    if (!RD._bubblePin || RD._bubblePin.key !== key) {
      RD._bubblePin = {
        key: key,
        gx: who.box.x + who.box.w / 2,
        gy: who.box.y,
        locked: false,
        bw: -1,
        bh: -1,
        stable: 0
      };
    }
    if (RD._bubblePin.locked) return;
    var crect = canvas.getBoundingClientRect();
    var srect = stage.getBoundingClientRect();
    var sx = crect.width / RD.W;
    var sy = crect.height / RD.H;
    var headX = RD._bubblePin.gx * sx + (crect.left - srect.left);
    var headY = RD._bubblePin.gy * sy + (crect.top - srect.top);
    var bw = bubble.offsetWidth;
    var bh = bubble.offsetHeight;
    if (bw < 8 || bh < 8) return;
    var margin = 8;
    var x = headX - Math.min(36, bw * 0.25);
    var y = headY - bh - 16;
    if (x < margin) x = margin;
    if (x + bw > srect.width - margin) x = Math.max(margin, srect.width - margin - bw);
    if (y < margin) y = margin;
    if (y + bh > srect.height - margin) y = Math.max(margin, srect.height - margin - bh);
    bubble.style.left = Math.round(x) + "px";
    bubble.style.top = Math.round(y) + "px";
    var tail = bubble.querySelector(".tail");
    if (tail) {
      var tip = Math.max(18, Math.min(bw - 24, headX - x));
      tail.style.left = Math.round(tip) + "px";
    }
    if (bw === RD._bubblePin.bw && bh === RD._bubblePin.bh) RD._bubblePin.stable += 1;
    else RD._bubblePin.stable = 0;
    RD._bubblePin.bw = bw;
    RD._bubblePin.bh = bh;
    if (RD._bubblePin.stable >= 2) RD._bubblePin.locked = true;
  };

  RD.advance = function () {
    clearTimeout(RD._flavorT);
    RD._flavorT = null;
    if (RD.current && RD.current.onclose) RD.current.onclose();
    RD.current = RD.queue.shift() || null;
    if (RD.current && RD.current.onshow) RD.current.onshow();
    RD.renderMsg();
  };

  RD.say = function (text, opt) {
    opt = opt || {};
    var msg = {
      text: text,
      speaker: opt.speaker || null,
      kind: opt.kind || "narr",
      modal: opt.modal !== false,
      onshow: opt.onshow || null,
      onclose: opt.onclose || null,
      command: null
    };
    if (RD.echo) { msg.command = RD.echo; RD.echo = null; }
    RD.queue.push(msg);
    if (!RD.current) RD.advance();
  };

  function readHold(text) {
    var words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    /* About 140 words a minute, plus a beat so the first line is not already gone. */
    return Math.max(8000, Math.min(22000, words * 430 + 2200));
  }

  RD.flavor = function (text) {
    if (RD.current || RD.queue.length) return;
    RD.say(text, { modal: false, kind: "narr" });
    clearTimeout(RD._flavorT);
    RD._flavorT = setTimeout(function () {
      if (RD.current && RD.current.modal === false) RD.advance();
    }, readHold(text));
  };

  RD.canWalk = function (x, y) {
    if (!RD.state) return false;
    var room = RD.rooms[RD.state.room];
    if (!room || !room.walk) return false;
    function ok(px, py) {
      px = px | 0;
      py = py | 0;
      if (px < 1 || py < 1 || px >= RD.W - 1 || py >= RD.H - 1) return false;
      if (room.walk[py * RD.W + px] !== 1) return false;
      if (RD.state.room === "back" && !RD.state.guardPassed) {
        if (py < 148 && px > 100 && px < 240) return false;
      }
      return true;
    }
    return ok(x, y) && ok(x - 2, y) && ok(x + 2, y);
  };

  RD.astar = function (x0, y0, x1, y1) {
    var S = 4;
    var COLS = (RD.W / S) | 0;
    var ROWS = (RD.H / S) | 0;
    function nearest(px, py) {
      var cx = Math.round(px / S);
      var cy = Math.round(py / S);
      if (RD.canWalk(cx * S + 2, cy * S + 2)) return [cx, cy];
      for (var r = 1; r <= 14; r++) {
        for (var dy = -r; dy <= r; dy++) {
          for (var dx = -r; dx <= r; dx++) {
            var x = cx + dx;
            var y = cy + dy;
            if (RD.canWalk(x * S + 2, y * S + 2)) return [x, y];
          }
        }
      }
      return null;
    }
    var s = nearest(x0, y0);
    var g = nearest(x1, y1);
    if (!s || !g) return null;
    function key(x, y) { return y * COLS + x; }
    var open = [s];
    var gscore = new Float32Array(COLS * ROWS);
    for (var i = 0; i < gscore.length; i++) gscore[i] = 1e9;
    gscore[key(s[0], s[1])] = 0;
    var prev = new Int32Array(COLS * ROWS);
    prev.fill(-1);
    var closed = new Uint8Array(COLS * ROWS);
    function h(x, y) { return Math.abs(x - g[0]) + Math.abs(y - g[1]); }
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (open.length) {
      var bi = 0;
      var best = 1e9;
      for (var oi = 0; oi < open.length; oi++) {
        var f = gscore[key(open[oi][0], open[oi][1])] + h(open[oi][0], open[oi][1]);
        if (f < best) { best = f; bi = oi; }
      }
      var cur = open.splice(bi, 1)[0];
      var ck = key(cur[0], cur[1]);
      if (closed[ck]) continue;
      closed[ck] = 1;
      if (cur[0] === g[0] && cur[1] === g[1]) {
        var pts = [];
        var k = ck;
        var guard = 0;
        while (k !== -1 && guard++ < 2000) {
          var x = k % COLS;
          var y = (k / COLS) | 0;
          pts.push({ x: x * S + 2, y: y * S + 2 });
          k = prev[k];
        }
        pts.reverse();
        return pts;
      }
      for (var d = 0; d < dirs.length; d++) {
        var nx = cur[0] + dirs[d][0];
        var ny = cur[1] + dirs[d][1];
        if (!RD.canWalk(nx * S + 2, ny * S + 2) || closed[key(nx, ny)]) continue;
        var nk = key(nx, ny);
        var ng = gscore[ck] + 1;
        if (ng < gscore[nk]) {
          gscore[nk] = ng;
          prev[nk] = ck;
          open.push([nx, ny]);
        }
      }
    }
    return null;
  };

  function tryMove(dx, dy) {
    var p = RD.player;
    var nx = p.x + dx;
    var ny = p.y + dy;
    if (RD.canWalk(nx, ny)) { p.x = nx; p.y = ny; return Math.abs(dx) + Math.abs(dy); }
    if (RD.canWalk(nx, p.y)) { p.x = nx; return Math.abs(dx); }
    if (RD.canWalk(p.x, ny)) { p.y = ny; return Math.abs(dy); }
    return 0;
  }

  function face(dx, dy) {
    var p = RD.player;
    if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return;
    if (Math.abs(dx) > Math.abs(dy)) p.dir = dx > 0 ? "e" : "w";
    else p.dir = dy > 0 ? "s" : "n";
  }

  RD.walkTo = function (x, y, thenFn) {
    var path = RD.astar(RD.player.x, RD.player.y, x, y);
    if (!path) {
      if (thenFn) thenFn();
      return;
    }
    RD.player.path = path;
    RD.player.then = thenFn || null;
    RD.player.stuck = 0;
  };

  RD.walkNear = function (actor, thenFn) {
    RD.walkTo(actor.x, Math.min(RD.H - 6, actor.y + 6), thenFn || null);
  };

  RD.walkToExit = function (to) {
    var room = RD.rooms[RD.state.room];
    var ex = null;
    for (var i = 0; i < room.exits.length; i++) if (room.exits[i].to === to) ex = room.exits[i];
    if (!ex) { RD.say(RD.lines.noGo, { kind: "narr" }); return; }
    RD.walkTo((ex.x + ex.w / 2) | 0, (ex.y + ex.h / 2) | 0, null);
  };

  RD.enter = function (to, spawn) {
    RD.exitLock = performance.now() + 600;
    RD.exitArmed = false;
    RD.flash = 2;
    RD.state.room = to;
    RD.player.x = spawn.x;
    RD.player.y = spawn.y;
    RD.player.dir = spawn.dir || "s";
    RD.player.path = null;
    RD.player.then = null;
    RD.player._drive = null;
    RD.player.moving = false;
    RD.player.climbing = false;
    RD.audio.door();
    if (RD.audio.setArea) RD.audio.setArea(to);
    var first = !RD.state.seen[to];
    RD.state.seen[to] = true;
    RD.describeRoom(first);
  };

  RD.nearestActor = function (maxDist) {
    var best = null;
    var bd = maxDist;
    Object.keys(RD.actors).forEach(function (id) {
      var a = RD.actors[id];
      if (!RD.state || a.room !== RD.state.room) return;
      var d = Math.hypot(a.x - RD.player.x, a.y - RD.player.y);
      if (d < bd) { bd = d; best = a; }
    });
    return best;
  };

  function spawnBats() {
    for (var i = 0; i < 3; i++) {
      RD.bats.push({
        x: RD.player.x + (Math.random() * 10 - 2),
        y: RD.player.y - 28,
        vx: (Math.random() < 0.5 ? -1 : 1) * (16 + Math.random() * 28),
        vy: -18 - Math.random() * 26,
        life: 0.7 + Math.random() * 0.4,
        frame: i
      });
    }
  }

  function quirks(now) {
    var p = RD.player;
    if (p.climbing || p.poseLock === "hic") return;
    if (RD.current && RD.current.modal !== false) return;
    if (p.poseLock === "peer" && now < p.poseUntil) return;
    if (!p.nextQuirk) p.nextQuirk = now + 22000;
    if (now < p.nextQuirk) return;
    p.nextQuirk = now + 25000 + Math.random() * 20000;
    var r = Math.random();
    var stride = p.moving && r < 0.42;
    var swat = stride ? false : (p.moving ? r < 0.72 : r < 0.4);
    if (stride) {
      p.strideUntil = now + 1600;
      if (Math.random() < 0.45) RD.flavor(RD.pick(RD.lines.stride, "stride"));
    } else if (swat) {
      p.swatUntil = now + 780;
      spawnBats();
      RD.audio.swat();
      if (Math.random() < 0.5) RD.flavor(RD.pick(RD.lines.swat, "swat"));
    } else {
      p.poseLock = "peer";
      p.poseUntil = now + 1200;
      p.path = null;
      var near = RD.nearestActor(110);
      if (near) {
        near.lizardUntil = now + 900;
        if (near.id === "ape") RD.peerApeLine();
        else if (Math.random() < 0.65) RD.flavor(RD.pick(RD.lines.peer, "peer"));
      } else if (Math.random() < 0.5) {
        RD.flavor(RD.pick(RD.lines.peerEmpty, "peere"));
      }
    }
  }

  function ambient(now) {
    if (!RD.state) return;
    if (!RD.nextHalluc) RD.nextHalluc = now + 45000;
    var p = RD.player;
    var busy = p.moving || p.climbing || (RD.current && RD.current.modal !== false);
    if (busy || now < RD.nextHalluc) return;
    RD.nextHalluc = now + 45000 + Math.random() * 45000;
    var list = [];
    Object.keys(RD.actors).forEach(function (id) {
      if (RD.actors[id].room === RD.state.room) list.push(RD.actors[id]);
    });
    if (list.length && Math.random() < 0.5) {
      var pick = list[(Math.random() * list.length) | 0];
      if (!(RD._speakHold && RD._speakHold.id === pick.id)) pick.lizardUntil = now + 700;
    }
    var pool = RD.state.room === "hall" && RD.lines.ambientHall ? RD.lines.ambientHall
      : RD.state.room === "bath" && RD.lines.ambientBath ? RD.lines.ambientBath
      : RD.lines.ambient;
    if (pool) RD.flavor(RD.pick(pool, "ambient-" + RD.state.room));
  }

  function inExit(p, ex) {
    return p.x >= ex.x && p.x < ex.x + ex.w && p.y >= ex.y && p.y < ex.y + ex.h;
  }

  function checkExits() {
    if (RD.player.climbing) return;
    var room = RD.rooms[RD.state.room];
    if (!room || !room.exits) return;
    var p = RD.player;
    var now = performance.now();
    var hit = null;
    for (var i = 0; i < room.exits.length; i++) {
      if (inExit(p, room.exits[i])) { hit = room.exits[i]; break; }
    }
    if (!hit) {
      RD.exitArmed = true;
      return;
    }
    if (!RD.exitArmed) {
      var intent = (p.path && p.path.length) || p.moving || p._drive;
      if (!(now >= (RD.exitLock || 0) && intent)) return;
    }
    RD.enter(hit.to, hit.spawn);
  }

  function stepRaoul(dt, now) {
    var p = RD.player;
    var moving = !!p._drive;
    var side = p.dir === "e" || p.dir === "w";
    var want = "idle";
    if (moving) {
      want = "shuffle";
      p.raoulSwat = false;
    } else if (p.raoulSwat) {
      want = "swat";
    } else {
      if (!p.nextSwat) p.nextSwat = now + 8000 + Math.random() * 12000;
      if (now >= p.nextSwat) {
        p.raoulSwat = true;
        want = "swat";
        p.nextSwat = now + 8000 + Math.random() * 12000;
        spawnBats();
      }
    }
    var fresh = p.raoulKind !== want;
    if (fresh) {
      p.raoulKind = want;
      p.raoulFrame = 0;
      p.raoulAcc = 0;
    }
    var key = want === "shuffle" ? (side ? "side" : "fb") : want;
    var times = RD.raoul2.timing[key];
    var steps = want === "shuffle" ? (side ? RD.raoul2.stepSide : RD.raoul2.stepFB) : null;
    function apply() {
      if (!steps || !p._drive) return;
      var world = steps[p.raoulFrame] / RD.PX;
      if (!(world > 0)) return;
      var moved = tryMove(p._drive.x * world, p._drive.y * world);
      if (!(moved > 0.01) && (!p._bumpUntil || now >= p._bumpUntil)) {
        p._bumpUntil = now + 6000;
        if (RD.lines && RD.lines.bump) RD.flavor(RD.pick(RD.lines.bump, "bump"));
      }
      if (!p.path || !p.path.length) return;
      if (moved > 0.01) p.stuck = 0;
      else {
        p.stuck = (p.stuck || 0) + 1;
        if (p.stuck > 8) { p.path.shift(); p.stuck = 0; }
      }
    }
    if (fresh) apply();
    p.raoulAcc = (p.raoulAcc || 0) + dt * 1000;
    var guard = 0;
    while (times && p.raoulAcc >= times[p.raoulFrame] && guard++ < 8) {
      p.raoulAcc -= times[p.raoulFrame];
      p.raoulFrame++;
      if (p.raoulFrame >= times.length) {
        p.raoulFrame = 0;
        if (want === "swat") {
          p.raoulSwat = false;
          p.raoulKind = "idle";
          p.raoulAcc = 0;
          break;
        }
      }
      apply();
    }
  }

  function update(dt, now) {
    var p = RD.player;
    p._drive = null;
    syncSpeechHold(now);
    var modal = RD.current && RD.current.modal !== false;
    if ((p.poseLock === "peer" || p.poseLock === "hic") && now >= p.poseUntil) p.poseLock = null;
    var peer = p.poseLock === "peer" && now < p.poseUntil;
    p.moving = false;

    if (p.climbing) {
      p.dir = "n";
      p.moving = true;
      p.y -= 26 * dt;
      if (p.y < 108) p.y = 108;
    } else if (!modal && !peer) {
      var dx = 0;
      var dy = 0;
      if (RD.keys.left) dx -= 1;
      if (RD.keys.right) dx += 1;
      if (RD.keys.up) dy -= 1;
      if (RD.keys.down) dy += 1;
      if (dx || dy) {
        p.path = null;
        p.then = null;
        var len = Math.sqrt(dx * dx + dy * dy);
        face(dx, dy);
        if (RD.raoul2) {
          p._drive = { x: dx / len, y: dy / len };
          p.moving = true;
        } else {
          var sp = now < p.strideUntil ? 44 : 26;
          var mx = (dx / len) * sp * dt;
          var my = (dy / len) * sp * dt;
          if (tryMove(mx, my) > 0) {
            p.moving = true;
            face(mx, my);
          } else if (RD.state.room === "back" && !RD.state.guardPassed && dy < 0 && p.y < 165 && p.x > 100 && p.x < 240) {
            RD.stairsBlocked();
          }
        }
      } else if (p.path && p.path.length) {
        var pt = p.path[0];
        var vx = pt.x - p.x;
        var vy = pt.y - p.y;
        var dist = Math.sqrt(vx * vx + vy * vy);
        if (dist < 2.2) {
          p.path.shift();
          p.stuck = 0;
          if (!p.path.length) {
            var fn = p.then;
            p.path = null;
            p.then = null;
            if (fn) fn();
          }
        } else {
          face(vx, vy);
          if (RD.raoul2) {
            p._drive = { x: vx / dist, y: vy / dist };
            p.moving = true;
          } else {
            var spd = now < p.strideUntil ? 44 : 26;
            var step = Math.min(spd * dt, dist);
            var moved = tryMove((vx / dist) * step, (vy / dist) * step);
            if (moved > 0.05) {
              p.moving = true;
              p.stuck = 0;
              face(vx, vy);
            } else {
              p.stuck = (p.stuck || 0) + 1;
              if (p.stuck > 12) {
                p.path.shift();
                p.stuck = 0;
              }
            }
          }
        }
      }
      if (RD.state.room === "back" && RD.state.guardPassed && p.y < 146 && p.x > 110 && p.x < 230) {
        RD.startClimb();
      }
      checkExits();
    }

    if (RD.raoul2 && !p.climbing) stepRaoul(dt, now);
    var playerTalking = RD._speakHold && RD._speakHold.id === "player";
    if (!playerTalking && (p.moving || p.poseLock === "swat" || now < p.swatUntil)) {
      p.anim += dt;
      if (p.anim > 0.12) { p.frame++; p.anim = 0; }
    }
    for (var i = RD.bats.length - 1; i >= 0; i--) {
      var b = RD.bats[i];
      b.life -= dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 12 * dt;
      b.frame++;
      if (b.life <= 0) RD.bats.splice(i, 1);
    }
    quirks(now);
    ambient(now);
    stepPatrols(dt, now);
  }

  function stepPatrols(dt, now) {
    Object.keys(RD.actors).forEach(function (id) {
      var a = RD.actors[id];
      if (RD._speakHold && RD._speakHold.id === a.id) {
        a.moving = false;
        return;
      }
      if (!a.patrol || !a.patrol.length) return;
      if (a.pauseUntil && now < a.pauseUntil) {
        a.moving = false;
        return;
      }
      var goal = a.patrol[a.patrolI || 0];
      var dx = goal.x - a.x;
      var dy = goal.y - a.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2) {
        a.patrolI = ((a.patrolI || 0) + 1) % a.patrol.length;
        a.pauseUntil = now + (a.pause || 700);
        a.moving = false;
        return;
      }
      var step = Math.min((a.speed || 18) * dt, dist);
      a.x += (dx / dist) * step;
      a.y += (dy / dist) * step;
      a.moving = true;
      a.frame = (a.frame || 0) + dt * 6;
      if (Math.abs(dx) > Math.abs(dy)) a.dir = dx > 0 ? "e" : "w";
      else a.dir = dy > 0 ? "s" : "n";
    });
  }

  function poseOf(now) {
    var p = RD.player;
    var gait = "stand";
    if (p.moving) gait = now < p.strideUntil ? "stride" : "walk";
    var pose = "idle";
    if (p.poseLock === "hic") pose = "hic";
    else if (p.poseLock === "peer" && now < p.poseUntil) pose = "peer";
    else if (now < p.swatUntil) pose = "swat";
    else if (gait === "stride") pose = "stride";
    else if (gait === "walk") pose = "walk";
    return { pose: pose, gait: gait };
  }

  function queueHD(sheet, mirror, wx, wy, pri) {
    (RD._hdQ = RD._hdQ || []).push({
      sheet: sheet,
      mirror: !!mirror,
      x: Math.round(wx * RD.PX),
      y: Math.round(wy * RD.PX),
      pri: pri == null ? RD.yPri(wy) : pri
    });
  }

  function queueRaoul(draw, pri) {
    (RD._hdQ = RD._hdQ || []).push({ raoul: draw, pri: pri });
  }

  function hdBox(sheet, mirror, wx, wy) {
    var s = RD.HDsheet[sheet];
    var ax = mirror ? (s.w - 1 - s.ax) : s.ax;
    var x0 = Math.round(wx * RD.PX) - ax;
    var y0 = Math.round(wy * RD.PX) - s.ay;
    return { x: x0 / RD.PX, y: y0 / RD.PX, w: s.w / RD.PX, h: s.h / RD.PX };
  }

  function raoulSheet(dir) {
    if (dir === "n") return "raoul_back";
    if (dir === "e" || dir === "w") return "raoul_side";
    return "raoul_front";
  }

  function posedSheet(sheet, actor, now, moving) {
    if (!RD.hdPose) return sheet;
    var side = actor.dir === "e" || actor.dir === "w";
    var who = actor === RD.player ? "player" : actor.id;
    var talking = RD._speakHold && RD._speakHold.id === who;
    if (moving) return RD.hdPose(sheet, side ? "side" : "fb", (actor.frame | 0) % (side ? 8 : 6));
    if (talking) return RD.hdPose(sheet, "talk", ((now / 100) | 0) % 3);
    if (((now / 160) | 0) % 28 === 0) return RD.hdPose(sheet, "blink", 0);
    return RD.hdPose(sheet, "idle", ((now / 350) | 0) % 4);
  }

  function drawActors(now) {
    var list = [];
    Object.keys(RD.actors).forEach(function (id) {
      var a = RD.actors[id];
      if (a.room !== RD.state.room) return;
      list.push(a);
    });
    list.push(RD.player);
    /* Smaller foot Y is farther up the screen, so it paints first and sits behind. */
    list.sort(function (a, b) { return a.y - b.y; });
    var held = RD._speakHold;
    var poseNow = held && held.id === "player" ? held.now : now;
    var info = poseOf(poseNow);
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      var sp;
      var pri = RD.yPri(a.y);
      var drawNow = held && held.id === a.id ? held.now : now;
      var bob = a.moving && ((a.frame | 0) % 2) ? -1 : 0;
      if (a.id === "gonzo" && RD.HDsheet && !(drawNow < a.lizardUntil)) {
        var gdir = a.dir || "s";
        var gsheet = gdir === "n" ? "gonzo_back" : (gdir === "e" || gdir === "w") ? "gonzo_side" : "gonzo_front";
        var gmirror = gdir === "w";
        queueHD(posedSheet(gsheet, a, drawNow, !!a.moving), gmirror, a.x, a.y + bob);
        a.box = hdBox(gsheet, gmirror, a.x, a.y + bob);
        continue;
      }
      if (a === RD.player && RD.raoul2) {
        var rdir = a.climbing ? "n" : (a.dir || "s");
        var rkind = a.climbing ? "shuffle" : (a.raoulKind || "idle");
        var rmirror = rdir === "w";
        var rfootX = Math.round(a.x * RD.PX);
        var rfootY = Math.round((a.y + bob) * RD.PX);
        queueRaoul({ dir: rdir, kind: rkind, frame: a.raoulFrame || 0, mirror: rmirror, x: rfootX, y: rfootY }, pri);
        var ranc = RD.raoul2.anchor(rdir, rmirror);
        a.box = {
          x: (rfootX - ranc.x) / RD.PX,
          y: (rfootY - ranc.y) / RD.PX,
          w: RD.raoul2.FW / RD.PX,
          h: RD.raoul2.FH / RD.PX
        };
        continue;
      }
      if (a === RD.player && RD.HDsheet) {
        var sheet = raoulSheet(a.dir);
        var mirror = a.dir === "w";
        queueHD(posedSheet(sheet, a, poseNow, !!a.moving), mirror, a.x, a.y + bob);
        a.box = hdBox(sheet, mirror, a.x, a.y + bob);
        continue;
      }
      if (a === RD.player) sp = RD.drawRaul(a.dir, info.pose, a.frame, info.gait);
      else sp = a.draw(drawNow);
      if (a !== RD.player && a.dir === "w") sp = sp.mirror();
      var left = (a.x - sp.w / 2) | 0;
      var top = ((a.y - sp.h) | 0) + bob;
      sp.blit(frame, left, top, pri);
      a.box = { x: left, y: top, w: sp.w, h: sp.h };
    }
  }

  function drawFx(now) {
    var room = RD.rooms[RD.state.room];
    if (room.tv) {
      var tv = room.tv;
      for (var n = 0; n < 26; n++) {
        var x = tv.x + ((Math.random() * tv.w) | 0);
        var y = tv.y + ((Math.random() * tv.h) | 0);
        var col = Math.random() < 0.18 ? C.LGN : (Math.random() < 0.5 ? C.LGR : C.WHT);
        frame.plot(x, y, col, 3);
      }
      if (Math.random() < 0.12) {
        frame.plot(tv.x + 8, tv.y + 5, C.YEL, 3);
        frame.plot(tv.x + 14, tv.y + 5, C.YEL, 3);
        frame.plot(tv.x + 11, tv.y + 9, C.LGN, 3);
      }
    }
    if (room.neon) room.neon(frame, now);
    if (room.luggage) {
      var bag = RD.drawBags();
      bag.blit(frame, room.luggage.x, room.luggage.y, RD.yPri(room.luggage.y + bag.h));
    }
    if (room.juke) {
      var phase = RD.audio.phase();
      var muted = RD.audio.isMuted();
      var cols = [C.LGN, C.YEL, C.LMA];
      for (var b = 0; b < 3; b++) {
        var h = muted ? 2 : 3 + ((Math.sin(phase * 2 + b) * 0.5 + 0.5) * 8) | 0;
        frame.rect(room.juke.x + b * 5, room.juke.y + room.juke.h - h, 4, h, muted ? C.DGR : cols[b], 14);
      }
    }
    for (var i = 0; i < RD.bats.length; i++) {
      var bat = RD.bats[i];
      RD.drawBat(bat.frame).blit(frame, bat.x | 0, bat.y | 0, RD.yPri(RD.player.y));
    }
    if (RD.floatText && now < RD.floatText.until) {
      RD.drawText(frame, RD.floatText.text, Math.max(2, RD.player.x - 24), Math.max(2, RD.player.y - 56), C.LMA, 15);
    }
  }

  function drawTitle(now) {
    frame.fill(C.NIGHT, 1);
    frame.rect(6, 6, RD.W - 12, RD.H - 12, C.NEON, 2);
    frame.rect(10, 10, RD.W - 20, RD.H - 20, C.NIGHT, 2);
    RD.centerText(frame, "RAOUL DUKE", 22, C.NEON, 3, 2);
    RD.centerText(frame, "IN THE LAND OF THE", 46, C.WHITE, 3, 1);
    RD.centerText(frame, "LOUNGE LIZARDS", 60, C.NEONG, 3, 2);
    RD.centerText(frame, "HOMAGE", 84, C.GOLD, 3, 1);
    var fr = (now / 150) | 0;
    var swat = ((now / 1400) | 0) % 4 === 0;
    var gait = ((now / 1600) | 0) % 3 === 1 ? "stride" : "walk";
    if (RD.raoul2) {
      queueRaoul({
        dir: "s",
        kind: "idle",
        frame: RD.raoul2.frameAt(RD.raoul2.timing.idle, now),
        mirror: false,
        x: Math.round((RD.W / 2) * RD.PX),
        y: Math.round(162 * RD.PX)
      }, RD.yPri(162));
    } else if (RD.HDsheet) queueHD("raoul_front", false, RD.W / 2, 162);
    else {
      var raul = RD.drawRaul("s", swat ? "swat" : "walk", fr, swat ? "stand" : gait);
      raul.blit(frame, ((RD.W - raul.w) / 2) | 0, 100, 10);
    }
    var blink = ((now / 420) | 0) % 2 === 0 ? C.WHITE : C.WALK;
    RD.centerText(frame, "PRESS ENTER", 172, blink, 3, 1);
  }

  function drawEnd() {
    frame.fill(C.NIGHT, 1);
    frame.rect(8, 8, RD.W - 16, RD.H - 16, C.GOLD, 2);
    frame.rect(12, 12, RD.W - 24, RD.H - 24, C.NIGHT, 2);
    RD.centerText(frame, "END OF DEMO", 40, C.GOLD, 3, 2);
    RD.centerText(frame, "THE LIZARDS WAIT", 68, C.NEONG, 3, 1);
    var sc = RD.state ? RD.state.score : 0;
    RD.centerText(frame, "SCORE " + sc + " OF 222", 92, C.WHITE, 3, 1);
    RD.centerText(frame, "PRESS ENTER", 140, C.NEON, 3, 1);
  }

  function present() {
    var sw = RD.SW;
    var sh = RD.SH;
    if (!img || img.width !== sw) img = ctx.createImageData(sw, sh);
    var d = img.data;
    var rgb = RD.RGB;
    var c = frame.c;
    var w = RD.W;
    var y;
    var x;
    for (y = 0; y < RD.H; y++) {
      var row = y * w;
      var y2 = y * 2;
      for (x = 0; x < w; x++) {
        var col = rgb[c[row + x]];
        var x2 = x * 2;
        var o0 = (y2 * sw + x2) * 4;
        var o1 = o0 + 4;
        var o2 = ((y2 + 1) * sw + x2) * 4;
        var o3 = o2 + 4;
        d[o0] = d[o1] = d[o2] = d[o3] = col[0];
        d[o0 + 1] = d[o1 + 1] = d[o2 + 1] = d[o3 + 1] = col[1];
        d[o0 + 2] = d[o1 + 2] = d[o2 + 2] = d[o3 + 2] = col[2];
        d[o0 + 3] = d[o1 + 3] = d[o2 + 3] = d[o3 + 3] = 255;
      }
    }
    var hq = RD._hdQ;
    var priBuf = frame.p;
    if (hq) {
      for (var hi = 0; hi < hq.length; hi++) {
        var item = hq[hi];
        if (item.raoul && RD.raoul2) {
          var rd = item.raoul;
          RD.raoul2.blit(img, rd.dir, rd.kind, rd.frame, rd.mirror, rd.x, rd.y, item.pri, priBuf);
        } else if (item.sheet && RD.hdBlit) {
          RD.hdBlit(img, item.sheet, item.mirror, item.x, item.y, item.pri, priBuf);
        }
      }
    }
    RD._hdQ = [];
    ctx.imageSmoothingEnabled = false;
    ctx.putImageData(img, 0, 0);
  }

  function render(now) {
    if (RD.mode === "title") { drawTitle(now); present(); return; }
    if (RD.mode === "end") { drawEnd(); present(); return; }
    if (RD.flash > 0) {
      RD.flash--;
      frame.fill(C.BLK, 1);
      present();
      return;
    }
    var room = RD.rooms[RD.state.room];
    room.bg.copyTo(frame);
    drawActors(now);
    drawFx(now);
    present();
    RD.placeBubble();
  }

  function loop() {
    var now = performance.now();
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (RD.mode === "play") update(dt, now);
    render(now);
    requestAnimationFrame(loop);
  }

  function hitActor(x, y) {
    var best = null;
    var bestY = -1;
    Object.keys(RD.actors).forEach(function (id) {
      var a = RD.actors[id];
      if (a.room !== RD.state.room || !a.box) return;
      var b = a.box;
      if (x >= b.x && y >= b.y && x < b.x + b.w && y < b.y + b.h && a.y >= bestY) {
        best = a;
        bestY = a.y;
      }
    });
    return best;
  }

  function hitProp(x, y) {
    var props = RD.rooms[RD.state.room].props || [];
    for (var i = props.length - 1; i >= 0; i--) {
      var p = props[i];
      if (x >= p.x && y >= p.y && x < p.x + p.w && y < p.y + p.h) return p;
    }
    return null;
  }

  function setHint(text) {
    var hint = document.getElementById("hint");
    if (hint) hint.textContent = text;
  }

  RD.engine = {
    init: function (c) {
      ctx = c;
      frame = new RD.Pix(RD.W, RD.H);
      Object.keys(RD.rooms).forEach(function (id) {
        var room = RD.rooms[id];
        room.bg = room.build();
        room.walk = room.buildWalk();
      });
    },
    start: function () { requestAnimationFrame(loop); },
    resetGame: function () {
      RD.state = {
        score: 0, scored: {}, money: 14, inv: [], room: "street",
        passwordKnown: false, guardPassed: false, whiskeyGiven: false,
        toldPassword: false, matchbookFound: false, peerApeLine: false,
        gonzoMet: false, seen: {}
      };
      var p = RD.player;
      p.x = 160; p.y = 156; p.dir = "n";
      p.path = null; p.then = null; p.moving = false; p.climbing = false;
      p.poseLock = null; p.poseUntil = 0; p.swatUntil = 0; p.strideUntil = 0;
      p.frame = 0; p.anim = 0; p.stuck = 0;
      p.nextQuirk = performance.now() + 800;
      RD.actors.guard.x = 168;
      RD.actors.guard.y = 162;
      Object.keys(RD.actors).forEach(function (id) {
        RD.actors[id].lizardUntil = 0;
        RD.actors[id].screechUntil = 0;
      });
      RD.queue = [];
      RD.current = null;
      RD.echo = null;
      RD.bats = [];
      RD.floatText = null;
      RD._blockAt = 0;
      RD.exitLock = performance.now() + 500;
      RD.nextHalluc = performance.now() + 45000;
      RD.refreshScore();
      RD.renderMsg();
    },
    begin: function () {
      if (RD.mode !== "title") return;
      RD.mode = "play";
      RD.audio.unlock();
      RD.engine.resetGame();
      setHint("Arrows move anytime. Click the floor to walk. Click the picture, then WASD. + and - change the music when the command line is empty. Type a command and press Enter. HELP lists verbs.");
      var cmd = document.getElementById("cmd");
      if (cmd) { cmd.placeholder = ""; if (cmd.focus) cmd.focus(); }
      RD.describeRoom(true);
      RD.state.seen.street = true;
      if (RD.audio.setArea) RD.audio.setArea("street");
    },
    restart: function () {
      RD.mode = "play";
      RD.audio.unlock();
      RD.engine.resetGame();
      setHint("Arrows move anytime. Click the floor to walk. Click the picture, then WASD. + and - change the music when the command line is empty. Type a command and press Enter. HELP lists verbs.");
      var cmd = document.getElementById("cmd");
      if (cmd) { cmd.value = ""; cmd.placeholder = ""; if (cmd.focus) cmd.focus(); }
      RD.describeRoom(true);
      RD.state.seen.street = true;
      if (RD.audio.setArea) RD.audio.setArea("street");
    },
    setKeys: function (k) { RD.keys = k; },
    step: function (dt, now) { update(dt, now); },
    submit: function (text) {
      var trimmed = String(text || "").trim();
      if (RD.mode === "title") { RD.engine.begin(); return; }
      if (RD.mode === "end") {
        if (RD.current && RD.current.modal !== false) {
          RD.advance();
          if (!trimmed) return;
        }
        if (!trimmed) RD.engine.restart();
        return;
      }
      if (RD.current && RD.current.modal === false) {
        RD.advance();
        if (!trimmed) return;
      }
      if (RD.current && RD.current.modal !== false) {
        RD.advance();
        if (!trimmed) return;
      }
      if (trimmed) RD.verbs.handle(trimmed);
    },
    pointer: function (e) {
      if (RD.mode === "title") { RD.engine.begin(); return; }
      if (RD.mode === "end") {
        if (RD.current && RD.current.modal !== false) RD.advance();
        else RD.engine.restart();
        return;
      }
      if (RD.current && RD.current.modal !== false) { RD.advance(); return; }
      var rect = e.currentTarget.getBoundingClientRect();
      var x = Math.floor((e.clientX - rect.left) / rect.width * RD.W);
      var y = Math.floor((e.clientY - rect.top) / rect.height * RD.H);
      var act = hitActor(x, y);
      if (act) {
        RD.walkNear(act, function () { RD.verbs.handle("look at " + act.noun); });
        return;
      }
      var prop = hitProp(x, y);
      if (prop) {
        if (prop.noun === "stairs") {
          RD.walkTo(160, 140, function () { RD.verbs.handle("climb stairs"); });
          return;
        }
        if (prop.exit) { RD.walkToExit(prop.exit); return; }
        var word = prop.verb === "use" ? "use " : "look at ";
        RD.walkTo((prop.x + prop.w / 2) | 0, Math.min(RD.H - 4, prop.y + prop.h), function () {
          RD.verbs.handle(word + prop.noun);
        });
        return;
      }
      RD.walkTo(x, y, null);
    }
  };

  RD.debug = {
    goto: function (id) {
      var spawns = {
        street: { x: 160, y: 156, dir: "n" },
        bar: { x: 250, y: 180, dir: "w" },
        hall: { x: 160, y: 164, dir: "e" },
        bath: { x: 90, y: 170, dir: "s" },
        back: { x: 80, y: 176, dir: "e" }
      };
      if (RD.mode !== "play") {
        RD.mode = "play";
        RD.audio.unlock();
        RD.engine.resetGame();
      }
      RD.enter(id, spawns[id]);
    },
    pass: function () {
      RD.state.guardPassed = true;
      RD.state.passwordKnown = true;
      RD.actors.guard.x = 270;
    }
  };
})();
