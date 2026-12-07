/* Original gonzo narration. No film quotes. */
(function () {
  var RD = window.RD = window.RD || {};
  var bags = {};
  var last = {};

  /* Shuffle bag: every line plays once before any line repeats. */
  RD.pick = function (arr, key) {
    if (!arr) return "";
    if (typeof arr === "string") return arr;
    if (!arr.length) return "";
    var bag = bags[key];
    if (!bag || !bag.length) {
      bag = [];
      var i;
      for (i = 0; i < arr.length; i++) bag.push(i);
      for (i = bag.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = bag[i];
        bag[i] = bag[j];
        bag[j] = tmp;
      }
      if (bag.length > 1 && bag[0] === last[key]) {
        tmp = bag[0];
        bag[0] = bag[1];
        bag[1] = tmp;
      }
      bags[key] = bag;
    }
    var idx = bag.shift();
    last[key] = idx;
    return arr[idx];
  };

  RD.lines = {
    street: "You are on the sidewalk outside Lefty's. The sky is navy and stingy with its stars. The bar wears red brick, chipped in a few honest places, with big windows crowded in beside a red door set back in its jamb. Pink neon still spells the name, and the martini in it is green and unconvinced. A pole, a lamp, and three tired wires keep the block humble. A blue HOTEL sign is bolted to the same brick. The alley is still to the right, and the sidewalk has a crack, a crushed can, and a wrapper.",
    streetAgain: [
      "The sidewalk again. The neon is still arguing with the dark.",
      "Back outside. The lamp puddle has not filed for divorce.",
      "Same brick, same crack, same crushed can. The night does not do new.",
      "You step out. The alley pretends it did not miss you."
    ],
    lookPole: "A wooden pole with the posture of a witness who has already been paid. A yellow notice is stapled to it. The notice has given up on being read, which is the only honest thing on this block besides the door.",
    lookWires: "Three black lines sag across the front of the bar like a bad alibi. They hum at a pitch your fillings understand. You do not touch them. The night is already overcharged.",
    lookLamp: "A lamp at the end of a tired arm, spilling a cheap yellow puddle on the sidewalk. Inside the puddle you look briefly employable. Outside it, the usual arrangement.",
    lookHotel: "HOTEL, stacked in blue neon on the brick of Lefty's itself, up by the second-floor window. There is no next door. No vacancy is implied by the dark. The sign glows anyway, which is the whole business model.",
    lookBlocks: "Big windows, close enough to the door to hear the neon buzz, and a smaller one on the upper floor to either side. Dark glass, a wood mullion, a little warm light that does not invite you in. The brick around them is tired in the honest way.",
    lookTrash: "Two metal cans in the alley, dented into a small legal system. One of them has a lid. Neither of them has a future. They smell like the truth, which is to say like beer and a wet cigarette.",
    bar: "Lefty's. The walls are a swimming-pool blue that has seen things. The floor is a grid of sickly green tile. A long bar of dark wood holds the middle of the room like a witness stand. Your attorney is on a stool. A chimpanzee is negotiating with a glass. A jukebox sulks on the left. A moose head on the blue wall is judging the entire docket. A red door waits on the right. An arch on the left is marked HALL, and it smells like carpet that has given up.",
    bath: "The restroom is green, cracked, and taking it personally. Stalls along the far wall, a urinal with opinions, a sink under a dingy mirror, and a wooden door that still leads out. The light is a guilty fluorescent. It smells like lime, panic, and a janitor who quit on principle.",
    back: "Behind the red door the walls are the green of a pool table that lost. The floor is yellow and untrustworthy. Red stairs climb into a private dark. A guard the size of a vending machine sits in the way. A few kegs mind their own business.",
    hall: "A short, mean corridor between the tank and the plumbing. The wallpaper is the color of a bruised peach and it is losing. A red runner goes the length of the floor and has been walked into a confession. A pay phone sulks on the left. A cigarette machine glows like a small bad church. A tacky sunset hangs in a gold frame that is trying too hard. OFFICE is shut. RESTROOM is at the far end, under a ceiling bulb that cannot decide if it is employed.",
    barAgain: [
      "Lefty's again. The tile is still keeping minutes.",
      "Back in the blue room. Your attorney has not improved.",
      "The bar receives you like a tab that learned to walk.",
      "Same wood, same moose, same bad ideas on stools."
    ],
    bathAgain: [
      "The restroom again. The porcelain remembers.",
      "Back among the graffiti. It has not become kinder.",
      "The restroom takes you back without enthusiasm.",
      "Lime, panic, and the same fluorescent guilt."
    ],
    backAgain: [
      "The back room. The guard is still a profession.",
      "Stairs, kegs, and the same large opinion.",
      "You return. The dark has not hired a friendlier man.",
      "Behind the red door, nothing has been pardoned."
    ],
    hallAgain: [
      "The hall again. The bulb is still undecided.",
      "Back in the corridor. The runner knows your shoes.",
      "Peeling tan, red carpet, RESTROOM still at the end.",
      "The pay phone does not get up to greet you."
    ],
    self: "You check the inventory of your own body: a balding dome under a green visor the color of a casino pool at 4 a.m., yellow aviators with teardrop lenses and a thin gold bar, a teal Hawaiian shirt worn open over a plain white undershirt, hibiscus in magenta and yellow, khaki shorts to the knee, white socks, white sneakers, and a brown briefcase with a brass clasp sweating in one hand. A cigarette holder is clamped in your teeth and stuck straight out, the tip still lit. You are Raoul Duke. The drugs are kicking in on schedule. Everything with a pulse looks provisional.",
    cigarette: "The holder is clamped in your teeth and sticks straight out, level as a filed motion. The tip is lit. Every so often a little smoke does the rest of the talking.",
    visor: "The visor is translucent green, like a motel pool seen from underneath. It keeps the bats filed under 'later.'",
    glasses: "Yellow aviators. Teardrop lenses, a wire frame, a gold bar across the top, and a pinpoint of light on each lens like a tiny alibi. They tint the room the color of a cheap sunset.",
    shirt: "The shirt is a Hawaiian felony in teal, with magenta hibiscus and yellow centers, worn open over a plain white undershirt. You love it. The room is afraid of it.",
    lookGonzo: "Dr. Gonzo, your attorney: two hundred and some pounds of open red shirt, probable cause, and a mustache with its own practice. A gold chain is trying to escape his chest hair and losing. He is smiling in a way that will be entered into evidence.",
    lookApe: "A chimpanzee in a state of perfect legal ambiguity, perched on a stool with a drink he did not pay for. His eyes contain the entire history of bad ideas. One hand is a fist. The other is a thesis.",
    lookBartender: "The bartender — Lefty, or a man currently renting the name — is built out of forearms and skepticism. White shirt. Face like a closed tab. He polishes a glass that has already seen too much and will be called as a witness.",
    lookWoman: "A woman with a tower of hair and a dress the color of a warning label. She sips something pink and watches the room as if she has already read the deposition. For a second her earrings are eyes. Then they are earrings. You decide this is a medical event and not a romance.",
    lookSuit: "A thin man in a green suit so shiny it qualifies as a moist environment. Sideburns. A drink. The posture of a gecko who learned to loiter. He is a lounge lizard in the original, taxonomic sense. Talking to him is how scales start.",
    lookGuard: "A bouncer of industrial dimensions, seated like a checkpoint. Bald. Arms crossed over a shirt that gave up. The stairs behind him go up. You do not, not yet. He smells like aftershave and venue policy.",
    lookGuardOpen: "The guard has hauled himself to one side. He looks like a refrigerator that lost an argument. The stairs are a rumor that has agreed to be true.",
    lookJuke: "The jukebox glows like a campfire that hired a rhythm section. Something mellow is strumming in there, early-seventies and unhurried, a sing-along from a porch you do not remember standing on. Your foot taps. This is how rooms like this collect souls.",
    lookJukeFile: "The jukebox has accepted a record from outside the building. It plays whatever you slipped into the machine. You do not ask about the license. The license does not ask about you. The strum, or whatever replaced it, keeps the lizards in their seats.",
    lookTv: "The television is performing static and, occasionally, a nature special about you. A green face blooms in the snow and collapses into a commercial for cologne. You feel seen, which is unforgivable.",
    lookBar: "The bar is a long wooden witness stand. The front of it has been kicked by better men and worse. Bottles stand behind it like a jury that has already voted.",
    lookBottles: "A jury of bottles. Green, amber, one clear enough to be a lie. None of them will testify unless Lefty pours.",
    lookSeats: "Stools with the dignity of old conspirators. One of them is supporting your attorney. Another is supporting a chimpanzee. The rest are recruiting.",
    lookSign: "LEFTY'S, in letters the color of a warning flare. The apostrophe is doing more work than the bartender.",
    lookTable: "A cocktail table with two drinks and no visible owners of record. The pink one belongs to the hair. The other may belong to the evening.",
    lookFloor: "The floor is wood that has heard every alibi in the county. It grips your shoes like it recognizes them.",
    lookMoney: "A damp wad of small bills. It smells like a pocket and a poor decision. It spends. That is its only virtue.",
    lookWhiskey: "A short glass of Lefty's whiskey. It smells like a motel Bible that learned to burn. The surface trembles when the drugs make a speech.",
    lookDoorBar: "Two ways deeper, and one way that is not in this demo. HALL is the arch on the left: a dim corridor, and the restroom is the door at the end of that. BACK is the red door, a man, and a staircase. The front door, the one that leads to the rest of the city, can wait.",
    lookHallPhone: "A pay phone the color of a rented conscience. The handset is warm, which is not how plastic works. You lift it an inch and the dial tone knows your middle name, then pretends it was static. You put it back. The cord sways like it has an opinion.",
    lookHallMachine: "A cigarette machine with a window full of packs in colors the law has not approved. The slot is optimistic. A paper tongue sticks out of the dispenser, blank, as if the machine tried to write you a note and thought better of it.",
    lookHallPainting: "A sunset painted by someone who had heard of horizons secondhand. Orange, a red sun, a strip of water, and one bird that is either leaving or being fired. The gold frame is the most honest thing in the picture. It admits it is a frame.",
    lookHallOffice: "OFFICE, in letters that have been polished by people who were not invited in. The door is locked. The little window is dark. Whatever Lefty files in there, it files back.",
    lookHallLight: "One bulb, doing the work of a guilty conscience. It flares, it sulks, it flares. The hall is briefly a place you could be seen in, and then it thinks better of that.",
    lookHallCarpet: "A red runner worn down the middle to the color of an old alibi. There is a stain, a pale burn, and a cigarette butt that has already testified. The carpet knows the way to the restroom and is not proud of it.",
    lookHallPaper: "Wallpaper in a faded lounge tan, striped like a cheap alibi, peeling in four places to a red that is older than the tan. You do not touch the curl. Curls in wallpaper are how rooms start telling on you.",
    useHallPhone: "You pick up the pay phone. There is no dial tone. There is a small wet click, and then a recorded voice, cheerful and reptilian, says it already has your number and will hold. You hang up. The bulb flickers in agreement.",
    useHallMachine: "You feed the cigarette machine a theory and a dollar's worth of hope. It coughs, thinks, and drops nothing. The window of packs looks back at you like a jury that has seen the holder already in your teeth and finds a second cigarette redundant.",
    useHallOffice: "The office door does not open. The knob turns a polite quarter-inch and then remembers its job. Lefty's books are not a tourist attraction.",
    talkHallPhone: "You talk into the pay phone without lifting it, which is either efficiency or a symptom. Something on the line breathes in a rhythm that is not quite human and not quite busy signal. It says your name wrong, on purpose, and then the line goes back to being a wall.",
    lookToilet: [
      "A porcelain confessional at human size. Bowl, seat, tank, and a rumor of exhibits under the rim.",
      "The toilet is ordinary enough to be sinister. Something about the seat suggests a clue with a staple.",
      "White china, a tired tank, and the posture of a witness who has already talked once."
    ],
    lookStall: [
      "Two closed doors and one ajar. The open stall frames a toilet and a roll of paper that has seen worse nights.",
      "Partitions the color of old soup. One door hangs open like a witness who might still talk.",
      "The stalls keep their distance from each other. The middle one forgot how."
    ],
    lookUrinal: [
      "A wall-mounted white trough with a cake nobody should negotiate with. The drain has a personal history.",
      "Porcelain for standing arguments. It smells like ammonia and a warning you already ignored.",
      "The urinal keeps its counsel. The cake does not."
    ],
    lookSink: [
      "A small sink under a faucet that arrives reluctant. It has washed guilt and glitter in equal measure.",
      "Basin, pedestal, and a tap ready to plead. Your hands will leave, but the guilt will keep a deposit.",
      "A sink at honest height. The porcelain remembers every rinse it did not finish."
    ],
    lookMirror: [
      "The dingy mirror shows a man with a visor and a bent cigarette. A crack cuts his left eye in half, which feels editorial.",
      "Smudges, a hairline fracture, and your own face filing a complaint. For a blink the tiles behind you grow scales.",
      "A cheap rectangle of glass that has fogged, cleared, and given up. It still knows you."
    ],
    lookTowels: [
      "Crumpled paper towels on the tile, each one a dropped alibi. None of them will mop anything now.",
      "White wads on the floor. Someone dried their hands and then abandoned the evidence.",
      "A few spent towels, flattened into the cracks. The floor is collecting affidavits."
    ],
    lookPaper: [
      "A roll on a metal arm inside the open stall. Half gone, still willing, slightly judgmental.",
      "Toilet paper on a holder that has not been replaced since the Carter administration of bad ideas.",
      "The roll turns with a squeak. It has heard every stall confession in the county."
    ],
    graffiti: [
      "You read the small notes, scratched and marked low on the plaster:\n\nFOR A GOOD TIME CALL 555-LIZD\nDONT EAT THE URINAL CAKES\nASK LAWYER\nREPTILES\n\nSomewhere in that mess is a legal strategy. The wall is not ready to say the stairs sentence for you.",
      "Marker philosophy at eye level for a shorter crime:\n\nFOR A GOOD TIME CALL 555-LIZD\nDONT EAT THE URINAL CAKES\nASK LAWYER\nREPTILES\n\nYour attorney would bill you for reading it aloud.",
      "The notes are smaller than the old manifesto, and somehow meaner:\n\nFOR A GOOD TIME CALL 555-LIZD\nDONT EAT THE URINAL CAKES\n\nPlus a lawyer and some reptiles. The usual docket."
    ],
    lookStairs: "Stairs. They go up into a dark that charges a cover. A large man is the cover.",
    lookStairsOpen: "The stairs are clear. They smell like cologne, ozone, and the end of a demo.",
    lookChair: "A chair built for a man who sits the way other men build walls. It is occupied, or it was, and it remembers the weight.",
    gonzoIntro: "As your attorney, I advise you to sit down, which I have already done for both of us, and to buy a whiskey. The night is filing motions. We should answer with brown liquor and a bad plan.",
    gonzoPool: [
      "As your attorney, I advise you to order the whiskey before the whiskey retains counsel of its own.",
      "As your attorney, I advise you that the bartender has already heard your alibi and billed you for the privilege of forgetting it.",
      "As your attorney, I advise you NOT to buy the ape. The ape is a foreign national, possibly a union, and absolutely a mistake with thumbs.",
      "As your attorney, I advise you to read the wall in the restroom. It is libel, gospel, and the only newspaper still telling the truth.",
      "As your attorney, I advise you to keep that visor down. Without it the bats will file you under perishable.",
      "As your attorney, I advise you that the jukebox is a witness, the television is already lying, and the carpet has flipped.",
      "As your attorney, I advise you to stop peering into people's pores. The last face you inspected tried to molt, and we are not insured for molting.",
      "As your attorney, I advise you that the slab of a man by the stairs answers to reptiles. I will deny I said this in any court, including the one inside your skull.",
      "As your attorney, I advise you that the sink has a grudge, and you should wash your hands only if you want the grudge to know your name.",
      "As your attorney, I advise you to treat a matchbook, if the toilet produces one, as exhibit A. It will be damp. So is the case.",
      "As your attorney, I advise you that climbing those stairs ends the demo and begins the indictment. I find both outcomes professionally interesting.",
      "As your attorney, I advise you that this room is where the drugs keep office hours. Be polite. They have tenure.",
      "As your attorney, I advise you NOT to drink the whiskey yourself. I have cross-examined it. The verdict was guilty, and also delicious, which is how they get a conviction.",
      "As your attorney, I advise you to ignore the green suit. He is a lounge lizard in the taxonomic sense. Talking to him is how scales start.",
      "As your attorney, I advise you that savage is the dress code, weird is the house special, and bad craziness is simply the name of the evening."
    ],
    gonzoPassword: "As your attorney, I advise you to walk up to that bouncer — the one built like a meat locker with a resentful pulse — and tell him, in a clear voice, that the lizards sent you. Then take the stairs. If he asks who represents you, describe me inaccurately.",
    gonzoNoApe: [
      "As your attorney, I advise you NOT to buy the ape. We can barely fund the whiskey, and the ape looks like he bills by the hour.",
      "As your attorney, I advise you NOT to buy the ape. He has counsel, a tail, and a better grasp of the room than either of us.",
      "As your attorney, I advise you NOT to buy the ape. Possession of that chimpanzee would be a felony in nine states and a lifestyle in the tenth.",
      "As your attorney, I advise you NOT to buy the ape. I say this as a friend, a lawyer, and a man who has already lost one argument to him about a glass."
    ],
    gonzoSawDrink: "As your attorney, I advise you that drinking the evidence was a bold strategy and a terrible one. Order another. I will pretend this was research.",
    leftyTalk: [
      "Lefty grunts, which in this jurisdiction is a paragraph. \"Whiskey's a dollar. The ape is not on the menu. The jukebox takes quarters and grudges.\"",
      "He eyes your visor. \"We don't serve reptiles before noon,\" he says, which is a lie, because it is always noon in here and half the stools have opinions about tails.",
      "\"Your large friend,\" he says, nodding at Gonzo, \"has a tab older than the carpet. The carpet is also on the tab.\""
    ],
    leftyNoApe: [
      "Lefty puts both palms on the wood, which is as close as he comes to prayer. \"The ape is not for sale. The ape is not for rent. The ape is a recurring charge.\"",
      "\"No,\" says Lefty, with the serenity of a closed register. \"I don't sell the wildlife. I water it and hope it leaves.\""
    ],
    leftyPour: "\"Dollar,\" says Lefty, and the word has no garnish.",
    orderWhiskey: "Lefty pours a measure of amber litigation into a short glass. It smells like a motel Bible that learned to burn. One dollar abandons your wad and does not write.",
    noMoney: "You pat your pockets and find lint, a receipt from a city that may not exist, and the echo of money. Lefty does not extend credit to visions.",
    alreadyWhiskey: "You are already holding a whiskey. It is looking at you. Do not order a second until the first has been cross-examined.",
    notWhiskey: "Lefty squints. \"We pour whiskey. Everything else is a hallucination, and those are free.\"",
    noBar: "The only thing on tap in here is regret, and it is complimentary.",
    giveGonzo: "You slide the whiskey to your attorney. He receives it with the solemnity of a filing fee. The glass does not survive the trip across his mustache.",
    giveApeNarr: "The ape accepts the whiskey the way a king accepts tribute, which is to say he already considered it his.",
    apeReacts: [
      "The ape screeches. Your brain, eager to help, translates it as a sum with too many zeroes and a small, tasteful threat.",
      "The chimpanzee slaps the bar, drinks like a senator, and regards you with the calm of a creature who has already won the negotiation.",
      "He bares a set of teeth that could void a contract. Somewhere in the screech you hear a counteroffer and your own middle name."
    ],
    apeSteals: "The ape's hand, which is mostly motive, removes your whiskey. It is his whiskey now. Lefty will sell you another. He has sold worse things to worse men, but not the ape.",
    womanTalk: "She smiles without deploying any actual warmth. \"If you're looking for a good time, you're three drugs and one decade off.\" She returns to her glass. You feel briefly, savagely perceived, and then dismissed, which is a kindness.",
    suitTalk: "He hisses a laugh. \"First night in the terrarium?\" You do not answer. Answering encourages them to take off their shoes, and he is already too close to not having shoes.",
    guardTalk: "The guard looks at you the way a wall looks at weather. \"Nobody goes up,\" he says, \"unless the night says a name I recognize.\" He does not blink. Blinking would be a kind of permission.",
    guardTalkOpen: "He has nothing further to say, which he insists was also his earlier position. The stairs are the rest of the conversation.",
    guardBlock: [
      "\"Not a night I know,\" the guard says. The stairs remain a rumor with a handrail.",
      "He folds his arms, which takes a while. \"Come back when the dark has a password.\""
    ],
    guardWord: "You deliver the sentence. Something old and reptilian flickers behind his eyes — recognition, or gas. He hauls himself aside with the dignity of a refrigerator being moved by guilt.",
    guardSpeak: "\"Go on,\" he mutters. \"Tell the lizards I said nothing. I always say nothing. It's why I'm still employed.\"",
    guardItem: "You hold out the matchbook. It is damp and legally binding. The guard reads it without moving his lips, which is the professional way. He shifts his bulk off the foot of the stairs.",
    guardKen: "The guard almost smiles, which is horrible. \"Wrong decade,\" he says. \"Try something with scales.\"",
    stairsBlocked: "The guard's knee is an international border. Your passport is a sentence you have not said, or a matchbook you have not found. The stairs are unimpressed.",
    climb: "You put a foot on the stairs. They accept you with the grim hospitality of a story that is about to end. Up you go, into a dark that smells like cologne, ozone, and a case that will not be continued.",
    toiletFind: "You enter the stall and conduct a brief, savage negotiation with the porcelain. Something clinks. Wedged under the seat is a matchbook, laminated by misfortune. You take it. Inside, in a hand that looks legally compromised, it reads: IF THE STAIRS ASK, TELL THEM THE LIZARDS SENT YOU. You memorize it. Memorizing is cheaper than thinking.",
    toiletAgain: "You have already had your diplomatic summit with the toilet. It has nothing new to confess. The matchbook's sentence is still in your head, ticking.",
    sink: "You run the tap. The water arrives reluctant and slightly guilty. You wash your hands. They remain the hands of a man who has touched a chimpanzee's evening. In the mirror your visor looks back, translucent and judgmental.",
    stallDoor: "The stall door swings an inch and complains. It is not locked. Nothing in this room is locked. That is not the same as safe.",
    knockBar: "You knock on the red door. From the other side something large knocks once, a sound like a ham being sworn in.",
    knockStreet: "You knock on the red door. The neon buzzes. Something inside, possibly a jukebox and possibly a felony, answers by not answering.",
    lookSignOut: "LEFTY'S, in pink neon clipped to the gray wall, with a green martini glass that has never met a lime it trusted. This is the only honest advertising on the block.",
    lookDoorOut: "A red door set back in a jamb you can see the depth of, two little windows like a face that has already decided about you. The left jamb catches the lamp. The right one stays in the pocket of shadow. It opens into the blue room. The street does not.",
    lookPoster: "A cream scrap taped to the brick beside the door, crooked, with one corner already quitting. The red fist on it is raised and unexplained. The staple is the only signature.",
    lookRoad: "The street is dark and fast. A yellow line runs down it like a fuse. Step off this curb and a car will notarize you. You stay on the sidewalk. The drugs agree, which is rare.",
    lookAlley: "The alley is a throat. It smells like wet brick and a beating with a clipboard. You do not go in. Something in there already knows your shoe size.",
    lookWalk: "Concrete the color of a used nickel, cut into slabs with a few cracks that have given up on being straight. A crushed can and a wrapper are the whole of the litter. Your shoes recognize it. It does not recognize you, which is the correct legal relationship.",
    lookMoose: "A moose head on the blue wall, glass-eyed and finished with this century. It is not a lizard. You check twice. The drugs are disappointed.",
    lookBags: "A suitcase and a duffel on the tile beside the stool, both zipped like they are holding their breath. They came in with the pink shirt and stayed when he sat down. The bags know more than they are saying, which is the usual arrangement.",
    lookPink: "A man in a pink shirt, seated on the stool like the vinyl owes him rent. The shirt is a clean, unfortunate pink. He is working a squint and a private sum. His luggage is on the floor, heavier than his alibi.",
    lookPainting: "A painting of a woman who has already left the room. The frame is doing more work than the artist. It hangs over the bar like a warning label.",
    knockBath: "You knock on the stall. The only thing inside is your pending mistake and, if you have not already pocketed it, a matchbook.",
    knockBack: "You knock on the guard. This is a category error. He knocks back, once, with an eyebrow.",
    readMatch: "The matchbook is still damp, still shameless. IF THE STAIRS ASK, TELL THEM THE LIZARDS SENT YOU. You read it again, because the drugs enjoy repetition and so do juries.",
    noMatch: "You don't have a matchbook. The toilet might. The toilet has secrets and poor boundaries.",
    drinkSelf: "You drink the whiskey. It goes down like a subpoena and comes up, spiritually, as a bat. The room tilts one degree toward the reptiles. You are now holding an empty idea.",
    sit: "You do not sit. Sitting is how the stools get you. Your attorney has already made that mistake and he seems, legally speaking, comfortable.",
    useJuke: "You smack the jukebox. It considers this a request and keeps strumming, mellow and guilty, like a campfire that hired a lawyer.",
    sayNothing: [
      "The words leave your mouth and fall on the carpet. The carpet files them under unfinished.",
      "You announce a thing. The room, which has heard real confessions, does not look up."
    ],
    saidElsewhere: "You announce that the lizards sent you. Several patrons check their cuffs. The one person who needed to hear it is in the back, blocking a staircase, living his truth.",
    unknown: [
      "The words leave your mouth and enter witness protection. Nobody here parses that, and they have parsed worse.",
      "You have said a thing the room refuses to recognize. The bats write it down anyway, misspelled."
    ],
    empty: "You say nothing. The cigarette does all the talking, and it is bent, so the testimony is crooked.",
    notHere: "You scan the terrarium. That is not in this room. Or it molted, and you missed the evidence.",
    noGive: "You can't give that, or the recipient has retained counsel and declined.",
    noUse: "You can't use that in any way the law, or the drugs, would recognize.",
    noGo: "You can't get there from here. The carpet only knows a few tricks.",
    already: "You are already there. The room is aware of you. Try to be less available.",
    outside: "You eye the way you came in. The night outside is a closed chapter. Lefty's is the whole demo, and the demo is not done with you.",
    needBar: "The restroom is down the hall off the bar, and the back room is off the bar. Get back to the terrarium first.",
    swat: [
      "You swat the air. A bat the size of a legal pad peels off toward the rafters. Witnesses will later call this a man waving. The drugs take it as a win.",
      "Your hand goes hunting. Something leathery and uninvited was on your collar, or wanted you to think so. It flees. The bar pretends this is normal, which is the most damning evidence yet.",
      "You slap a reptile that isn't there and connect anyway. A wing, a hiss, a small private thunderclap. Savage work. Necessary work."
    ],
    peer: [
      "You lean in until a face becomes a map. Bad cartography. A scale flashes under one eye, a tail considers existing, and then the face is merely human again. The drugs send their regards.",
      "You peer at a fellow patron like a man checking a melon for rot. The melon looks back. For one merciless second it is all jaw and green opinion. Then the paperwork of being human resumes.",
      "Up close everyone in here is a rumor about a lizard. You get close anyway. Weird light. Bad craziness. You straighten up before your visor files a complaint."
    ],
    peerEmpty: [
      "You lean down to inspect the carpet. The carpet inspects you back. It has seen shoes do this before and it has never been impressed.",
      "You peer at nothing in particular and the nothing peers back, bat-shaped, polite, and late for an appointment inside your skull."
    ],
    stride: [
      "Your legs file a dissenting opinion and take enormous, unjustified steps across the floor. The gait is not yours. It is a loan from something with more knees.",
      "For a few strides you walk like a man fleeing a subpoena and also like a flamingo on trial. Then the shuffle returns, ashamed of nothing."
    ],
    selfTalk: [
      "You mutter your own name until it sounds like a charge. The visor does not object. The cigarette objects by drooping further.",
      "\"Steady,\" you tell yourself. The drugs answer, in a voice like a lizard clearing its throat, that steady is not on the menu."
    ],
    help: "Verbs the room understands:\nLOOK, LOOK AT something, TALK TO someone, GO TO the restroom / back / bar, OPEN DOOR, KNOCK DOOR, USE TOILET, USE SINK, ORDER WHISKEY, ORDER SINGAPORE SLING, GIVE WHISKEY TO GONZO, GIVE WHISKEY TO APE, BUY APE, TALK TO APE, READ GRAFFITI, READ MATCHBOOK, GIVE MATCHBOOK TO GUARD, SAY THE LIZARDS SENT ME, CLIMB STAIRS, INVENTORY, MUTE, HELP.\nArrows move. Click the floor to walk. Click the picture first if you want WASD.\n+ and - (or = and the numpad plus and minus) change the music volume when the command line is empty or not focused. The level is remembered.\nThe night is larger than this bar. The score knows. 222 is the whole theoretical evening. You only get Lefty's.",
    talkThing: [
      "It does not talk. You talk. This is already an uneven relationship.",
      "You address the object. The object files the address under unanswered.",
      "No voice comes back. The cigarette does a little contempt on your behalf.",
      "You try conversation. The thing tries being a thing, and wins."
    ],
    notHere: [
      "You scan the terrarium. That is not in this room. Or it molted, and you missed the evidence.",
      "Not here. The night has misplaced it, or you have.",
      "You look for it and find only the idea of it, which does not pour.",
      "Absent. Even the bats are not taking messages for it."
    ],
    noGo: [
      "You can't get there from here. The carpet only knows a few tricks.",
      "That door is a rumor from another room.",
      "The floor declines. It has a limited vocabulary and 'there' is not in it.",
      "No path. The building keeps its promises short."
    ],
    unknown: [
      "The words leave your mouth and enter witness protection. Nobody here parses that, and they have parsed worse.",
      "You have said a thing the room refuses to recognize. The bats write it down anyway, misspelled.",
      "The sentence falls over and is not helped up.",
      "That command is not in the house style. The house style is trouble.",
      "You invent a verb. The lounge does not adopt it."
    ],
    sayNothing: [
      "The words leave your mouth and fall on the carpet. The carpet files them under unfinished.",
      "You announce a thing. The room, which has heard real confessions, does not look up.",
      "It comes out crooked. The cigarette, being already crooked, feels seen.",
      "You say it anyway. The jukebox, if there is one, does not take requests in that language."
    ],
    swat: [
      "You swat the air. A bat the size of a legal pad peels off toward the rafters. Witnesses will later call this a man waving. The drugs take it as a win.",
      "Your hand goes hunting. Something leathery and uninvited was on your collar, or wanted you to think so. It flees. The bar pretends this is normal, which is the most damning evidence yet.",
      "You slap a reptile that isn't there and connect anyway. A wing, a hiss, a small private thunderclap. Savage work. Necessary work.",
      "The swing is wide and sincere. A small dark opinion leaves your shoulder.",
      "You box the empty inch in front of your face. It had it coming.",
      "Another swat. The bats keep a tally and are not discouraged."
    ],
    peer: [
      "You lean in until a face becomes a map. Bad cartography. A scale flashes under one eye, a tail considers existing, and then the face is merely human again. The drugs send their regards.",
      "You peer at a fellow patron like a man checking a melon for rot. The melon looks back. For one merciless second it is all jaw and green opinion. Then the paperwork of being human resumes.",
      "Up close everyone in here is a rumor about a lizard. You get close anyway. Weird light. Bad craziness. You straighten up before your visor files a complaint.",
      "A blink, and the skin looks borrowed. You blink back and the loan is called in.",
      "You study a face until it studies you. Neither of you enjoys the scholarship."
    ],
    peerEmpty: [
      "You lean down to inspect the carpet. The carpet inspects you back. It has seen shoes do this before and it has never been impressed.",
      "You peer at nothing in particular and the nothing peers back, bat-shaped, polite, and late for an appointment inside your skull.",
      "The empty air has a texture tonight. You poke it with your eyes and it pokes back.",
      "Nothing is there. You look anyway, because nothing has been busy."
    ],
    stride: [
      "Your legs file a dissenting opinion and take enormous, unjustified steps across the floor. The gait is not yours. It is a loan from something with more knees.",
      "For a few strides you walk like a man fleeing a subpoena and also like a flamingo on trial. Then the shuffle returns, ashamed of nothing.",
      "The step lengthens without permission. The floor keeps up, barely.",
      "A longer stride, as if the hallway inside your legs got ideas."
    ],
    bump: [
      "The wall is not a suggestion. Your shoes agree, late.",
      "You walk into the no. It does not move.",
      "Blocked. The building has a spine and you found it.",
      "That way is furniture, or policy. Either way you stop."
    ],
    ambient: [
      "A bat writes your name on the inside of a lamp and spells it wrong.",
      "For a second the carpet looks scaled. Then it is carpet, which is worse, because it chose to be.",
      "Someone laughs in a register that is not quite a throat.",
      "The light hiccups. Your visor files it under weather.",
      "A smell of mescal, or of a memory that learned to evaporate, crosses the room and leaves.",
      "You hear a drip that is not in this room. It keeps your time anyway."
    ],
    lookGonzo: [
      "Dr. Gonzo, your attorney: open red shirt, a mustache with its own practice, and a smile that will be entered into evidence. The gold chain is losing an argument with his chest hair.",
      "He occupies the stool the way a closing argument occupies a jury. Large, warm, and already guilty of being on your side.",
      "Your lawyer is shining. Not with virtue. With the particular sweat of a man who has advised worse nights than this and invoiced them.",
      "Gonzo looks at you like a client and like a ride. Both readings are correct."
    ],
    lookApe: [
      "A chimpanzee in a state of perfect legal ambiguity, perched with a drink he did not pay for. One hand is a fist. The other is a thesis.",
      "The ape's eyes contain the history of bad ideas, indexed. He is not on the menu. He knows.",
      "Fur, glass, and a calm that costs extra. He watches the room the way a creditor watches a door.",
      "He is small and he is the most expensive thing in here. You can feel the invoice growing."
    ],
    lookBartender: [
      "Lefty, or a man renting the name, is built out of forearms and a closed tab. He polishes a glass that has already been a witness.",
      "White shirt, no small talk, a face like a receipt. He has heard your order before you thought of it.",
      "The bartender does not blink at visors. He has served worse costumes and charged them the same.",
      "He stands behind the wood as if the wood hired him to keep the bottles honest."
    ],
    lookWoman: [
      "A tower of hair and a dress the color of a warning label. She sips something pink and has already read the deposition.",
      "Her earrings are earrings. A second ago they were considering being eyes. You decide this is medical.",
      "She watches the room the way a closed club watches the street. You are not on the list.",
      "Pink drink, high hair, no warmth deployed. Dismissal, when it comes, will be professional."
    ],
    lookSuit: [
      "A thin man in a green suit so shiny it qualifies as weather. Sideburns. The posture of a gecko who learned to loiter.",
      "He is a lounge lizard in the original, taxonomic sense. The suit agrees. The shoes are considering it.",
      "Shiny, moist, and too close to a smile. Talking to him is how scales start.",
      "He holds a drink like a prop and a secret like a hobby."
    ],
    lookPink: [
      "A man in a pink shirt, seated, thighs out, shoes on the rung, doing a private sum. The luggage at his feet is heavier than the alibi.",
      "He sits like the stool owes him rent. The shirt is a clean, unfortunate pink. The bags do not speak.",
      "From the stool he watches nothing in particular and charges it interest.",
      "Pink cloth, bent knees, two bags zipped like they are holding their breath."
    ],
    lookGuard: [
      "A bouncer of industrial dimensions, seated like a checkpoint. The stairs behind him go up. You do not, not yet.",
      "Bald, crossed arms, a shirt that gave up. He smells like aftershave and venue policy.",
      "He is the cover charge, made of a person.",
      "The guard looks at you the way a wall looks at weather, and finds the forecast wanting."
    ],
    slingScene: "Lefty palms the wood. \"Singapore Sling, mescal on the side. I can build it. Lime on the rim? We're out of limes.\"\n\nDr. Gonzo: \"Limes... what limes....\"\n\nRaoul: \"Nevermind you rotten filth, I'll deal with this...\"",
    slingServed: "Lefty, who has heard worse garnish disputes, builds it anyway. A tall pink argument arrives, and beside it a thimble of mescal standing guard like a mean little lawyer. Two dollars leave the wad. The lime is not invited, and nobody misses it out loud.",
    slingAgain: [
      "The sling is already in the world. Ordering another would be greed, and Lefty's face says the register is tired.",
      "You have had the sling. The mescal is still a small angry idea in a glass. Let it work.",
      "Lefty taps the wood once. That means the order is closed and the lime is still missing.",
      "Another sling is not how this night gets smarter."
    ],
    leftyAfter: [
      "\"The sling's poured,\" Lefty says. \"The mescal doesn't come with a speech. Your large friend already gave one about fruit.\"",
      "He nods at Gonzo without warmth. \"Attorney drinks like the bill is a rumor. You drink like the rumor is true.\"",
      "\"Whiskey's still a dollar if you want something that doesn't wear a paper umbrella in its heart,\" he says.",
      "Lefty polishes the same glass. \"The ape is not for sale. The hall is for people who need the door marked RESTROOM. I pour. That is the whole religion.\""
    ],
    leftyLater: [
      "He grunts, which in this jurisdiction is a paragraph, and goes back to the glass.",
      "\"We don't serve reptiles before noon,\" he says, which is a lie, because it is always noon in here.",
      "\"Your tab and his tab are becoming a neighborhood,\" Lefty says. \"Try not to annex the ape.\"",
      "A nod. That is the rest of the conversation, and it is generous."
    ],
    gonzoSteps: [
      "As your attorney, I advise you that the bartender has already decided what you are, and billed the decision to the wood.",
      "As your attorney, I advise you to read the wall in the restroom before you read any face in here. The wall is slower and more accurate.",
      "As your attorney, I advise you that I have been in worse rooms, and I have also been the reason they got worse. Both facts are billable.",
      "As your attorney, I advise you the green suit is a hobbyist. Do not let a hobbyist explain your evening to you.",
      "As your attorney, I advise you that the sling, if you ordered it, was the correct kind of mistake. Mescal keeps the mistake honest."
    ],
    womanSteps: [
      "She does not look up at once. \"If you're looking for a good time, you're three drugs and one decade off.\"",
      "\"The hair is real,\" she says, which answers a question you had the sense not to ask. \"The rest of the room is negotiable.\"",
      "She turns the glass. \"Your lawyer smiles like a man who has already lost and found a way to invoice it. I have met the type. I kept the receipt.\"",
      "\"Go bother the ape,\" she says, almost kindly. \"He is the only one here still surprised by anything.\""
    ],
    womanMore: [
      "She returns to the pink drink. Dismissal, delivered without raising her voice.",
      "A small smile, no warmth issued. You have been processed.",
      "\"Still here,\" she says. It is not a welcome."
    ],
    suitSteps: [
      "He hisses a laugh. \"First night in the terrarium?\" The shoes are too close to not being shoes.",
      "\"The suit is a habitat,\" he says. \"I live in it. The sideburns are load-bearing.\"",
      "He leans in until you can count the shine. \"Everybody in here is molting on a schedule. Yours is just louder.\"",
      "\"Don't buy the ape,\" he whispers, delighted. \"Or do. I like a room with a consequence.\""
    ],
    suitMore: [
      "Another hiss. You do not answer. Answering is how the scales start.",
      "He toasts nothing and drinks it.",
      "The green suit shifts. For a second there is too much grin and not enough man."
    ],
    pinkSteps: [
      "He squints at a sum only he can see. \"The bags stay,\" he says. \"I sit. That's the arrangement.\"",
      "\"Pink was on sale,\" he says, which is either a confession or a defense. \"The stool fits. The night does not.\"",
      "He taps a suitcase with his heel. \"If anyone asks, I am waiting for a cousin. The cousin is a theory.\"",
      "\"Your attorney is loud,\" he says, not unkindly. \"Loud gets a tab. Quiet gets a stool. I did the math.\""
    ],
    pinkMore: [
      "He goes back to the sum. You were a digit, briefly.",
      "A nod so small it might have been the bulb.",
      "\"Still sitting,\" he says. The rung agrees."
    ],
    guardSteps: [
      "The guard looks at you the way a wall looks at weather. \"Nobody goes up unless the night says a name I recognize.\"",
      "\"I sit here,\" he says, \"so the stairs don't get ideas. The stairs have had ideas. I disagreed.\"",
      "He does not blink. \"People try passwords like they're ordering a drink. Drinks are in the other room. I am not a drink.\"",
      "\"When the sentence is the right sentence, I move. Until then I am furniture with a pulse.\""
    ],
    guardMore: [
      "He has nothing further, which he presents as a policy.",
      "A breath. The staircase does not become available out of politeness.",
      "\"Still no,\" he says, in case the air forgot."
    ],
    ambientHall: [
      "The pay phone considers ringing and decides you are not a call.",
      "A strip of wallpaper lets go, thinks about it, and holds.",
      "The bulb flares. For one second the runner looks guilty."
    ],
    ambientBath: [
      "A drip counts you. It is not in a hurry and it is not wrong.",
      "The mirror fogs a word and then thinks better of spelling.",
      "Somewhere in the plumbing, a small animal of water changes its mind."
    ]
  };
})();
