/* Feet on the VGA floor plan. Gonzo and the ape are on the near stools. */
(function () {
  var RD = window.RD = window.RD || {};

  RD.actors = {
    bartender: {
      id: "bartender", noun: "bartender", room: "bar", x: 148, y: 100,
      dir: "e", speed: 18, pause: 800,
      patrol: [{ x: 148, y: 100 }, { x: 196, y: 100 }, { x: 168, y: 100 }, { x: 112, y: 100 }],
      draw: function (now) {
        var fr = this.moving ? (this.frame | 0) : Math.floor(now / 420);
        if (now < this.lizardUntil) return RD.drawLizard("stand", fr);
        return RD.drawBartender(fr);
      }
    },
    gonzo: {
      id: "gonzo", noun: "gonzo", room: "bar", x: 156, y: 148,
      draw: function (now) {
        var fr = Math.floor(now / 500) % 2;
        if (now < this.lizardUntil) return RD.drawLizard("sit", fr);
        return RD.drawGonzo(fr);
      }
    },
    ape: {
      id: "ape", noun: "ape", room: "bar", x: 204, y: 148,
      draw: function (now) {
        var fr = Math.floor(now / 280) % 2;
        var screech = now < this.screechUntil;
        if (now < this.lizardUntil) return RD.drawLizard("ape", fr);
        return RD.drawApe(fr, screech);
      }
    },
    woman: {
      id: "woman", noun: "woman", room: "bar", x: 236, y: 176,
      draw: function (now) {
        if (now < this.lizardUntil) return RD.drawLizard("sit", 0);
        return RD.drawWoman((now / 700) | 0);
      }
    },
    pink: {
      id: "pink", noun: "pinkguy", room: "bar", x: 102, y: 162,
      draw: function (now) {
        if (now < this.lizardUntil) return RD.drawLizard("sit", (now / 400) | 0);
        return RD.drawPink((now / 640) | 0);
      }
    },
    suit: {
      id: "suit", noun: "lizardguy", room: "bar", x: 70, y: 170,
      dir: "e", speed: 24, pause: 500,
      patrol: [
        { x: 70, y: 170 },
        { x: 96, y: 184 },
        { x: 230, y: 180 },
        { x: 255, y: 166 },
        { x: 210, y: 176 },
        { x: 130, y: 184 },
        { x: 60, y: 172 }
      ],
      draw: function (now) {
        if (now < this.lizardUntil) return RD.drawLizard("stand", 1);
        return RD.drawSuit((now / 800) | 0);
      }
    },
    guard: {
      id: "guard", noun: "guard", room: "back", x: 168, y: 162, homeX: 168,
      draw: function (now) {
        if (now < this.lizardUntil) return RD.drawLizard("brute", 0);
        return RD.drawGuard((now / 900) | 0);
      }
    }
  };

  Object.keys(RD.actors).forEach(function (id) {
    RD.actors[id].lizardUntil = 0;
    RD.actors[id].screechUntil = 0;
  });
})();
