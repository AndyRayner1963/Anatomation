# Tests

Run everything with `tests/run.sh` from any directory (`tests/run.sh drag,jumps` runs only those browser tests). It starts its own server on a free port from 8780 to 8799.
- `tools/check_content.py` (no browser): every live family file and the index against CONTRACT.md, plus the no em dash and no personal phrases rules.
- `load`: the page loads with no page or console errors. `play`: 4 s of play averages under 20 ms a frame, under 2% over 25 ms.
- `pause`: the position holds still for 400 ms after Pause. `drag`: a finger drag across the slider on a phone tracks within 0.6%, redraws, and does not scroll the page.
- `jumps`: 400 slider positions per variant; no shape moves more than 16 between neighbours, and 99.99% matches 0% within 2.
- `screen`: controls end within 700 px (variants within 844 px) on a phone, with no sideways scroll.
- `names`: every name in the key is shown in full at 375, 390, 768 and 1280 px wide.
- `swole`: each Swole ID opens its family with the mapped variant pressed. `browse`: one card per index entry, and a Latin name search narrows to the right cards.
- Families come from `docs/content/index.json`, so new live families are tested automatically.
- `tools/shot.py FAMILY [--t 0,25,50,75] [--variants all] [--page]` is not a test: it writes contact sheets of the stage to `/tmp/shots` for review by eye.
- `tools/pull_through_grid.py [--crotch 10]` is not a test either: it reruns the sensitivity test behind the cable pull-through page's statement about the cable (2,187 set-ups) and prints the result. Rerun it when the leg rig's arm or cable, or that page's pose, changes.
