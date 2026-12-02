/* Rig: arm from the side (shoulder blade, humerus, radius and ulna in the plane of the page). */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function armRig(svg,A,opt){
  opt=opt||{};
  var LH=150,LF=128;
  var elbowT=mkTrack(A.tracks.elbow),act={},k;
  for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var gBack=s('g',{},svg),gCable=s('g',{},svg),gFO=s('g',{stroke:'#d2cfc8',fill:'none','stroke-linecap':'round'},svg),gFF=s('g',{stroke:'#f6f5f2',fill:'none','stroke-linecap':'round'},svg),
      gHead2=s('g',{},svg),gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gMus=s('g',{},svg),gX=s('g',{},svg),gHand=s('g',{},svg),gLab=s('g',{},svg);
  var torso=s('path',{fill:'#f4f2ee',stroke:'#cfccc5','stroke-width':1.2},gBack),head=s('path',{fill:'#f4f2ee',stroke:'#cfccc5','stroke-width':1.2},gBack),head2=null;
  var cable=s('path',{stroke:'#55595e','stroke-width':1.6,fill:'none'},gCable);
  function pair(w){return [s('path',{'stroke-width':w+2.6},gFO),s('path',{'stroke-width':w},gFF)];}
  var front=(A.drawOrder||[]).indexOf('biceps_long')>=0,fOff=front?9:-8;
  var fUp=pair(front?78:72),fFo=pair(48),fCap=pair(74);
  var scapO=s('g',{},gBO),scapF=s('g',{},gBF);
  var SCAP='M-5,-16C-20,-20-33,-10-37,6C-40,30-34,52-27,66C-21,60-13,38-9,20C-12,8-10,-6-5,-16Z M-21,-23C-8,-31 11,-29 19,-20C12,-23-6,-23-17,-17Z';
  s('path',{d:SCAP,'stroke-width':2.4},scapO);s('circle',{cx:17,cy:-13,r:6.2},scapO);s('circle',{cx:-7,cy:15,r:5.2},scapO);
  s('path',{d:SCAP,'stroke-width':0.1},scapF);s('circle',{cx:17,cy:-13,r:5},scapF);s('circle',{cx:-7,cy:15,r:4},scapF);
  function bone(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},gBO),s('path',{'stroke-width':w,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r+1.2,stroke:'none'},gBO),s('circle',{r:r,stroke:'none'},gBF)];}
  var bHum=bone(13),kHead=knob(14),kCond=knob(9.5),bUln=bone(7),kOle=knob(6),bRad=bone(6.5),kRad=knob(4.6);
  var mus={},order=A.drawOrder||A.structures.map(function(x){return x.id;}),byId={};
  A.structures.forEach(function(x){byId[x.id]=x;});
  order.forEach(function(id){mus[id]=musclePair(gMus,byId[id].colour);});
  /* Which joints each muscle crosses: a ring is drawn at each. */
  var CROSS={biceps_long:['S','E'],biceps_short:['S','E'],brachialis:['E'],brachioradialis:['E'],triceps_long:['S','E'],triceps_lateral:['E'],triceps_medial:['E']},rings={};
  if(!opt.thumb)order.forEach(function(id){rings[id]=(CROSS[id]||[]).map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  var load=s('g',{},gHand),handO=s('circle',{r:16,fill:'#f6f5f2',stroke:'#c9c6bf','stroke-width':1.4},gHand),thumb=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.2,'stroke-linecap':'round'},gHand);
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});

  function geom(v,thDeg){
    var S=v.pose.shoulder,phiD=v.pose.shoulderFlex,phi=rad(phiD),th=rad(thDeg),psi=phi+th;
    var u=[Math.sin(phi),Math.cos(phi)],an=[Math.cos(phi),-Math.sin(phi)],f=[Math.sin(psi),Math.cos(psi)],fa=[Math.cos(psi),-Math.sin(psi)];
    var g={S:S,phiDeg:phiD,thDeg:thDeg,u:u,an:an,f:f,fa:fa};
    g.H=function(a,o){return [S[0]+u[0]*a+an[0]*o,S[1]+u[1]*a+an[1]*o];};
    g.E=g.H(LH,0);
    g.F=function(a,o){return [g.E[0]+f[0]*a+fa[0]*o,g.E[1]+f[1]*a+fa[1]*o];};
    var sc=phi*0.2;g.scDeg=deg(sc);
    g.SC=function(x,y){return [S[0]+x*Math.cos(sc)+y*Math.sin(sc),S[1]-x*Math.sin(sc)+y*Math.cos(sc)];};
    return g;
  }
  var DEF={
    biceps_long:{P:function(g){return [g.SC(-2,-15),g.H(1,16),g.H(42,20),g.H(100,20),g.F(24,5)];},tp:44,td:30,wt:2.6,wb:11.5},
    biceps_short:{P:function(g){return [g.SC(17,-13),g.H(24,27),g.H(60,34),g.H(100,32),g.F(24,5)];},tp:22,td:30,wt:2.6,wb:11},
    brachialis:{P:function(g){return [g.H(66,9),g.H(98,14),g.H(127,13),g.F(14,2)];},tp:2,td:9,wt:3,wb:13},
    brachioradialis:{P:function(g){var o=g.H(112,3),b=g.F(56,8),w=sm((g.thDeg-50)/75);return [o,mixP(g.F(22,9),mid(o,b),w),b,g.F(LF-6,6)];},tp:3,td:46,wt:2.3,wb:10,kmax:1.25},
    triceps_long:{P:function(g){var o=g.SC(-7,15),p1=g.H(34,-25),w=sm((g.phiDeg-40)/70);return [o,mixP(mid(o,p1),g.H(8,-23),w),p1,g.H(95,-28),g.H(124,-17),g.F(-9,-6)];},tp:10,td:38,wt:2.8,wb:13},
    triceps_lateral:{P:function(g){return [g.H(30,-9),g.H(66,-16),g.H(112,-13),g.F(-9,-6)];},tp:3,td:42,wt:2.8,wb:10.5},
    triceps_medial:{P:function(g){return [g.H(72,-6),g.H(104,-11),g.H(128,-10),g.F(-9,-6)];},tp:2,td:8,wt:2.8,wb:8}
  };
  /* Resting lengths: arm by the side, elbow nearly straight. */
  var g0=geom({pose:{shoulder:[0,0],shoulderFlex:5}},10),REST={};
  order.forEach(function(id){var D=DEF[id],r=ribbon(D.P(g0),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb});REST[id]={Lb:r.Lb,L:r.L};});

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr[0].setAttribute('cx',p[0]);pr[0].setAttribute('cy',p[1]);pr[1].setAttribute('cx',p[0]);pr[1].setAttribute('cy',p[1]);}

  function update(t,vi){
    var v=A.variants[vi||0],th=elbowT(t),g=geom(v,th),S=g.S,E=g.E,W=g.F(LF,0);
    /* torso and head, facing right */
    torso.setAttribute('d','M'+(S[0]-36)+','+(S[1]-44)+'C'+(S[0]-54)+','+(S[1]+40)+' '+(S[0]-52)+','+(S[1]+170)+' '+(S[0]-46)+','+(S[1]+360)+'L'+(S[0]+50)+','+(S[1]+360)+'C'+(S[0]+62)+','+(S[1]+170)+' '+(S[0]+58)+','+(S[1]+30)+' '+(S[0]+34)+','+(S[1]-38)+'C'+(S[0]+20)+','+(S[1]-52)+' '+(S[0]-20)+','+(S[1]-54)+' '+(S[0]-36)+','+(S[1]-44)+'Z');
    var hx=S[0]+16,hy=S[1]-104;
    var hd='M'+(hx-44)+','+hy+'a44,52 0 1,1 88,0l9,15l-10,5a44,52 0 0,1 -87,-20Z';head.setAttribute('d',hd);
    if(!head2)head2=s('path',{fill:'none',stroke:'#bdbab3','stroke-width':1.2},gHead2);head2.setAttribute('d',hd);
    line(fUp,g.H(10,fOff),g.H(LH-8,fOff*0.55));line(fFo,g.F(10,1),g.F(LF-8,0));line(fCap,g.H(0,0),g.H(0.1,0));
    scapO.setAttribute('transform','translate('+S[0]+','+S[1]+') rotate('+(-g.scDeg).toFixed(2)+')');scapF.setAttribute('transform',scapO.getAttribute('transform'));
    line(bHum,g.H(6,0),g.H(LH-5,0));at(kHead,S);at(kCond,E);
    line(bUln,g.F(-4,-4),g.F(LF,-3.5));at(kOle,g.F(-8,-5.5));line(bRad,g.F(8,4),g.F(LF,4));at(kRad,g.F(7,4));
    var a0=act.flex?act.flex(t):act.ext(t),out={act:{},len:{}};
    order.forEach(function(id){var D=DEF[id],r=ribbon(D.P(g),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,kmax:D.kmax,Lb0:REST[id].Lb}),a=Math.min(1,a0*(v.gain[id]==null?1:v.gain[id]));
      mus[id].set(r,a);out.act[id]=a;out.len[id]=r.L/REST[id].L;
      (rings[id]||[]).forEach(function(x){x.ring.at(r.pts,x.j==='S'?S:E);});});
    /* hand and load */
    var hc=g.F(LF+17,1);handO.setAttribute('cx',hc[0]);handO.setAttribute('cy',hc[1]);
    thumb.setAttribute('d','M'+f1(g.F(LF+8,9))+'L'+f1(g.F(LF+22,11))+'M'+f1(g.F(LF+24,-9))+'L'+f1(g.F(LF+24,6)));
    while(load.firstChild)load.removeChild(load.firstChild);
    var grip=g.F(LF+19,2);
    if(v.pose.load==='dumbbell-end'){s('circle',{cx:grip[0],cy:grip[1],r:19,fill:'#62676d',stroke:'#3c4045','stroke-width':1.2},load);s('circle',{cx:grip[0],cy:grip[1],r:5,fill:'#3c4045'},load);}
    else if(v.pose.load==='dumbbell-side'){var a1=g.F(LF+19,-34),b1=g.F(LF+19,36);s('path',{d:'M'+f1(a1)+'L'+f1(b1),stroke:'#3c4045','stroke-width':5,'stroke-linecap':'round'},load);
      [[-36,-24],[26,38]].forEach(function(q){s('path',{d:'M'+f1(g.F(LF+19,q[0]))+'L'+f1(g.F(LF+19,q[1])),stroke:'#62676d','stroke-width':26,'stroke-linecap':'round'},load);});}
    if(v.pose.load==='cable'){cable.setAttribute('d','M'+f1(g.F(LF+22,0))+'L'+v.pose.anchor[0]+','+v.pose.anchor[1]);cable.style.display='';}else cable.style.display='none';
    var anchors={radius:g.F(74,6),ulna:g.F(62,-5),scapula:g.SC(-34,20),tubercle:g.SC(-7,15),olecranon:g.F(-9,-6),elbow:E,shoulder:S};
    labels.forEach(function(o){var LL=(o.L.by&&o.L.by[v.id])||o.L,p=anchors[o.L.anchor],q=[p[0]+LL.dx,p[1]+LL.dy];o.tx.setAttribute('text-anchor',LL.align||'middle');o.dot.setAttribute('cx',p[0]);o.dot.setAttribute('cy',p[1]);
      o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(o.t2?16:4):11);o.tx.setAttribute('x',q[0]);o.tx.setAttribute('y',ty);if(o.t2)o.t2.setAttribute('x',q[0]);});
    out.read={elbow:Math.round(th)+'° bent',shoulder:Math.round(v.pose.shoulderFlex)+'° raised'};
    if(out.len.triceps_long)out.read.longhead=Math.round(out.len.triceps_long*100)+'% of resting';
    return out;
  }
  return {update:update,viewBox:'0 0 400 440'};
}

U.rigs['arm-side']=armRig;
})();
