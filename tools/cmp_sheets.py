#!/usr/bin/env python3
"""Pixel comparison of two folders of contact sheets.  Usage: cmp_sheets.py BEFORE AFTER [--expect fam1,fam2]
Prints one line per sheet: SAME, or DIFF with the count of changed pixels and the box they lie in.
Only sheets present in AFTER are compared. With --expect, exits 1 if any family not in the list differs."""
import sys, os
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]
expect = set(sys.argv[4].split(',')) if len(sys.argv) > 4 and sys.argv[3] == '--expect' else None
names = sorted(f for f in os.listdir(b) if f.endswith('.png') and '-page' not in f)   # only the sheets retaken
bad = 0
for n in names:
    fam = n.rsplit('-v', 1)[0]
    pa, pb = os.path.join(a, n), os.path.join(b, n)
    if not (os.path.exists(pa) and os.path.exists(pb)):
        print('%-44s MISSING %s' % (n, 'before' if not os.path.exists(pa) else 'after')); bad += expect is not None and fam not in expect; continue
    ia, ib = Image.open(pa).convert('RGB'), Image.open(pb).convert('RGB')
    if ia.size != ib.size:
        print('%-44s DIFF size %s -> %s' % (n, ia.size, ib.size)); bad += expect is not None and fam not in expect; continue
    d = ImageChops.difference(ia, ib); box = d.getbbox()
    if box is None:
        print('%-44s SAME' % n); continue
    cnt = sum(1 for p in d.convert('L').point(lambda v: 255 if v else 0).getdata() if p)
    print('%-44s DIFF %d px in box %s' % (n, cnt, box)); bad += expect is not None and fam not in expect
sys.exit(1 if bad else 0)
