# Builder Briefs

How new rigs and families are commissioned. Each builder gets `COMMON.md` and one brief of its own, works in its own copy of the repository, touches only the files its brief names, and does not commit. The manager reviews by screenshot (`tools/shot.py`), reruns `tests/run.sh`, bumps `docs/version.js` and commits.

- `COMMON.md`: the rules every builder follows.
- `example-rig-brief.md`: a brief for a new rig with its first families (the foot from underneath).
- `example-families-brief.md`: a brief for data-file families on a finished rig (the leg machines).
- `FIX-COMMON.md`: rules added for a builder who changes a finished rig and released families: no web access, pixel comparison against baseline sheets (`tools/sheets.sh`, `tools/cmp_sheets.py`), what to report.
- `example-fix-brief.md`: a fix brief (the foot rigs in the phase 9 library pass). Every fact the builder needs is in the brief, read by the manager beforehand.
- `RESEARCH-COMMON.md`: rules for a research agent that checks pages against their sources: caps on searches and fetches, fetching only addresses its own searches returned, and the form of its report. `tools/fix_text.py` applies the exact corrections it proposes.
