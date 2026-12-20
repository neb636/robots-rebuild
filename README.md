# Quiet Machines — Prologue: "Static"

A dark, stylized 3D JRPG set in a ruined, overgrown Boston. The current build opens on **Day Zero**
in Theo's sunny one-bedroom on Mt. Vernon St.: a big, lived-in, hand-painted apartment to explore
(a bedroom full of polaroids, posters, string lights, books and laundry; a living room with vine
wallpaper over beadboard; a checkerboard kitchen), with a couple dozen things to poke at (the bed,
Biscuit the cat, the alarm clock, the computer, the bookshelf, the coffee maker, Gerald the
pothos...). Walk into the living room and a TV is on somewhere; sit on the couch and the broadcast
starts. The signal drops, Marcus calls, you head out the front door, and the screen goes black:
**two years later** (Boston, 2030), a 30-second cinematic of a Beacon Hill lane, then a walkable
vertical slice of it: carved flagstones, volumetric
fog with lantern halos, a drone searchlight, and the Converted standing in the haze.

It opens on a title screen: a dead machine's hand rising out of an ash field on a rainy night.
The hand never moves. Only the weather does: clouds creep right, mist slides along the ground, rain
falls, a strip of cloth streams from the wrist, and one indicator light breathes. The apartment is
built after **New Game**, and the street is built during the fade to black.

**Play it:** [Quiet Machines](https://neb636.github.io/robots-rebuild/) · [Jump to a game section](#jump-to-a-game-section)

```bash
npm install
npm run dev        # open http://localhost:5173
npm run build      # static build in dist/ (any static host, or open via `npm run preview`)
```

## Jump to a game section

Use these links to test what is built without playing through earlier areas. They open the
published main build; a change on a pull request is available at the preview linked in that PR.
Gameplay links skip the title screen and opening card and use **Partly Sunny** lighting. The
apartment keeps its fixed morning light; underground, Partly Sunny enables work lights.

### Animated film draft — The winter train

[Watch the 90-second trailer](https://neb636.github.io/robots-rebuild/story-draft/trailer.html?mood=day).
Select **Watch trailer** to start the picture and score together. Listen for Theo and Marcus’s
two knocks and the reply. Tap the picture to pause, drag the timeline to seek, or use **CC** for
sound captions. On a keyboard, **K** toggles playback, **M** mutes and **F** toggles fullscreen
where available. For local playback, serve the project with Vite and open
[the trailer on localhost](http://localhost:5173/story-draft/trailer.html?mood=day).

[Read the Quiet Machines treatment](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day)
or jump to the [characters](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day#characters),
[world and forest colonies](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day#world),
[sample scenes](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day#scenes),
[film notes](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day#film) or
[ending](https://neb636.github.io/robots-rebuild/story-draft/winter-train.html?mood=day#ending).
This standalone proposal includes spoilers. You can also open `story-draft/winter-train.html` directly
in a browser. The playable build below keeps its existing story.

### Main areas

| Section | What to test |
|---|---|
| [Title screen and Options](https://neb636.github.io/robots-rebuild/?mood=day) | Start a new game, change settings, or view controls and credits. |
| [Day Zero — Theo’s apartment](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day) | Explore the bedroom, living room and kitchen; try Biscuit, the turntable, TV broadcast and Marcus’s call. |
| [Acorn Lane — Beacon Hill](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=street) | Explore the outdoor street and find the far stair to Park Street station. |
| [Tunnel Walk — Park Street to State](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel) | Start the underground journey with Marcus. |
| [Harbor district — State station](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor) | Explore the waterfront, markets, Greenway and North End. |

### Tunnel Walk checkpoints

These links place Theo and the companions at the matching story progress, so earlier beats can be
skipped. Advance dialogue with Space / Enter / F.

| Checkpoint | What to test |
|---|---|
| [Park Street platform](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=parkstreet) | Opening dialogue and Marcus’s flashlight. |
| [Stopped Red Line train](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=train) | Approach the converted commuters and inspect the ringing phone through the window. |
| [Knock code by the train](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=knock) | Let the dialogue finish, then interact with the pipe twice to call Marcus. |
| [Downtown Crossing](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=downtown) | Drowned platform and Maya’s introduction farther along the platform. |
| [Transfer passage](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=transfer) | Stairs and passage to the Orange Line, with Maya in the party. |
| [Orange Line](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=orange) | Companions following north toward State. |
| [State platform](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=state) | Approach the escalator and exit. |
| [State exit gate](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=gate) | Walk up to the gate and interact to open it and enter the harbor. |

### Harbor — markets and downtown

| Location | What to test |
|---|---|
| [State station](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=state) | Station arrival on State St; the Old State House stands up the street behind you. |
| [Old State House and the Boston Massacre Site](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=oldstatehouse) | The east front (balcony, lion and unicorn, clock), the Massacre Site's ring of setts, the State station stair on the south side, the porch over the museum door and the Freedom Trail's first stops. |
| [One Boston Place and the west cordon](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=onebostonplace) | The wall along One Boston Place's front, its glass lobbies, and the gates across Washington St and Court St. |
| [Washington Mall and City Hall Plaza](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=cityhallplaza) | The Bill Russell statue, Washington Mall down to the Old State House, and the wall across City Hall Plaza under City Hall. |
| [Faneuil Hall](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=faneuil) | Hall, plaza and Freedom Trail. |
| [Quincy Market](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=quincy) | Market buildings and surrounding pedestrian streets. |
| [Blackstone Block](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=blackstone) | Historic streets and Freedom Trail. |
| [Custom House](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=customhouse) | Tower and surrounding downtown streets. |
| [Hong Kong storefront](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=hongkong) | Storefront and nearby streets. |

### Harbor — waterfront and Aquarium

| Location | What to test |
|---|---|
| [Long Wharf](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=longwharf) | Wharf, pavilion, lookout and waterfront signs. |
| [Ferry landings](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=ferry) | Ferry signs, queue rails and ticket booths. |
| [New England Aquarium](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=aquarium) | Aquarium building and plaza. |
| [Aquarium station](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=aquariumstation) | Station entrance and streetscape. |
| [Whale-watch landing](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=whalewatch) | Waterfront landing beside the Aquarium. |
| [Harbor Towers](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=harbortowers) | Residential towers and surrounding grounds. |
| [Rowes Wharf](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=rowes) | Southern waterfront and wharf buildings. |

### Harbor — parks and North End

| Location | What to test |
|---|---|
| [Rose Kennedy Greenway](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=greenway) | Park signs, pavilion, food trucks, seating and planting. |
| [Christopher Columbus Park](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=columbus) | Park and waterfront paths. |
| [North Square and Paul Revere House](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=northsquare) | North End streets, historic landmark and Freedom Trail. |

### Tours, navigation and diagnostics

| Test | How to use it |
|---|---|
| [Tunnel autopilot](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&walk) | Follows the route; advance dialogue and interact at the pipe and exit gate when prompted. |
| [Tunnel companion movement variants](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=tunnel&at=orange&cast=hurt,sneak,crouch) | Walk and stop to inspect Marcus’s limp and crouch and Maya’s sneak animation. |
| [Harbor walking tour](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&walk=tour) | Visits the named harbor spots automatically; inspect the console for `walk:leg`, `walk:stuck` and `walk:done`. |
| [Current navigation to Faneuil Hall](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=state&mark=faneuil) | Follow the blue-white pulse; press G to send it again, and M to inspect the marked map. |
| [Current navigation to the Old State House](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&at=state&mark=old-state-house) | Follow the pulse up State St; press M to see the mark on the map. |
| [Harbor performance stats](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&debug=stats) | Inspect the live frame, draw-call and triangle overlay. |
| [Harbor walk-mesh debug map](https://neb636.github.io/robots-rebuild/?menu=0&card=0&mood=day&start=harbor&debug=map) | Inspect walkable ground, colliders, cordon and actors in the debug overlay. |

### Character and animation stage

The stage has its own fixed lighting. Select a clip, scrub, adjust speed, or toggle the skeleton
and in-place controls.

| Character | Direct link |
|---|---|
| Theo | [Theo’s animation stage](https://neb636.github.io/robots-rebuild/stage.html?char=theo&mood=day) |
| Maya | [Maya’s animation stage](https://neb636.github.io/robots-rebuild/stage.html?char=maya&mood=day) |
| Marcus | [Marcus’s animation stage](https://neb636.github.io/robots-rebuild/stage.html?char=marcus&mood=day) |

For local testing, run `npm run dev` and replace `https://neb636.github.io/robots-rebuild/` in
any link with `http://localhost:5173/`, keeping the path and query parameters. The model review
viewer is development-only: [Theo model review](http://localhost:5173/viewer.html?mood=day) or
[Theo locomotion blend](http://localhost:5173/viewer.html?loco&mood=day).

## Controls

| Action | Keyboard / mouse | Touch (iPad) | Gamepad |
|---|---|---|---|
| Move | WASD / arrows | left-thumb stick | left stick |
| Run (keep it up a second outdoors to sprint) | Shift | push the stick to the edge | full stick |
| Interact / advance text | Space, Enter, F | **!** button, tap the text box | A |
| Look | mouse drag, Q / E | right-thumb drag | right stick |
| Zoom | wheel | pinch | |
| Mood (street) | 1 / 2 / 3 | title Options | |
| Camera | C | title Options | |
| Hide UI | H | | |
| Pause menu | Esc (or P) | **❙❙** button, top right | Start |
| Map (harbor) | M, or click the minimap | map button, or tap the minimap | View |
| Mark a spot (on the map) | click, or Enter at the crosshair | tap | A |
| Clear the mark (on the map) | X, or click the mark | ✕ by its name, or tap the mark | X |
| Send the Current toward the mark | G | ⚡ button | d-pad up |

## Settings

Mood, camera, graphics, audio and look are player settings, saved on the device (localStorage)
and restored on the next visit. They're set from **Options** on the title screen or **Settings** in
the pause menu (both are `src/options.ts`), in three pages: **Game** (mood, camera, look speed,
invert look, guide, HUD), **Graphics** (Detail, antialiasing, ambient occlusion, depth of field, fog, film
effects, resolution, dynamic resolution, frame rate) and **Audio** (voices, music / effects /
dialogue volume). In game, the keys still work too (1 / 2 / 3, C, H).

Most settings apply at once. Detail, Antialiasing and Ambient occlusion are fixed when an area is
built: changed in game, they're tagged **Reload**, the Graphics page offers **Reload now**, and
leaving Settings asks to reload now or later. A reload goes straight back into the area at the
hero's spot (the apartment starts Day Zero over).

Indoors, the apartment has its own fixed morning light, so Mood only shows outside; Camera switches between
a shoulder-height **Follow** camera (the default) and an **Overhead** dollhouse view (C).

- **Mood:** Curfew (night rain, the default), Ashfall (dusk), Grey Pall (dead fog), Partly Sunny (plain
  daylight with a light haze, for seeing the world as built; `?mood=day`). Keys 1–4 switch between them.
  Each mood is a block of data in `MOODS` (`src/scene.ts`): sky, fog, grade, moonlight, rain, wet ground.
- **Camera:** Follow (third-person), JRPG (diorama angle), Cinematic (hand-placed shots, `CINE` in
  `src/main.ts`).
- **Detail:** High, or Low (lighter geometry, 2K textures, smaller shadow maps, 1x pixel ratio), and
  it sets antialiasing, ambient occlusion, depth of field and fog to match. Touch devices default to
  Low.
- **Audio:** Generated (the default: the recorded ElevenLabs voice-over and effects where a scene
  has them, the browser voice for anything not recorded yet) or Web (browser speech and synthesized
  sounds only). See Voice-over below.

## Pause menu and map

Esc, the ❙❙ button (touch screens) or Start pauses: the game, its scripted beats (`sleep` in
`src/clock.ts`) and any voice line stop, the world's sound goes muffled, and the menu offers Resume,
Map, Settings, Controls and Main Menu. Switching away from the tab or app pauses too.

Big areas have a map (`Built.map`: the harbor paints one from its baked data in `src/harbor/map.ts`,
and `src/map.ts` shows it): the whole district in ink on paper, landmarks and districts named, the
cordon, and your marker with the way the camera faces. It opens on you; drag or the left stick
pans, pinch / wheel / right stick zooms, and C or Y finds you again.

On big screens (desktop and iPad; not phones) the same painting shows as a round minimap under the
top-right buttons (`src/minimap.ts`): about 70 m around you, turned so the camera's view is up, with
north marked on the rim. It's painted behind the loader, hides with the HUD and in the Cinematic
camera, and a click or tap opens the full map.

### Marking the map, and the Current

A click or tap on the map marks that spot (on a landmark's name, the landmark, by name) in blue grease
pencil, like the wall map in the attic; on a keyboard or gamepad a crosshair shows while you pan, and
Enter or A marks it. X (either), the ✕ by its name, or a tap on the mark rubs it out. A spot inside a
building moves to the nearest pavement; past the cordon or out on the water it can't be marked. The
way there is drawn from you, with how far it is, on the map and the minimap, where a pointer on the
rim shows the mark while it's out of range. The mark is kept on the device (`src/waypoint.ts`).

In the world it's followed by **the Current** (`src/guide.ts`): the machines keep the city's grid up,
and Marcus, the electrician, taught Theo to listen to it. Close the map on a new mark, or press G (the
⚡ button, d-pad up), and a pulse of blue-white current crackles out from Theo's feet along the
streets toward it: the way he can walk, round the corners, not as the crow flies. The street lamps it
passes, dead or alive, flare as it goes by. Between pulses a low mains hum comes from the way the
route goes next, the static clearing as he faces it. Reaching the mark, the nearest lamp flares and
goes out. **Settings → Game → Guide** picks Pulse (the default), Trail (a faint line always on) or Off
(nothing in the world; the map still shows the way).

The route is A* over a 2 m grid on the area's walkable ground (`src/route.ts`), each cell worked out
the first time a search reaches it and kept, a slice per frame; straying 9 m from it routes again
from where you are. Across the harbor a route takes 2 to 27 ms the first time and a few ms after.
An area offers all this with `Built.bounds` (and `Built.lampHeads`, `Built.unmarkable`).
`?mark=faneuil` (any landmark or place name on the map, or a spot name, or `?mark=x,z`) starts with
that marked and the Current running.

URL params override the saved settings without changing them, for sharing a specific setup:
`?mood=curfew&cam=jrpg&q=low&audio=web&ui=0&card=0`. `?menu=0` skips the title screen and goes
straight into the game. `?start=street` skips Day Zero and starts on Acorn Lane, `?start=tunnel` on the Tunnel Walk under the city. `?debug` exposes `window.__THREE` and the game as `window.__app` (and `window.__title` on the title screen).

## The Tunnel Walk

Acorn Lane's far stair now climbs to Park Street station's headhouse (a granite kiosk under a green
copper roof). **Go down** there, and Theo is on the Red Line platform under the Common with Marcus,
who has the flashlight. `?start=tunnel` (or `?menu=0&card=0&start=tunnel`) starts there. The walk
(`src/tunnel/`) runs south down the Red Line to Downtown Crossing, through the transfer passage up to
the Orange Line, and north to State. At the gate at the top of State's escalator Marcus cuts the
chain, and the game builds the harbor district behind the black and brings Theo up at its State
station spawn. About five minutes at a walk:

- **Park Street.** The flashlight clicks on: Okafor's directions, Biscuit's with Wren, and if they
  get split up, two knocks.
- **The stopped train.** Two Red Line cars that have stood in the tunnel since Day Zero, the
  commuters converted in their seats, a phone still ringing in one of them (look through the
  window). The walkway is too narrow beside it, so Marcus takes the far side and his light goes
  with him.
- **The knock code.** In the dark by the train, Theo knocks on a pipe: one press of interact is one
  knock. Two knocks means *you there?*, and Marcus knocks once back from the other side of the train
  (`src/knock.ts`). He waits at the front with the light pointed back up the walkway.
- **Downtown Crossing.** The platform has slumped into black water, and Marcus keeps to the back
  wall and won't look at it. Maya is at a dead signal box: she joins.
- **State.** The gate, then up into the harbor.

Marcus's flashlight is the main light: a SpotLight carried in his hand, and also the fog's
volumetric beam (`Built.beam`, which draws it without the compliance scan a drone's searchlight
sets off). Underground, Ashfall, Curfew and Grey Pall all give way to the tunnel's own low-light
mood: a cold, damp murk (blue-grey in the shadows, warm in the lamps) that lets you make out the walls
past the flashlight. Grey daylight falls through street grates and the collapse over Downtown
Crossing, with dust turning in the beams and plants growing where it lands, and a few emergency
lamps and fluorescent fittings still work. Partly Sunny turns on flat work lights so the build can be
seen as built. The tunnel's dressing (`dressing.ts`) is in the spirit of an abandoned-subway game:
world-space grime that climbs the walls from the wet floor and runs down from the ceiling, grimy
subway tile with missing and chipped tiles, cast concrete, ballast, fittings hanging by one chain,
sagging cable, standing water, dropped luggage and paper, and a train of fluted stainless with dirty
and smashed windows, faded ad cards and graffiti.
Marcus and Maya follow the walk's route (`layout.ts`) a few steps behind, off to one side where the
floor is wide enough. They're the Mixamo models from the character stage (`src/mixamo.ts`: the 4k
GLBs on High, `maya-2k.glb` / `marcus-2k.glb` on Low), their walks and runs phase-locked and played
at the rate that matches their ground speed, as Theo's are. Marcus holds the flashlight in his right
hand, his arm pointed along the beam by two-bone IK, and fidgets (Happy Idle) when left alone.
`?cast=hurt,sneak,crouch` tries their other ways of moving, which no beat uses yet: Marcus limping
(Injured Walk / Run, and slowed to his limp's pace), Maya sneaking (Sneak Walk), and Marcus crouching
(Crouching Idle) whenever he stops. The story's beats (`walk.ts`) fire from how far along the route Theo is, and
`?at=` puts everything where the story would have it: parkstreet, train, knock, downtown, transfer,
orange, state, gate. `?walk` walks the route on autopilot (it stops at the pipe and the gate for the
knock and the gate's button).

Sound is all Web Audio (`audio.tunnel()`): drips with a long echo, the Hum growing toward State, a
far-off groan of metal, water lapping by the drowned platform, the train's ballast buzz and its
ringing phone, and the pipe's knock and the muffled one back. Lines are read by the browser's voices
(Maya has her own `SPEECH` and `TALK` profiles; Marcus's blips only go through the phone band on his
Day Zero call).

## The harbor district

`?start=harbor` (or `?menu=0&card=0&start=harbor`) starts in a walkable recreation of Boston's
downtown waterfront two years on: from the Old State House and the cordon against One Boston Place
out to the end of Long Wharf, Faneuil Hall and Quincy Market, the Greenway, Columbus Park, the Aquarium,
Harbor Towers, Rowes Wharf and the southern North End. It's built at load time from real map data,
baked into `src/harbor/data/` by `scripts/harbor/` (see `art/source/boston/README.md` for the
pipeline and its inputs), with the landmarks modelled by hand in `src/harbor/landmarks/`.

What makes it read as Boston from the sidewalk is in `src/harbor/signs.ts` and
`src/harbor/freedomtrail.ts`: a green street blade on a post at every crossing of two named streets
(the big ones hung from the signal arms too), the parking signs strapped to the lamp posts (snow
emergency arteries, resident permits, street cleaning, tow zones, and now and then *Don't even
think of parking here*), the HarborWalk's blue markers along the water, the neighbourhood's own
storefronts on their real buildings (OpenStreetMap's shops, cafés, bars and restaurants; anything
tagged as a chain brand is left out), Massachusetts plates on the cars, a little graffiti, and the
Freedom Trail: the red brick line with its bronze medallions and its stop signs, from the cordon on
Washington St past the Old State House and the Boston Massacre Site, round Faneuil Hall, through the Blackstone Block and up Hanover St to the Paul Revere House,
then under the wall toward the Old North Church, whose steeple (two lanterns lit) stands past the
North End's cordon. The trail is on the map too. Every sign face is drawn once onto one canvas atlas,
so they cost a couple of draws per 128 m tile. Long Wharf has its own: the ferry landings' MBTA
signs, departure boards and queue rails, the ticket booths, HarborWalk history panels, granite
bollards and chains along the edge, life rings and mooring lines, the restaurants' patios, and the
open pavilion at the end with the compass rose, the mast and the lookout.

The Rose Kennedy Greenway (`?at=greenway`) has its own pass: the Conservancy's kite-shaped park signs,
kiosks, entrance markers and wayfinding posts, its multilingual "Welcome" lamp banners, the Mothers'
Walk pavers and the North End Parks' Hanover St rails (`src/harbor/greenwaysigns.ts`, on their own
sign sheet); the food trucks left at the Mobile Eats spots, café chairs, lounges and swings, beds gone
wild and the Light Blades (`src/harbor/greenway.ts`); and the Harbor Islands Pavilion, the North End
Parks pergola and the old Turnpike tollbooth on North St (`src/harbor/landmarks/greenway.ts`). Where
the parcels, beds and art are comes from OpenStreetMap (`header.parks`, `header.art`,
`src/harbor/greenwayzone.ts`).

- `?at=<spot>` starts at a named place: state, faneuil, quincy, longwharf, aquarium, columbus,
  customhouse, harbortowers, rowes, northsquare, blackstone, hongkong, ferry, aquariumstation, whalewatch, greenway,
  oldstatehouse, onebostonplace, cityhallplaza.
- `?debug=stats` shows what a frame costs (draws and triangles summed over every pass) and warns if
  a shader compiles after warm-up; `?debug=map` adds a top-down map of the walk mesh, colliders,
  the cordon, the tiles drawn, the lit lamps, the drones and the hero.
- `?walk=state,faneuil,…` (or `?walk=tour`) walks the hero through those spots on autopilot, with
  the real movement code, and logs `walk:leg` / `walk:stuck` / `walk:done` to the console.

Its map data is © OpenStreetMap contributors (ODbL), with City of Boston / BPDA building footprints
(PDDL) and USGS 3DEP terrain (public domain); the baked database is ODbL
(`src/harbor/data/LICENSE.md`).

## Frame rate and browser testing

The loop is capped at **60 fps**, so 120 Hz screens (ProMotion iPhones and Macs) don't render twice
as many frames for nothing and then throttle from the heat. `?fps=N` changes the cap (`?fps=0` is
uncapped, for benchmarking).

Automated browsers (Playwright, `playwright-cli`, anything that sets `navigator.webdriver`) get a
gentler default, because headless browsers aren't vsync-limited and a session left open after a
test would keep the GPU and a CPU core pinned:

- capped at **30 fps**, at full visual quality, so screenshots look exactly like the real game;
- after **30 s with no input** the loop drops to 4 fps until the next key, click or mouse move.

When driving the game from an agent, `?menu=0&card=0` goes straight into the apartment (no intro
fade), `?menu=0&card=0&start=street` straight to the street (`start=tunnel` and `start=harbor`
likewise), `?q=low` is
lighter still if the screenshot doesn't need the high-quality look, and closing the browser when
done (`playwright-cli close`) stops the rendering entirely.

## Theo's idle and dancing

Left alone (no key, click, touch or gamepad input, and nothing else going on) Theo does a Happy Idle
after 15 seconds, then again at random gaps of 9 to 24 seconds, once or twice through at a slightly
different speed each time, so it never settles into a loop. That's in `Theo` itself, so it applies
in every scene; any input cuts it short and restarts the clock (`FIDGET` in `src/theo.ts`).

The turntable in the living room cycles through the records by the credenza (the prompt names the
next one): the morning record, then three dance records, then the needle up. Theo walks up, lifts the
tonearm off what's playing, swaps the record, cues the arm and drops the needle (a two-bone IK reach
on his left arm, under a fixed camera shot), and for a dance record steps out into the room and dances:
*Rumba del Martes* (Rumba Dancing), *Wiggle Your Business* (Silly Dancing) and *Graveyard Shift*
(Thriller Part 3: the routine's front-facing first half, then its 5.6 to 13.8 s stretch on a loop,
since the end walks 3 m off with his back to the camera). Each song's tempo is set from its dance
clip's loop length. Walk away and he stops; stand still in the living room for a moment and he
picks the dance back up where the song is (`DANCES` in `src/theo.ts`, `RECORDS` in
`src/prologue.ts`, the songs in `src/audio.ts`).

While he dances, a floating action menu on the right offers **🎵 Next song** (he goes back to the
turntable for the next dance record) and **🛑 Stop dancing** (he stops and sits that record out; the
song plays on). The menu is `ActionMenu` in `src/actions.ts`, a reusable list of actions with one
always selected: click or tap an item, or use Up / Down and Enter (the d-pad and A on a gamepad).
While it's open, the arrow keys drive the menu instead of walking (W / S still walk).

## Character stage

`/stage.html` (http://localhost:5173/stage.html) lists the characters (Theo, Maya and Marcus) and plays any of
their animation clips on a lit floor: scrub, speed, loop / one-shot, crossfade, skeleton overlay,
and "in place" to pin root-motion clips (marked ↦). Up/down steps through clips, space plays,
left/right steps a frame. The state lives in the URL (`?char=theo&clip=Walking&speed=0.5&inplace=1`).
Each character's clips are Mixamo FBXs (`art/source/mixamo/animations` for Theo,
`mixamo/<id>-animations` for the others), baked onto its rig by `art/blender/build_character.py`
into `public/models/<id>.glb`; re-run it for that character after adding an FBX
(`blender -b -P art/blender/build_character.py -- maya`).

A new Tripo character (a GLB in `art/source`):

1. `blender -b -P art/blender/prep_mixamo.py -- Maya` writes the upload FBX to
   `art/source/mixamo/maya/maya.fbx`.
2. Upload it to Mixamo, rig it, and download it With Skin in Original Pose to
   `mixamo/rigged/maya.fbx`, and its clips Without Skin to `mixamo/maya-animations/`.
3. Add it to `CHARACTERS` in `build_character.py` and `src/stage.ts`, then build it.

## Why this tech stack

**Three.js + TypeScript + Vite, rendered in the browser.**

- Three.js covers the lighting, shadows, PBR materials and instancing, and the `postprocessing`
  library supplies the effect-composer stack the custom fog and grade passes plug into.
- **Almost all art and audio are procedural code.** Textures, geometry, the Converted, music and
  most SFX are generated at load time. The authored assets are Theo (a Tripo model rigged in Mixamo,
  built into `public/models/theo.glb` by a reproducible Blender script, see `art/`), the Day Zero
  voice-over and Biscuit's sounds (ElevenLabs, see Voice-over below).
- **Fast to iterate and test.** It runs in any browser, reloads instantly, and can be screenshotted
  and driven headlessly.

## Voice-over

New scenes are written with browser audio only: the browser's text-to-speech reads every line in a
voice picked per speaker (`SPEECH` in `src/speech.ts`: preferred system voices, pitch and rate, so
Theo is low and slow and the broadcast is a robot where the OS has one), with synthesized talk blips
(`TALK` in `src/audio.ts`) where there's no speech engine. Once a scene's script is final it can be
converted to recorded audio with ElevenLabs (the `elevenlabs-audio` skill in `.claude/skills/` has
the cast and the process). Players choose in **Options → Audio**: Generated (the default; lines that haven't been recorded yet
use the browser voice) or Web (`?audio=web`, browser audio only).

Day Zero's lines are voiced with ElevenLabs. Theo's inner voice is a designed voice (low, slow,
somber), with a livelier read for lines he says out loud; the narrator reads object text and the
second-person lines; Marcus calls through a phone filter with the street behind him; the broadcast is
a designed synthetic voice through the robot filter (blended with a dry take to cut its ring, which
needs ffmpeg). The clips are generated from `src/prologue.ts` itself, so after changing a
line, re-run the generator and commit the new clips:

```bash
npm run voice -- --dry     # what would be generated, and its credit cost
npm run voice              # generate new/changed lines (needs ELEVENLABS_API_KEY in .env.local)
npm run voice -- --force "Gerald"   # re-roll lines containing some text
```

Who reads a line comes from how it's written: a plain string is Theo thinking, `ALOUD('…')` is Theo
talking to himself, `NARR` / `CLOCK` / `BROWSER` are the narrator, `MARCUS` and `TV` are themselves.
Item pop-ups and stage directions (`[ CALL DROPPED ]`) aren't voiced. Voices and delivery tags live at the top of `scripts/voice.mjs`; pronunciation fixes in `src/spoken.json`.
Clips go to `public/audio/vo/`, and `src/vo.json` maps each line's text to its clip.

## Project layout

```
src/
  main.ts        app shell: boot, loop, cameras, input (keyboard, touch, gamepad), in-game UI
  settings.ts    player settings shared by the title menu and the game (saved on the device)
  title.ts       title screen backdrop: the hand, ash field, drifting sky, mist, cloth, its post stack
  menu.ts        title menu: options, controls, credits, brush-stroke highlight, all input types
  menu.css       title menu layout
  apartment.ts   Day Zero: Theo's apartment, cutaway walls, sunbeams, Biscuit, the TV, the morning light
  decor.ts       the apartment's hand-drawn wall decor (posters, polaroids, notes, doodles) on one atlas
  prologue.ts    Day Zero's script: every interaction's lines, the broadcast, Marcus's call, the fade
                 (planning/prologue_script.md is the reference for its lines)
  dialogue.ts    JRPG text box, interaction prompt, objective line, fades and captions
  actions.ts     floating action menu on the right (the dance controls; reusable)
  scene.ts       the lane layout, walkable heights, lights, the Converted, the drone, moods
  post.ts        post stack: SSAO, volumetric height fog + light halos + spot beam, DOF, bloom,
                 AgX tone map, film grade, vignette, grain
  theo.ts        the hero: loads theo.glb (4k texture on High, 2k on Low), blends idle/walk/run by
                 speed with the feet locked to the ground, idle fidgets, dances, a procedural reach,
                 the Jumping clip along the game's jump arc, and a soft fill on him alone
  character.ts   parametric 3D characters (the Converted) with a procedural walk/idle rig
  viewer.ts      dev-only viewer (viewer.html): theo.glb under the Blender review stage, or ?loco
                 for the game's locomotion blend
  buildings.ts   rowhouses: windows (intact/broken/boarded/lit), stoops, cornices, bow fronts
  flagstones.ts  Voronoi flagstones as real beveled geometry, plus gap points for grass
  foliage.ts     wind-swept grass, leaf-card bushes and ivy, trees, hanging moss
  props.ts       gas lamps, lanterns, barrel fire, wrecked car, drone, string lights, balustrades
  sky.ts         sky dome, distant skyline, State House dome, the Superintelligence spire
  textures.ts    procedural PBR texture sets (albedo / normal / roughness)
  fx.ts          ash, embers, rain, fog banks
  batch.ts       static geometry batching by material (chunked so culling still works), and
                 merging of rigid hierarchies (characters, lamps, the tree) into few draw calls
  frameloop.ts   the render loop with its frame-rate cap (and the idle mode for automated browsers)
  noisetex.ts    lattice textures that make GPU value noise one texture fetch per octave
  shaderpatches.ts  three.js shader patch: skip lights that can't reach a pixel
  noise.ts       value / fbm / cellular noise and small math helpers
  harbor/        the harbor district (?start=harbor): the baked data and its loader, ground, buildings
                 and their facade shader, water and reflections, the waterfront, streetscape, lamps,
                 signs (street blades, parking signs, storefronts) and the Freedom Trail, the cordon,
                 the station, tools (debug.ts), and landmarks/ (one module per landmark)
  audio.ts       WebAudio synth, step sequencer, songs, ambience, SFX, talk blips; voice-over and recorded clips
  speech.ts      browser text-to-speech for dialogue (Audio: Web), a voice profile per speaker
  spoken.json    how on-screen text should be read aloud (shared with scripts/voice.mjs)
  vo.json        line text -> voice-over clip (generated by scripts/voice.mjs)
  style.css      loader, HUD, title card, story text box and notifications, touch stick
art/
  source/        Tripo model, Mixamo rig and clips (inputs)
  blender/prep_mixamo.py  Tripo GLB -> FBX for Mixamo's auto-rigger (welds UV seams)
  blender/build_character.py  builds <id>.blend (retargeted clips, weights, matte material)
                 and exports public/models/<id>.glb (theo-2k.glb: export_glb at tex_size 2048)
  theo.blend, maya.blend, marcus.blend
public/audio/
  vo/            Day Zero voice-over clips (generated)
  sfx/           recorded effects (Biscuit)
scripts/
  harbor/        the harbor district's data: fetch.mjs (public map data into art/source/boston/raw/)
                 and bake.mjs (npm run harbor:bake: raw + hand-made inputs -> src/harbor/data/)
  voice.mjs      voice-over generator (ElevenLabs)
planning/
  game_outline.md
  prologue_script.md
```
