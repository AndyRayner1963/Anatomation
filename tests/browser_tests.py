#!/usr/bin/env python3
"""Browser tests for every live family. Usage: browser_tests.py BASE_URL   (exit 1 on any failure)."""
import json, sys, time, traceback, urllib.request
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/') + '/'
CHROME = '/usr/bin/google-chrome'
ARGS = ['--no-sandbox']
PHONE = dict(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
TESTS = ['load', 'play', 'pause', 'drag', 'jumps', 'screen', 'names', 'swole', 'browse']
results = {}   # (family, test) -> list of failure strings (empty = pass)
FAMS = {}


def fail(msg):
    raise AssertionError(msg)


def new_page(br, ctx_args=None, errors=None):
    ctx = br.new_context(**(ctx_args or {}))
    pg = ctx.new_page()
    if errors is not None:
        pg.on('pageerror', lambda e: errors.append('page error: %s' % e))
        def on_console(m):
            if m.type == 'error' and 'favicon.ico' not in (m.location.get('url', '') + m.text):
                errors.append('console error: %s' % m.text)
        pg.on('console', on_console)
    return ctx, pg


def open_family(pg, fid, wait=True):
    pg.goto(BASE + '#' + fid)
    pg.reload()
    pg.wait_for_selector('.stage svg', timeout=10000)
    pg.wait_for_function('window.__anat && window.__anat.read')


def t_load(br, fid, d):
    errs = []
    ctx, pg = new_page(br, None, errs)
    try:
        open_family(pg, fid); pg.wait_for_timeout(600)
        if pg.inner_text('h1') != d['title']: fail('h1 is %r' % pg.inner_text('h1'))
    finally: ctx.close()
    if errs: fail('; '.join(errs[:3]))


def t_play(br, fid, d):
    ctx, pg = new_page(br, {'viewport': {'width': 1000, 'height': 800}})
    try:
        open_family(pg, fid)
        pg.wait_for_timeout(500)
        pg.evaluate('window.__anat.frames.length=0')
        pg.wait_for_timeout(4000)
        fr = pg.evaluate('window.__anat.frames.slice()')[5:]
    finally: ctx.close()
    if len(fr) < 100: fail('only %d frames in 4 s' % len(fr))
    mean = sum(fr) / len(fr); slow = sum(1 for x in fr if x > 25) / len(fr)
    if mean >= 20: fail('mean frame interval %.1f ms (limit 20)' % mean)
    if slow >= 0.02: fail('%.1f%% of frames over 25 ms (limit 2%%)' % (slow * 100))


def t_pause(br, fid, d):
    ctx, pg = new_page(br)
    try:
        open_family(pg, fid); pg.wait_for_timeout(300)
        if pg.get_attribute('#play', 'aria-label') != 'Pause': fail('not playing on load (aria-label %r)' % pg.get_attribute('#play', 'aria-label'))
        pg.click('#play'); pg.wait_for_timeout(100)
        a = pg.evaluate('window.__anat.t'); pg.wait_for_timeout(400); b = pg.evaluate('window.__anat.t')
        if a != b: fail('t moved from %s to %s while paused' % (a, b))
        if pg.get_attribute('#play', 'aria-label') != 'Play': fail('button label not Play when paused')
    finally: ctx.close()


def t_drag(br, fid, d):
    ctx, pg = new_page(br, PHONE)
    try:
        open_family(pg, fid); pg.wait_for_timeout(300)
        cdp = ctx.new_cdp_session(pg)
        r = pg.evaluate("(()=>{const r=document.querySelector('.strip').getBoundingClientRect();return [r.left,r.width,r.top+r.height/2,window.scrollY]})()")
        left, width, y, sy = r
        if not (0 <= y <= 844): fail('slider is off screen (y=%s)' % y)
        snap = "(()=>{let s='';document.querySelectorAll('.stage svg path').forEach(p=>{s+=(p.getAttribute('d')||'')+'|'+(p.getAttribute('fill')||'')+';'});let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h})()"
        def tp(typ, f):
            pts = [] if typ == 'touchEnd' else [{'x': left + f * width, 'y': y, 'id': 1}]
            cdp.send('Input.dispatchTouchEvent', {'type': typ, 'touchPoints': pts})
        tp('touchStart', 0.02); pg.wait_for_timeout(60)
        prev = pg.evaluate(snap); changed = 0; bad = []
        t0 = pg.evaluate('window.__anat.t')
        if abs(t0 - 2) > 0.6: bad.append('start t=%.2f expected 2' % t0)
        for i in range(1, 41):
            f = 0.02 + 0.96 * i / 40
            tp('touchMove', f); pg.wait_for_timeout(35)
            t = pg.evaluate('window.__anat.t'); h = pg.evaluate(snap)
            if abs(t - f * 100) > 0.6: bad.append('step %d t=%.2f expected %.2f' % (i, t, f * 100))
            if h != prev: changed += 1
            prev = h
        tp('touchEnd', 0)
        sy2 = pg.evaluate('window.scrollY')
    finally: ctx.close()
    if bad: fail('; '.join(bad[:4]))
    if changed < 36: fail('drawing changed in only %d of 40 steps (need 36)' % changed)
    if sy2 != sy: fail('scrollY changed from %s to %s' % (sy, sy2))


JS_JUMPS = r"""
(N)=>{
 const scrub=document.querySelector('#scrub'), strip=document.querySelector('.strip');
 function ev(type,x){scrub.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:5,pointerId:7,bubbles:true,cancelable:true,pointerType:'mouse',isPrimary:true}));}
 function hidden(e){for(let n=e;n&&n.nodeType===1&&n.tagName!=='svg';n=n.parentNode){if(n.getAttribute('display')==='none'||(n.style&&n.style.display==='none'))return true;if(n.hasAttribute('data-skip'))return true;}return false;}
 function snap(){return Array.from(document.querySelectorAll('.stage svg path, .stage svg g, .stage svg circle')).map(e=>{
   if(hidden(e))return null; const nums=[];
   for(const a of ['d','transform','cx','cy']){const v=e.getAttribute(a);if(!v)continue;
     /* d is split at each M so that a subpath gaining or losing a vertex does not shift the others */
     for(const part of (a==='d'?v.split(/(?=M)/):[v])){const m=part.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi);if(m)nums.push(m.map(Number));}}
   return nums;});}
 function at(f){const r=strip.getBoundingClientRect();ev('pointerdown',r.left+f*r.width);ev('pointerup',r.left+f*r.width);return snap();}
 function diff(a,b,label,pos){let worst=0,where=null;
   if(a.length!==b.length)return {max:1e9,where:'element count '+a.length+' vs '+b.length,pos};
   for(let i=0;i<a.length;i++){if(!a[i]||!b[i])continue;
     if(a[i].length!==b[i].length){if(worst<1e9){worst=1e9;where='element '+i+' has '+a[i].length+' vs '+b[i].length+' subpaths';}continue;}
     for(let g=0;g<a[i].length;g++){
       /* polylines sampled by length may gain or lose a final vertex between steps: compare the shared leading numbers only */
       const m=Math.min(a[i][g].length,b[i][g].length);
       for(let k=0;k<m;k++){const dlt=Math.abs(a[i][g][k]-b[i][g][k]);if(dlt>worst){worst=dlt;const e=document.querySelectorAll('.stage svg path, .stage svg g, .stage svg circle')[i];where=e.tagName+(e.id?'#'+e.id:'')+' #'+i+' subpath '+g+' number '+k;}}}}
   return {max:worst,where,pos};}
 let prev=at(0),first=prev,worst={max:0},stepWorst={max:0};
 for(let i=1;i<N;i++){const f=i/(N-1);const cur=at(f);const d=diff(prev,cur,'',(f*100).toFixed(2));if(d.max>stepWorst.max)stepWorst=d;prev=cur;}
 const end=at(0.9999);const wrap=diff(first,end,'',99.99);
 return {step:stepWorst,wrap:wrap};}
"""


def t_jumps(br, fid, d):
    ctx, pg = new_page(br, {'viewport': {'width': 1000, 'height': 800}})
    bad = []
    try:
        open_family(pg, fid)
        nvar = pg.locator('.variants button').count()
        for v in range(max(1, nvar)):
            label = 'variant %s' % (d['variants'][v]['id'] if d.get('variants') and v < len(d['variants']) else '-')
            if nvar: pg.locator('.variants button').nth(v).click()
            r = pg.evaluate(JS_JUMPS, 400)
            if r['step']['max'] > 16: bad.append('%s: jump %.1f at position %s (%s)' % (label, r['step']['max'], r['step']['pos'], r['step']['where']))
            if r['wrap']['max'] > 2: bad.append('%s: 99.99 vs 0 differ by %.1f (%s)' % (label, r['wrap']['max'], r['wrap']['where']))
    finally: ctx.close()
    if bad: fail('; '.join(bad))


def t_screen(br, fid, d):
    bad = []
    for h in (700, 844):
        ctx, pg = new_page(br, dict(PHONE, viewport={'width': 390, 'height': h}))
        try:
            open_family(pg, fid); pg.wait_for_timeout(300)
            r = pg.evaluate("({c:document.querySelector('.controls').getBoundingClientRect().bottom,v:(document.querySelector('.variants')||{getBoundingClientRect:()=>null}).getBoundingClientRect(),w:document.documentElement.scrollWidth})")
            if h == 700 and r['c'] > 700: bad.append('controls bottom %.0f > 700 at 390x700' % r['c'])
            if h == 844 and r['v'] and r['v']['bottom'] > 844: bad.append('variants bottom %.0f > 844 at 390x844' % r['v']['bottom'])
            if r['w'] != 390: bad.append('scrollWidth %s != 390 at 390x%d' % (r['w'], h))
        finally: ctx.close()
    if bad: fail('; '.join(bad))


def t_names(br, fid, d):
    """Every name in the key is shown in full at phone, tablet and desktop widths (never cut short with an ellipsis)."""
    bad = []
    for w in (375, 390, 768, 1280):
        ctx, pg = new_page(br, {'viewport': {'width': w, 'height': 844}})
        try:
            open_family(pg, fid); pg.wait_for_timeout(200)
            cut = pg.evaluate("[...document.querySelectorAll('.key .nm')].filter(e=>e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+0.5).map(e=>e.textContent)")
            n = pg.locator('.key .nm').count()
            if n != len(d['structures']): bad.append('%d names in the key, %d structures, at %d wide' % (n, len(d['structures']), w))
            if cut: bad.append('cut short at %d wide: %s' % (w, ', '.join(cut)))
        finally: ctx.close()
    if bad: fail('; '.join(bad))


def t_swole(br, fid, d):
    ctx, pg = new_page(br)
    bad = []
    try:
        open_family(pg, fid)
        for sid, vid in (d.get('swole') or {}).items():
            pg.evaluate("location.hash='#browse'"); pg.wait_for_selector('.card')
            pg.evaluate("location.hash='#%s'" % sid); pg.wait_for_selector('.stage svg')
            h1 = pg.inner_text('h1')
            if h1 != d['title']: bad.append('%s: h1 %r' % (sid, h1)); continue
            vs = d.get('variants') or []
            idx = next((i for i, v in enumerate(vs) if v['id'] == vid), 0)
            if len(vs) > 1:
                pressed = pg.evaluate("Array.from(document.querySelectorAll('.variants button')).map(b=>b.getAttribute('aria-pressed'))")
                if pressed != ['true' if i == idx else 'false' for i in range(len(vs))]: bad.append('%s: pressed %s, expected variant %s' % (sid, pressed, vid))
    finally: ctx.close()
    if bad: fail('; '.join(bad))


def t_browse(br, fid, d):
    idx = FAMS['_index']
    ctx, pg = new_page(br)
    try:
        pg.goto(BASE + '#browse'); pg.reload(); pg.wait_for_selector('.card')
        n = pg.locator('.card').count()
        if n != len(idx['families']): fail('%d cards for %d index entries' % (n, len(idx['families'])))
        import re
        word = max(re.findall(r'[A-Za-z]{4,}', d['structures'][0]['latin']), key=len)
        w = word.lower()
        def hay(f): return ' '.join([f['title']] + f['categories'] + f['exercises'] + f['muscles'] + f.get('latin', [])).lower()
        want = sorted(f['title'] for f in idx['families'] if w in hay(f))
        pg.fill('#q', word)
        pg.wait_for_timeout(150)
        got = sorted(pg.locator('.card b').evaluate_all("els=>els.map(e=>e.firstChild.textContent)"))
        if got != want: fail('search %r gave %s, expected %s' % (word, got, want))
        if pg.locator('.card').count() < 1: fail('search %r found nothing' % word)
        pg.fill('#q', 'zzzznomatch'); pg.wait_for_timeout(100)
        if pg.locator('.card').count() != 0: fail('nonsense search still shows cards')
    finally: ctx.close()


def main():
    idx = json.load(urllib.request.urlopen(BASE + 'content/index.json'))
    FAMS['_index'] = idx
    live = [f for f in idx['families'] if f['state'] == 'live' and f.get('file')]
    only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=CHROME, args=ARGS)
        for f in live:
            d = json.load(urllib.request.urlopen(BASE + f['file']))
            for name in TESTS:
                if only and name not in only: continue
                t0 = time.time()
                try:
                    globals()['t_' + name](br, f['id'], d); results[(f['id'], name)] = ''
                except AssertionError as e: results[(f['id'], name)] = str(e)
                except Exception as e: results[(f['id'], name)] = 'ERROR %s: %s' % (type(e).__name__, str(e).splitlines()[0] if str(e) else traceback.format_exc()[-300:])
                print('  %-18s %-6s %s (%.1fs)' % (f['id'], name, 'ok' if not results[(f['id'], name)] else 'FAIL', time.time() - t0), flush=True)
        br.close()
    fams = [f['id'] for f in live]
    ran = [t for t in TESTS if not only or t in only]
    print('\n%-20s' % 'family' + ''.join('%-8s' % t for t in ran))
    for fid in fams: print('%-20s' % fid + ''.join('%-8s' % ('pass' if not results[(fid, t)] else 'FAIL') for t in ran))
    fails = [(k, v) for k, v in results.items() if v]
    print('\n%d passed, %d failed' % (len(results) - len(fails), len(fails)))
    for (fid, t), msg in fails: print('FAIL %s / %s: %s' % (fid, t, msg))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
