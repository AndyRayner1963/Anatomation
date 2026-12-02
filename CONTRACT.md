# Anatomation – Contract Between Parts

## Rig Interface

A rig file registers one constructor:

```js
ANAT.rigs['<rig-name>'] = function (svg, data, opt) {
  // svg: an empty <svg> element.  data: the family's data file.  opt.thumb: true for a small still picture (no labels).
  return {
    viewBox: '0 0 400 440',
    update: function (t, variantIndex) {      // t: 0 to 100, percent of the movement
      return {
        act:  { '<structure id>': 0.0 },      // 0 to 1 for every structure in data.structures
        read: { '<readout key>': 'text' }     // one entry for every key in data.readouts
      };
    }
  };
};
```

- `update` must be pure in `t`: the same `t` and variant give the same drawing, so that scrubbing is exact.
- Adjacent positions must not jump: `tests/` steps through 400 positions and fails on a jump.
- Everything a rig draws moves in the plane of the page.  Movement out of the page needs a second rig (a second view).
- `ANAT.fan(originPts, insertionPts, opts)` in `docs/js/fan.js` draws a fan-shaped muscle (pectoral, deltoid, latissimus, trapezius, gluteal): fibres from a broad origin line to a narrow insertion, area roughly constant; `fanPair` mirrors `musclePair`.  `ANAT.crossing(parent, colour)` draws the ring where a muscle or tendon crosses a joint.
- Helpers on `ANAT`: `s` (make an SVG element), `mkTrack` (smooth curve through keyframes, no overshoot), `ribbon` (a muscle as a ribbon along a centre line: tendon, belly, tendon; the belly keeps its volume), `musclePair`, `rotM`/`trM`/`mulM`/`ap`/`mstr` (2D transforms), `closedSpline`, `mixC`/`mixCHex`.
- Scale: about 4.8 px to the centimetre in limb rigs (humerus 150 px); about 1 px to the millimetre in foot rigs.  Bones `#e6e4df` with edge `#98958e`; flesh `#f6f5f2` with edge `#d2cfc8`.

## Family Data File

`docs/content/<id>.json`.  All fields required unless marked optional.

| Field | Meaning |
|---|---|
| `id` | Lower-case words joined by hyphens; the file name and the `#name` |
| `title`, `subtitle` | Title case |
| `brief` | One or two sentences shown above the animation |
| `categories` | From: Foot and Ankle, Walking, Legs, Arms, Shoulders, Chest, Back, Core |
| `exercises` | Generic names of the movements covered |
| `rig` | A rig name |
| `view` | A few words saying which side is seen |
| `loopSeconds` | Length of one loop at normal speed |
| `thumbAt` | Position (0 to 100) used for the browse picture |
| `summary` | Paragraphs of the fuller description.  `[n]` refers to `sources`; the app strips these |
| `structures` | List of `{id, name, latin, colour, act}`; `act` names the activity curve the structure follows.  Order is the order of the key |
| `drawOrder` | Optional: structure ids from deepest to nearest |
| `variantLabel`, `variants` | Optional.  Each variant: `{id, label, pose, gain, note}`; `pose` is read by the rig; `gain` scales activity per structure |
| `tracks` | Joint angles and other curves as keyframes `[[percent, value], ...]`, 0 and 100 included, first and last values equal.  A track that is a position travelled once and used only for part of the loop (the centre of pressure in walking) is exempt, and is named in the checker's allow-list |
| `activity` | Activity curves as keyframes, 0 to 1 |
| `readouts` | Keys of the readout line under the key |
| `readoutLabels` | Optional map from readout key to the label shown, for keys the player does not already know |
| `labels` | Optional labels drawn on the picture |
| `stageNote` | Optional line under the controls |
| `evidence` | Optional box: `{claim, for[], against[], verdict}` |
| `phases` | `{from, to, name, short, joints, active, cite}`; together they cover 0 to 100; `stance: false` marks time off the floor |
| `sources` | `{n, text, url, checked}`; not shown |
| `simplified` | The limitations list |
| `swole` | Map from Swole exercise ID to variant id (or `null`): which exercises this family serves |
| `checked` | `false` until the user has checked the animation against its phase table |

## Content Index

`docs/content/index.json`: `{schema, families[]}`.  Each family: `id`, `state` (`live` or `planned`), `title`, `categories`, `exercises`, `muscles`, `latin`, `rig`, `file`, `swole` (list of IDs), `thumbAt`.  Planned entries have `null` for `id`, `rig` and `file`.

## Palette for Structures

Red `#c0504d`, blue `#4f63c6`, green `#4e9a5a`, amber `#d0872a`, then violet `#8a5fb0` and teal `#3a9a9a`.  At most six coloured structures in one animation.  The structure the animation is about takes red.

## Addresses

`#<family id>` opens a family.  `#<Swole ID>` (for example `#Q01`) opens the family and variant that serve that exercise.  `#browse` or nothing opens the browse page.
