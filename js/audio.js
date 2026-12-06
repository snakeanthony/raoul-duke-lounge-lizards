/* Original per-room tunes, plus an optional theme file that replaces them.
   The bar is a slow jazz-rock blues. Street, hall, back, and bath are separate.
   One short bend in the bar piece. Not a transcription of any song.
   When this tune changes, bump the ?v= query in index.html. */
(function () {
  var RD = window.RD = window.RD || {};
  var ctx = null;
  var master = null;
  var sfxGain = null;
  var filter = null;
  var muted = false;
  /* 10 is the old full level. 8 is the new default, about 20% quieter. */
  var CHIP_FULL = 0.26;
  var FILE_FULL = 0.7;
  var musicSteps = loadMusicSteps();
  var chipOn = false;
  var usingFile = false;
  var fileEl = null;
  var fileUrl = null;
  var probed = false;
  var loopDur = 0;
  var songStart = 0;
  var scheduledUntil = 0;
  var timer = null;
  var events = [];

  var SEMI = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };

  function freq(name) {
    var m = /^([A-G][#b]?)(\d)$/.exec(name);
    if (!m) return 440;
    var midi = (parseInt(m[2], 10) + 1) * 12 + SEMI[m[1]];
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* Per-room originals. Bar is a slow jazz-rock blues, about 3:45.
     One short bend in the whole bar piece. Street, hall, back, and bath
     are separate tunes. Not a transcription of any song. */

  var BLUES = ["C", "C", "C", "C", "F", "F", "C", "C", "G", "F", "C", "G"];
  var WALKS = {
    C: [["C2", "E2", "G2", "A2"], ["C2", "Eb2", "G2", "Bb2"], ["C2", "G2", "E2", "Eb2"]],
    F: [["F2", "A2", "C3", "Eb3"], ["F2", "Ab2", "C3", "C2"], ["F2", "G2", "A2", "C3"]],
    G: [["G2", "B2", "D3", "F3"], ["G2", "Bb2", "D3", "F2"], ["G2", "F2", "Eb2", "D2"]],
    Bb: [["Bb1", "D2", "F2", "Ab2"], ["Bb1", "C2", "D2", "F2"]],
    Eb: [["Eb2", "G2", "Bb2", "Db3"], ["Eb2", "Gb2", "Bb2", "C3"]]
  };
  var ORG = {
    C: ["C3", "E3", "Bb3"],
    F: ["F3", "A3", "Eb4"],
    G: ["G2", "B2", "F3"],
    Bb: ["Bb2", "D3", "Ab3"],
    Eb: ["Eb3", "G3", "Bb3"]
  };

  function Song(bpm) {
    this.bpm = bpm;
    this.beat = 60 / bpm;
    this.ev = [];
    this.bars = 0;
  }
  Song.prototype.at = function (bar, beat, swing) {
    var b = beat;
    if (swing) {
      var i = Math.floor(beat + 1e-6);
      var f = beat - i;
      if (f > 0.45 && f < 0.55) b = i + (2 / 3);
    }
    return (bar * 4 + b) * this.beat;
  };
  Song.prototype.tone = function (bar, beat, dur, name, opt) {
    opt = opt || {};
    var ev = {
      t: this.at(bar, beat, !!opt.swing),
      dur: Math.max(0.04, dur * this.beat),
      f: freq(name),
      g: opt.g == null ? 0.05 : opt.g,
      kind: opt.kind || "lead",
      wave: opt.wave || "triangle"
    };
    if (opt.detune) ev.detune = opt.detune;
    if (opt.vib) ev.vib = true;
    if (opt.bend) ev.f2 = freq(opt.bend);
    if (opt.attack) ev.attack = opt.attack;
    this.ev.push(ev);
  };
  Song.prototype.hat = function (bar, beat, g, band, swing) {
    this.ev.push({
      t: this.at(bar, beat, swing),
      dur: 0.045 * this.beat,
      g: g,
      kind: "tick",
      band: band
    });
  };
  Song.prototype.finish = function (bars) {
    this.bars = bars;
    return { events: this.ev, loopDur: bars * 4 * this.beat, bpm: this.bpm };
  };

  function barSection(bar) {
    if (bar < 4) return "intro";
    if (bar < 16) return "A";
    if (bar < 24) return "B";
    if (bar < 36) return "solo1";
    if (bar < 48) return "solo2";
    if (bar < 52) return "break";
    if (bar < 64) return "A2";
    return "outro";
  }
  function barChord(bar) {
    var s = barSection(bar);
    if (s === "B") return ["F", "F", "Bb", "Bb", "Eb", "Eb", "G", "G"][bar - 16];
    if (s === "break") return bar < 51 ? "C" : "G";
    if (s === "outro") return bar === 66 ? "G" : "C";
    if (s === "intro") return "C";
    var idx = s === "A" ? bar - 4 : s === "solo1" ? bar - 24 : s === "solo2" ? bar - 36 : bar - 52;
    return BLUES[idx];
  }

  /* Head: a blue-third cell that climbs to the flat seven, then answers.
     The solo phrases below do not reuse this rhythm. */
  var HEAD = [
    [0, 0, 0.42, "Eb4"], [0, 1, 0.32, "G4"], [0, 1.5, 0.28, "A4"], [0, 2, 0.7, "Bb4"], [0, 3.5, 0.3, "G4"],
    [1, 0, 0.4, "C5"], [1, 1.5, 0.28, "Bb4"], [1, 2.5, 0.28, "G4"], [1, 3, 0.65, "E4"],
    [2, 0, 0.36, "E4"], [2, 1, 0.3, "G4"], [2, 2, 0.55, "Bb4"], [2, 3, 0.36, "A4"],
    [3, 0, 0.45, "G4"], [3, 2, 0.85, "Eb4"],
    [4, 0, 0.4, "A4"], [4, 1, 0.32, "C5"], [4, 2, 0.6, "Eb5"], [4, 3.5, 0.28, "C5"],
    [5, 0, 0.5, "Ab4"], [5, 2, 0.9, "F4"],
    [6, 0, 0.36, "Eb4"], [6, 1, 0.3, "G4"], [6, 2, 0.5, "Bb4"], [6, 3, 0.34, "A4"],
    [7, 0, 0.6, "G4"], [7, 2, 0.36, "E4"], [7, 3, 0.45, "D4"],
    [8, 0, 0.36, "B4"], [8, 1, 0.36, "D5"], [8, 2, 0.5, "F5"], [8, 3, 0.36, "D5"],
    [9, 0, 0.42, "C5"], [9, 2, 0.8, "A4"],
    [10, 0, 0.36, "E4"], [10, 1, 0.3, "G4"], [10, 2, 0.55, "Bb4"], [10, 3, 0.36, "G4"],
    [11, 0, 0.32, "F4"], [11, 1, 0.28, "E4"], [11, 2, 0.45, "D4"], [11, 3, 0.55, "B3"]
  ];
  var SOLO1 = [
    [0, 0, 0.55, "G4"], [0, 1.5, 0.25, "A4"], [0, 2, 0.4, "C5"], [0, 3, 0.45, "Bb4"],
    [1, 0, 0.28, "A4"], [1, 0.5, 0.25, "G4"], [1, 1, 0.7, "E4"], [1, 3, 0.5, "C4"],
    [2, 0, 0.22, "E4"], [2, 0.5, 0.22, "F4"], [2, 1, 0.22, "Gb4"], [2, 1.5, 0.4, "G4"], [2, 2.5, 0.5, "Bb4"],
    [3, 2, 0.25, "C5"], [3, 2.5, 0.22, "Bb4"], [3, 3, 0.7, "G4"],
    [4, 0, 0.4, "C5"], [4, 1, 0.32, "A4"], [4, 2, 0.5, "F4"], [4, 3, 0.36, "A4"],
    [5, 0, 0.55, "C5"], [5, 1.5, 0.3, "Eb5"], [5, 2.5, 0.7, "C5"],
    [6, 2, 0.28, "E5"], [6, 2.5, 0.22, "D5"], [6, 3, 0.45, "C5"],
    [7, 0, 0.36, "G4"], [7, 1, 0.45, "Bb4"], [7, 2.5, 0.28, "A4"], [7, 3, 0.7, "G4"],
    [8, 0, 0.36, "D5"], [8, 1, 0.36, "B4"], [8, 2, 0.45, "G4"], [8, 3, 0.36, "F4"],
    [9, 0, 0.5, "A4"], [9, 1.5, 0.3, "C5"], [9, 2.5, 0.8, "F4"],
    [10, 0, 0.28, "E4"], [10, 0.5, 0.25, "G4"], [10, 1, 0.55, "C5"], [10, 2, 0.36, "A4"], [10, 3, 0.36, "G4"],
    [11, 0, 0.3, "D4"], [11, 3, 0.4, "G4"]
  ];
  var SOLO2 = [
    [0, 0, 1.0, "C5"], [0, 2, 0.55, "Eb5"], [0, 3, 0.45, "E5"],
    [1, 0, 0.4, "G5"], [1, 1, 0.5, "E5"], [1, 2, 1.05, "C5"],
    [2, 0, 0.8, "Bb4"], [2, 2, 0.5, "D5"], [2, 3, 0.4, "Db5"],
    [3, 0, 0.9, "C5"], [3, 2, 0.8, "G4"],
    [4, 0, 0.2, "A4"], [4, 0.5, 0.2, "C5"], [4, 1, 0.2, "Eb5"], [4, 1.5, 0.2, "C5"], [4, 2.5, 0.2, "A4"], [4, 3, 0.2, "F4"],
    [5, 0, 1.3, "F4"],
    [6, 0, 0.7, "B4"], [6, 2, 0.75, "D5"], [6, 3.5, 0.3, "F5"],
    [7, 0, 0.6, "Eb5"], [7, 1, 0.45, "C5"], [7, 2.5, 0.9, "A4"],
    [8, 0, 0.45, "G4"], [8, 1, 0.55, "Bb4"], [8, 2.5, 0.45, "E5"], [8, 3.5, 0.3, "C5"],
    [9, 0, 0.4, "A4"], [9, 1.5, 0.4, "G4"], [9, 2.5, 1.0, "E4"],
    [10, 0, 0.7, "Eb4"], [10, 2, 0.6, "Bb4"],
    [11, 0, 0.4, "F4"], [11, 1, 0.4, "D4"], [11, 2.5, 0.8, "B3"]
  ];
  var BRIDGE = [
    [0, 0, 0.9, "F4"], [0, 1.5, 0.4, "Ab4"], [0, 2.5, 1.0, "C5"],
    [1, 0, 0.7, "Bb4"], [1, 1.5, 0.4, "G4"], [1, 2.5, 1.1, "F4"],
    [2, 0, 0.55, "D4"], [2, 1, 0.45, "F4"], [2, 2.5, 0.8, "Ab4"],
    [3, 0, 1.1, "Bb4"], [3, 2.5, 0.5, "D5"], [3, 3.5, 0.3, "C5"],
    [4, 0, 0.5, "Eb4"], [4, 1, 0.5, "G4"], [4, 2.5, 0.8, "Bb4"],
    [5, 0, 0.6, "Ab4"], [5, 1.5, 0.45, "C5"], [5, 3, 0.55, "Eb5"],
    [6, 0, 0.5, "B4"], [6, 1.5, 0.45, "D5"], [6, 3, 0.4, "F4"],
    [7, 0, 0.32, "F4", "Gb4"], [7, 1, 0.45, "D4"], [7, 2.5, 0.8, "B3"]
  ];

  function layLead(song, base, rows, opt) {
    var i;
    for (i = 0; i < rows.length; i++) {
      var n = rows[i];
      var o = {
        swing: true,
        g: opt.g,
        wave: opt.wave,
        detune: opt.detune,
        vib: opt.vib,
        kind: "lead"
      };
      if (n.length > 4) o.bend = n[4];
      song.tone(base + n[0], n[1], n[2], n[3], o);
    }
  }

  function buildBar() {
    var s = new Song(72);
    var bar, chord, walk, tones, beat, sec, variant, mul;
    for (bar = 0; bar < 68; bar++) {
      sec = barSection(bar);
      chord = barChord(bar);
      variant = sec === "solo2" || sec === "A2" ? 1 : sec === "solo1" ? 2 : 0;
      walk = WALKS[chord][variant % WALKS[chord].length];
      mul = sec === "intro" ? 0.72 : sec === "break" ? 0.8 : sec === "outro" ? 0.62 : 1;
      if (sec === "break" && bar < 50) {
        s.tone(bar, 0, 0.7, walk[0], { g: 0.1 * mul, wave: "triangle", kind: "bass" });
        s.hat(bar, 0, 0.05 * mul, 140, false);
        s.hat(bar, 0, 0.03 * mul, 900, false);
        continue;
      }
      for (beat = 0; beat < 4; beat++) {
        s.tone(bar, beat, 0.78, walk[beat], { g: (beat % 2 ? 0.075 : 0.1) * mul, wave: "triangle", kind: "bass" });
      }
      if (sec === "intro" || sec === "break" || sec === "outro") {
        for (beat = 0; beat < 8; beat++) s.hat(bar, beat * 0.5, (beat % 2 ? 0.01 : 0.018) * mul, 3200, true);
        s.hat(bar, 0, 0.028 * mul, 150, false);
        s.hat(bar, 2, 0.022 * mul, 150, false);
      } else {
        s.hat(bar, 0, 0.042 * mul, 150, false);
        s.hat(bar, 2, 0.036 * mul, 150, false);
        s.hat(bar, 1, 0.038 * mul, 1700, false);
        s.hat(bar, 3, 0.034 * mul, 1700, false);
        s.hat(bar, 0, 0.014 * mul, 4800, false);
        s.hat(bar, 0.5, 0.009 * mul, 4800, true);
        s.hat(bar, 2, 0.012 * mul, 4800, false);
        s.hat(bar, 2.5, 0.008 * mul, 4800, true);
        if (bar % 8 === 7) {
          s.hat(bar, 2.5, 0.03 * mul, 1600, true);
          s.hat(bar, 3, 0.034 * mul, 1600, false);
          s.hat(bar, 3.5, 0.04 * mul, 2000, true);
        }
      }
      if (sec !== "intro" && sec !== "break" && !(sec === "outro" && bar > 65)) {
        tones = ORG[chord];
        var og = (sec === "B" ? 0.02 : sec === "solo2" ? 0.012 : 0.015) * mul;
        for (beat = 0; beat < 2; beat++) {
          var stab = beat === 0 ? 1 : 3;
          for (var k = 0; k < tones.length; k++) {
            s.tone(bar, stab, 0.38, tones[k], { g: og, wave: "square", kind: "organ" });
          }
        }
      }
    }
    layLead(s, 4, HEAD, { g: 0.04, wave: "square" });
    layLead(s, 16, BRIDGE, { g: 0.046, wave: "sawtooth", detune: 1.003, vib: true });
    layLead(s, 24, SOLO1, { g: 0.038, wave: "square" });
    layLead(s, 36, SOLO2, { g: 0.048, wave: "sawtooth", detune: 1.003, vib: true });
    layLead(s, 52, HEAD, { g: 0.044, wave: "square" });
    s.tone(5, 2, 0.45, "Bb4", { g: 0.014, wave: "square", kind: "lead", swing: true });
    s.tone(64, 0, 1.1, "Eb4", { g: 0.036, wave: "sawtooth", vib: true, kind: "lead" });
    s.tone(64, 2, 0.8, "G4", { g: 0.032, wave: "sawtooth", vib: true, kind: "lead" });
    s.tone(65, 0, 0.9, "Bb4", { g: 0.03, wave: "sawtooth", vib: true, kind: "lead" });
    s.tone(67, 0, 1.6, "C4", { g: 0.034, wave: "sawtooth", vib: true, kind: "lead" });
    return s.finish(68);
  }

  function buildStreet() {
    var s = new Song(96);
    var roots = ["A2", "A2", "C3", "G2", "A2", "F2", "G2", "E2"];
    var lead = [
      [0, 0, 0.35, "E5"], [0, 1, 0.3, "D5"], [0, 2, 0.45, "C5"], [0, 3, 0.4, "E5"],
      [1, 0, 0.5, "G5"], [1, 2, 0.4, "E5"], [1, 3, 0.55, "D5"],
      [2, 0, 0.35, "C5"], [2, 1, 0.3, "E5"], [2, 2.5, 0.7, "A4"],
      [3, 0, 0.4, "B4"], [3, 2, 0.8, "G4"],
      [4, 0, 0.3, "C5"], [4, 1, 0.3, "D5"], [4, 2, 0.5, "E5"], [4, 3.5, 0.3, "C5"],
      [5, 0, 0.6, "A4"], [5, 2, 0.45, "C5"], [5, 3, 0.4, "E5"],
      [6, 0, 0.35, "G5"], [6, 1.5, 0.3, "E5"], [6, 3, 0.6, "D5"],
      [7, 0, 0.4, "C5"], [7, 2, 1.1, "A4"],
      [8, 0, 0.3, "E5"], [8, 1, 0.25, "G5"], [8, 2, 0.4, "A5"], [8, 3, 0.35, "E5"],
      [9, 0, 0.55, "D5"], [9, 2, 0.7, "B4"],
      [10, 0, 0.35, "C5"], [10, 1.5, 0.3, "A4"], [10, 3, 0.5, "G4"],
      [11, 0, 0.4, "A4"], [11, 2, 0.9, "E4"],
      [12, 0, 0.35, "C5"], [12, 1, 0.3, "E5"], [12, 2, 0.45, "D5"], [12, 3, 0.4, "C5"],
      [13, 0, 0.5, "A4"], [13, 2, 0.6, "C5"],
      [14, 0, 0.35, "E5"], [14, 2, 0.5, "G4"], [14, 3, 0.4, "B4"],
      [15, 0, 0.4, "A4"], [15, 2, 1.2, "E4"]
    ];
    var bar, step;
    for (bar = 0; bar < 16; bar++) {
      var root = roots[bar % roots.length];
      s.tone(bar, 0, 0.7, root, { g: 0.09, wave: "triangle", kind: "bass" });
      s.tone(bar, 1.5, 0.35, root, { g: 0.05, wave: "triangle", kind: "bass", swing: true });
      s.tone(bar, 2, 0.55, root, { g: 0.07, wave: "triangle", kind: "bass" });
      s.hat(bar, 0, 0.03, 160, false);
      s.hat(bar, 2, 0.026, 160, false);
      s.hat(bar, 1, 0.02, 2200, false);
      s.hat(bar, 3, 0.016, 2200, false);
      if (bar % 2 === 0) s.tone(bar, 1, 0.3, "E4", { g: 0.012, wave: "square", kind: "organ" });
    }
    for (step = 0; step < lead.length; step++) {
      var n = lead[step];
      s.tone(n[0], n[1], n[2], n[3], { g: 0.04, wave: "square", kind: "lead", swing: true });
    }
    return s.finish(16);
  }

  function buildHall() {
    var s = new Song(60);
    var lows = ["C2", "C2", "Gb1", "G1", "C2", "Ab1", "Bb1", "G1", "C2", "Eb2", "Gb1", "C2", "Ab1", "G1", "C2", "C2"];
    var line = [
      [0, 0, 1.2, "Eb3"], [0, 2.5, 0.8, "C3"],
      [2, 1, 0.4, "Gb3"], [2, 3, 0.9, "Eb3"],
      [4, 0, 1.4, "G3"], [5, 2, 0.7, "Eb3"],
      [7, 0, 0.35, "Bb3"], [7, 2.5, 0.8, "G3"],
      [8, 0, 1.1, "C4"], [9, 2, 0.6, "Ab3"],
      [11, 1, 0.5, "Gb3"], [11, 3, 0.8, "Eb3"],
      [13, 0, 0.4, "D3"], [13, 2, 1.0, "C3"],
      [15, 2, 1.2, "Eb3"]
    ];
    var bar, i, n;
    for (bar = 0; bar < 16; bar++) {
      s.tone(bar, 0, 1.6, lows[bar], { g: 0.11, wave: "triangle", kind: "bass" });
      if (bar % 2 === 1) s.tone(bar, 2.5, 0.6, lows[bar], { g: 0.06, wave: "triangle", kind: "bass", swing: true });
      for (i = 0; i < 4; i++) s.hat(bar, i, i % 2 ? 0.008 : 0.014, 2800, false);
      s.hat(bar, 1, 0.02, 400, false);
      if (bar % 5 === 4) s.hat(bar, 2.5, 0.028, 900, true);
    }
    for (i = 0; i < line.length; i++) {
      n = line[i];
      s.tone(n[0], n[1], n[2], n[3], { g: 0.032, wave: "square", kind: "lead", vib: (i % 4 === 0) });
    }
    return s.finish(16);
  }

  function buildBack() {
    var s = new Song(54);
    var lows = ["C2", "C2", "Gb1", "D2", "Ab1", "C2", "Eb2", "Gb1", "C2", "Bb1", "G1", "C2"];
    var line = [
      [0, 2, 1.3, "C3"],
      [2, 0, 0.45, "Gb3"], [2, 3, 0.8, "Eb3"],
      [4, 1, 1.1, "Ab3"],
      [6, 0, 0.5, "Eb3"], [6, 2.5, 0.7, "C3"],
      [8, 0, 0.4, "D3"], [8, 2, 1.0, "Bb2"],
      [10, 1, 0.6, "B2"], [10, 3, 0.9, "G2"]
    ];
    var bar, i, n;
    for (bar = 0; bar < 12; bar++) {
      s.tone(bar, 0, 1.8, lows[bar], { g: 0.12, wave: "triangle", kind: "bass" });
      s.hat(bar, 0, 0.05, 90, false);
      s.hat(bar, 1.5, 0.028, 110, true);
      if (bar % 3 === 2) s.hat(bar, 3, 0.02, 700, false);
    }
    for (i = 0; i < line.length; i++) {
      n = line[i];
      s.tone(n[0], n[1], n[2], n[3], { g: 0.028, wave: "square", kind: "lead", vib: true });
    }
    return s.finish(12);
  }

  function buildBath() {
    var loop = 42;
    var ev = [];
    function pad(t, dur, name, g) {
      ev.push({
        t: t, dur: dur, f: freq(name), g: g, kind: "lead", wave: "sine", attack: Math.min(3.2, dur * 0.35)
      });
    }
    function chirp(t) {
      ev.push({ t: t, dur: 0.045, f: 2100 + ((t * 37) % 500), g: 0.03, kind: "lead", wave: "sine" });
    }
    pad(0, 11, "C3", 0.022);
    pad(4, 12, "G3", 0.014);
    pad(9, 10, "Eb3", 0.016);
    pad(16, 12, "C3", 0.02);
    pad(20, 11, "Bb2", 0.015);
    pad(28, 12, "G2", 0.018);
    pad(33, 8, "Eb3", 0.014);
    ev.push({ t: 1, dur: 8, f: freq("C2"), g: 0.04, kind: "bass", wave: "triangle", attack: 1.4 });
    ev.push({ t: 18, dur: 9, f: freq("G1"), g: 0.035, kind: "bass", wave: "triangle", attack: 1.6 });
    ev.push({ t: 32, dur: 7, f: freq("Eb2"), g: 0.03, kind: "bass", wave: "triangle", attack: 1.2 });
    [2.2, 7.8, 9.05, 15.4, 15.95, 22.7, 28.4, 31.6, 34.15, 39.8].forEach(chirp);
    return { events: ev, loopDur: loop, bpm: 48 };
  }

  var SONGS = null;
  function buildEvents() {
    if (!SONGS) {
      SONGS = {
        bar: buildBar(),
        street: buildStreet(),
        hall: buildHall(),
        back: buildBack(),
        bath: buildBath()
      };
    }
    events = SONGS.bar.events;
    loopDur = SONGS.bar.loopDur;
  }

  function scheduleOne(when, ev, dest) {
    if (!ctx || !chipOn || !dest) return;
    if (ev.kind === "tick") {
      var count = Math.max(1, Math.floor(ctx.sampleRate * ev.dur));
      var buf = ctx.createBuffer(1, count, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < count; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / count);
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = ev.band || 1800;
      bp.Q.value = 0.7;
      var tg = ctx.createGain();
      tg.gain.value = ev.g;
      src.connect(bp);
      bp.connect(tg);
      tg.connect(dest);
      src.start(when);
      src.stop(when + ev.dur + 0.01);
      return;
    }
    var g = ctx.createGain();
    var atk = ev.attack > 0 ? Math.min(ev.attack, Math.max(0.02, ev.dur * 0.45)) : Math.min(0.03, ev.dur * 0.3);
    if (atk < 0.008) atk = 0.008;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.001, ev.g), when + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(atk + 0.05, ev.dur));
    var node = g;
    if (ev.wah) {
      var wah = ctx.createBiquadFilter();
      wah.type = "bandpass";
      wah.Q.value = 3.2;
      wah.frequency.setValueAtTime(ev.wah[0], when);
      wah.frequency.exponentialRampToValueAtTime(ev.wah[1], when + ev.dur * 0.42);
      wah.frequency.exponentialRampToValueAtTime(ev.wah[0], when + ev.dur * 0.92);
      g.connect(wah);
      node = wah;
    }
    node.connect(dest);
    [1, ev.detune || 0].forEach(function (ratio) {
      if (!ratio) return;
      var o = ctx.createOscillator();
      o.type = ev.wave || "square";
      var f0 = ev.f * ratio;
      var f1 = (ev.f2 != null ? ev.f2 : ev.f) * ratio;
      o.frequency.setValueAtTime(Math.max(40, f0), when);
      if (ev.f2 != null) o.frequency.exponentialRampToValueAtTime(Math.max(40, f1), when + ev.dur * 0.9);
      if (ev.vib) {
        var lfo = ctx.createOscillator();
        var depth = ctx.createGain();
        lfo.frequency.value = 1.5;
        depth.gain.value = f0 * 0.004;
        lfo.connect(depth);
        depth.connect(o.frequency);
        lfo.start(when);
        lfo.stop(when + ev.dur + 0.04);
      }
      o.connect(g);
      o.start(when);
      o.stop(when + ev.dur + 0.04);
    });
  }

  var tracks = {};
  var currentArea = null;
  var pendingArea = "street";
  var FADE = 1.15;

  function trackFor(id) {
    var known = SONGS[id] ? id : "bar";
    if (tracks[known]) return tracks[known];
    var g = ctx.createGain();
    g.gain.value = 0;
    g.connect(filter);
    tracks[known] = {
      id: known,
      gain: g,
      events: SONGS[known].events,
      loopDur: SONGS[known].loopDur,
      bpm: SONGS[known].bpm,
      songStart: 0,
      scheduledUntil: 0,
      pos: 0,
      active: false
    };
    return tracks[known];
  }

  function tick() {
    if (!ctx || !chipOn || !currentArea) return;
    if (filter) {
      var sweep = 2000 + 260 * Math.sin(ctx.currentTime * 0.11);
      filter.frequency.setTargetAtTime(sweep, ctx.currentTime, 0.45);
    }
    try {
      var tr = tracks[currentArea];
      if (!tr || !tr.active) return;
      var horizon = ctx.currentTime + 0.35;
      while (tr.songStart + tr.scheduledUntil * tr.loopDur < horizon) {
        var t0 = tr.songStart + tr.scheduledUntil * tr.loopDur;
        for (var i = 0; i < tr.events.length; i++) {
          var ev = tr.events[i];
          var when = t0 + ev.t;
          if (when >= ctx.currentTime - 0.02) scheduleOne(when, ev, tr.gain);
        }
        tr.scheduledUntil++;
      }
    } catch (e) { /* one bad note should not kill the loop */ }
  }

  function setArea(id) {
    if (!SONGS) buildEvents();
    var next = SONGS[id] ? id : "street";
    pendingArea = next;
    if (!ctx || !chipOn || usingFile) return;
    if (next === currentArea) return;
    var now = ctx.currentTime;
    if (currentArea && tracks[currentArea]) {
      var old = tracks[currentArea];
      old.pos = ((now - old.songStart) % old.loopDur + old.loopDur) % old.loopDur;
      old.active = false;
      old.gain.gain.cancelScheduledValues(now);
      old.gain.gain.setValueAtTime(Math.max(0.0001, old.gain.gain.value), now);
      old.gain.gain.linearRampToValueAtTime(0.0001, now + FADE);
    }
    var tr = trackFor(next);
    tr.active = true;
    tr.songStart = now - tr.pos;
    tr.scheduledUntil = Math.floor(tr.pos / tr.loopDur);
    tr.gain.gain.cancelScheduledValues(now);
    tr.gain.gain.setValueAtTime(0.0001, now);
    tr.gain.gain.linearRampToValueAtTime(1, now + FADE);
    currentArea = next;
    tick();
  }

  function ensure() {
    if (ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    sfxGain = ctx.createGain();
    sfxGain.gain.value = 0.8;
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2100;
    filter.Q.value = 0.4;
    filter.connect(master);
    master.connect(ctx.destination);
    sfxGain.connect(ctx.destination);
    buildEvents();
  }

  function loadMusicSteps() {
    try {
      var raw = localStorage.getItem("rd-music");
      if (raw == null || raw === "") return 8;
      var n = raw.indexOf(".") >= 0 ? Math.round(parseFloat(raw) * 10) : parseInt(raw, 10);
      if (isNaN(n)) return 8;
      if (n < 0) n = 0;
      if (n > 10) n = 10;
      return n;
    } catch (e) {
      return 8;
    }
  }

  function saveMusicSteps() {
    try { localStorage.setItem("rd-music", String(musicSteps)); } catch (e) { /* private mode */ }
  }

  function apply() {
    var level = musicSteps / 10;
    if (fileEl) {
      fileEl.muted = muted;
      fileEl.volume = Math.max(0, Math.min(1, FILE_FULL * level));
    }
    if (sfxGain) sfxGain.gain.value = muted ? 0 : 0.9;
    if (master) master.gain.value = (!muted && chipOn && !usingFile) ? CHIP_FULL * level : 0;
    var btn = document.getElementById("mute");
    if (btn) btn.textContent = muted ? "SOUND: OFF" : "SOUND: ON";
  }

  function startChip() {
    if (usingFile || !ctx) return;
    chipOn = true;
    apply();
    if (!timer) timer = setInterval(tick, 120);
    setArea(pendingArea || currentArea || "street");
    tick();
  }

  function stopChip() {
    chipOn = false;
    apply();
  }

  function startFile(url) {
    stopChip();
    usingFile = true;
    fileUrl = url;
    if (!fileEl) {
      fileEl = new Audio();
      fileEl.loop = true;
      fileEl.preload = "auto";
    }
    if (fileEl.src !== url && !String(fileEl.src).endsWith(url)) fileEl.src = url;
    apply();
    var p = fileEl.play();
    if (p && p.catch) p.catch(function () { usingFile = false; startChip(); });
  }

  /* Audio element, not fetch: file:// pages can play a relative theme file
     and cannot use fetch. A missing file fires error and we keep the chiptune. */
  function probeOne(url) {
    return new Promise(function (resolve) {
      var audio = new Audio();
      var done = false;
      function finish(ok) {
        if (done) return;
        done = true;
        audio.oncanplay = null;
        audio.onloadedmetadata = null;
        audio.onerror = null;
        if (!ok) {
          audio.removeAttribute("src");
          try { audio.load(); } catch (e) { /* ignore */ }
        }
        resolve(ok ? url : null);
      }
      audio.preload = "auto";
      audio.oncanplay = function () { finish(true); };
      audio.onloadedmetadata = function () { finish(true); };
      audio.onerror = function () { finish(false); };
      setTimeout(function () { finish(false); }, 1200);
      audio.src = url;
    });
  }

  RD.audio = {
    usingFile: function () { return usingFile; },
    isMuted: function () { return muted; },
    phase: function () {
      var bpm = 72;
      if (currentArea && tracks[currentArea]) bpm = tracks[currentArea].bpm;
      else if (SONGS && pendingArea && SONGS[pendingArea]) bpm = SONGS[pendingArea].bpm;
      if (!ctx) return 0;
      return (ctx.currentTime * (bpm / 60)) % 4;
    },
    setArea: function (id) { setArea(id); },
    songs: function () {
      buildEvents();
      return SONGS;
    },
    unlock: function () {
      ensure();
      if (!ctx) return;
      var resume = ctx.state === "suspended" ? ctx.resume() : Promise.resolve();
      resume.then(function () {
        if (fileUrl) startFile(fileUrl);
        else if (!usingFile) startChip();
      });
    },
    toggle: function () {
      muted = !muted;
      apply();
    },
    musicPercent: function () { return musicSteps * 10; },
    nudgeMusic: function (dir) {
      musicSteps += dir > 0 ? 1 : -1;
      if (musicSteps < 0) musicSteps = 0;
      if (musicSteps > 10) musicSteps = 10;
      saveMusicSteps();
      apply();
      return musicSteps * 10;
    },
    probe: function () {
      if (probed) return;
      probed = true;
      var list = ["assets/theme.ogg", "assets/theme.mp3"];
      try {
        if (window.__DESKTOP_THEMES__ && window.__DESKTOP_THEMES__.length) {
          list = window.__DESKTOP_THEMES__.concat(list);
        }
      } catch (e) { /* browser build has no desktop list */ }
      var i = 0;
      function next() {
        if (i >= list.length) return Promise.resolve(null);
        var url = list[i++];
        return probeOne(url).then(function (found) {
          return found || next();
        });
      }
      next().then(function (url) {
        if (!url) return;
        fileUrl = url;
        if (ctx && ctx.state === "running") startFile(url);
      }).catch(function () {});
    },
    blip: function () { tone(520, 0.04, 0.05); },
    hiccup: function () {
      if (!ctx || muted) return;
      var o = ctx.createOscillator();
      o.type = "square";
      var t = ctx.currentTime;
      var dur = 0.12;
      o.frequency.setValueAtTime(247, t);
      o.frequency.exponentialRampToValueAtTime(784, t + dur);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(sfxGain || master);
      o.start(t);
      o.stop(t + dur + 0.02);
    },
    swat: function () { tone(220, 0.05, 0.04); },
    screech: function () { noise(0.18, 1400, 0.12); },
    door: function () { noise(0.06, 300, 0.08); },
    flush: function () { noise(0.35, 240, 0.08); },
    sting: function () {
      ["G4", "B4", "D5", "G5"].forEach(function (n, i) {
        setTimeout(function () { tone(freq(n), 0.18, 0.07); }, i * 140);
      });
    }
  };

  function tone(f, dur, gain) {
    if (!ctx || muted) return;
    var o = ctx.createOscillator();
    o.type = "square";
    o.frequency.value = f;
    var g = ctx.createGain();
    var t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(sfxGain || master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noise(dur, band, gain) {
    if (!ctx || muted) return;
    var n = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, n, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = band;
    f.Q.value = 0.6;
    var g = ctx.createGain();
    g.gain.value = gain;
    src.connect(f);
    f.connect(g);
    g.connect(sfxGain || master);
    src.start();
  }

  RD.audio.probe();
})();
