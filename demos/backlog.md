# GELWAVE — DEMO DROP Backlog

Daily micro-demos for `g-e-l-w-a-v-e.github.io/demos/`. Standalone HTML, canvas, mobile-first, no external assets, screenshot-able at any moment.

**Rule:** odd calendar day = old-school demoscene · even calendar day = Gen Z.
**Already shipped:** 2026-12-21 (Mon, odd) — *Copper Dawn* (old-school). Plasma / copper bars / starfield / scroller are burned as main effects for this backlog.
**This backlog:** 30 entries, 2026-12-22 → 2027-01-20 inclusive (15 old-school / 15 Gen Z). Note the parity seam: 2026-12-31 and 2027-01-01 are both odd → old-school twice in a row. That is correct, not a typo.

---

## 2026-12-22 — Tuesday — Gen Z — Chrome Blob Pet
- **Slug:** `2026-12-22-chrome-blob-pet`
- **Concept:** A liquid-chrome Y2K blob that follows your finger, squishes, and leaves iridescent trails.
- **Core technique:** Metaball field (marching-squares-free: radial gradients + threshold via `globalCompositeOperation`) with hue-cycling gradient map.
- **Mobile interaction:** Drag to lead it; tap to make it jump/split into droplets that re-merge.
- **Social hook:** "it follows u. screenshot ur blob's final form 🫧" — every trail is unique.

## 2026-12-23 — Wednesday — Old-school — Rotozoomer '85
- **Slug:** `2026-12-23-rotozoomer-85`
- **Concept:** A chunky checker-and-logo texture rotating and zooming forever, Amiga-style, zero easing.
- **Core technique:** Per-pixel texture mapping into `ImageData` with sine-driven rotation/scale, nearest-neighbour sampling.
- **Mobile interaction:** Drag left/right to steer rotation speed; pinch (two-finger distance) to override zoom.
- **Social hook:** "one texture. infinite zoom. 1985 called" — hypnotic loop for Reels/Stories.

## 2026-12-24 — Thursday — Gen Z — Digicam Flash
- **Slug:** `2026-12-24-digicam-flash`
- **Concept:** Fake 2000s digicam viewfinder — timestamp, battery icon, grain — that "flashes" a frozen frame of animated confetti shapes.
- **Core technique:** Canvas-drawn HUD + noise grain overlay; flash = white fade + frame freeze + slight chromatic offset.
- **Mobile interaction:** Tap anywhere to take the photo; long-press to cycle date stamps (24.12.2026, 01.01.2000, 13.37.2085…).
- **Social hook:** Built to be screenshotted and posted as a fake digicam pic. Christmas Eve timing is free reach.

## 2026-12-25 — Friday — Old-school — Vectorballs Tree
- **Slug:** `2026-12-25-vectorballs-tree`
- **Concept:** A rotating 3D Christmas tree made of shaded vector balls, bobbing on a sine wave.
- **Core technique:** 3D point projection with painter's-algorithm depth sort, pre-rendered ball sprites in palette steps.
- **Mobile interaction:** Swipe to spin it faster; tap to toggle lights (balls cycle palette).
- **Social hook:** Christmas Day drop — "rendered, not decorated." Festive without clip-art.

## 2026-12-26 — Saturday — Gen Z — Slime ASMR
- **Slug:** `2026-12-26-slime-asmr`
- **Concept:** Glossy pastel slime you can poke, stretch, and snap back — pure tactile fidget.
- **Core technique:** Spring-mass blob outline (verlet points + surface tension), specular highlight drawn as offset white blob.
- **Mobile interaction:** Press and drag to stretch; release for wobble; double-tap to change flavour colour.
- **Social hook:** Oddly-satisfying category — screen-record the stretch, loop it.

## 2026-12-27 — Sunday — Old-school — Mode 7 Floor
- **Slug:** `2026-12-27-mode-7-floor`
- **Concept:** An endless chequered plane rushing under a horizon, SNES Mode 7 homage, palette cycling.
- **Core technique:** Scanline perspective projection: per-row scale/offset sampling of a tile pattern into `ImageData`.
- **Mobile interaction:** Tilt-by-drag: horizontal drag banks the horizon; vertical drag changes speed.
- **Social hook:** "the floor is the demo" — retro-gaming audience bait.

## 2026-12-28 — Monday — Gen Z — Aura Reader
- **Slug:** `2026-12-28-aura-reader`
- **Concept:** Hold your thumb down and the screen blooms into your "aura" gradient with a generated vibe verdict.
- **Core technique:** Layered radial gradients with slow hue drift + film grain; verdict picked from seeded word banks.
- **Mobile interaction:** Press-and-hold to charge; release to lock the aura + verdict card.
- **Social hook:** Screenshot-your-result mechanic — "drop ur aura" comment bait.

## 2026-12-29 — Tuesday — Old-school — Sine Bobs
- **Slug:** `2026-12-29-sine-bobs`
- **Concept:** Hundreds of glowing bobs tracing layered Lissajous paths, trails fading like phosphor.
- **Core technique:** Parametric sine/cosine paths, additive blending, alpha-fade trail buffer (no clear, translucent fill).
- **Mobile interaction:** Drag to bend the phase offsets live; tap to switch path family.
- **Social hook:** Pure demoscene minimalism — "math, but make it glow."

## 2026-12-30 — Wednesday — Gen Z — Notification Rain
- **Slug:** `2026-12-30-notification-rain`
- **Concept:** Fake phone notifications ("ur screen time is up", "mom: call me") rain down and pile up; swipe them away.
- **Core technique:** Rigid-body-lite physics: falling rounded rects with rotation, stacking via simple AABB resolve.
- **Mobile interaction:** Swipe notifications off-screen; tap one to "open" it into a joke full-screen card.
- **Social hook:** Relatable doomscroll humour, end-of-year screen-time guilt edition.

## 2026-12-31 — Thursday — Old-school — Fireworks Raster
- **Slug:** `2026-12-31-fireworks-raster`
- **Concept:** Chunky pixel fireworks over a dithered night skyline, palette-limited like a 16-colour mode.
- **Core technique:** Particle bursts rendered to a low-res offscreen canvas, upscaled with `image-rendering: pixelated`, ordered dithering on the sky.
- **Mobile interaction:** Tap to launch a firework at that x-position; auto-show if idle.
- **Social hook:** New Year's Eve — post at 23:5x, let people launch their own.

## 2027-01-01 — Friday — Old-school — Voxel Landscape
- **Slug:** `2027-01-01-voxel-landscape`
- **Concept:** Comanche-style voxel terrain flying past at dawn — second old-school day in a row (parity seam).
- **Core technique:** Heightmap raycasting per column with vertical line strips, fog by distance, procedural height function.
- **Mobile interaction:** Drag to steer heading/altitude; release to resume autopilot.
- **Social hook:** "new year, same 1992 engine" — lean into the double old-school as a feature.

## 2027-01-02 — Saturday — Gen Z — Jelly Keyboard
- **Slug:** `2027-01-02-jelly-keyboard`
- **Concept:** A squishy on-screen keyboard where every key wobbles like jelly and types GELWAVE-core phrases.
- **Core technique:** Per-key spring scale/rotation, squash-and-stretch easing, canvas text rendering.
- **Mobile interaction:** Tap keys to type; shake (or triple-tap) to clear with a wobble cascade.
- **Social hook:** Type-your-name-and-screenshot format, endlessly remixable.

## 2027-01-03 — Sunday — Old-school — Tunnel Vision
- **Slug:** `2027-01-03-tunnel-vision`
- **Concept:** Flying through an endless textured tunnel, rings pulsing to a fake beat.
- **Core technique:** Precomputed polar lookup table (angle/distance per pixel) sampling a tile texture, centre offset by sine path.
- **Mobile interaction:** Drag to move the vanishing point; tap to swap tunnel texture (brick / circuit / checker).
- **Social hook:** Classic effect, instant recognition for demoscene heads.

## 2027-01-04 — Monday — Gen Z — Sticker Bomb
- **Slug:** `2027-01-04-sticker-bomb`
- **Concept:** Tap to slap procedurally-drawn Y2K stickers (stars, smileys, chrome hearts) until the screen is covered.
- **Core technique:** Vector sticker shapes with white die-cut outline (stroke trick), random rotation/scale, slight drop shadow.
- **Mobile interaction:** Tap to place; drag a sticker to peel/reposition; long-press to clear all.
- **Social hook:** "cover the screen, screenshot, tag us" — user-generated composition.

## 2027-01-05 — Tuesday — Old-school — Shadebobs
- **Slug:** `2027-01-05-shadebobs`
- **Concept:** Overlapping translucent bobs building interference patterns in a limited palette.
- **Core technique:** Additive low-alpha sprites on black, palette quantisation via pre-rendered sprite set; no per-pixel work.
- **Mobile interaction:** Touch becomes an extra bob emitter; two fingers = two emitters.
- **Social hook:** The quiet, pretty one — good palate cleanser in the feed grid.

## 2027-01-06 — Wednesday — Gen Z — Lofi Rain Window
- **Slug:** `2027-01-06-lofi-rain-window`
- **Concept:** Rain droplets crawling down glass over a blurred neon city gradient; wipe to clear.
- **Core technique:** Droplet particles with gravity + wobble, refraction faked by drawing offset background inside droplet clip.
- **Mobile interaction:** Drag to wipe condensation; tap to spawn a big droplet that eats smaller ones.
- **Social hook:** Lofi/study-aesthetic crowd; pairs with a chill caption, high save rate.

## 2027-01-07 — Thursday — Old-school — Wireframe Cube²
- **Slug:** `2027-01-07-wireframe-cube`
- **Concept:** Nested rotating wireframe solids (cube in octahedron in cube) with hidden-line flicker and vertex glow.
- **Core technique:** 3D rotation matrices, perspective projection, line drawing with depth-based alpha.
- **Mobile interaction:** Drag to tumble with inertia; tap to cycle solid set.
- **Social hook:** "3D before GPUs" — minimal, logo-adjacent, very GELWAVE.

## 2027-01-08 — Friday — Gen Z — Fisheye Selfie Filter (No Camera)
- **Slug:** `2027-01-08-fisheye-filter`
- **Concept:** A fake fisheye lens over animated GELWAVE graphics — no camera permission, all canvas.
- **Core technique:** Per-pixel radial distortion via precomputed remap into `ImageData`, vignette + barrel highlight.
- **Mobile interaction:** Drag the lens centre; pinch to change distortion strength.
- **Social hook:** Skate-video aesthetic without privacy friction; "POV: 2003".

## 2027-01-09 — Saturday — Old-school — Julia Drift
- **Slug:** `2027-01-09-julia-drift`
- **Concept:** A Julia set fractal slowly morphing as its constant traces a circle, palette cycling.
- **Core technique:** Escape-time iteration at reduced resolution, upscaled; iteration cap tuned for 60fps mobile.
- **Mobile interaction:** Drag to set the Julia constant directly; release to resume drift.
- **Social hook:** Infinite-detail screenshots; "every frame is a poster."

## 2027-01-10 — Sunday — Gen Z — Pixel Pet
- **Slug:** `2027-01-10-pixel-pet`
- **Concept:** A tiny canvas-drawn pet that hops, blinks, and reacts — feed it taps, it evolves colours.
- **Core technique:** Sprite drawn from pixel-map arrays, squash-and-stretch hop cycle, simple state machine (idle/happy/sleepy).
- **Mobile interaction:** Tap pet to feed/heart; drag to move it; leave it alone and it sleeps with "z" bubbles.
- **Social hook:** Tamagotchi nostalgia; ask followers to name it.

## 2027-01-11 — Monday — Old-school — Twister Bars
- **Slug:** `2027-01-11-twister-bars`
- **Concept:** A twisting 3D bar column (twister effect) with shaded faces and a reflective floor line.
- **Core technique:** Per-scanline width/offset from sine twist, face shading by angle, drawn as horizontal strips.
- **Mobile interaction:** Vertical drag controls twist frequency; tap flips twist direction.
- **Social hook:** Deep-cut effect — demoscene credibility points.

## 2027-01-12 — Tuesday — Gen Z — Brat Green Type
- **Slug:** `2027-01-12-brat-green-type`
- **Concept:** Blurry low-res green type wall that reflows around your finger — album-cover energy, GELWAVE words.
- **Core technique:** Canvas text at low res upscaled with blur filter, words repelled by pointer with spring return.
- **Mobile interaction:** Drag through the type to scatter it; tap to shuffle the word set.
- **Social hook:** Instantly readable thumbnail; screenshot = instant meme template.

## 2027-01-13 — Wednesday — Old-school — Water Ripple
- **Slug:** `2027-01-13-water-ripple`
- **Concept:** Classic two-buffer water simulation over a GELWAVE logo backdrop; every touch rains ripples.
- **Core technique:** Heightfield wave equation (two `Float32Array` buffers), refraction offset sampling of backdrop.
- **Mobile interaction:** Drag to stir; tap for a big drop; idle = gentle auto-rain.
- **Social hook:** The most touchable old-school effect — "poke the demo."

## 2027-01-14 — Thursday — Gen Z — Matcha Swirl
- **Slug:** `2027-01-14-matcha-swirl`
- **Concept:** Cream swirling into matcha in a glass — fluid marbling you stir with your finger.
- **Core technique:** Curl-noise flow field advecting thousands of soft particles, two-tone palette, feedback fade.
- **Mobile interaction:** Circular drag to stir; tap to add a cream blob; double-tap to reset the glass.
- **Social hook:** Café-aesthetic + oddly satisfying; pairs with morning posting slot.

## 2027-01-15 — Friday — Old-school — Raycast Maze
- **Slug:** `2027-01-15-raycast-maze`
- **Concept:** Wolfenstein-style raycast corridors, auto-walking, textured walls from procedural tiles.
- **Core technique:** DDA raycasting per screen column, distance shading, procedural wall textures.
- **Mobile interaction:** Swipe left/right to turn at junctions; tap to toggle minimap.
- **Social hook:** "a whole FPS engine in one HTML file" — size-flex caption.

## 2027-01-16 — Saturday — Gen Z — Glitch Datamosh
- **Slug:** `2027-01-16-glitch-datamosh`
- **Concept:** A GELWAVE graphic that datamoshes — blocks smear, RGB splits, scanlines tear on touch.
- **Core technique:** `drawImage` self-copy with random slice offsets, channel-split via offscreen tinted copies, block displacement.
- **Mobile interaction:** Drag to smear pixels along the drag vector; tap for a full-frame glitch burst.
- **Social hook:** Every screenshot is a unique glitch artwork; zero two alike.

## 2027-01-17 — Sunday — Old-school — Moiré Rings
- **Slug:** `2027-01-17-moire-rings`
- **Concept:** Two interfering ring systems generating shifting moiré patterns, stark black/white with one accent.
- **Core technique:** Distance-field thresholding at half resolution, or concentric stroked circles with XOR-style blending.
- **Mobile interaction:** Drag the second ring centre; pinch changes ring spacing.
- **Social hook:** Optical-illusion bait — "stare at it for 10 seconds."

## 2027-01-18 — Monday — Gen Z — Doomscroll Feed
- **Slug:** `2027-01-18-doomscroll-feed`
- **Concept:** An infinite fake feed of procedurally-generated posts that gets weirder the longer you scroll; it never ends, that's the joke.
- **Core technique:** Virtualised card list, procedural avatar/gradient thumbnails, generated captions from word banks.
- **Mobile interaction:** Flick-scroll with momentum; double-tap to like (hearts burst); a counter tracks metres scrolled.
- **Social hook:** Self-aware satire; "u scrolled 42m in a demo about scrolling."

## 2027-01-19 — Tuesday — Old-school — Lens Over Logo
- **Slug:** `2027-01-19-lens-over-logo`
- **Concept:** A glass lens magnifying/distorting a static GELWAVE scene as it orbits — classic lens effect.
- **Core technique:** Precomputed lens displacement table applied to backdrop pixels inside a circular region.
- **Mobile interaction:** Drag the lens; it resumes orbiting on release; tap toggles magnify/fisheye/invert.
- **Social hook:** Logo-forward branding day disguised as an effect demo.

## 2027-01-20 — Wednesday — Gen Z — Confetti Cannon Finale
- **Slug:** `2027-01-20-confetti-cannon`
- **Concept:** Physics confetti cannon celebrating 30 days of DEMO DROP, with a "30/30" counter.
- **Core technique:** Particle system with gravity, drag, flutter rotation (scaleX oscillation), ribbon + rect shapes.
- **Mobile interaction:** Tap/hold to charge, release to fire; drag to aim.
- **Social hook:** Milestone post — "30 demos, 30 days, one HTML file each" recap hook.

---

## Naming convention

- **File:** `demos/<slug>.html` where slug = `YYYY-MM-DD-<kebab-title>` (date first → folder sorts chronologically, no index maintenance).
- **URL:** `g-e-l-w-a-v-e.github.io/demos/<slug>.html`
- **Title tag:** `GELWAVE DEMO DROP — <Title> (<YYYY-MM-DD>)`
- **On-canvas credit (every demo, small, corner):** `GELWAVE · DEMO DROP · <YYYY-MM-DD>` so screenshots carry attribution.
- **Index:** `demos/index.html` lists newest first; each entry = date + title + style tag (`OLD-SCHOOL` / `GEN Z`).

## Production checklist (per demo)

- [ ] Parity check: odd date = old-school, even date = Gen Z (watch month seams).
- [ ] Single standalone HTML file; zero external assets, fonts, or CDN links.
- [ ] Canvas fills viewport; `devicePixelRatio`-aware but capped (≤2) for perf; resize/orientation handled.
- [ ] Mobile-first: touch works first, mouse is a bonus; no hover-only interactions; `touch-action: none` on canvas.
- [ ] Runs at 60fps on a mid-range phone — precompute lookup tables, cap per-pixel work, reuse buffers.
- [ ] Screenshot-able at any frame: no blank/ugly intermediate states; credit line visible.
- [ ] Auto-plays without interaction (idle animation); interaction enhances, never required.
- [ ] No camera/mic/location permissions; no audio autoplay (tap-to-enable only, if any).
- [ ] Test: open file locally, rotate phone, background/foreground the tab, check first-frame render.
- [ ] Ship: add file, prepend index entry, post with the social hook, log date/title/style in the drop record.
