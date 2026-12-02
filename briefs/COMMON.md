# Anatomation Builders: Rules Common to Every Brief

You are one of up to three builders working at the same time on Anatomation, an offline web app of anatomical animations. A manager wrote this brief, will review your work by screenshot, rerun every test, and do the commit. Your job is the files named in your own brief and nothing else.

## Before You Write Anything

Read, in your working copy: `CLAUDE.md` (repository rules), `CONTRACT.md` (the interface between rig, data file, player and index), `tests/README.md`, `docs/js/core.js` (helpers), the rig and data file your brief names as models, and `tools/check_content.py` (what the checker enforces).

## Hard Rules

1. **Work only in your own working copy** (the directory your brief names). Never touch `/home/claude/anatomation` or another builder's copy.
2. **Touch only the files your brief lists.** In your copy you may also make the registration edits needed to test (a script tag in `docs/index.html`; entries in `docs/content/index.json`; one line in the `OPEN_ENDED` allow-list of `tools/check_content.py` if a once-travelled track needs it). Do not change `core.js`, `player.js`, `browse.js`, `app.js`, `fan.js`, the CSS, `CONTRACT.md`, `CLAUDE.md`, `sw.js`, `version.js` or anything under `tests/`. If you believe one of them must change, do not change it: write the request, with the reason, in `BUILD-NOTES.md`.
3. **No git commit, no push, no branch or stash operations.** `git status` and `git diff` to look are fine.
4. **Public repository.** Nothing personal: no names of people, no health details, no reference to any individual user. Generic movement names and Swole exercise IDs (such as `Q01`) only.
5. **Never invent a fact, figure or citation.** A source is `"checked": true` only if you opened and read it in this session (an abstract counts if you say "abstract read" in its text). Everything else is `"checked": false` and described as from memory or as standard textbook anatomy. A source copied unchanged from an existing data file in the repository, for the same claim, keeps its flag. Anything unverified that changes what is drawn is stated in `simplified`. Every phase line has a `cite` that says which claims rest on which source and which are from memory.
6. **Search cap:** your brief gives a maximum number of web searches and page fetches. Count them and stop at the cap. If the cap leaves a claim unverified, flag it; do not exceed the cap.
7. **Style of the page text:** British English; title-case headings and titles; no em dashes anywhere (the checker fails on them); plain words; explain an anatomical term the first time it appears on a page; short sentences. The reader wants two things: what is active at each point of the movement, and where each muscle or tendon crosses a joint. A plain schematic is wanted, not realism.
8. **Colours** for structures only from the palette in `CONTRACT.md`; at most six coloured structures in one animation. Your brief fixes which structure takes which colour. Bones, flesh, props and type use the existing constants (bones `#e6e4df` edge `#98958e`; flesh `#f6f5f2` edge `#d2cfc8`; props and load in the dark greys the arm rig uses).
9. `"checked": false` in every data file you write.
10. **Say how each source was read.** The page-fetch tool returns a summary of a page, not its text. A source read that way says so in its `text` ("abstract read through a page-fetch tool", "full-text page read through a page-fetch tool"); do not write "full text read" for it. A figure you quote must be one the tool returned.
11. **Mechanics worked out from the drawing.** A leverage or distance figure taken from the drawing is allowed only where the point the load acts on is placed by the drawn limb itself (a fist at the end of a posed arm), with the choices it depends on stated (where a pulley stands). Where a prop is pinned to a body part for convenience and the limb that holds it is not modelled, the drawing cannot show where the load acts: make no leverage claim, and say the question is open. Before stating which end of a movement is hardest, move the point of application across its plausible range and check the answer does not reverse.
12. **Never move a prop from its true place so that it shows.** If the rig hides it, or draws it on the wrong side of a limb, write the request in `BUILD-NOTES.md` and say so in your report.
13. **Index entries:** a live entry's `file` is `content/<id>.json`, as in the existing entries, not the bare file name.
14. **Phase names** are in sentence case ("Pulling down", "Bar at the chest"); titles and headings are in title case.
15. **Count every request to a web service as a fetch,** failed and redirected ones included, and say in each source how it was read.
16. **A loop must keep changing.** The `drag` test needs the drawing to change in 36 of 40 slider steps, so a hold cannot stand still for long: take the load up slowly, hold for a few percent of the loop and let go, and say on the page that the hold in life is longer.

## Rig Rules (if You Write Rig Code)

- Follow the rig interface in `CONTRACT.md` exactly. `update(t, variantIndex)` is pure in `t`, and adjacent positions must not jump (the `jumps` test steps through 400 positions per variant; it also needs 99.99% to match 0%).
- Draw each muscle from its true origin to its true insertion with `ANAT.ribbon` and `ANAT.musclePair`, as the arm rig does, so that bellies shorten and thicken with the joint angle. A tendon is the thin part of the ribbon. A muscle must stay on its correct side of every joint it crosses through the whole range, and must not cut through a bone it really runs round: add a wrapping point where it bends round bone.
- Draw a ring with `ANAT.crossing` at every joint each coloured muscle or tendon crosses (not in thumbnails: `opt.thumb`).
- Honour `opt.thumb` (no labels, no rings, no overlay text) as the existing rigs do.
- Draw only the structures the family's data file lists, so a family chooses which muscles appear. Unknown structure ids are ignored without error.
- Performance: the `play` test needs a mean frame under 20 ms. Create SVG elements once in the constructor and only set attributes in `update`.
- Start the file with a comment block that documents every `pose` field, every track name and every structure id the rig understands. Data-file builders will work from that comment alone.

## Checking Your Own Work

- **Look at it.** `python3 tools/shot.py FAMILY_ID --t 0,20,40,60,80 --variants all --out /tmp/shots-<your phase> --page` writes contact sheets; open the PNG files with the Read tool and examine them. Check: every origin and insertion sits on the right bone; muscles are on the right side of each joint at both ends of the range; nothing is detached, inverted, or crossing through bone; rings sit on the joints; labels do not overlap each other or the drawing; the whole figure stays inside the frame at every position and in every variant; the picture is readable at phone size. Fix what you see and look again. Do this several times, not once.
- **Run the tests:** `bash tests/run.sh` from your copy. It must end `ALL PASSED`, existing families included. Two other builders are running browser tests on this two-core machine at the same time, so the `play` (frame-time) test can fail from load alone: if `play` is the only failure, rerun `bash tests/run.sh play` by itself once or twice before treating it as real. Routine runs can use `bash tests/run.sh load,pause,drag,jumps,screen,swole,browse`.
- The `screen` test needs the brief, the animation card with key and bars, the slider and the play button to end within 700 px on a 390 px wide phone, and the variant buttons within 844 px. Keep keys short and the view box no taller than about 440 for 400 wide.

## When You Finish

1. Write `BUILD-NOTES.md` in the root of your working copy (it is not part of the repository and will not be committed). Contents: every file you created or changed; the pose fields, tracks and structure ids you added; what you verified by reading a source and what is from memory; what you saw in your final screenshots that is still imperfect; any request for a change outside your files; how many searches and fetches you used.
2. Your final message to the manager: a short summary, the list of files, the last lines of the final `tests/run.sh` output, and anything that needs the manager's decision. Be exact about what was not done or not verified. Do not claim a check you did not run.
