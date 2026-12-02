# Brief P3-B and P3-C: Leg Machine Families on the Finished Leg Rig

Read `/home/claude/build/briefs/COMMON.md` first; its rules bind you. Your working copy and your three families are named in the message that sent you here.

This is a **data-file job**. The rig `leg-side` is finished. You write family data files on it; you do not change rig code. If the rig cannot draw something a family needs, do not work round it in code: write the request in `BUILD-NOTES.md` and make the best family the rig allows.

**Search cap:** 12 web searches and 14 page fetches in total across your three families.

## What You Work From

- `docs/js/rigs/leg-side.js`: read the header comment in full. It documents every pose field, mode, prop, track, readout and structure id. Everything you need is there.
- `docs/content/leg-press.json`: the finished, researched family on this rig. Match its depth, its tone and its honesty about what is and is not known. Read its `summary`, `phases` (with `cite`), `sources` and `simplified` closely.
- `docs/content/dev-leg-<movement>.json`: a starter file for each of your families, with a working pose, tracks and props, and text marked `PLACEHOLDER`. The starter's geometry was chosen without research: check it against what you read and change the pose and tracks where the research says the joint angles should differ.

## For Each Family

1. Turn the starter into the family: rename the file with `git mv docs/content/dev-leg-<movement>.json docs/content/<id>.json` (a rename is not a commit, and is allowed), set the `id`, and replace every `PLACEHOLDER`.
2. Register it in `docs/content/index.json` as a live entry (add it after the `leg-press` entry; the manager will tidy the planned entries).
3. Research, within the cap, at the depth of `leg-press.json`: the joint ranges, which muscles are active in each phase and how strongly relative to each other, and what the family's particular point is (given below). Prefer studies of the actual machine exercise; a systematic review is a good start. Tie each claim to a source; mark honestly what is from memory.
4. Structures: at most six, in the rig's fixed colours (the rig header lists them). Fewer is better where a muscle does little. Every structure needs an activity curve that follows the research; variants scale it with `gain`.
5. Phase table covering 0 to 100, each line with `joints`, `active` and `cite`. Phase names in sentence case ("Lowering", "Bottom", "Pressing", "Top").
6. `readouts`: `hip`, `knee`, `ankle` as relevant (with `readoutLabels` for `hip` and `knee`), plus `gastroc` and `soleus` length readouts where they are the point.
7. `simplified` must include, where gluteus maximus is drawn, that it lies on the outer side of the hip and is drawn as if seen through; and that bones are simplified and the kneecap moves by a fixed rule.
8. Look at it: `python3 tools/shot.py <id> --t 0,25,47,75 --variants all --out /tmp/shots-<your copy> --page`, open the PNG files with the Read tool, and check the pose against what you read (are the joint angles at the bottom the ones the research gives? is the foot where it should be? does the figure stay in the frame? do labels overlap?). Adjust the pose and look again.

## Phone Fit

The `screen` test needs the brief, the picture with its key and bars, the slider and the play button to end within 700 px on a 390 px wide phone. On this rig a family with five or six structures has room for a brief of at most two lines (about 110 characters); with four or fewer, three lines. Keep structure names short. `pose.frame` in the first variant crops the view box to the figure: use it so the leg fills the picture.

## The Families

### P3-B (working copy `/home/claude/build/p3b`)

**1. `calf-raise`, title "Calf Raise: Gastrocnemius Against Soleus"** (from `dev-leg-calf-raise.json`). Categories `["Foot and Ankle", "Legs"]`.
- Two variants, `variantLabel` "Knee": `press` labelled "Knee straight" (calf raise on the leg press, first and default) and `seated` labelled "Knee bent" (seated calf raise). `swole`: `{"Q03": "press"}`.
- The point: gastrocnemius starts above the knee, so bending the knee slackens it and soleus takes over; with the knee straight both work. The rig's `gastroc` and `soleus` length readouts show the slackening: put them in `readouts`.
- This is also a foot animation. Structures: `gastrocnemius`, `soleus`, `tib_post`, `plantar_fascia`. Research what is known about tibialis posterior in a heel raise (fine-wire or imaging studies of heel-raise exercises exist) and about the plantar fascia as the heel rises onto the ball of the foot (the toes bend up, which winds the fascia round the big-toe joint: the windlass). If the evidence for either in a calf raise is thin, say exactly that, as `leg-press.json` does.
- Research the knee-angle effect on the two calf muscles: studies comparing seated and standing (or bent-knee and straight-knee) calf raises, by electromyography or by training results.
- Ankle range: how far the heel drops and rises, with the source or flagged.
- The starter's picture is small in the frame for the knee-straight variant: crop with `pose.frame` or adjust the pose so the lower leg and foot are large enough to read on a phone.

**2. `squat-machine`, title "Squat Machine"** (from `dev-leg-squat-machine.json`). Categories `["Legs", "Foot and Ankle"]`. `swole`: `{"Q05": <default variant id>}`.
- A back-supported machine squat (hack squat type): the back slides on a pad, feet on a fixed plate.
- The point, besides the thigh and hip muscles: how far the ankle must bend foot-up at the bottom, and how foot position on the plate changes that. Up to two variants if the research supports a real difference (for example feet under the hips against feet forward on the plate); one if not.
- Research: muscle activity and joint angles in the hack squat or machine squat (studies comparing it with the barbell squat and the leg press exist), and the ankle bend a deep squat needs.
- The starter bends the hip only to about 71° at the bottom: check that against what you read and correct the pose.

**3. `leg-extension`, title "Leg Extension"** (from `dev-leg-extension.json`). Categories `["Legs"]`. `swole`: `{"Q04": <variant id>}`.
- Structures: `vasti`, `rectus_femoris`.
- The point: all four quadriceps straighten the knee, but only rectus femoris crosses the hip, so sitting upright (hip bent) shortens it at the hip while it works at the knee. Research what is measured about rectus femoris against the vasti in the leg extension, about where in the range the load and the activity peak, and about seat-back angle if anything is found. One variant unless the research supports a second.

### P3-C (working copy `/home/claude/build/p3c`)

**1. `hamstring-curl`, title "Seated Hamstring Curl"** (from `dev-leg-hamstring-curl.json`). Categories `["Legs"]`. `swole`: `{"P01": <variant id>}`.
- Structures: `hamstrings`, `gastrocnemius` (it crosses the back of the knee and helps bend it).
- The point: the hamstrings cross both hip and knee, so sitting with the hip bent stretches them at the hip while they work at the knee. Research the seated curl (a training study comparing seated and lying curls exists), where in the range activity peaks, and gastrocnemius's part in bending the knee (and whether ankle position changes it).

**2. `box-squat`, title "Box Squat"** (from `dev-leg-box-squat.json`). Categories `["Legs"]`. `swole`: `{"Q06": <variant id>}`.
- Structures: at most six from `vasti`, `rectus_femoris`, `gluteus_max`, `hamstrings`, `soleus`, `gastrocnemius`, chosen by what the research shows working.
- The point: sitting back to a box keeps the shin nearer upright than an ordinary squat, which moves work from the knee and ankle towards the hip. The starter's pose is wrong for this (knee far forward, ankle 37° foot-up): fix it with the `fixed-foot` mode's hip direction and trunk track so the hips travel back and the trunk leans forward to balance, to the angles the research gives. A study comparing the box squat with other squats (joint angles and moments) exists; find it.
- State the trunk's forward lean in the readout if the rig offers it, or in the phase table.

**3. `step-up`, title "Step-Up"** (from `dev-leg-step-up.json`). Categories `["Legs"]`. `swole`: `{"Q09": <variant id>}`.
- Structures: at most six, chosen by the research (gluteus maximus and the quadriceps are expected).
- The point: one leg lifts the body over a fixed foot; what the hip and knee muscles each contribute, and how step height changes it. Research electromyography of step-ups (reviews of gluteal exercises rank the step-up highly; find and read one).

## When You Finish

As `COMMON.md` says: `BUILD-NOTES.md` in your working copy, then the report. `bash tests/run.sh` must end `ALL PASSED`. Another builder is running tests on the same two-core machine, so if `play` is the only failure, rerun `bash tests/run.sh play` by itself before treating it as real.
