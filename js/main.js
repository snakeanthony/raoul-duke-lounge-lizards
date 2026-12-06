/* Boot the picture, the keys, and the parser line. */
(function () {
  var canvas = document.getElementById("screen");
  var ctx = canvas.getContext("2d", { alpha: false });
  ctx.imageSmoothingEnabled = false;
  var cmd = document.getElementById("cmd");
  var form = document.getElementById("parser");
  var mute = document.getElementById("mute");

  function fit() {
    var stage = document.getElementById("stage");
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    /* Whole-number scale of the 640x400 picture so pixels stay square. */
    var scale = Math.floor(Math.min(vw / RD.SW, vh / RD.SH));
    if (scale < 1) scale = 1;
    document.documentElement.style.setProperty("--k", String(scale * 2));
    stage.style.width = (RD.SW * scale) + "px";
    stage.style.height = (RD.SH * scale) + "px";
  }
  window.addEventListener("resize", function () {
    fit();
    if (RD._bubblePin) {
      RD._bubblePin.locked = false;
      RD._bubblePin.stable = 0;
      RD._bubblePin.bw = -1;
    }
  });
  fit();

  RD.engine.init(ctx);
  RD.engine.start();
  RD.refreshScore();

  mute.addEventListener("click", function () {
    RD.audio.unlock();
    RD.audio.toggle();
    RD.refreshScore();
  });

  canvas.addEventListener("mousedown", function () {
    if (document.activeElement === cmd) cmd.blur();
  });
  canvas.addEventListener("click", function (e) { RD.engine.pointer(e); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    RD.engine.submit(cmd.value);
    if (RD.mode === "play") cmd.value = "";
  });

  document.getElementById("msg").addEventListener("click", function () {
    if (RD.current) RD.advance();
  });

  var keys = { up: false, down: false, left: false, right: false };
  function setMove(name, down) {
    keys[name] = down;
    RD.engine.setKeys(keys);
  }
  var arrows = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
  var wasd = { w: "up", a: "left", s: "down", d: "right" };

  var musicTimer = null;
  function flashMusic(pct) {
    var el = document.getElementById("music-readout");
    if (!el) return;
    el.textContent = "MUSIC " + pct + "%";
    el.hidden = false;
    clearTimeout(musicTimer);
    musicTimer = setTimeout(function () { el.hidden = true; }, 1500);
  }
  function volumeKey(e) {
    var up = e.key === "+" || e.key === "=" || e.code === "NumpadAdd";
    var down = e.key === "-" || e.key === "_" || e.code === "NumpadSubtract";
    if (!up && !down) return false;
    var typing = document.activeElement === cmd && cmd.value.length > 0;
    if (typing) return false;
    e.preventDefault();
    RD.audio.unlock();
    flashMusic(RD.audio.nudgeMusic(up ? 1 : -1));
    return true;
  }

  window.addEventListener("keydown", function (e) {
    if (volumeKey(e)) return;
    if (e.key === "F2") {
      e.preventDefault();
      RD.audio.unlock();
      RD.audio.toggle();
      RD.refreshScore();
      return;
    }
    if (RD.mode === "title" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      RD.engine.begin();
      return;
    }
    if (RD.mode === "end" && e.key === "Enter") {
      e.preventDefault();
      RD.engine.submit("");
      return;
    }
    if (e.key === "Enter" && RD.mode === "play" && RD.current && document.activeElement !== cmd) {
      e.preventDefault();
      RD.advance();
      return;
    }
    if (arrows[e.key]) {
      e.preventDefault();
      if (RD.current && RD.current.modal !== false) return;
      setMove(arrows[e.key], true);
      return;
    }
    var w = wasd[e.key.toLowerCase()];
    if (w && document.activeElement !== cmd) {
      e.preventDefault();
      if (RD.current && RD.current.modal !== false) return;
      setMove(w, true);
    }
  });

  window.addEventListener("keyup", function (e) {
    if (arrows[e.key]) setMove(arrows[e.key], false);
    var w = wasd[e.key.toLowerCase()];
    if (w) setMove(w, false);
  });

  window.addEventListener("blur", function () {
    keys.up = keys.down = keys.left = keys.right = false;
    RD.engine.setKeys(keys);
  });

  window.addEventListener("error", function (ev) {
    var hint = document.getElementById("hint");
    if (hint) hint.textContent = "Error: " + ev.message;
  });
})();
