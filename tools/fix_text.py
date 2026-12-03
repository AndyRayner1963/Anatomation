#!/usr/bin/env python3
"""Exact text replacements inside a family's JSON strings.  fix_text.py ROOT < corrections.json
corrections: [{"file": "row", "old": "...", "new": "..."}, ...].  Each old text must occur exactly once in the file's strings."""
import json, sys, os
ROOT = sys.argv[1]
def walk(o, fn):
    if isinstance(o, dict): return {k: walk(v, fn) for k, v in o.items()}
    if isinstance(o, list): return [walk(v, fn) for v in o]
    if isinstance(o, str): return fn(o)
    return o
bad = 0
for c in json.load(sys.stdin):
    p = os.path.join(ROOT, 'docs/content', c['file'] + '.json'); d = json.load(open(p)); n = [0]
    def rep(s):
        k = s.count(c['old']); n[0] += k
        return s.replace(c['old'], c['new']) if k else s
    d2 = walk(d, rep)
    if n[0] != 1:
        print('NOT APPLIED (%d hits) %s: %s' % (n[0], c['file'], c['old'][:70])); bad += 1; continue
    open(p, 'w').write(json.dumps(d2, indent=1, ensure_ascii=False)); print('ok', c['file'], '|', c['old'][:60])
sys.exit(1 if bad else 0)
