#!/usr/bin/env python3
"""Screenshots of one family for review by eye.

Usage:
  tools/shot.py FAMILY_ID [--t 0,25,50,75] [--variants all|0,1] [--out DIR] [--page]

Writes one contact sheet per variant to DIR (default /tmp/shots): FAMILY_ID-v<index>.png, the stage at each
position side by side. --page also writes FAMILY_ID-page.png, the whole page as a phone shows it (390 wide).
Starts its own server on a free port, so it can run beside tests/run.sh.
"""
import argparse, http.server, io, os, socket, sys, threading, functools
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')
CHROME = '/usr/bin/google-chrome'

SET_T = """(f)=>{const scrub=document.querySelector('#scrub'),strip=document.querySelector('.strip'),r=strip.getBoundingClientRect();
 function ev(type,x){scrub.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:r.top+5,pointerId:7,bubbles:true,cancelable:true,pointerType:'mouse',isPrimary:true}));}
 const x=r.left+r.width*f;ev('pointerdown',x);ev('pointerup',x);return window.__anat.t;}"""


def serve():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a, **k): pass
    handler = functools.partial(Quiet, directory=DOCS)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), handler)
    srv.handle_error = lambda *a, **k: None   # the browser drops connections when it closes; not worth reporting
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('family')
    ap.add_argument('--t', default='0,25,50,75')
    ap.add_argument('--variants', default='0')
    ap.add_argument('--out', default='/tmp/shots')
    ap.add_argument('--page', action='store_true')
    a = ap.parse_args()
    ts = [float(x) for x in a.t.split(',')]
    os.makedirs(a.out, exist_ok=True)
    srv, port = serve()
    errors = []
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        ctx = br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errors.append('page error: %s' % e))
        pg.on('console', lambda m: errors.append('console error: %s' % m.text) if m.type == 'error' and 'favicon.ico' not in (m.location.get('url', '') + m.text) else None)
        pg.goto('http://127.0.0.1:%d/#%s' % (port, a.family)); pg.reload()
        pg.wait_for_selector('.stage svg', timeout=10000)
        pg.wait_for_function('window.__anat && window.__anat.read')
        nvar = pg.evaluate("document.querySelectorAll('.variants button').length") or 1
        variants = list(range(nvar)) if a.variants == 'all' else [int(x) for x in a.variants.split(',')]
        for v in variants:
            if nvar > 1:
                pg.evaluate("(i)=>document.querySelectorAll('.variants button')[i].click()", v)
            tiles = []
            for t in ts:
                got = pg.evaluate(SET_T, min(t, 99.99) / 100.0)
                pg.wait_for_timeout(60)
                tiles.append(Image.open(io.BytesIO(pg.locator('.stage').screenshot())))
                print('variant %d  t=%5.1f  read=%s' % (v, got, pg.evaluate('JSON.stringify(window.__anat.read)')))
            w = sum(im.width for im in tiles) + 8 * (len(tiles) - 1); hgt = max(im.height for im in tiles)
            sheet = Image.new('RGB', (w, hgt), '#888888'); x = 0
            for im in tiles:
                sheet.paste(im, (x, 0)); x += im.width + 8
            if sheet.width > 3200:
                k = 3200 / sheet.width; sheet = sheet.resize((3200, int(sheet.height * k)), Image.LANCZOS)
            out = os.path.join(a.out, '%s-v%d.png' % (a.family, v)); sheet.save(out); print('wrote', out)
        if a.page:
            out = os.path.join(a.out, '%s-page.png' % a.family); pg.screenshot(path=out, full_page=True); print('wrote', out)
        br.close()
    srv.shutdown()
    for e in errors[:10]:
        print(e)
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
