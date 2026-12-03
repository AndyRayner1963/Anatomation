#!/usr/bin/env bash
# Contact sheets of every live family (or the ones named) from the copy at ROOT, into OUT.
# Usage: sheets.sh ROOT OUT [family ...]
ROOT="$1"; OUT="$2"; shift 2
mkdir -p "$OUT"
if [ $# -eq 0 ]; then set -- $(python3 -c "import json,sys;print(' '.join(f['id'] for f in json.load(open('$ROOT/docs/content/index.json'))['families'] if f['state']=='live'))"); fi
for f in "$@"; do python3 "$ROOT/tools/shot.py" "$f" --t 0,20,40,60,80 --variants all --out "$OUT" > "$OUT/$f.log" 2>&1 || echo "SHOT FAILED: $f (see $OUT/$f.log)"; done
echo "sheets done: $(ls "$OUT"/*.png | wc -l) files in $OUT"
