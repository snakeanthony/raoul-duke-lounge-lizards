# Raoul Duke in the Land of the Lounge Lizards

A small browser adventure: the opening bar of a 1987 Sierra-style game, played as Raoul Duke. Lefty's, the men's room, and the stairs in the back. Nothing past the stairs. The pictures are original EGA pixel art, drawn in code. The lines are original. The tune is original.

## Play

Double-click `index.html`. It runs in Chrome or Edge with no server and no install. The scripts are plain files, and the pictures and the tune are generated in the page.

You start on the sidewalk outside Lefty's: red brick, big windows, an inset red door, pink neon. The bar inside is blue, with a green tile floor and a dark wood counter. The picture is 320 by 200, in the spirit of a 1991 VGA lounge, drawn from scratch.

A local server also works:

```bash
python3 -m http.server 8741
```

Press Enter on the title. You start inside Lefty's.

- **Arrow keys** move, even while the cursor is in the parser.
- **Click** the floor to walk. Click a person or a thing to walk up and look.
- **WASD** moves after you click the picture (so those letters can still be typed).
- Type a command and press **Enter**. Press Enter or click a message box to keep reading.
- **SOUND** (or `MUTE`, or F2) toggles the tune and the beeps.

The score line reads `Score: 0 of 222`. 222 is the theoretical whole night. This demo is only the bar.

## Commands

| Command | What it does |
| --- | --- |
| `LOOK` / `LOOK AROUND` | Describe the room |
| `LOOK AT GONZO` | People, the ape, the bar, the TV, the jukebox, yourself |
| `TALK TO MAN` | Gonzo is the man on the stool. Also `TALK TO GONZO`, `BARTENDER`, `APE`, `WOMAN`, `LIZARD`, `GUARD` |
| `GO TO BATHROOM` | Also `GO TO MEN`, `GO TO BACK`, `GO TO BAR` |
| `OPEN DOOR` / `KNOCK DOOR` | Doors, and the stall |
| `ORDER WHISKEY` | A dollar from the damp wad |
| `GIVE WHISKEY TO GONZO` | Your attorney works for brown liquor |
| `GIVE WHISKEY TO APE` | He already thinks it's his |
| `BUY APE` / `TALK TO APE` | Ask the only question that matters |
| `USE TOILET` / `USE SINK` | The men's room has a classic |
| `LOOK AT GRAFFITI` / `READ GRAFFITI` | The wall is the newspaper |
| `READ MATCHBOOK` | After the toilet gives one up |
| `GIVE MATCHBOOK TO GUARD` | Or just say the sentence |
| `SAY THE LIZARDS SENT ME` | Say it to the guard, in the back |
| `CLIMB STAIRS` / `GO UP` | After he moves |
| `INVENTORY` or `I` | What you are carrying |
| `HELP` | The short list, in the game |
| `MUTE` | Silence |

`LOOK AT` and `TALK TO` also take `LEFTY`, `CHIMP`, `BOUNCER`, `DRUNK`, `MIRROR`, `SINK`, `TV`, `JUKEBOX`, `SIGN`, `BOTTLES`, `FLOOR`, `SHIRT`, `VISOR`.

## The bar

Lefty's has the long bar, Lefty, Dr. Gonzo on a stool, a chimpanzee on another, a woman, a man in a green suit, a jukebox, a television, a door marked BACK, and an arch marked MEN.

Raoul shuffles. Every few seconds he takes a huge stride, swats at something you may not entirely see, or leans in and peers. People he peers at do not always stay people.

The guard will not let you up the stairs until the night says the right sentence. Buy Gonzo a whiskey, or search the toilet. The wall will hint. The stairs end the demo.

## Music

The built-in music is an original chiptune, about forty-four seconds in C major. A short lead hook repeats like a theme you could whistle, over a walking bass and a light noise-channel beat at a mid-slow lope. A quiet echo sits on the peak of the hook, one phrase ends with a small bend, and the filter drifts slowly. It is not a copyrighted melody.

To play your own recording instead, drop a file here:

- `assets/theme.ogg`
- `assets/theme.mp3`

If both are present, the ogg wins. A local copy of a song you already own (for example *One Toke Over the Line*) can go in that slot. The game loops it on the title screen and through the bar instead of the generated tune. Reload the page after adding the file. This works when you open `index.html` directly and when you serve the folder.

The desktop builds look in the same places, and also next to the AppImage or `.exe`: `theme.ogg`, `theme.mp3`, `assets/theme.ogg`, or `assets/theme.mp3`.

## Desktop

```bash
npm install
npm start
npm run pack:linux
npm run pack:win
```

`npm start` opens the game in its own window. F11 toggles fullscreen. The picture stays on whole pixels. Linux builds an AppImage. Windows builds a portable x64 exe. Neither build includes a music file.

## Layout

```
index.html
css/style.css
js/palette.js      EGA colors
js/pix.js          pixels and priority
js/font.js
js/sprites.js      Raoul
js/sprites-npc.js  the room
js/actors.js
js/room-bar.js
js/room-bath.js
js/room-back.js
js/dialogue.js
js/audio.js
js/parser.js
js/verbs.js
js/engine.js
js/main.js
assets/            optional theme.ogg / theme.mp3
```
