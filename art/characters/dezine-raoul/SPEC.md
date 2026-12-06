# Raoul Duke in the Land of the Lounge Lizards: Character Art Spec v2
*Dezine, 2026-12-04, v2: Raoul reworked as a creaky, scruffy, bald oddball with two hats, a Singapore Sling and real animation frames. The v1 Raoul files are archived in `v1/`. Original designs: the characters read through costume and silhouette, not actor likeness. Nothing is traced from film stills or existing game sprites.*

---

## 0. TL;DR for the implementing agent
| Item | Value |
|---|---|
| Character grid | **2x density**: sprites are authored at 640x400-equivalent pixels. Backgrounds stay 320x200. |
| Raoul v2 sprite | **72 x 112** canvas for every view, frame and variant (room for swat arms and the case). Figure is about **102-107 px** tall standing hunched (hat top at row 4-5). Anchor **(36,111)** front/back, **(34,111)** side. See section 8 |
| Gonzo sprite | **64 x 116** canvas (side view **52 x 116**). Body height **116 px**. Anchor **(32,115)** front/back, **(26,115)** side |
| Head ratio | Raoul v2 bald head 20 rows front / 18 side = **about 1/5.3** (a deliberate caricature: big dome, small body, hunched). Gonzo 19 rows = **1/6.1** |
| Palette | **37 colours** plus transparent (32 original + 5 for v2: drink and bucket hat). See `src/palette.py` and `palette.png` |
| Light | Upper-left. Shadow side is right and bottom. Hue-shifted ramps |
| Outline | Selective. Outer silhouette is `#1b1424`. Internal edges use each material's darkest tone |
| Facing left | Mirror the side sprite horizontally. Exception: the cigarette holder and smoke flip with it, which is fine |

### Runtime render pipeline (HTML canvas)
```js
const cv = document.getElementById('game'); cv.width = 640; cv.height = 400;   // internal res
const ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;
// 1) background authored at 320x200 -> draw scaled x2
ctx.drawImage(bgImg, 0, 0, 320, 200, 0, 0, 640, 400);
// 2) sprites authored on the 2x grid -> draw at x1, integer positions, anchored at feet
//    Game logic may stay in 320x200 units: screen = round(world * 2)
ctx.drawImage(spr, Math.round(wx * 2) - anchorX, Math.round(wy * 2) - anchorY);
// 3) depth-sort by feet y; walk-behind masks from the 320 scene are scaled x2 like the bg
```
- In CSS, scale the 640x400 canvas only by whole numbers (x2 gives 1280x800) and set `image-rendering: pixelated;`.
- Never scale sprites by non-integer factors for perspective. If a room needs depth scaling, author a separate 75% sprite set rather than resampling.
- Because sprites move on a 640 grid, characters can step in half scene-pixels. That gives a smoother walk than the old 320 grid.

### Why 108 / 116 px
- The old sprites were about 50-55 px at 320x200, so 2x density gives 100-110 px with the same on-screen size. Snake's art direction is unchanged; there are just 4x as many pixels.
- At 108 px a 19-row head (the extra row is the visor bill) leaves room for **6-px-wide, 4-row aviators** with a glint and a visible pupil, a **2-row nose**, a mouth row and a chin row. The old 1-2 px eyes become real eyes.
- The LEFTY'S door is about 68 px at 320 scale (136 at 640). Raoul at 108 is about 80% of door height, which reads as a believable human against the backgrounds (see `mockup_640x400.png`).
- Gonzo at 116 is **+8 px (about 7%)**: noticeably bigger without dwarfing Raoul. His bulk comes mainly from width (torso 32-40 px vs Raoul's 24).

---

## 1. Proportions (6-head adventure-game figure)
Sierra-style readability favours a slightly large head (6 heads rather than the realistic 7.5) so faces read at a distance. Measurements are rows from the top of the canvas.

### Raoul Duke (v1, superseded; see section 8 for v2)
Front and back canvases are **56 x 108** (8 px wider than v1) so the long briefcase and the visor bill have room. The body is shifted +4 px; feet centre / anchor is **(28, 107)**. Side canvas is also **56 x 108**, body unshifted, anchor **(22, 107)**. Coordinates below are on the front canvas (add +4 to the old 48-wide positions).

| Part | Rows | Height | Width |
|---|---|---|---|
| Hair tuft (open top of the visor) | 0-2 | 3 | ~16 |
| Visor band | 3-4 | 2 | head width ~16-18 |
| Visor bill | 5-8, plus a 4-px centre dip on row 9 | 4 (+1 dip) | **22-24** (wider than the head, tips tapered) |
| Face (brim shadow to chin) | 9-18 | 10 | 14 + ears = 18 |
| (brows / aviators / nose / mouth) | 10 / 11-14 / 15 / 16 | | |
| Neck visible | 18-22 | 3-4 | 6 |
| Shoulder line | 21 | | 24 (x16-39), 30 including sleeves |
| Shirt / torso | 21-53 | 33 | 22-24 |
| Arms: sleeve / forearm / hand | 22-33 / 34-48 / 47-53 | | 5 / 4 / 6 |
| Shorts (hem overlaps shirt) | 50-66, crotch at 59 | 17 | 20-22 |
| Legs (knee at 77) | 66-89 | 24 | 6 to 5 |
| Socks | 89-97 | 9 | 6 |
| Sneakers | 98-107 | 10 | 9-10 |
| Briefcase (body + arched handle) | body 52-64, handle 48-51 | body **13**, handle 4, overall 17 | body **24** (long, slim, carried horizontally) |
**Visor, side view:** the band sits on the head (rows 3-4). The bill attaches at the forehead and juts forward **7-8 px past the nose tip** (about 25 px of green from the back of the band to the tip), angling down 1-2 rows, with a tapered tip and a full `o` underside. Hair still pokes up through the open top.
**Visor, back view:** the band wraps the back of the head; the bill shows as **5-6 px green wings** on both sides, 4 rows thick, with an `o` underside on the tips.
**Briefcase:** a slim leather salesman's attache, much wider than it is tall (24 x 13 body), carried by a 4-row leather arched handle with a grip bar the fist wraps. A lid/flap seam sits under the handle, two **corner brass latches** (`q`, 3x2, at the ends of the lid — not eye-spaced in the middle), a dashed `i` stitch line in the lower third, a lid sheen in `e`/`f` on the upper-left, and a darker `i` bottom. Side view is slightly angled: the long face plus a 4-px depth plane on the right, with one latch visible. Always in his right hand; in side view (facing right) it sits behind the near leg.
Crotch at about 55% of height, and the hand reaches mid-thigh. The legs are deliberately long to give Raoul a gangly, nervy silhouette.

### Dr. Gonzo: 116 px tall, heavy
| Part | Rows | Height | Width |
|---|---|---|---|
| Hair (big, wavy, volumised 1 px outside the skull) | 0-7 | 8 | 20-22 |
| Face (hairline to chin, includes jowl row) | 4-18 | 15 | 16 + ears |
| Neck (thick, mostly hidden) | 19-21 | 3 | 14 |
| Shoulder line | 22 | | 32 (x16-47), 49 including sleeves |
| Shirt / torso, belly widest at row 48 | 22-64 | 43 | 32 to 40 to 36 |
| Arms: sleeve / forearm / fist | 22-39 / 40-58 / 57-65 | | 11 / 7 / 9 |
| Slacks (crotch at 77) | 62-108 | 47 | 35, legs 15 each |
| Loafers | 108-115 | 8 | 17-22 |
His centre of mass is low and his legs are short relative to Raoul's. That contrast reads at a glance even in silhouette.

---

## 2. Face construction (2x grid)
Each head is a hand-editable character stamp in `src/raoul.py` / `src/gonzo.py`.

**Eye (front, 4x3 block):**
```
KKKK   upper lid: outline colour, 4 px (draws the eye shape, reads as lashes/lid)
WKKW   white | 2-px pupil | white  (pupils centred = looking at the player)
hhff   lower lid: one skin-shadow row, darker under the inner corner
```
- Eye spacing is 2 px apart (the nose bridge). Brows sit 1 row above the lid, with a skin-shadow "socket" row between them so brow and lid never merge into one black bar. Gonzo's brows are 4 px wide, with the inner pixel in a lighter hair colour for a heavy, expressive brow.
- **Side view eye:** `W K` (2 px) under a 3-px lid, placed 2-3 px behind the nose bridge.
- **Raoul's aviators:** **6-px-wide, 4-row** teardrop lenses (`p` gold-yellow), a `W` glint at upper-left, a `q` lower half, and the pupil shown *through* the lens as one `K` pixel. Players can still read where he is looking. A frame bar runs across the top, the bottom corners are cut for the teardrop shape, and a 2-px skin bridge sits between the lenses so the nose stays readable underneath.

**Nose:** no outline. It is built only from shadow, with light from the upper-left:
- Front: 2 rows of shadow-tone pixels just right of the centre line (the bridge), then a nostril/underside row of deep-shadow pixels. Gonzo gets a broader 4-px nose base with 2 dark nostril pixels.
- Side: the profile protrudes 2-3 px with an outline. Its underside is mid then shadow.

**Mouth:** 4 px wide, one row. Pattern `c d d c` (shadow, deep, deep, shadow), plus one shadow pixel below for the lower lip.
- Raoul's mouth sits 1 px right of centre (a smirk toward the holder). The cigarette holder leaves the right mouth corner perfectly horizontal: 7 px `K` with a `q` gold ring, 3 px `W` cigarette and a `D` ember. A 4-px `g` smoke wisp is an animatable overlay.
- Gonzo's mustache is 2 rows: a top row with `l` highlights on its left half, and a bottom row of `K` that droops 1 px past each mouth corner. The lower lip in `f/h` shows below it.

**Ears:** 2 px (outline and skin), on rows 12-13 for Raoul (beside the lenses) and 8-10 for Gonzo, with the inner outline as `K`.

### Skin ramps (light / mid / shadow / outline)
| Ramp | Light | Mid | Shadow | Deep/outline | Used for |
|---|---|---|---|---|---|
| Fair (skinF) | `#f7cfa6` a | `#e3a57c` b | `#b9735a` c | `#7d4535` d | Raoul, blonde woman, red-sweater guy |
| Tan / Polynesian (skinT) | `#d69a6a` e | `#a96d45` f | `#7a4a2c` h | `#4a2a1c` i | Gonzo, pink-shirt guy option |
| Deep brown (skinD) | `#a96d45` f | `#7a4a2c` h | `#4a2a1c` i | `#1b1424` K | any darker-skinned NPC. **Shares slots with skinT, so no extra palette cost** |
Rules:
- Lights go on forehead, cheekbone (1 px `a` on the left cheek) and nose bridge left.
- Shadow goes under the visor brim (a full row of `c`), under the chin onto the neck (one row), and on the right side of the face, neck and limbs.
- Never outline skin interiors with `K` except at lids and the nose in side view.

---

## 3. Clothing shading and palette guide
**Method** (implemented in `pixlib.Sprite.fill`): each shape is shaded as a vertical cylinder per horizontal run.
- The left ~20% of each run is light, the middle is mid and the right ~30% is shadow. Torsos use `st=0.74-0.8` so the shadow band is narrower on wide shapes.
- Legs are shaded as separate cylinders.
- Edges facing the outside become the material's dark tone. A final silhouette pass turns the outer edge into `K`.
- Patterns are overlaid *after* shading. Each pattern colour has a lit variant and a shadow variant, so prints wrap around the form.

**Hue shifting:** lights lean warm/yellow and shadows lean cool or purple (teal shadow is blue-teal `#146a78`, khaki shadow is olive-brown, white shadows are lavender-grey). Never darken by just lowering brightness, and never use pure black.

| Material | Light | Mid | Shadow | Dark | Notes |
|---|---|---|---|---|---|
| Hawaiian teal | `#6fe0d0` r | `#22a8a8` s | `#146a78` t | K | lapels are flat light, placket edges are `t` |
| Hibiscus print | `#ff7ab8` u | centre / shadow `#c23a7a` v | | | 3x3 plus-shaped flower, 7x6 staggered repeat |
| White cotton | `#f4f1e8` W | W | `#c9c4cc` w | `#8a8496` g | undershirt, socks, sneakers |
| Khaki | `#e6cf94` x | `#c0a066` y | `#8a6c3e` z | `#4a2a1c` i | `z` for cuffs and pocket slits |
| Visor green | `#5fc040` m | `#2f8a3a` n | `#1d5a34` o | K | bill top is mostly `m` (punchy); underside is `o`, with a 4-px centre dip; casts a `c` shadow row on the forehead |
| Aviator gold | `#ffe14a` p | `#d49a1e` q | | | also chain, belt buckle and holder ring |
| Leather | `#a96d45` f | `#7a4a2c` h | `#4a2a1c` i | K | briefcase, loafers. Lid sheen can use tan-light `e` on the upper-left edge |
| Hot orange (Gonzo shirt) | `#ffa040` C | `#e0602a` D | `#9a3428` E | K | collar flat light, placket and folds `E` |
| Tiki diamond print | `#7a3ab8` F rim, `#ffe14a` p fill, `E` core | shadow: `#3e3448` l / `q` / K | | | 5x5 diamond, 10x9 staggered repeat, plus yellow spark pixels |
| Slate slacks | `#8a8496` g | `#6a7aa0` G | `#47557a` H | K | crease lines `H`, hem break line `H` |
| Hair: brown | `#7a4a2c` h | | `#4a2a1c` i | K | |
| Hair: black | `#3e3448` l | | K | K | `K` strands scattered every 4-6 px for wave texture |

**Full palette (37 = 32 + 5 v2 additions L M N T U, listed in section 8):** K `#1b1424`, W `#f4f1e8`, w `#c9c4cc`, g `#8a8496`, a `#f7cfa6`, b `#e3a57c`, c `#b9735a`, d `#7d4535`, e `#d69a6a`, f `#a96d45`, h `#7a4a2c`, i `#4a2a1c`, l `#3e3448`, m `#5fc040`, n `#2f8a3a`, o `#1d5a34`, p `#ffe14a`, q `#d49a1e`, r `#6fe0d0`, s `#22a8a8`, t `#146a78`, u `#ff7ab8`, v `#c23a7a`, x `#e6cf94`, y `#c0a066`, z `#8a6c3e`, C `#ffa040`, D `#e0602a`, E `#9a3428`, F `#7a3ab8`, G `#6a7aa0`, H `#47557a`.

The six v1 sprites used all 32; Raoul v2 adds 5. For NPCs, add at most an **8-colour NPC sub-palette** (section 6) so the cast tops out around 40 colours. The backgrounds keep their own palette.

---

## 4. Design notes per hero
**Raoul Duke (v1, superseded; see section 8)**, a nervy, lanky tourist-journalist:
- **Read order:** the long green visor bill, then the yellow aviators, then the horizontal holder line, then the teal shirt, then the slim briefcase.
- The visor is open-topped: messy brown hair tufts above a 2-row band and a **wide, thick bill** (22-24 px in front, 7-8 px past the nose in side view) so it never reads as a baseball cap. From behind, the bill reads as green wings past the head.
- The aviators are large (6x4 teardrop) with a white glint and a pupil visible through each lens.
- The shirt is worn open over a white tee. The white vertical strip down the front is a key silhouette marker.
- In the back view the holder tip and smoke peek past his cheek, so he stays recognisable from behind.
- The briefcase is a long, slim leather salesman's attache (24x13, not a square package), carried horizontally by an arched leather handle in his right hand. In side view (facing right) it sits behind his legs, slightly angled so the length still reads.

**Dr. Gonzo**, a big Samoan attorney (original design):
- Large wavy black hair volumised 1 px past the skull, a heavy brow, a broad nose, a thick drooping mustache and a jowl row.
- Loud **hot-orange 70s shirt with a purple and yellow "tiki diamond" print**, a giant open collar, a gold chain on bare chest, and buttons straining over the belly with pull lines.
- Slate slacks with creases and brown loafers.
- The belly pushes out in profile, roughly 10 px past the chest line.
- None of this is taken from any film costume.

---

## 5. Animation notes (general / Gonzo; Raoul v2 frames are in section 8)
| Anim | Frames | Timing | Notes |
|---|---|---|---|
| Idle breathe | 4 (0,1,2,1) | 300-400 ms each | Frames 1-2: shoulders, torso and head move up 1 px. Legs and shoes stay locked to the baseline. Gonzo adds a 1-px belly push on frame 2 |
| Idle extras | Raoul: smoke 3 frames (wisp rises 1 px and sways), 150 ms. Blink: 1 frame every 3-6 s (random) | | Blink replaces the eye rows with the lid row plus skin |
| Walk, side | **8 frames**: contact, down, pass, up x2 | 90-110 ms | 4 px (2 scene px) per frame. Down frames sink 1 px, up frames rise 1 px. Arms swing opposite the legs, 2-3 px. The briefcase lags the arm by 1 frame |
| Walk, front/back | **6 frames** | 100-120 ms | Legs alternate 2-3 px lifts, shoulders sway 1 px, head bob 1 px |
| Talk | 3 mouth frames (closed, open 2x2, wide 4x2) | 100 ms random | Swap the face rows only. Raoul's holder bobs 1 px. Gonzo's mustache rises 1 px |
| Turn | front, 3/4 (optional), side | 80 ms | A 3/4 view is optional for v1 |
- Keep feet planted on the anchor row. The walk speed must match the stride (4 px per frame on the 2x grid) to avoid foot-sliding.
- **Anchor / baseline:** the last row of every sprite canvas is the floor contact row. The anchor x is the centre between the feet in front/back views, and under the hip in side view. Depth-sort by `anchorY` in screen space.

---

## 6. Bar NPC quick notes (same grid, ramps and method)
Heights are on the 2x grid. The NPC sub-palette adds: **red** `#d8343c` / `#8c1c2c`, **denim** `#4a6ec8` / `#2c3e7a`, **blonde** `#ffe08a` / `#c89a3a`, **chimp brown** `#6a4028` / `#3e2418`. That brings the cast to 40 colours. Raoul and Gonzo never use these.

1. **Bartender** (behind the bar, usually shown from mid-chest up): 106 px tall if full body.
   - White shirt (`W/w/g`) with rolled sleeves and a **red bowtie** (3x2 knot plus 3x3 wings in `#d8343c` with a `#8c1c2c` knot).
   - Black hair with `l` highlights and a short boxed beard (`l/K`, leaving the upper lip skin showing), skinF or skinD.
   - Needs a "wipe glass" idle: arm loop of 4 frames.
2. **Green-suit guy with glasses**: 100 px, a slightly round "salesman" build.
   - Suit uses the visor greens (`m/n/o`) so it costs no new colours. Lapels in flat `m`, plus a `W` shirt V and a thin `p` tie.
   - Square glasses: 3x2 `K` frames with a `w` lens and a `W` glint pixel. Comb-over hair in `h`.
3. **Pink-shirt guy**: 104 px, slick.
   - Black pompadour (`l/K`) rising 3 px above the skull.
   - Pink shirt `u/v` with a K outline, open collar and a gold chain `p`. Denim jeans with each leg shaded as its own cylinder. White sneakers.
   - skinT.
4. **Red-sweater bearded guy**: 102 px, a bear-like build about 1.2x Raoul's width.
   - Red sweater `#d8343c/#8c1c2c`. Draw ribbing as vertical `#8c1c2c` lines every 3 px at the cuffs and hem.
   - Full brown beard (`h/i`) that covers the jaw and keeps the mouth as a 3-px `i` gap. Jeans and brown boots.
5. **Chimp**: about 60 px seated on a stool or 70 px standing.
   - Chimp-brown body. Face/muzzle in skinF light/mid with a large brow ridge row.
   - Round 3x3 eyes with a 2-px pupil, big C-shaped ears in skin tone and long arms with knuckles at the stool seat. A beer mug prop uses `q/p` plus `W` foam.
6. **Blonde woman**: 98 px plus 4 px of hair volume.
   - Blonde ramp hair (`#ffe08a` / `#c89a3a`, shadow `q`) with a big 80s side-swept volume.
   - Pink top `u/v`, denim skirt to mid-thigh, skinF legs and pink `u` heels (2-px heel lift).
   - Face: same eye construction plus a 1-px `K` lash flick at the outer lid corner, and a mouth in `v` (lipstick) instead of skin shadow.
For every NPC, keep heads at 16-19 rows, use 4-px eyes, and use only shadow-built noses. Give each NPC one costume colour that no one else in the room shares, so the player can identify them instantly.

---

## 7. Files
- **Raoul v2 idle frame 0** (1x plus `_4x`): `raoul_bucket_front|side|back.png`, `raoul_visor_front|side|back.png`.
- **Raoul v2 animations** in `anim/`: `raoul_<hat>_<anim>_strip.png` (1x horizontal strip, 72 px per frame), `_strip_4x.png`, and `_4x.gif` (on the backdrop colour, with per-frame timings). `<hat>` is `bucket` or `visor`. `<anim>` is `idle_front`, `idle_side`, `idle_back`, `shuffle_side`, `shuffle_front`, `shuffle_back`, `swat_front` or `swat_side`.
- `raoul_v2_sheet_4x.png` (also copied to `sheet_4x.png`): both Raoul variants front/side/back idle, plus Gonzo front/side/back for scale.
- `gonzo_front|side|back.png` plus `_4x`: unchanged.
- `palette.png` / `palette_2x.png`: 37 swatches. `mockup_640x400.png` (and `_2x`): v2 Raoul (bucket front, visor side, visor front) beside Gonzo on the street, using the runtime pipeline.
- `v1/`: archived v1 Raoul PNGs, sheet, mockup, SPEC and `raoul.py`.
- Source:
  - `src/raoul2.py` is the posable rig and all frame definitions. It writes the strips, GIFs and `src/grids/raoul_<hat>_<view>.txt`.
  - `src/gonzo.py` draws Gonzo. `src/render.py` turns the grids into the sheet, palette and mockup. `src/pixlib.py` now includes `Sprite.chain`, a posable shaded limb helper.
  - Regenerate: `cd src && python3 raoul2.py && python3 gonzo.py && python3 render.py`.

---

## 8. RAOUL v2: creaky gonzo oddball (current)
An original, stylised caricature in the spirit of the gonzo-journalist character. No actor likeness, and nothing traced from photos, film stills or any game.

### Look
- **Bald dome:** a big head with a 2-px `W/a` scalp shine at upper-left and a scraggly brown horseshoe fringe that pokes out 1 px at the temples, plus 2-px ears.
- **Face:** gaunt cheek hollows (a `c` pixel under each lens), sparse stubble dots (`c` over `b`) on the jaw, and a long beaky nose in profile.
- **Aviators:** big 6x4 yellow teardrops with a `W` glint, a `K` pupil showing through each lens, and a 2-px skin bridge.
- **Holder:** juts dead straight from the mouth corner (8 px `K` with a `q` ring, then 3 px cigarette and a `D` ember), with a 5-pixel smoke wisp that cycles every frame.
- **Neck and posture:** a long neck that juts forward in profile. He is hunched, with shoulders up and forward, a rounded upper back, knees bent (front view slightly knock-kneed, side view knees forward), and the head ahead of the body, so he always looks a bit off-balance.
- **Clothes:**
  - **Shirt:** an open teal Hawaiian shirt worn rumpled and untucked. The hem is jagged, and his right side (image left in front view) hangs about 3 px lower. It has `t` wrinkle ticks, a pink Sling splash stain (`M/N`) near the drink hand, and a small `y` stain on the white tee.
  - **Legs:** khaki shorts on bony 5-px legs.
  - **Feet:** slouched white tube socks with `w` bunching rings, and white sneakers.
- **Headwear variants** (every view, every frame):
  - `bucket`: a floppy, crumpled tan bucket hat. The crown has a `U` dent and crumple ticks, with a `U` hat band. The brim droops 2 px lower at both edges and casts a `c` shadow row. Its tan (`T #dcb878`, shadow `U #a6804a`, light `x`, dark `i`) is warmer and lighter than the khaki shorts.
  - `visor`: the green Vegas visor with the long bill from the last pass, now on a bald head. The band sits low on the forehead so the shiny dome stays visible. The bill is about 29 px wide in front and 5 rows deep, with an `n/o` underside. In side view it juts **about 9 px past the nose**. From behind, the band (with a dark adjuster strap) wraps the skull and green bill wings stick out on both sides.
- **Hands (consistent across all views and frames):**
  - **Singapore Sling in his LEFT hand**, held up near the chest. That is image right in front view, the near arm in side view, and image left in back view, where the glass is mostly hidden behind his body.
  - **Long leather briefcase in his RIGHT hand.** That is image left in front view, the far arm behind the body in side view, and image right in back view. The briefcase arm is also the swatting arm.
- **Singapore Sling prop** (7 x 17 px plus garnish, `sling()` in `raoul2.py`):
  - **Glass:** a tall glass with a 1-px flared lip and a `W` glint stripe.
  - **Drink:** a pink-red gradient: `L #ff7a90` top, then `M #d8344e`, then `N #8a1830` at the bottom. A foam fleck and the liquid surface tilt with `slosh` (-1 / 0 / +1).
  - **Garnish:** a pineapple wedge (`p/q` with a `K` rind and a green leaf) hooked on the left rim, a cherry (`L/M/N` with a highlight and a `K` stem) on the right rim, and a striped `W/u` straw angled up-right.

### Palette additions (v2)
| Key | Hex | Use |
|---|---|---|
| L | `#ff7a90` | sling light (top of the drink, cherry highlight) |
| M | `#d8344e` | sling mid, shirt splash stain |
| N | `#8a1830` | sling deep, cherry |
| T | `#dcb878` | bucket-hat tan mid |
| U | `#a6804a` | bucket-hat shadow, crumples, band |
All six v2 Raoul idle sprites use 26-29 of the 37 colours each.

### Canvas, anchor, sizes
- Every v2 Raoul frame is **72 x 112**. The feet baseline is row **111** (the bottom row), and the shoe soles always sit on it.
- **Anchor:** front/back **(36, 111)**, between the feet. Side **(34, 111)**, under the hip (mirror the side frames for facing left).
- **Height:** standing hunched he is about **107 px** from the hat crown (bucket crown top at row 4, visor dome at row 5) to the soles. His head-top-to-sole height, about 102 px, is a bit shorter than v1 because of the hunch. Gonzo (116) now towers over him, which helps the comedy.
- **Swat headroom:** in swat frames the case can rise as high as row 1. Always keep 2 px of the canvas clear on the left for the swoosh arc and the "bat" specks.

### Animation frame lists (identical for `bucket` and `visor`)
Durations are per frame, in ms. Loop all animations except swat, which can be played once and then return to idle.

| Animation | File key | Frames | Timings (ms) | What happens |
|---|---|---|---|---|
| Idle twitch | `idle_front`, `idle_side`, `idle_back` | 6 | 520, 80, 140, 320, 70, 440 | 0 rest. 1 head tic up-right plus a drink-shoulder hitch. 2 head jerks back as the drink sloshes. 3 slosh the other way with the drink raised 1 px. 4 whole-body twitch (bob up 1, head up 2). 5 lifts the drink toward his face with a head jut. The irregular timing is the "twitch" |
| Shuffle, side | `shuffle_side` | 8 | 150, 90, 170, 110, 150, 90, 170, 110 | A stiff-legged creak: plant, lift the far leg 4-5 px, lurch with the head jutting forward 2-3 px, then the same with the near leg. Bob +2 on plant and -1 on the lift. The drink hand counter-moves (`ddy = -bob`) so **the glass stays level**, and it sloshes on frames 3 and 7 |
| Shuffle, front / back | `shuffle_front`, `shuffle_back` | 6 | 140, 100, 170, 140, 100, 170 | Left foot lifts 3 px with a knee kick out, then a lurch down (bob +2 and a shoulder hitch). Then the same on the right. Body sways ±1 px, the head jerks opposite the sway, and the drink is held level and sloshes |
| Swat, front | `swat_front` | 6 | 130, 70, 70, 110, 70, 280 | 0 ducks and winds up. 1 case arm up, with a swoosh arc. 2 WHACK high left, with an arc and the head dodging. 3 flinches down (knees bent 4, bob +3). 4 swats again. 5 recovers, glaring. The drink sloshes every frame and is pulled away from the action |
| Swat, side | `swat_side` | 6 | 130, 70, 70, 110, 70, 280 | Same beats, with the far (case) arm flailing behind and above his head while the near hand guards the drink |

**Movement in game** (the strips are drawn in place, so the game moves the sprite between frames):
- **Side shuffle:** advance **4, 2, 1, 3, 4, 2, 1, 3 px** per frame on the 2x grid (20 px per cycle, about 0.5 scene px per frame on average). The uneven steps are what make the creak.
- **Front/back shuffle:** advance **2, 1, 0, 2, 1, 0 px** toward or away from the camera.
- **Speed:** never use a smooth constant speed for Raoul. His jerkiness is the joke.

**Triggering ideas:**
- Play `swat` randomly every 8-20 s while he is idle in bar scenes ("the bats").
- Insert `idle` frame 1 (the head tic) every 2-4 s of idle, so he never fully settles.

### How to tweak
In `src/raoul2.py`:
- **Poses:** every frame is a `P(...)` pose. `bob`/`lean` move the upper body, `hdx`/`hdy` add head tics, `sh` hitches the shoulder, `ddx`/`ddy`/`slosh` control the drink, and `lL`/`lR`/`kL`/`kR` set front leg lift and knee bend. `nearA`/`nearL`/`farA`/`farL` set side leg stride and lift, `case=((elbow),(hand))` sets swat arm joints, and `fx` draws a swoosh arc.
- **New animations:** add a new entry to `ANIMS` and `JOBS`, then re-run `raoul2.py`.
