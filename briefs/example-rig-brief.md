# Brief P2-B: Foot From Underneath Rig, Walking From Underneath, and Tibialis Posterior Under the Foot

**Working copy:** `/home/claude/build/p2b` (read `/home/claude/build/briefs/COMMON.md` first; its rules bind you).

**Models to read:** `docs/js/rigs/foot-inside.js` with `docs/content/gait-cycle.json` (the same step seen from the inside; your walking family must agree with it), and `docs/js/rigs/foot-behind.js` with `docs/content/gait-behind.json` (the same step seen from behind, built on the same pattern you should follow).

**Search cap:** 10 web searches and 12 page fetches in total.

## What to Deliver

1. `docs/js/rigs/foot-under.js`: a new rig named `foot-under`.
2. `docs/content/gait-underneath.json`: "Walking From Underneath: Pressure Path".
3. `docs/content/tibialis-posterior-underneath.json`: "Tibialis Posterior Under the Foot".
4. Registration in your copy: the script tag in `docs/index.html` (before `player.js`); in `docs/content/index.json`, a live entry for `gait-underneath` replacing the planned "Walking From Underneath: Pressure Path", and a live entry for `tibialis-posterior-underneath` added after it.

## The Rig

**View.** The sole of the left foot seen from underneath, toes at the top of the picture, heel at the bottom. For a left foot seen from below, the big toe is on the left of the picture and the little toe on the right. Label "Inside" (big-toe side) and "Outside" on the picture (not in thumbnails). Scale about 1 px to the millimetre if the foot fits (a foot is about 250 to 270 mm long), otherwise a little less; state the scale in the header. View box 400 wide, no taller than 440.

**Bones to draw**, simplified but recognisable, in the grey bone colours: heel bone; navicular; cuboid; the three cuneiforms (may be one block with two faint divisions); five metatarsals; toes (big toe with two bones, the others as single tapered pieces is acceptable). The outline of the sole in the flesh colour behind them. The inside ankle bone may be hinted at the inner edge to show where the tendon comes from.

**Structure ids the rig must be able to draw** (a family lists the ones it wants):

| id | Structure | Path in this view | Colour (fixed across the foot section) |
|---|---|---|---|
| `tib_post` | Tibialis posterior tendon | Arrives from behind the inside ankle bone at the inner edge, attaches mainly to the tuberosity of the navicular, then fans out under the sole in slips to the cuneiforms, the cuboid and the bases of the second, third and fourth metatarsals | Red `#c0504d` |
| `plantar_fascia` | Plantar fascia | From the underside of the heel bone forward, widening into five slips to the bases of the toes; the central band is the main one | Blue `#4f63c6` |
| `peroneus_longus` | Peroneus longus tendon | Arrives at the outer edge, turns under the cuboid, and crosses the sole obliquely to the base of the first metatarsal and the inside cuneiform | Green `#4e9a5a` |
| `flexor_hallucis` | Flexor hallucis longus tendon | From behind the ankle, under the ledge of the heel bone on the inside, forward to the end of the big toe | Violet `#8a5fb0` |

Draw the plantar fascia so the bones and tendons above it can still be seen (an outline with light fill whose strength follows its tension, or bands), since in life it covers them. State the layering in `simplified`: nearest the skin the fascia, deeper the tendons, deepest the bones.

**What changes through the movement in this view:**

- **Pressure.** A marker for the point where the floor force acts (the centre of pressure) moves along its path, from `copx` and `copy` tracks in the data file, leaving the travelled path drawn behind it. Contact areas (heel, outer midfoot, the ball of the foot, the toes) show as soft patches whose strength follows a track for each, so the reader sees which parts are on the floor. Patches fade in and out; they do not jump (the `jumps` test fails on shapes that jump, and opacity changes are the safe way).
- **Tension and activity:** each structure's colour strength follows its activity curve, as in the other rigs.
- **Shape.** In life the foot lengthens and spreads slightly as the arch lowers under load. If you draw it, keep it small, state the factor in `stageNote` and `simplified`, and drive it from an `arch` track.

**Rings.** Where a tendon passes a joint or turns round a bone to change direction: tibialis posterior at the inside ankle bone, peroneus longus at the cuboid, flexor hallucis longus at the big-toe joint, the plantar fascia at the toe joints.

**Modes.** One rig serves both families: walking (pressure moving, heel to toe, then the foot off the floor) and standing (weight coming onto the foot and off again). Choose `pose` fields and track names and document them in the header comment.

## Family 1: Walking From Underneath (`gait-underneath`)

- The same step as `gait-cycle.json`: copy its phase boundaries (0, 12, 31, 50, 62, 75, 87, 100), phase names, `stance` flags and `loopSeconds`, and copy its `tib_post` and `plantar_fascia` activity curves and its `grf` and `arch` tracks unchanged. Copy the `peroneus_longus` activity curve from `gait-behind.json`. Sources copied unchanged for the same claim keep their `checked` flag.
- Structures: `plantar_fascia`, `tib_post`, `peroneus_longus`.
- New research, within the cap: the path of the centre of pressure under the foot in normal walking (where it starts on the heel, how it runs along the foot, where it ends) and which regions carry the load at each phase. Give figures only from what you read.
- The point of this view, for the brief and summary: the pressure path from the outer heel to the big toe, and the two tendons that cross under the midfoot from opposite sides (tibialis posterior from the inside, peroneus longus from the outside).
- `categories` `["Foot and Ankle", "Walking"]`, `exercises` `["Walking"]`, `swole` `{}`. During swing the pressure marker and patches are hidden.

## Family 2: Tibialis Posterior Under the Foot (`tibialis-posterior-underneath`)

- A slow standing demonstration: weight comes onto the foot, is held, and comes off. Phases to cover 0 to 100 (for example: unloaded, taking weight, standing on it, unloading).
- Structures: `tib_post` (the subject), `peroneus_longus`, `plantar_fascia`.
- What to show: where the tendon attaches (the navicular first, then the fan of slips), and how it and peroneus longus cross under the midfoot from opposite sides. Whether the two form a functional "sling" or "stirrup" that supports the arch is a traditional description: report it as that unless you read evidence, and say which.
- Research, within the cap: the attachments of tibialis posterior (the review cited as source 1 in `gait-cycle.json`, Semple and others 2009, describes them: reread it), and whether tibialis posterior is active in quiet standing or only when the foot is loaded further or moving. The activity curve must follow what you can read; if quiet standing needs little muscle activity, draw that, and say what supports the arch instead.
- `categories` `["Foot and Ankle"]`, `exercises` `["Standing"]`, `swole` `{}`.

## Order of Work

Rig first (bones, sole, the four structures), checked by screenshot. Then the pressure marker and patches with the walking family. Then the standing family. Then the research and text for both. Then the full test run. Keep enough of your budget for the screenshots: the manager will reject a rig that has not been looked at.
