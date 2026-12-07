/* Commands, the guard puzzle, and the ape's price. */
(function () {
  var RD = window.RD = window.RD || {};
  var BRASS = "Let's get down to brass tacks... how much for the ape?";

  function L() { return RD.lines; }
  function room() { return RD.state.room; }
  function narr(text, opt) {
    if (Array.isArray(text)) text = RD.pick(text, "line:" + String(text[0]).slice(0, 48));
    var o = opt || {};
    o.kind = o.kind || "narr";
    RD.say(text, o);
  }
  function raul(text, opt) {
    var o = opt || {};
    o.speaker = "Raoul Duke";
    o.kind = "raul";
    RD.say(text, o);
  }
  function gonzo(text) { RD.say(text, { speaker: "Dr. Gonzo", kind: "gonzo" }); }
  function npc(name, text) { RD.say(text, { speaker: name, kind: "npc" }); }
  function has(item) { return RD.state.inv.indexOf(item) >= 0; }
  function addItem(item) { if (!has(item)) RD.state.inv.push(item); }
  function removeItem(item) {
    var i = RD.state.inv.indexOf(item);
    if (i >= 0) RD.state.inv.splice(i, 1);
  }
  function actorByNoun(noun) {
    var ids = Object.keys(RD.actors);
    for (var i = 0; i < ids.length; i++) {
      var a = RD.actors[ids[i]];
      if (a.id === noun || a.noun === noun) return a;
    }
    return null;
  }
  function here(noun) {
    var a = actorByNoun(noun);
    return a && a.room === room() ? a : null;
  }

  function hiccupNow() {
    RD.player.poseLock = "hic";
    RD.player.poseUntil = performance.now() + 1000;
    RD.audio.hiccup();
  }
  function hiccupEnd() {
    if (RD.player.poseLock === "hic") RD.player.poseLock = null;
  }
  /* One bubble, one chirp, gone on its own. No second line of text. */
  function hiccup() {
    var token = {};
    RD.say("*hic!*", {
      kind: "hic",
      modal: false,
      onshow: function () {
        hiccupNow();
        clearTimeout(RD._hicT);
        RD._hicTok = token;
        RD._hicT = setTimeout(function () {
          if (RD._hicTok !== token) return;
          if (RD.current && RD.current.kind === "hic") RD.advance();
        }, 1000);
      },
      onclose: function () {
        if (RD._hicTok === token) {
          RD._hicTok = null;
          clearTimeout(RD._hicT);
        }
        hiccupEnd();
      }
    });
  }

  RD.describeRoom = function (full) {
    var id = room();
    if (full) {
      narr(L()[id]);
      RD.award("look_" + id, 2);
      return;
    }
    var again = L()[id + "Again"];
    if (!again) return;
    narr(RD.pick(again, id + "again"));
  };

  function buyWhiskey() {
    if (room() !== "bar") { narr(L().noBar); return false; }
    if (has("whiskey")) { narr(L().alreadyWhiskey); return false; }
    if (RD.state.money < 1) { narr(L().noMoney); return false; }
    RD.state.money -= 1;
    addItem("whiskey");
    RD.award("order_whiskey", 5);
    narr(L().orderWhiskey);
    npc("Lefty", L().leftyPour);
    return true;
  }

  RD.apeLine = function (buy) {
    if (!here("ape")) { narr(L().notHere); return; }
    RD.award("ape", 6);
    RD.actors.ape.screechUntil = performance.now() + 1500;
    RD.audio.screech();
    raul(BRASS);
    hiccup();
    if (buy) npc("Lefty", RD.pick(L().leftyNoApe, "noape"));
    narr(RD.pick(L().apeReacts, "apere"));
    if (has("whiskey")) {
      removeItem("whiskey");
      narr(L().apeSteals);
    }
    gonzo(RD.pick(L().gonzoNoApe, "gonoape"));
  };

  RD.peerApeLine = function () {
    if (RD.state.peerApeLine || room() !== "bar") return;
    RD.state.peerApeLine = true;
    RD.award("ape", 6);
    raul(BRASS);
    hiccup();
  };

  function talkGonzo() {
    RD.award("talk_gonzo", 4);
    if (!RD.state.gonzoMet) {
      RD.state.gonzoMet = true;
      gonzo(L().gonzoIntro);
      return;
    }
    if (RD.state.whiskeyGiven && !RD.state.toldPassword) {
      RD.state.toldPassword = true;
      RD.state.passwordKnown = true;
      gonzo(L().gonzoPassword);
      return;
    }
    var steps = L().gonzoSteps;
    var step = RD.state.gonzoStep || 0;
    if (steps && step < steps.length) {
      RD.state.gonzoStep = step + 1;
      gonzo(steps[step]);
      return;
    }
    gonzo(RD.pick(L().gonzoPool, "gonzo"));
  }

  function steppedTalk(stateKey, steps, laterKey, speaker) {
    var list = L()[steps];
    var step = RD.state[stateKey] || 0;
    if (list && step < list.length) {
      RD.state[stateKey] = step + 1;
      npc(speaker, list[step]);
      return;
    }
    var later = L()[laterKey];
    npc(speaker, later ? RD.pick(later, laterKey) : list[list.length - 1]);
  }

  function orderSling() {
    if (room() !== "bar") { narr(L().noBar); return; }
    if (!here("bartender")) { narr(L().notHere); return; }
    if (RD.state.slingServed) { narr(L().slingAgain); return; }
    if (RD.state.money < 2) { narr(L().noMoney); return; }
    RD.state.money -= 2;
    RD.state.slingServed = true;
    addItem("sling");
    RD.award("singapore_sling", 8);
    narr(L().slingScene);
    gonzo("Limes... what limes....");
    raul("Nevermind you rotten filth, I'll deal with this...");
    narr(L().slingServed);
  }

  function passGuard(how) {
    if (room() !== "back") {
      narr("The guard is not in this room. He is a problem you have to walk toward.");
      return;
    }
    if (RD.state.guardPassed) { narr(L().lookGuardOpen); return; }
    if (how === "item" && !has("matchbook")) { narr(L().noMatch); return; }
    RD.state.guardPassed = true;
    RD.state.passwordKnown = true;
    RD.actors.guard.x = 270;
    RD.award("password", 15);
    RD.audio.door();
    if (how === "item") {
      removeItem("matchbook");
      narr(L().guardItem);
    } else {
      narr(L().guardWord);
    }
    npc("Guard", L().guardSpeak);
  }

  RD.stairsBlocked = function () {
    var now = performance.now();
    if (RD._blockAt && now - RD._blockAt < 3200) return;
    RD._blockAt = now;
    narr(L().stairsBlocked);
    npc("Guard", RD.pick(L().guardBlock, "gblock"));
  };

  RD.startClimb = function () {
    if (RD.player.climbing || RD.mode !== "play") return;
    RD.player.climbing = true;
    RD.player.path = null;
    RD.player.then = null;
    RD.player.dir = "n";
    RD.award("stairs", 12);
    narr(L().climb, {
      onclose: function () { RD.finishDemo(); }
    });
  };

  RD.finishDemo = function () {
    RD.mode = "end";
    RD.audio.sting();
    var s = RD.state.score;
    narr("END OF DEMO. You climbed out of the terrarium and into the margin of the page. Score: " + s + " of 222. The lizards will have to wait. Above Lefty's the dark is full of lawyers, bats, and a story this bar is not licensed to finish.");
    var hint = document.getElementById("hint");
    if (hint) hint.textContent = "Press Enter to play Lefty's again.";
  };

  function tryStairs() {
    if (room() !== "back") {
      narr("The only stairs are in the back, behind a man who has made a career of being in the way.");
      return;
    }
    if (!RD.state.guardPassed) { RD.stairsBlocked(); return; }
    RD.startClimb();
  }

  function goRoom(id) {
    if (room() === id) { narr(L().already); return; }
    var exits = (RD.rooms[room()] && RD.rooms[room()].exits) || [];
    var direct = false;
    for (var i = 0; i < exits.length; i++) if (exits[i].to === id) direct = true;
    if (direct) { RD.walkToExit(id); return; }
    if (room() === "bar" && id === "bath") { RD.walkToExit("hall"); return; }
    if (room() === "bath" && id === "bar") { RD.walkToExit("hall"); return; }
    if (room() === "hall" && id === "back") {
      narr("The back room does not open onto this hall. That door is still in the bar, red, and guarded by a man who has made a career of a staircase.");
      return;
    }
    narr(L().needBar);
  }

  function nearestExit() {
    var exits = (RD.rooms[room()] && RD.rooms[room()].exits) || [];
    var best = null;
    var bd = 1e9;
    for (var i = 0; i < exits.length; i++) {
      var ex = exits[i];
      var d = Math.hypot(RD.player.x - (ex.x + ex.w / 2), RD.player.y - (ex.y + ex.h / 2));
      if (d < bd) { bd = d; best = ex; }
    }
    return best;
  }

  function openDoor() {
    var ex = nearestExit();
    if (!ex) { narr("There is no door here that will admit you."); return; }
    RD.walkToExit(ex.to);
  }

  function useToilet() {
    if (room() !== "bath") {
      narr("There is no toilet here, unless you count the bar, which several people do.");
      return;
    }
    RD.audio.flush();
    RD.award("toilet", 4);
    if (!RD.state.matchbookFound) {
      RD.state.matchbookFound = true;
      RD.state.passwordKnown = true;
      addItem("matchbook");
      RD.award("matchbook", 8);
      narr(L().toiletFind);
    } else narr(L().toiletAgain);
  }

  function look(cmd) {
    var noun = cmd.noun || "";
    if (!noun || noun === "room" || noun === "around") {
      RD.describeRoom(true);
      return;
    }
    if (noun === "self") { narr(L().self); RD.award("look_self", 1); return; }
    if (noun === "cigarette") { narr(L().cigarette); return; }
    if (noun === "visor") { narr(L().visor); return; }
    if (noun === "glasses") { narr(L().glasses); return; }
    if (noun === "shirt") { narr(L().shirt); return; }
    if (noun === "money") { narr(L().lookMoney + " You are down to $" + RD.state.money + "."); return; }
    if (noun === "whiskey") {
      narr(has("whiskey") ? L().lookWhiskey : "You have no whiskey. Lefty does, and he charges a dollar for the introduction.");
      return;
    }
    if (noun === "matchbook") {
      if (!has("matchbook")) { narr(L().noMatch); return; }
      RD.state.passwordKnown = true;
      narr(L().readMatch);
      return;
    }
    if (noun === "floor") { narr(L().lookFloor); return; }
    if (noun === "bathroom") {
      narr(room() === "bath" ? L().bath : (room() === "hall" ? "RESTROOM is the door at the far end of this hall. The literature is on the other side of it." : "The restroom is down the hall off the bar. The arch is marked HALL. The door at the end of that is marked RESTROOM."));
      return;
    }
    if (noun === "back") {
      narr(room() === "back" ? L().back : "The back room is through the door marked BACK. Something large keeps the stairs.");
      return;
    }
    var who = here(noun);
    if (noun === "gonzo") {
      if (!who) { narr(L().notHere); return; }
      narr(L().lookGonzo); RD.award("look_gonzo", 1); return;
    }
    if (noun === "ape") {
      if (!who) { narr(L().notHere); return; }
      narr(L().lookApe); RD.award("look_ape", 1); return;
    }
    if (noun === "bartender") {
      if (!who) { narr(L().notHere); return; }
      narr(L().lookBartender); RD.award("look_bartender", 1); return;
    }
    if (noun === "woman") {
      if (!who) { narr(L().notHere); return; }
      narr(L().lookWoman); RD.award("look_woman", 1); return;
    }
    if (noun === "lizardguy") {
      if (!who) { narr(L().notHere); return; }
      narr(L().lookSuit); RD.award("look_suit", 1); return;
    }
    if (noun === "guard") {
      if (!who) { narr(L().notHere); return; }
      narr(RD.state.guardPassed ? L().lookGuardOpen : L().lookGuard);
      RD.award("look_guard", 1);
      return;
    }
    if (room() === "street") {
      if (noun === "sign" || noun === "awning") { narr(L().lookSignOut); return; }
      if (noun === "door") { narr(L().lookDoorOut); return; }
      if (noun === "poster") { narr(L().lookPoster); return; }
      if (noun === "street") { narr(L().lookRoad); return; }
      if (noun === "alley") { narr(L().lookAlley); return; }
      if (noun === "sidewalk" || noun === "floor") { narr(L().lookWalk); return; }
      if (noun === "pole") { narr(L().lookPole); return; }
      if (noun === "wires") { narr(L().lookWires); return; }
      if (noun === "lamp") { narr(L().lookLamp); return; }
      if (noun === "hotel") { narr(L().lookHotel); return; }
      if (noun === "blocks") { narr(L().lookBlocks); return; }
      if (noun === "trash") { narr(L().lookTrash); return; }
    }
    if (room() === "bar") {
      if (noun === "moose") { narr(L().lookMoose); return; }
      if (noun === "bags") { narr(L().lookBags); return; }
      if (noun === "pinkguy") {
        if (!here("pinkguy")) { narr(L().notHere); return; }
        narr(L().lookPink); return;
      }
      if (noun === "painting") { narr(L().lookPainting); return; }
      if (noun === "jukebox") {
        narr(RD.audio.usingFile() ? L().lookJukeFile : L().lookJuke);
        RD.award("jukebox", 1);
        return;
      }
      if (noun === "tv") { narr(L().lookTv); RD.award("tv", 1); return; }
      if (noun === "bar") { narr(L().lookBar); return; }
      if (noun === "bottles") { narr(L().lookBottles); return; }
      if (noun === "seats") { narr(L().lookSeats); return; }
      if (noun === "sign") { narr(L().lookSign); return; }
      if (noun === "table") { narr(L().lookTable); return; }
      if (noun === "door") { narr(L().lookDoorBar); return; }
      if (noun === "hall") { narr("The arch marked HALL. Beyond it is a dim corridor with a bad bulb. The restroom is the door at the far end, which is how a bar keeps its plumbing at a rumor."); return; }
    }
    if (room() === "bath") {
      if (noun === "toilet" || (noun === "stall" && cmd.prep === "in")) {
        if (cmd.prep === "in" || noun === "toilet") {
          if (!RD.state.matchbookFound && (cmd.prep === "in" || noun === "toilet")) {
            /* looking in the toilet finds the exhibit; looking at it describes it */
          }
        }
      }
      if (noun === "toilet" && cmd.prep === "in") { useToilet(); return; }
      if (noun === "toilet") { narr(L().lookToilet); return; }
      if (noun === "stall") { narr(L().lookStall); return; }
      if (noun === "urinal") { narr(L().lookUrinal); return; }
      if (noun === "sink") { narr(L().lookSink); return; }
      if (noun === "mirror") { narr(L().lookMirror); return; }
      if (noun === "towels") { narr(L().lookTowels); return; }
      if (noun === "tpaper") { narr(L().lookPaper); return; }
      if (noun === "graffiti") { narr(L().graffiti); RD.award("graffiti", 4); return; }
      if (noun === "floor") { narr("Green-gray tile with a few honest cracks, a stain that filed early, and crumpled towels that lost the argument with gravity."); return; }
      if (noun === "door") { narr("The door out. A dim hall is on the other side. The bar is past that, still full of reptiles and your attorney."); return; }
    }
    if (room() === "hall") {
      if (noun === "phone") { narr(L().lookHallPhone); return; }
      if (noun === "machine") { narr(L().lookHallMachine); return; }
      if (noun === "painting") { narr(L().lookHallPainting); return; }
      if (noun === "office") { narr(L().lookHallOffice); return; }
      if (noun === "light" || noun === "lamp") { narr(L().lookHallLight); return; }
      if (noun === "carpet" || noun === "floor") { narr(L().lookHallCarpet); return; }
      if (noun === "wallpaper") { narr(L().lookHallPaper); return; }
      if (noun === "door") { narr("Two doors that open and one that does not. BAR is back to the tank. RESTROOM is at the far end. OFFICE is a rumor with a knob."); return; }
      if (noun === "bathroom") { narr("RESTROOM, lettered above the far door. The wood is unimpressed. The graffiti is on the other side."); return; }
    }
    if (room() === "back") {
      if (noun === "stairs") {
        narr(RD.state.guardPassed ? L().lookStairsOpen : L().lookStairs);
        return;
      }
      if (noun === "chair") { narr(L().lookChair); return; }
      if (noun === "door") { narr("A door back to the bar, and a staircase pretending to be a door with ambition."); return; }
      if (noun === "graffiti") { narr("The only writing back here is the guard's face, and it says no."); return; }
    }
    narr(L().notHere);
  }

  function talk(cmd) {
    var noun = cmd.noun || "";
    if (!noun) { narr("Talk to whom? The bats are not taking questions."); return; }
    if (noun === "self") { raul(RD.pick(L().selfTalk, "selftalk")); return; }
    if (noun === "ape") { RD.apeLine(false); return; }
    if (noun === "gonzo") {
      if (!here("gonzo")) { narr(L().notHere); return; }
      talkGonzo();
      return;
    }
    if (noun === "bartender") {
      if (!here("bartender")) { narr(L().notHere); return; }
      RD.award("talk_bartender", 3);
      if (!RD.state.slingServed) { orderSling(); return; }
      steppedTalk("leftyStep", "leftyAfter", "leftyLater", "Lefty");
      return;
    }
    if (noun === "woman") {
      if (!here("woman")) { narr(L().notHere); return; }
      RD.award("talk_woman", 1);
      steppedTalk("womanStep", "womanSteps", "womanMore", "Woman");
      return;
    }
    if (noun === "lizardguy") {
      if (!here("lizardguy")) { narr(L().notHere); return; }
      RD.award("talk_suit", 1);
      steppedTalk("suitStep", "suitSteps", "suitMore", "Man in the green suit");
      return;
    }
    if (noun === "pinkguy") {
      if (!here("pinkguy")) { narr(L().notHere); return; }
      steppedTalk("pinkStep", "pinkSteps", "pinkMore", "Man in the pink shirt");
      return;
    }
    if (noun === "phone") {
      if (room() !== "hall") { narr(L().notHere); return; }
      narr(L().talkHallPhone);
      return;
    }
    if (noun === "guard") {
      if (!here("guard")) { narr(L().notHere); return; }
      RD.award("talk_guard", 3);
      if (RD.state.guardPassed) { npc("Guard", L().guardTalkOpen); return; }
      steppedTalk("guardStep", "guardSteps", "guardMore", "Guard");
      return;
    }
    narr(L().talkThing);
  }

  function go(cmd) {
    var n = cmd.noun || "";
    if (n === "stairs") { tryStairs(); return; }
    if (n === "bathroom") { goRoom("bath"); return; }
    if (n === "hall") { goRoom("hall"); return; }
    if (n === "back") { goRoom("back"); return; }
    if (n === "bar") { goRoom("bar"); return; }
    if (n === "street") { goRoom("street"); return; }
    if (n === "out" || n === "exit" || n === "leave" || n === "outside") {
      if (room() === "bar") { narr(L().outside); return; }
      goRoom("bar");
      return;
    }
    if (n === "door") { openDoor(); return; }
    var a = here(n);
    if (a) { RD.walkNear(a); return; }
    narr(L().noGo);
  }

  function take(cmd) {
    var n = cmd.noun || "";
    if (n === "ape") { RD.apeLine(true); return; }
    if (n === "matchbook") {
      if (has("matchbook")) { narr("The matchbook is already in a pocket that may not legally exist."); return; }
      if (room() === "bath") { useToilet(); return; }
      narr(L().noMatch);
      return;
    }
    if (n === "whiskey") {
      if (has("whiskey")) { narr(L().alreadyWhiskey); return; }
      buyWhiskey();
      return;
    }
    if (n === "money") { narr("The wad stays where it is. Picking it up would mean putting it down, and you have not done that."); return; }
    narr("You can't take that. Most of it would press charges.");
  }

  function give(cmd) {
    var n = cmd.noun || "";
    var t = cmd.target || "";
    if (cmd.buy && n === "whiskey" && t === "gonzo") {
      if (!has("whiskey") && !buyWhiskey()) return;
    }
    if (n === "whiskey" && t === "gonzo") {
      if (!here("gonzo")) { narr(L().notHere); return; }
      if (!has("whiskey")) {
        narr("You have no whiskey in hand. ORDER WHISKEY, unless the wad is already a memory.");
        return;
      }
      removeItem("whiskey");
      RD.state.whiskeyGiven = true;
      RD.state.passwordKnown = true;
      RD.state.toldPassword = true;
      RD.award("give_whiskey", 12);
      narr(L().giveGonzo);
      gonzo(L().gonzoPassword);
      return;
    }
    if (n === "whiskey" && t === "ape") {
      if (!has("whiskey")) { narr("You have no whiskey to surrender. The ape looks willing to wait, which is worse."); return; }
      narr(L().giveApeNarr);
      RD.apeLine(false);
      return;
    }
    if (n === "whiskey" && t === "bartender") {
      npc("Lefty", "\"I don't drink the inventory,\" Lefty says. \"That's how the inventory starts drinking you.\"");
      return;
    }
    if (n === "matchbook" && (t === "guard" || t === "door" || t === "stairs")) {
      passGuard("item");
      return;
    }
    if (n === "ape") { RD.apeLine(true); return; }
    narr(L().noGive);
  }

  function use(cmd) {
    var n = cmd.noun || "";
    if (n === "toilet" || n === "stall") { useToilet(); return; }
    if (n === "sink") {
      if (room() !== "bath") { narr(L().notHere); return; }
      RD.award("sink", 1);
      RD.audio.flush();
      narr(L().sink);
      return;
    }
    if (n === "door") { openDoor(); return; }
    if (n === "office") { narr(L().useHallOffice); return; }
    if (n === "phone") {
      if (room() !== "hall") { narr(L().notHere); return; }
      narr(L().useHallPhone);
      return;
    }
    if (n === "machine") {
      if (room() !== "hall") { narr(L().notHere); return; }
      narr(L().useHallMachine);
      return;
    }
    if (n === "whiskey") { drink(); return; }
    if (n === "matchbook") {
      if (room() === "back" && has("matchbook")) { passGuard("item"); return; }
      if (!has("matchbook")) { narr(L().noMatch); return; }
      RD.state.passwordKnown = true;
      narr(L().readMatch);
      return;
    }
    if (n === "jukebox") { narr(L().useJuke); return; }
    if (n === "stairs") { tryStairs(); return; }
    if (n === "ape") { RD.apeLine(false); return; }
    narr(L().noUse);
  }

  function say(cmd) {
    var phrase = (cmd.rest || "").toLowerCase();
    if (/ken sent/.test(phrase)) {
      if (room() === "back") npc("Guard", L().guardKen);
      else narr("You invoke a name from a different lounge. Nothing with scales answers.");
      return;
    }
    if (/lizard/.test(phrase) && /sent/.test(phrase)) {
      RD.state.passwordKnown = true;
      if (room() === "back") passGuard("word");
      else narr(L().saidElsewhere);
      return;
    }
    narr(RD.pick(L().sayNothing, "say"));
  }

  function inventory() {
    var items = ["$" + RD.state.money + " in damp bills", "a lit cigarette in a holder", "a green visor (welded on)", "yellow aviators", "a brown briefcase"];
    if (has("whiskey")) items.push("a glass of Lefty's whiskey");
    if (has("sling")) items.push("a Singapore Sling with mescal on the side");
    if (has("matchbook")) items.push("a soggy matchbook");
    narr("You take stock, which is an act of fiction. You are carrying: " + items.join("; ") + ".");
  }

  function drink() {
    if (!has("whiskey")) {
      narr("You have nothing to drink but the air, and the air is forty proof paranoia.");
      return;
    }
    removeItem("whiskey");
    narr(L().drinkSelf);
    if (here("gonzo")) gonzo(L().gonzoSawDrink);
  }

  RD.verbs = {
    handle: function (raw) {
      var cmd = RD.parse(raw || "");
      RD.echo = String(raw || "").trim();
      if (!cmd.verb) { narr(L().empty); return; }
      var table = {
        look: look, talk: talk, go: go, take: take, give: give, use: use,
        open: function (c) {
          if (c.noun === "office") { narr(L().useHallOffice); return; }
          if (!c.noun || c.noun === "door" || c.noun === "stall") {
            if (c.noun === "stall") { narr(L().stallDoor); return; }
            openDoor();
            return;
          }
          if (c.noun === "matchbook") { use(c); return; }
          narr("It doesn't open. Most things in here are already too open.");
        },
        knock: function () {
          RD.audio.door();
          if (room() === "street") narr(L().knockStreet);
          else if (room() === "bar") narr(L().knockBar);
          else if (room() === "bath") narr(L().knockBath);
          else if (room() === "hall") narr("You knock. The office does not answer. The restroom door does not answer. The pay phone clears its throat and decides you are not a call.");
          else narr(L().knockBack);
        },
        order: function (c) {
          if (c.noun === "ape") { RD.apeLine(true); return; }
          if (c.noun === "sling" || c.noun === "drink") { orderSling(); return; }
          if (c.noun && c.noun !== "whiskey" && c.noun !== "bartender" && c.noun !== "bar") {
            narr(L().notWhiskey);
            return;
          }
          buyWhiskey();
        },
        say: say,
        read: function (c) {
          if (!c.noun || c.noun === "graffiti" || c.noun === "wall") { look({ noun: "graffiti" }); return; }
          if (c.noun === "matchbook") { use({ noun: "matchbook" }); return; }
          if (c.noun === "sign") { look({ noun: "sign" }); return; }
          narr("There is nothing there you can read that you have not already regretted.");
        },
        inventory: inventory,
        help: function () { narr(L().help); },
        mute: function () {
          RD.audio.unlock();
          RD.audio.toggle();
          narr(RD.audio.isMuted() ? "You stuff the music into a pocket. The bats complain." : "The strumming comes back, mellow and guilty. Somewhere a porch approves.");
        },
        sit: function () { narr(L().sit); },
        drink: drink,
        close: function () { narr("You close nothing. The night is already too closed."); },
        unknown: function () { narr(RD.pick(L().unknown, "unk")); }
      };
      var fn = table[cmd.verb] || table.unknown;
      fn(cmd);
    }
  };
})();
