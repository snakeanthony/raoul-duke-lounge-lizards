/* Text parser. Articles fall off. The lizards do not. */
(function () {
  var RD = window.RD = window.RD || {};

  RD.ALIAS = {
    gonzo: "gonzo", "dr gonzo": "gonzo", doctor: "gonzo", doc: "gonzo",
    attorney: "gonzo", lawyer: "gonzo", man: "gonzo", drunk: "gonzo",
    "fat man": "gonzo", "large man": "gonzo", "my attorney": "gonzo",
    ape: "ape", chimp: "ape", chimpanzee: "ape", monkey: "ape", simian: "ape",
    bartender: "bartender", lefty: "bartender", barman: "bartender",
    barkeep: "bartender", "bar keep": "bartender",
    guard: "guard", bouncer: "guard", doorman: "guard", brute: "guard",
    woman: "woman", lady: "woman", girl: "woman", patron: "woman", patrons: "woman",
    "green suit": "lizardguy", "lounge lizard": "lizardguy", lizard: "lizardguy",
    suit: "lizardguy", sideburns: "lizardguy", "man in green": "lizardguy",
    "green man": "lizardguy",
    pinkguy: "pinkguy", "pink shirt": "pinkguy", "man in pink": "pinkguy",
    "pink man": "pinkguy", "guy in pink": "pinkguy",
    bags: "bags", bag: "bags", luggage: "bags", suitcase: "bags",
    duffel: "bags", "duffel bag": "bags", "shopping bag": "bags",
    toilet: "toilet", commode: "toilet", john: "toilet", pot: "toilet", bowl: "toilet",
    stall: "stall", stalls: "stall", partition: "stall", partitions: "stall",
    urinal: "urinal", "urinal cake": "urinal", cake: "urinal", cakes: "urinal",
    sink: "sink", faucet: "sink", tap: "sink", basin: "sink",
    mirror: "mirror",
    graffiti: "graffiti", wall: "graffiti", writing: "graffiti", words: "graffiti",
    notes: "graffiti", note: "graffiti", "wall notes": "graffiti",
    towels: "towels", towel: "towels", "paper towel": "towels", "paper towels": "towels",
    "toilet paper": "tpaper", tp: "tpaper", "tp roll": "tpaper", "paper roll": "tpaper",
    "toilet roll": "tpaper", holder: "tpaper", "toilet paper holder": "tpaper",
    jukebox: "jukebox", "juke box": "jukebox", juke: "jukebox", music: "jukebox",
    tv: "tv", television: "tv", screen: "tv",
    door: "door", doors: "door",
    stairs: "stairs", staircase: "stairs", stair: "stairs", steps: "stairs",
    whiskey: "whiskey", whisky: "whiskey", drink: "whiskey", booze: "whiskey",
    scotch: "whiskey", shot: "whiskey", glass: "whiskey",
    counter: "bar",
    seats: "seats", seat: "seats", barstool: "seats", "bar stool": "seats",
    matchbook: "matchbook", matches: "matchbook", match: "matchbook",
    self: "self", me: "self", myself: "self", raoul: "self", raul: "self", duke: "self",
    cigarette: "cigarette", cig: "cigarette", smoke: "cigarette", holder: "cigarette",
    visor: "visor", sunglasses: "glasses", shades: "glasses", aviators: "glasses", glasses: "glasses", shirt: "shirt",
    "hawaiian shirt": "shirt",
    floor: "floor", carpet: "floor", ground: "floor",
    bathroom: "bathroom", restroom: "bathroom", "rest room": "bathroom",
    "mens room": "bathroom", "men's room": "bathroom", washroom: "bathroom", men: "bathroom",
    back: "back", "back room": "back", backroom: "back",
    hall: "hall", hallway: "hall", corridor: "hall",
    office: "office", "office door": "office",
    phone: "phone", "pay phone": "phone", payphone: "phone", telephone: "phone",
    machine: "machine", "cigarette machine": "machine", smokes: "machine",
    "vending machine": "machine", vendor: "machine",
    light: "light", bulb: "light", "ceiling light": "light",
    carpet: "carpet", runner: "carpet",
    wallpaper: "wallpaper", paper: "wallpaper",
    sign: "sign", leftys: "sign",
    bottles: "bottles", bottle: "bottles",
    chair: "chair", table: "table",
    bills: "money", money: "money", cash: "money", wad: "money", dollar: "money",
    bar: "bar",
    street: "street", outside: "street", sidewalk: "sidewalk", alley: "alley",
    pole: "pole", "utility pole": "pole", "telephone pole": "pole", post: "pole", flyer: "pole", notice: "pole",
    wires: "wires", wire: "wires", "power line": "wires", "power lines": "wires",
    lamp: "lamp", streetlamp: "lamp", "street lamp": "lamp", "street light": "lamp",
    hotel: "hotel", "hotel sign": "hotel",
    poster: "poster", handbill: "poster", "fist poster": "poster",
    blocks: "blocks", "glass block": "blocks", "glass blocks": "blocks",
    window: "blocks", windows: "blocks",
    trash: "trash", "trash can": "trash", "trash cans": "trash", garbage: "trash", cans: "trash",
    awning: "awning", moose: "moose", painting: "painting", picture: "painting",
    keg: "keg", kegs: "keg", barrel: "keg", barrels: "keg"
  };

  RD.resolveNoun = function (phrase) {
    if (!phrase) return "";
    var n = String(phrase).toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
    n = n.replace(/\b(a|an|the|some|my|your|please)\b/g, " ").replace(/\s+/g, " ").trim();
    if (!n) return "";
    if (n === "stool" || n === "stools" || n === "barstool" || n === "bar stool") {
      return (RD.state && RD.state.room === "bath") ? "toilet" : "seats";
    }
    if (RD.ALIAS[n]) return RD.ALIAS[n];
    var keys = Object.keys(RD.ALIAS).sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var re = new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b");
      if (re.test(n)) return RD.ALIAS[k];
    }
    return n;
  };

  var PHRASES = [
    ["look around", "look"],
    ["look inside", "lookin"],
    ["look behind", "lookin"],
    ["look under", "lookin"],
    ["look at", "look"],
    ["look in", "lookin"],
    ["look", "look"],
    ["examine", "look"],
    ["inspect", "look"],
    ["x", "look"],
    ["talk to", "talk"],
    ["speak to", "talk"],
    ["speak with", "talk"],
    ["talk with", "talk"],
    ["talk", "talk"],
    ["speak", "talk"],
    ["ask", "talk"],
    ["walk to", "go"],
    ["go to", "go"],
    ["head to", "go"],
    ["go upstairs", "stairs"],
    ["go up", "stairs"],
    ["upstairs", "stairs"],
    ["enter", "go"],
    ["climb", "go"],
    ["ascend", "go"],
    ["go", "go"],
    ["walk", "go"],
    ["up", "stairs"],
    ["pick up", "take"],
    ["pick", "take"],
    ["take", "take"],
    ["get", "take"],
    ["grab", "take"],
    ["order", "order"],
    ["purchase", "order"],
    ["buy", "order"],
    ["flush", "use"],
    ["use", "use"],
    ["open", "open"],
    ["close", "close"],
    ["knock on", "knock"],
    ["knock", "knock"],
    ["read", "read"],
    ["inventory", "inventory"],
    ["inv", "inventory"],
    ["i", "inventory"],
    ["commands", "help"],
    ["hint", "help"],
    ["help", "help"],
    ["unmute", "mute"],
    ["quiet", "mute"],
    ["mute", "mute"],
    ["sit on", "sit"],
    ["sit", "sit"],
    ["drink", "drink"],
    ["search", "lookin"]
  ];

  RD.parse = function (raw) {
    var original = raw == null ? "" : String(raw);
    var s = original.trim().toLowerCase().replace(/[?.!",]/g, " ").replace(/\s+/g, " ").trim();
    if (!s) return { verb: "", raw: original };
    if (/how much/.test(s) && /ape|chimp|monkey/.test(s)) {
      return { verb: "order", noun: "ape", raw: original };
    }
    if (/brass tacks/.test(s) && /ape|chimp|monkey/.test(s)) {
      return { verb: "order", noun: "ape", raw: original };
    }
    var m = /^(say|shout|yell|whisper)\s+(.+)$/.exec(s);
    if (m) return { verb: "say", rest: m[2], raw: original };
    if (/^tell\b/.test(s) && /lizard|ken/.test(s)) {
      return { verb: "say", rest: s, raw: original };
    }
    m = /^(give|offer|hand)\s+(.+?)\s+to\s+(.+)$/.exec(s);
    if (m) {
      return { verb: "give", noun: RD.resolveNoun(m[2]), target: RD.resolveNoun(m[3]), raw: original };
    }
    m = /^(show|flash)\s+(.+?)\s+to\s+(.+)$/.exec(s);
    if (m) {
      return { verb: "give", noun: RD.resolveNoun(m[2]), target: RD.resolveNoun(m[3]), raw: original };
    }
    for (var i = 0; i < PHRASES.length; i++) {
      var phrase = PHRASES[i][0];
      var verb = PHRASES[i][1];
      if (s !== phrase && s.indexOf(phrase + " ") !== 0) continue;
      var rest = s.slice(phrase.length).trim();
      if (verb === "stairs") return { verb: "go", noun: "stairs", raw: original };
      if (verb === "inventory" || verb === "help" || verb === "mute") {
        return { verb: verb, raw: original };
      }
      if ((phrase === "climb" || phrase === "ascend") && !rest) {
        return { verb: "go", noun: "stairs", raw: original };
      }
      rest = rest.replace(/^(to|the|a|an|at|on|in|my)\s+/, "");
      var noun = RD.resolveNoun(rest);
      if (verb === "lookin") return { verb: "look", noun: noun, prep: "in", raw: original };
      if (verb === "order") {
        if (noun === "ape") return { verb: "order", noun: "ape", raw: original };
        if (/singapore|sling|mescal/.test(rest) || rest === "drink") {
          return { verb: "order", noun: "sling", raw: original };
        }
        if (/gonzo|attorney|drunk/.test(rest) && /whiskey|drink|booze|scotch/.test(rest)) {
          return { verb: "give", noun: "whiskey", target: "gonzo", buy: true, raw: original };
        }
        return { verb: "order", noun: noun || "whiskey", raw: original };
      }
      return { verb: verb, noun: noun, rest: rest, raw: original };
    }
    return { verb: "unknown", rest: s, raw: original };
  };
})();
