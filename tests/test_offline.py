"""Offline test: the service worker stores the app, then every live family opens with the network off."""
import json, os, socket, subprocess, sys, time, urllib.request
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')


def free_port():
    for p in range(8800, 8820):
        with socket.socket() as s:
            if s.connect_ex(('127.0.0.1', p)) != 0:
                return p
    raise SystemExit('no free port in 8800-8819')


def main():
    port = free_port()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=DOCS,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    base = 'http://127.0.0.1:%d/' % port
    try:
        for _ in range(50):
            try:
                urllib.request.urlopen(base); break
            except Exception:
                time.sleep(0.1)
        index = json.load(open(os.path.join(DOCS, 'content/index.json')))
        live = [f for f in index['families'] if f['state'] == 'live' and f.get('file')]
        mf = json.load(open(os.path.join(DOCS, 'manifest.webmanifest')))
        assert mf['name'] == 'Anatomation' and mf['display'] == 'standalone'
        assert mf['start_url'] == './' and mf['scope'] == './'
        for ic in mf['icons']:
            assert os.path.isfile(os.path.join(DOCS, ic['src'])), ic['src']
        assert os.path.isfile(os.path.join(DOCS, 'icons/apple-touch-icon.png'))
        version = open(os.path.join(DOCS, 'version.js')).read().split("'")[1]

        with sync_playwright() as p:
            b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            ctx = b.new_context(viewport={'width': 390, 'height': 844})
            page = ctx.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(base)
            page.wait_for_function('navigator.serviceWorker.ready.then(()=>true)', timeout=20000)
            page.wait_for_function('navigator.serviceWorker.controller!==null', timeout=20000)
            n = page.evaluate('''async()=>{const ks=await caches.keys();let c=0;for(const k of ks){c+=(await (await caches.open(k)).keys()).length}return [ks,c]}''')
            assert len(n[0]) == 1 and n[0][0] == 'anatomation-' + version, n
            need = 5 + len(live)
            assert n[1] >= need, n
            page.wait_for_selector('.card.live')

            ctx.set_offline(True)
            failed = []
            page.on('requestfailed', lambda r: failed.append(r.url))
            page.on('response', lambda r: failed.append(r.url) if r.status >= 400 else None)
            page.reload()
            page.wait_for_selector('.card.live')
            assert page.locator('.card.live').count() == len(live)
            assert version in page.locator('.verline').inner_text()
            for f in live:
                page.goto(base + '#browse'); page.wait_for_selector('.card.live')
                page.goto(base + '#' + f['id'])
                page.wait_for_selector('.stage svg path', state='attached', timeout=10000)
                assert page.locator('.stage svg path').count() > 0, f['id']
            page.set_viewport_size({'width': 390, 'height': 844})
            page.goto(base + '#' + live[0]['id']); page.wait_for_selector('.stage svg path', state='attached')
            page.screenshot(path='/tmp/anat_family_390.png')
            # unchecked line sits after the limitations and can be dismissed
            if page.locator('.unchecked').count():
                y_line = page.locator('.unchecked').bounding_box()['y']
                y_stage = page.locator('.stage').bounding_box()['y']
                assert y_line > y_stage + 600
                page.locator('.unchecked button').click()
                assert page.locator('.unchecked').count() == 0
            assert not failed, failed
            assert not errors, errors
            b.close()
        print('PASS: offline test,', len(live), 'live families, version', version)
    finally:
        srv.terminate()


if __name__ == '__main__':
    main()
