# Anatomation – Repository Rules

Anatomical animations for one user: which muscles and tendons work at each point of a gym exercise or of walking, and where they cross joints.  Plain schematic drawings, drawn by code.  Served by GitHub Pages from `docs/` on `main`.

## Skeleton

- **Rig** (`docs/js/rigs/<name>.js`): code that places the bones of one body region, seen from one side, from joint angles, and draws each muscle from origin to insertion.
- **Family** (`docs/content/<id>.json`): one animation with its variants.  A new family on an existing rig is a data file only.
- **Player** (`docs/js/player.js`): draws any family in an element; self-contained.
- **Shell** (`docs/js/app.js`, `browse.js`, `index.html`): loads `content/index.json`, routes on `#name`.
- **Core** (`docs/js/core.js`): shared helpers on `window.ANAT`.

`CONTRACT.md` is the interface between these parts.  Change it only with the project manager's agreement.

## Rules

1. No build step, no frameworks, no outside files: plain scripts and JSON, so the app works offline.
2. No personal information in this repository: it is public.  No names, no health details, no exercise names from the user's own list beyond the generic name of a movement.  Swole exercise IDs (such as `Q01`) are fine.
3. Sources are kept in each data file and never shown in the app.  Every phase line has a `cite`; every source has `checked` true (read in the session that added it) or false (from memory).  Anything unverified that changes what is drawn is stated in `simplified`.
4. Page order is fixed: brief description; animation with colour key and activity bars in the same card; slider and play/pause; variant buttons; fuller description; phase table; limitations.  The first four must fit one phone screen (390 × 700).
5. British English, title-case headings, no em dashes, plain words.  Explain an anatomical term the first time it appears on a page.
6. Colours for structures come from the palette in `CONTRACT.md`.  Bones, flesh and type come from the tokens in `docs/css/app.css` and the constants in `core.js`.
7. Run `tests/run.sh` before every commit; nothing is pushed with a failing test.
8. Bump `docs/version.js` with every push that changes anything under `docs/`.  That is the only release step: the service worker reads its file list from `index.html` (every script and stylesheet tag) and from `content/index.json`, so a new rig is added to `index.html` and a new family to the index.
9. Each rig draws a ring (`ANAT.crossing`) where a muscle or tendon crosses a joint.
