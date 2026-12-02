# Builder Briefs

How new rigs and families are commissioned. Each builder gets `COMMON.md` and one brief of its own, works in its own copy of the repository, touches only the files its brief names, and does not commit. The manager reviews by screenshot (`tools/shot.py`), reruns `tests/run.sh`, bumps `docs/version.js` and commits.

- `COMMON.md`: the rules every builder follows.
- `example-rig-brief.md`: a brief for a new rig with its first families (the foot from underneath).
- `example-families-brief.md`: a brief for data-file families on a finished rig (the leg machines).
