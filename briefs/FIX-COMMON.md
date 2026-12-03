# Fix Briefs: Rules Added to COMMON.md for Changes to a Finished Rig

Read `briefs/COMMON.md` in your working copy first; it binds you. These rules are added when you CHANGE a finished rig and released families (first used in the phase 9 library pass).

1. **No web access at all.** Zero searches, zero page fetches. Every fact you need is in your brief. If you think a fact is missing or wrong, do not look it up and do not invent it: write it in `BUILD-NOTES.md` and leave that claim as it stands.
2. **Do not add factual claims.** You may reword a `simplified`, `note`, `stageNote` or label line that your change makes untrue, and add the lines your brief asks for. Do not touch `sources`, `cite` lines, phase tables, activity curves or bar levels unless your brief says so.
3. **Families your brief does not name must not change by one pixel.** Sheets of every live family, taken from the released version before any change, are in the baseline folder your brief names (the manager makes it with `tools/sheets.sh <released copy> <folder>`). After your changes run, for the families on your rig only (your brief lists them):
   `bash tools/sheets.sh <your copy> /tmp/sheets-<your id> <family> <family> ...`
   `python3 tools/cmp_sheets.py <baseline folder> /tmp/sheets-<your id> --expect <the families your brief says may change, comma separated>`
   Every other family must print SAME. Put the comparison's full output in `BUILD-NOTES.md`. Any option you add to the rig must do nothing unless a family names it.
4. **Look at what you changed,** before and after, with the Read tool: the baseline sheet `<baseline folder>/<family>-v<n>.png` beside your new one, and one `--page` shot (`python3 tools/shot.py FAMILY --page --out /tmp/shots-<your id>`). Then look at one page at desktop width as well if your change moves anything in the layout. Several rounds, not one.
5. **Tests:** `bash tests/run.sh load,pause,drag,jumps,screen,names,swole,browse` must pass for every family (it runs them all). Other builders share this two-core machine, so do not run the `play` test in a loop; run `bash tests/run.sh play` once at the end and report its result as it is. The `drag` and `play` tests fail at random when the machine is shared: if a family you did not touch fails one of them, rerun that one test alone once and report both results.
6. **Update the rig's header comment** for every pose field or option you add or change.
7. **Do not move anything from its true place to make it show** (COMMON rule 12), and do not change a leverage figure: if your change could alter a readout that states leverage or an angle, record the readout at 0, 20, 40, 60 and 80% before and after in `BUILD-NOTES.md`.
8. Your final message: what you changed for each numbered task, the comparison output, the last lines of the test run, what is still imperfect in your final screenshots, and anything you could not do. Do not claim a check you did not run.
