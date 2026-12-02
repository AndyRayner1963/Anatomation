#!/usr/bin/env python3
"""Sensitivity test behind the cable pull-through page's statement about the cable.

The page says the cable's leverage at the hip (the distance from the hip joint to the line of the cable) is larger
at the bottom of the hinge than standing. That comes from the drawing, so this script varies every choice the drawing
depends on, three values each (3^7 = 2,187 set-ups), builds the leg rig for each, and reports how the leverage at
standing (t = 0) compares with the bottom (t = 47).

Varied: pulley distance behind the heel and height off the floor, arm length, shoulder height up the trunk, the limit
on the hand either side of the thigh's long axis, the lean at the bottom, the shoulder fore and aft of the trunk line.
Not varied: the knee bend, how far the hips travel, and the kind of rule that places the hand.

A set-up counts only if, at every position, the cable passes below a crotch point --crotch cm below the hip joint
(default 10); otherwise the cable would run through the body instead of between the legs.

Usage:  tools/pull_through_grid.py [--crotch 10]
Not a test: tests/run.sh does not run it. Rerun it whenever the arm, the cable or the pull-through's pose changes,
and bring the page's figures up to date.
"""
import argparse, functools, http.server, json, os, socket, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, 'docs')
CHROME = '/usr/bin/google-chrome'

JS = r"""(crotchPx)=>{
const U=window.ANAT,base=U.loaded['pull-through'];
function run(mod){const d=JSON.parse(JSON.stringify(base));mod(d);const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');const r=U.rigs['leg-side'](sv,d,{thumb:true});
 const cup=[...sv.querySelectorAll('circle')].find(c=>c.getAttribute('r')==='12'&&c.getAttribute('fill')==='none');
 const cab=[...sv.querySelectorAll('path')].find(p=>p.getAttribute('stroke-width')==='1.3');
 let pel=null;
 const res=[];let minClr=1e9;for(let t=0;t<=50;t+=1){r.update(t,0);
  pel=pel||sv.querySelector('g[transform^="matrix"]');const H=[+cup.getAttribute('cx'),+cup.getAttribute('cy')];
  const n=cab.getAttribute('d').match(/-?[\d.]+/g).map(Number);
  const M=pel.getAttribute('transform').match(/-?[\d.]+/g).map(Number);const ap=p=>[M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5]];
  const Cr=ap([-6,crotchPx]);
  const a=[n[0],n[1]],b=[n[2],n[3]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),v=[(b[0]-a[0])/l,(b[1]-a[1])/l];
  const cr=(p)=>((a[0]-p[0])*v[1]-(a[1]-p[1])*v[0])/3.6;
  res.push(cr(H));minClr=Math.min(minClr,cr(Cr));}
 return {r:res,clr:minClr};}
const P=d=>d.variants[0].pose,heel=P(base).foot[0],floor=P(base).foot[1];
const L={dist:[30,75,120],ht:[0,20,45],arm:[58,62,68],sh:[46,50,54],lim:[-8,0,8],lean:[45,62,80],fw:[-4,0,4]};
let cnt=0,valid=0,rev=0,revValid=0,ratios=[],s0r=[1e9,-1e9],sbr=[1e9,-1e9],tmax={},revList=[];
for(const dist of L.dist)for(const ht of L.ht)for(const arm of L.arm)for(const sh of L.sh)for(const lim of L.lim)for(const lean of L.lean)for(const fw of L.fw){
 const R=run(d=>{P(d).cableAnchor=[heel-dist*3.6,floor-ht*3.6];P(d).arm.len=arm*3.6;P(d).arm.shoulder=sh*3.6;P(d).arm.handMin=lim*3.6;P(d).arm.shoulderFw=fw*3.6;d.tracks.trunk=[[0,3],[45,lean],[55,lean],[100,3]];});
 cnt++;const r=R.r,s0=r[0],sb=r[47],ok=R.clr>0;if(!(sb>s0))rev++;
 if(!ok)continue;
 valid++;if(!(sb>s0)){revValid++;revList.push({pulleyBehindHeelCm:dist,pulleyUpCm:ht,armCm:arm,shoulderCm:sh,handLimitCm:lim,leanDeg:lean,shoulderForeAftCm:fw,standingCm:+s0.toFixed(1),bottomCm:+sb.toFixed(1)});}
 s0r=[Math.min(s0r[0],s0),Math.max(s0r[1],s0)];sbr=[Math.min(sbr[0],sb),Math.max(sbr[1],sb)];ratios.push(sb/s0);
 let tm=0;for(let t=0;t<=50;t++)if(r[t]>r[tm])tm=t;tmax[tm]=(tmax[tm]||0)+1;}
ratios.sort((a,b)=>a-b);
const drawn=run(d=>{});
return {setUps:cnt,valid:valid,reversedWithNoFilter:rev,reversedAmongValid:revValid,reversed:revList,standingCm:s0r.map(x=>+x.toFixed(1)),bottomCm:sbr.map(x=>+x.toFixed(1)),smallestRatio:+ratios[0].toFixed(2),medianRatio:+ratios[ratios.length>>1].toFixed(2),positionOfLargestLever:tmax,asDrawn:{standingCm:+drawn.r[0].toFixed(1),bottomCm:+drawn.r[47].toFixed(1)}};}"""


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--crotch', type=float, default=10.0, help='depth of the crotch below the hip joint, cm (default 10)')
    a = ap.parse_args()
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *x, **k): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory=DOCS))
    srv.handle_error = lambda *x, **k: None
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        pg = br.new_page(viewport={'width': 390, 'height': 844})
        pg.goto('http://127.0.0.1:%d/#pull-through' % port)
        pg.wait_for_function('window.__anat && window.__anat.read')
        out = pg.evaluate(JS, a.crotch * 3.6)
        br.close()
    srv.shutdown()
    out['crotchCm'] = a.crotch
    print(json.dumps(out, indent=1))


if __name__ == '__main__':
    main()
