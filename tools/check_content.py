#!/usr/bin/env python3
"""Validate docs/content against CONTRACT.md. No browser. Prints one line per problem; exits 1 if any."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')
CONTENT = os.path.join(DOCS, 'content')
PALETTE = {'#c0504d', '#4f63c6', '#4e9a5a', '#d0872a', '#8a5fb0', '#3a9a9a'}
CATEGORIES = {'Foot and Ankle', 'Walking', 'Legs', 'Arms', 'Shoulders', 'Chest', 'Back', 'Core'}
BAD_PHRASES = ['your physio', 'your shoulder rule']
problems = []


_RIGS = None
def rig_names():
    """Names registered as ANAT.rigs['name'] by the files in docs/js/rigs (a file may register more than one view)."""
    global _RIGS
    if _RIGS is None:
        _RIGS = set()
        rd = os.path.join(DOCS, 'js', 'rigs')
        for fn in os.listdir(rd):
            if fn.endswith('.js'):
                _RIGS.update(re.findall(r"rigs\[['\"]([a-z0-9-]+)['\"]\]\s*=", open(os.path.join(rd, fn), encoding='utf-8').read()))
    return _RIGS

def bad(where, msg):
    problems.append('%s: %s' % (where, msg))


def is_num(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def nonempty(x):
    return isinstance(x, str) and x.strip() != ''


# Known, deliberate exceptions to the equal-ends rule: curves that are positions travelled once,
# not cycles (the centre of pressure runs heel to toe and is only used while the foot is on the floor).
OPEN_ENDED = {'gait-cycle tracks.cop', 'gait-underneath tracks.copx', 'gait-underneath tracks.copy'}


def check_curve(where, c, lo=None, hi=None):
    if not isinstance(c, list) or len(c) < 2:
        bad(where, 'curve must be a list of at least two [percent, value] pairs'); return
    for p in c:
        if not (isinstance(p, list) and len(p) == 2 and is_num(p[0]) and is_num(p[1])):
            bad(where, 'bad keyframe %r' % (p,)); return
    xs = [p[0] for p in c]
    if xs[0] != 0: bad(where, 'first percent is %s, not 0' % xs[0])
    if xs[-1] != 100: bad(where, 'last percent is %s, not 100' % xs[-1])
    if any(b <= a for a, b in zip(xs, xs[1:])): bad(where, 'percents not strictly ascending')
    if c[0][1] != c[-1][1] and where not in OPEN_ENDED: bad(where, 'first value %s differs from last value %s' % (c[0][1], c[-1][1]))
    if lo is not None:
        for p in c:
            if not (lo <= p[1] <= hi): bad(where, 'value %s outside %s to %s at %s%%' % (p[1], lo, hi, p[0]))


def check_family(fid, d):
    w = fid
    def typ(key, t, label):
        if key not in d: bad(w, 'missing field %s' % key); return False
        if not isinstance(d[key], t) or isinstance(d[key], bool) and t is not bool:
            bad(w, 'field %s must be %s' % (key, label)); return False
        return True
    for k in ('id', 'title', 'subtitle', 'brief', 'rig', 'view'):
        if typ(k, str, 'text') and not nonempty(d[k]): bad(w, 'field %s is empty' % k)
    if typ('brief', str, 'text') and len(d['brief']) > 320: bad(w, 'brief is %d characters (max 320)' % len(d['brief']))
    if d.get('id') != fid: bad(w, 'id %r does not match file name' % d.get('id'))
    if typ('categories', list, 'a list'):
        if not d['categories']: bad(w, 'categories empty')
        for c in d['categories']:
            if c not in CATEGORIES: bad(w, 'unknown category %r' % c)
    if typ('exercises', list, 'a list'):
        if not d['exercises'] or not all(nonempty(x) for x in d['exercises']): bad(w, 'exercises must be non-empty strings')
    if isinstance(d.get('rig'), str) and d['rig'] not in rig_names():
        bad(w, "no file in docs/js/rigs registers the rig '%s'" % d['rig'])
    if typ('loopSeconds', (int, float), 'a number') and not d['loopSeconds'] > 0: bad(w, 'loopSeconds must be positive')
    if typ('thumbAt', (int, float), 'a number') and not 0 <= d['thumbAt'] <= 100: bad(w, 'thumbAt outside 0 to 100')
    if typ('summary', list, 'a list of paragraphs') and (not d['summary'] or not all(nonempty(x) for x in d['summary'])):
        bad(w, 'summary must be non-empty paragraphs')
    if typ('simplified', list, 'a list') and (not d['simplified'] or not all(nonempty(x) for x in d['simplified'])):
        bad(w, 'simplified must be non-empty')
    typ('checked', bool, 'a boolean')
    if typ('readouts', list, 'a list'): pass

    # curves
    tracks = d.get('tracks') if typ('tracks', dict, 'an object') else {}
    for k, c in tracks.items(): check_curve('%s tracks.%s' % (w, k), c)
    act = d.get('activity') if typ('activity', dict, 'an object') else {}
    for k, c in act.items(): check_curve('%s activity.%s' % (w, k), c, 0, 1)

    # structures
    sids = set()
    if typ('structures', list, 'a list'):
        if not d['structures']: bad(w, 'no structures')
        if len(d['structures']) > 6: bad(w, '%d structures (max 6)' % len(d['structures']))
        for i, s in enumerate(d['structures']):
            if not isinstance(s, dict): bad(w, 'structure %d not an object' % i); continue
            for k in ('id', 'name', 'latin', 'colour', 'act'):
                if not nonempty(s.get(k)): bad(w, 'structure %d missing %s' % (i, k))
            sids.add(s.get('id'))
            if s.get('colour') and s['colour'].lower() not in PALETTE: bad(w, 'structure %s colour %s not in palette' % (s.get('id'), s['colour']))
            if nonempty(s.get('act')) and s['act'] not in act: bad(w, 'structure %s act %r is not an activity curve' % (s.get('id'), s['act']))
        if len(sids) != len(d['structures']): bad(w, 'duplicate structure ids')
    if 'drawOrder' in d:
        if not isinstance(d['drawOrder'], list) or any(x not in sids for x in d['drawOrder']): bad(w, 'drawOrder names unknown structures')

    # variants
    vids = set()
    if 'variants' in d or 'variantLabel' in d:
        if not nonempty(d.get('variantLabel')): bad(w, 'variants need a variantLabel')
        if not isinstance(d.get('variants'), list) or not d.get('variants'): bad(w, 'variants must be a non-empty list')
        else:
            for i, v in enumerate(d['variants']):
                if not isinstance(v, dict): bad(w, 'variant %d not an object' % i); continue
                for k in ('id', 'label', 'note'):
                    if not nonempty(v.get(k)): bad(w, 'variant %d missing %s' % (i, k))
                if not isinstance(v.get('pose'), dict): bad(w, 'variant %s pose must be an object' % v.get('id'))
                g = v.get('gain')
                if not isinstance(g, dict): bad(w, 'variant %s gain must be an object' % v.get('id'))
                else:
                    for k, x in g.items():
                        if k not in sids: bad(w, 'variant %s gain key %r is not a structure id' % (v.get('id'), k))
                        if not is_num(x): bad(w, 'variant %s gain %s not a number' % (v.get('id'), k))
                vids.add(v.get('id'))

    # phases
    if typ('phases', list, 'a list'):
        ph = d['phases']
        if not ph: bad(w, 'no phases')
        prev = 0
        for i, p in enumerate(ph):
            if not isinstance(p, dict): bad(w, 'phase %d not an object' % i); continue
            for k in ('name', 'joints', 'active', 'cite'):
                if not nonempty(p.get(k)): bad(w, 'phase %d (%s) has empty %s' % (i, p.get('name'), k))
            if not (is_num(p.get('from')) and is_num(p.get('to'))): bad(w, 'phase %d from/to not numbers' % i); continue
            if p['from'] != prev: bad(w, 'phase %d starts at %s, expected %s (gap or overlap)' % (i, p['from'], prev))
            if p['to'] <= p['from']: bad(w, 'phase %d ends at or before its start' % i)
            prev = p['to']
        if ph and prev != 100: bad(w, 'phases end at %s, not 100' % prev)

    # sources
    if typ('sources', list, 'a list'):
        if not d['sources']: bad(w, 'no sources')
        for i, s in enumerate(d['sources']):
            if not isinstance(s, dict): bad(w, 'source %d not an object' % i); continue
            if not (isinstance(s.get('n'), int) and not isinstance(s.get('n'), bool)): bad(w, 'source %d n not an integer' % i)
            if not nonempty(s.get('text')): bad(w, 'source %d text empty' % i)
            if not isinstance(s.get('url'), str): bad(w, 'source %d url missing (empty text is allowed for textbooks)' % i)
            if not isinstance(s.get('checked'), bool): bad(w, 'source %d checked not a boolean' % i)

    # swole
    if typ('swole', dict, 'an object'):
        for k, v in d['swole'].items():
            if not re.match(r'^[A-Z][0-9]{2}$', k): bad(w, 'swole ID %r does not match ^[A-Z][0-9]{2}$' % k)
            if v is not None and v not in vids: bad(w, 'swole %s maps to unknown variant %r' % (k, v))

    # evidence (optional)
    if 'evidence' in d:
        e = d['evidence']
        if not (isinstance(e, dict) and nonempty(e.get('claim')) and isinstance(e.get('for'), list) and isinstance(e.get('against'), list) and nonempty(e.get('verdict'))):
            bad(w, 'evidence needs claim, for[], against[], verdict')
    if 'labels' in d and not isinstance(d['labels'], (list, dict)): bad(w, 'labels must be a list or object')
    if 'stageNote' in d and not nonempty(d['stageNote']): bad(w, 'stageNote empty')


def main():
    ipath = os.path.join(CONTENT, 'index.json')
    try:
        index = json.load(open(ipath, encoding='utf-8'))
    except Exception as e:
        print('index.json: cannot read (%s)' % e); return 1
    if not isinstance(index.get('schema'), int): bad('index', 'schema missing or not an integer')
    fams = index.get('families')
    if not isinstance(fams, list):
        bad('index', 'families missing'); fams = []
    claimed = {}
    nlive = 0
    for i, f in enumerate(fams):
        label = 'index[%d]' % i
        st = f.get('state')
        if st not in ('live', 'planned'): bad(label, 'state %r not live or planned'); continue
        for k, t in (('title', str), ('categories', list), ('exercises', list), ('muscles', list), ('latin', list), ('swole', list)):
            if not isinstance(f.get(k), t): bad(label, 'field %s missing or wrong type' % k)
        if not is_num(f.get('thumbAt')): bad(label, 'thumbAt missing')
        if st == 'planned':
            for k in ('id', 'rig', 'file'):
                if f.get(k) is not None: bad(label, 'planned entry must have null %s' % k)
            continue
        nlive += 1
        fid = f.get('id'); label = 'index[%s]' % fid
        if not nonempty(fid) or not re.match(r'^[a-z0-9]+(-[a-z0-9]+)*$', fid or ''): bad(label, 'id must be lower-case words with hyphens'); continue
        if f.get('file') != 'content/%s.json' % fid: bad(label, 'file is %r, expected content/%s.json' % (f.get('file'), fid))
        fp = os.path.join(CONTENT, fid + '.json')
        if not os.path.exists(fp): bad(label, 'family file missing'); continue
        try:
            d = json.load(open(fp, encoding='utf-8'))
        except Exception as e:
            bad(fid, 'invalid JSON (%s)' % e); continue
        check_family(fid, d)
        if d.get('title') != f.get('title'): bad(label, 'title differs from family file')
        if d.get('rig') != f.get('rig'): bad(label, 'rig differs from family file')
        if sorted((d.get('swole') or {}).keys()) != sorted(f.get('swole') or []): bad(label, 'swole list %s differs from file %s' % (sorted(f.get('swole') or []), sorted((d.get('swole') or {}).keys())))
        if d.get('categories') != f.get('categories'): bad(label, 'categories differ from family file')
        if d.get('exercises') != f.get('exercises'): bad(label, 'exercises differ from family file')
        if d.get('thumbAt') != f.get('thumbAt'): bad(label, 'thumbAt differs from family file')
        mus = [s.get('name') for s in d.get('structures', []) if isinstance(s, dict)]
        if mus != f.get('muscles'): bad(label, 'muscles differ from structure names in family file')
        lat = [s.get('latin') for s in d.get('structures', []) if isinstance(s, dict)]
        if lat != f.get('latin'): bad(label, 'latin differs from structure latin names in family file')
        for sid in (d.get('swole') or {}):
            if sid in claimed: bad(fid, 'Swole ID %s also claimed by %s' % (sid, claimed[sid]))
            claimed[sid] = fid
    # text rules over all of docs/content
    for fn in sorted(os.listdir(CONTENT)):
        if not fn.endswith('.json'): continue
        txt = open(os.path.join(CONTENT, fn), encoding='utf-8').read()
        low = txt.lower()
        if '—' in txt: bad(fn, 'contains an em dash')
        for ph in BAD_PHRASES:
            if ph in low:
                m = low.index(ph); bad(fn, 'contains forbidden phrase %r near %r' % (ph, txt[max(0, m - 20):m + 30]))
    for fn in sorted(os.listdir(CONTENT)):
        if fn.endswith('.json'):
            txt = open(os.path.join(CONTENT, fn), encoding='utf-8').read()
            m = re.search(r'\bAndy\b', txt)
            if m: bad(fn, 'contains forbidden word \'Andy\' near %r' % txt[max(0, m.start() - 20):m.start() + 30])
    for p in problems: print(p)
    if problems:
        print('check_content: %d problem(s)' % len(problems)); return 1
    print('check_content: OK (%d live families)' % nlive); return 0


if __name__ == '__main__':
    sys.exit(main())
