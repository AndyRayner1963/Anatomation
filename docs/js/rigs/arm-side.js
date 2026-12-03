/* Rig: arm from the side (shoulder blade, humerus, radius and ulna in the plane of the page).
   The figure faces right: the front of the body is to the right of the page.

   POSE FIELDS (variant.pose)
     shoulder      [x, y]  Centre of the humeral head in view-box units (view box 0 0 400 440).
     shoulderFlex  number  Angle of the upper arm to the trunk, degrees.  0 = hanging along the trunk;
                           positive = raised forwards (165 = overhead); negative = drawn back behind the
                           line of the trunk (shoulder extension).  The shoulder readout reports it.
     lean          number  Optional, default 0.  Trunk leaning back from upright, degrees (incline bench).
                           Trunk, head, shoulder blade and arm all turn with it, so shoulderFlex stays
                           measured from the trunk; an arm hanging straight down needs shoulderFlex = -lean.
     bench         bool    Optional.  Draws an incline bench pad behind the trunk, with one leg.
     pad           bool    Optional.  Draws a preacher pad under the back of the upper arm, with a stand.
     load          text    'dumbbell-end' (dumbbell seen end on), 'dumbbell-side' (hammer grip, dumbbell seen
                           from the side) or 'cable' (a cable from the hand to pose.anchor).
     anchor        [x, y]  With load 'cable': the pulley, in view-box units (may lie outside the view box).
     handle        text    Optional, with load 'cable'.  'bar': a straight bar seen end on in the fist (palms
                           down in a pushdown).  'rope': two rope ends hanging from the fist.  Absent: the hand
                           alone on the cable.
     elbow         text    Optional.  Name of the track in data.tracks this variant reads for the elbow angle.
                           Default 'elbow'.
     act           text    Optional.  Name of the activity curve in data.activity this variant follows.
                           Default: the curve 'flex' if present, otherwise 'ext'.  variant.gain still scales it.
     head          bool    Accepted and ignored (the head is always drawn).

   OPT-IN FIELDS (each does nothing unless a variant names it)
     shoulderTrack text    Name of a track in data.tracks giving shoulderFlex (degrees, same sign) over the loop,
                           in place of the fixed number, so the upper arm swings at the shoulder.  The shoulder
                           readout and the shoulder blade's turn (a fifth of the arm's angle) follow it.
     leanTrack     text    Name of a track in data.tracks giving lean (degrees, same sign) over the loop, in place of
                           the fixed number.  lean may be negative: trunk leaning FORWARDS (towards the front, right).
     trunk         text    'long': the trunk drawn down to the thighs, at the rig's scale, with the back of the rib
                           cage (ribs 5 to 12 as lines), the spine from the 5th thoracic vertebra (T5) to the sacrum,
                           the top of the pelvis (the hip bone's wing and crest seen from the side), the hip joint
                           and the top of the thigh bone.  Trunk-frame measures (x forwards, y down the trunk, px,
                           from the shoulder joint): T7 at y 55, T12 at y 118, top of the hip crest (about L4) at
                           y 183, hip joint at [2, 236] (49 cm below the shoulder joint).  The thighs hang straight
                           down the page from the hip joint, whatever the lean.  Needed by 'latissimus'.
     view          [s, dx, dy] For one variant: the whole drawing (bones, muscles, body, props, rings) is scaled by s
                           about the view box's origin and then moved by dx, dy (view-box units), so that a figure that
                           runs out of the frame in that variant only fits.  Labels keep their size and follow their
                           anchors (their dx, dy are not scaled).  Pure in t.  Families that name it on no variant get
                           exactly the drawing they had before.
     frame         [x,y,w,h] Read from the FIRST variant only: the view box (default [0, 0, 400, 440]).  A figure that
                           does not fit (the long trunk with the arm overhead) may use a larger frame, keeping h/w
                           near 1.1: the stage scales to the phone, so a larger frame only draws the figure smaller.

   SCALE: about 4.8 px to the centimetre (humerus 150 px = 31 cm; forearm 128 px).

   TRACKS (data.tracks)
     elbow         Elbow flexion in degrees (0 = straight), keyframed over 0 to 100.  Any other track may be
                   named by pose.elbow for one variant.
     (any name)    Shoulder or lean tracks named by pose.shoulderTrack or pose.leanTrack.
   ACTIVITY CURVES (data.activity)
     flex or ext   The family's activity curve, 0 to 1.  Further curves may be named by pose.act.

   STRUCTURE IDS (draw only those the family lists; unknown ids are ignored)
     biceps_long      Biceps long head: top of the shoulder socket (supraglenoid tubercle), over the front of
                      the humeral head, to the radius.  Crosses shoulder and elbow.
     biceps_short     Biceps short head: coracoid process to the radius.  Crosses shoulder and elbow.
     brachialis       Front of the lower humerus to the ulna.  Crosses the elbow.
     brachioradialis  Lower outer humerus to the wrist end of the radius.  Crosses the elbow.
     triceps_long     Below the shoulder socket (infraglenoid tubercle) to the olecranon.  Crosses shoulder
                      and elbow.
     triceps_lateral  Back of the upper humerus to the olecranon.  Crosses the elbow.
     triceps_medial   Back of the lower humerus to the olecranon.  Crosses the elbow.
     latissimus       Latissimus dorsi (blue #4f63c6; needs trunk 'long'): a fan from the spinous processes of T7
                      to L5 (through the lumbar fascia) and the back of the hip crest, up the side of the trunk,
                      converging under the armpit beside the shoulder blade; then a flat tendon that winds round the
                      upper end of the arm bone (a wrapping point on a circle about the joint centre) to the bone 6.5 cm
                      below the centre of its head.  In life the tendon wraps round the inner side of the bone to its
                      front (the groove between the two tubercles); from the outside that part is hidden, so the drawing
                      stops where the tendon meets the bone.  Its drawn line of pull passes the joint centre, on the side
                      that draws the arm down and back, at a distance that follows the leverage measured in cadaver arms
                      (R_LAT in the code): 1.3 cm by the side, largest (about 2 cm) at 45 degrees of lift, about 1 cm at
                      90, near zero (0.1 to 0.2 cm) from 120 up.  Ring: shoulder.
     teres_major      Teres major (violet #8a5fb0): lower corner of the shoulder blade to the arm bone just below
                      the latissimus (same hidden wrap).  Behind and below the joint.  Below 20 degrees of lift it runs
                      straight (its line passes 7.6 to 8.3 cm from the joint centre); from 45 degrees up a middle point
                      draws it in so that its line passes at the measured leverage (R_TER: 5.4 cm at 45 to 56 degrees,
                      2.0 cm at 120, 1.7 cm at 145); between 20 and 45 degrees it blends from one to the other.  Ring:
                      shoulder.
     deltoid_post     Deltoid, rear part (teal #3a9a9a): ridge (spine) of the shoulder blade, round the back and
                      underside of the humeral head, along the back of the arm to the deltoid tuberosity halfway
                      down the outside of the humerus.  Behind and below the joint at every angle; its wrap point lies
                      on a circle about the joint whose radius follows the measured leverage (R_DEL: 3.3 cm up to 30
                      degrees, 1.65 cm at 120, 1.6 cm beyond).  Ring: shoulder.
     (latissimus, teres_major and deltoid_post are drawn only by families that list them: straight-arm-pull.)

   LABEL ANCHORS (data.labels[].anchor): radius, ulna, scapula, tubercle, olecranon, elbow, shoulder;
     with trunk 'long' also spine (T10), crest (back of the hip crest), armpit (where the latissimus converges).
     A label may carry by: {variantId: {dx, dy, align}} to move it for one variant.
   READOUTS: elbow ('N° bent'), shoulder ('N° raised', or 'N° behind the trunk' when shoulderFlex is
     negative), longhead (triceps long head length as a percentage of its length at rest by the side),
     lever (load 'cable' only, and only when data.readouts lists it): the cable's leverage at the shoulder, the
     perpendicular distance in cm from the centre of the drawn shoulder joint to the drawn cable line (grip to
     pose.anchor): 'N cm, lifts arm' when the pull tends to raise the arm (resisted by the muscles that draw it
     down and back), 'N cm, lowers arm' on the other side, 'through the shoulder' under 0.5 cm.  The player
     has labels for elbow, shoulder and longhead only: give readoutLabels for lever. */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function armRig(svgEl,A,opt){
  opt=opt||{};
  /* pose.view (opt-in): the drawing goes in one root group that is scaled and moved for that variant; labels stay outside it. */
  var needView=(A.variants||[]).some(function(v){return v.pose&&v.pose.view;}),svg=needView?s('g',{},svgEl):svgEl;
  var LH=150,LF=128;
  var trk={},act={},k;
  for(k in A.tracks)trk[k]=mkTrack(A.tracks[k]);
  for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var needProps=(A.variants||[]).some(function(v){return v.pose&&(v.pose.bench||v.pose.pad);});
  var needLong=(A.variants||[]).some(function(v){return v.pose&&v.pose.trunk==='long';});
  var gBack=s('g',{},svg),gCable=s('g',{},svg),gFO=s('g',{stroke:'#d2cfc8',fill:'none','stroke-linecap':'round'},svg),gFF=s('g',{stroke:'#f6f5f2',fill:'none','stroke-linecap':'round'},svg),
      gHead2=s('g',{},svg),gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gMus=s('g',{},svg),gX=s('g',{},svg),gHand=s('g',{},svg),gLab=s('g',{},svgEl);
  var torso=s('path',{fill:'#f4f2ee',stroke:'#cfccc5','stroke-width':1.2},gBack),head=s('path',{fill:'#f4f2ee',stroke:'#cfccc5','stroke-width':1.2},gBack),head2=null;
  var cable=s('path',{stroke:'#55595e','stroke-width':1.6,fill:'none'},gCable);
  /* Props (incline bench, preacher pad): made only when a variant asks for them; behind the arm. */
  var bench=null,benchLeg=null,pad=null,padLeg=null;
  if(needProps){var gBench=s('g',{},svg),gPad=s('g',{},svg);svg.insertBefore(gBench,gBack);svg.insertBefore(gPad,gCable);
    benchLeg=s('path',{stroke:'#55595e','stroke-width':5,fill:'none','stroke-linecap':'round'},gBench);
    bench=s('path',{fill:'#62676d',stroke:'#3c4045','stroke-width':1.2,'stroke-linejoin':'round'},gBench);
    padLeg=s('path',{stroke:'#55595e','stroke-width':5,fill:'none','stroke-linecap':'round'},gPad);
    pad=s('path',{stroke:'#62676d','stroke-width':14,fill:'none','stroke-linecap':'round'},gPad);}
  /* Long trunk (opt-in): rib cage, spine and pelvis in trunk-frame units under a group turned with the lean;
     the thigh bone in page units (it hangs straight down from the hip joint). */
  var tb=null,HIPJ=[2,236];
  if(needLong){var gTB=s('g',{},svg);svg.insertBefore(gTB,gCable);tb={};
    tb.femO=s('path',{stroke:'#98958e','stroke-width':15.4,fill:'none','stroke-linecap':'round'},gTB);
    tb.femF=s('path',{stroke:'#e6e4df','stroke-width':13,fill:'none','stroke-linecap':'round'},gTB);
    tb.fhO=s('circle',{r:11.2,fill:'#98958e'},gTB);tb.fhF=s('circle',{r:10,fill:'#e6e4df'},gTB);
    tb.g=s('g',{},gTB);
    var rb='',k2;
    for(k2=0;k2<8;k2++){var ry=40+k2*11.5,len=k2<6?1:k2===6?0.55:0.35;   /* ribs 5 to 12, back half of each */
      rb+='M-34,'+ry.toFixed(1)+'C-50,'+(ry+4).toFixed(1)+' -40,'+(ry+26*len).toFixed(1)+' '+(-34+46*len).toFixed(1)+','+(ry+40*len).toFixed(1);}
    s('path',{d:rb,stroke:'#98958e','stroke-width':1.3,fill:'none','stroke-linecap':'round',opacity:0.8},tb.g);
    var vb=[[-26,40,10,12],[-28,51.5,10,12],[-29,63,10,12],[-30,74.5,10,12],[-30,86,10,12],[-29,97.5,10,12],[-28,109,10,12],[-27,120.5,10,12],
            [-24,135,14,15],[-20,152,14,16],[-17,169,14,16],[-17,186,14,16],[-20,203,14,15]];
    vb.forEach(function(q){var i=vb.indexOf(q),bx=q[0]-q[3]/2,sp=i<8?'M'+(q[0]-q[3]/2)+','+q[1]+'L-46,'+(q[1]+6):'M'+(q[0]-q[3]/2)+','+q[1]+'L-44,'+q[1];
      s('path',{d:sp,stroke:'#98958e','stroke-width':4.4,'stroke-linecap':'round'},tb.g);s('path',{d:sp,stroke:'#e6e4df','stroke-width':2.4,'stroke-linecap':'round'},tb.g);
      s('rect',{x:bx,y:q[1]-q[2]/2,width:q[3],height:q[2]-2,rx:2.5,fill:'#e6e4df',stroke:'#98958e','stroke-width':1.2},tb.g);});
    s('path',{d:'M-33,212C-24,210-14,211-9,214C-12,230-20,246-30,254C-36,252-42,246-44,238C-42,228-38,218-33,212Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1.2},tb.g);
    s('path',{d:'M-42,214C-44,198-30,186-8,183C14,181 32,190 42,205L37,214C30,222 20,226 15,230C12,238 9,250 3,262C-3,270-12,270-15,262C-18,250-22,240-32,232C-38,227-42,222-42,214Z',
      fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,'stroke-linejoin':'round'},tb.g);
    s('circle',{cx:HIPJ[0],cy:HIPJ[1],r:12.5,fill:'none',stroke:'#98958e','stroke-width':1.3},tb.g);}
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
  /* Which joints each muscle crosses: a ring is drawn at each.  Also the list of ids this rig knows. */
  var CROSS={biceps_long:['S','E'],biceps_short:['S','E'],brachialis:['E'],brachioradialis:['E'],triceps_long:['S','E'],triceps_lateral:['E'],triceps_medial:['E'],
             latissimus:['S'],teres_major:['S'],deltoid_post:['S']},rings={};
  order=order.filter(function(id){return CROSS[id]&&byId[id]&&(id!=='latissimus'||needLong);});
  /* The latissimus is a fan (ANAT.fan) to the armpit plus a flat tendon ribbon on to the arm bone: the tendon is made
     first so the fan's narrow end covers its start. */
  order.forEach(function(id){if(id==='latissimus'){var tp=musclePair(gMus,byId[id].colour),fp=U.fanPair(gMus,byId[id].colour);
      mus[id]={set:function(r,a){tp.set(r.ten,a);fp.set(r.fan,a);}};}
    else mus[id]=musclePair(gMus,byId[id].colour);});
  if(!opt.thumb)order.forEach(function(id){rings[id]=(CROSS[id]||[]).map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  var load=s('g',{},gHand),handO=s('circle',{r:16,fill:'#f6f5f2',stroke:'#c9c6bf','stroke-width':1.4},gHand),thumb=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.2,'stroke-linecap':'round'},gHand);
  var needHandle=(A.variants||[]).some(function(v){return v.pose&&v.pose.handle;}),hRope=null,hBar=null;
  if(needHandle){hRope=s('path',{stroke:'#55595e','stroke-width':4.5,fill:'none','stroke-linecap':'round'},gHand);
    hBar=s('g',{},gHand);s('circle',{r:6.5,fill:'#62676d',stroke:'#3c4045','stroke-width':1.2},hBar);s('circle',{r:2.2,fill:'#3c4045'},hBar);}
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});

  function geom(v,thDeg,phiO,leanO){
    var S=v.pose.shoulder,phiD=phiO==null?v.pose.shoulderFlex:phiO,lam=rad(leanO==null?(v.pose.lean||0):leanO),phi=rad(phiD)+lam,th=rad(thDeg),psi=phi+th;
    var u=[Math.sin(phi),Math.cos(phi)],an=[Math.cos(phi),-Math.sin(phi)],f=[Math.sin(psi),Math.cos(psi)],fa=[Math.cos(psi),-Math.sin(psi)];
    var g={S:S,phiDeg:phiD,thDeg:thDeg,u:u,an:an,f:f,fa:fa};
    g.H=function(a,o){return [S[0]+u[0]*a+an[0]*o,S[1]+u[1]*a+an[1]*o];};
    g.E=g.H(LH,0);
    g.F=function(a,o){return [g.E[0]+f[0]*a+fa[0]*o,g.E[1]+f[1]*a+fa[1]*o];};
    var sc=rad(phiD)*0.2+lam;g.scDeg=deg(sc);g.lam=lam;
    g.T=function(x,y){return [S[0]+x*Math.cos(lam)+y*Math.sin(lam),S[1]-x*Math.sin(lam)+y*Math.cos(lam)];};
    g.SC=function(x,y){return [S[0]+x*Math.cos(sc)+y*Math.sin(sc),S[1]-x*Math.sin(sc)+y*Math.cos(sc)];};
    return g;
  }
  /* Leverage at the shoulder for drawing the arm down and back, cm, by shoulder flexion in degrees (Ackland et al. 2008,
     cadaver arms, 10 to 120 degrees: the largest values and the values at 120 are theirs; the shape between and
     beyond them is a smooth guess kept below the largest): the radius of the circle about the joint centre round
     which wrapCord leads latissimus and teres major, and the radius of the rear deltoid's wrap point. */
  var R_LAT=mkTrack([[-90,1.0],[12,1.3],[45,1.95],[90,1.0],[120,0.15],[200,0.1]]),
      R_TER=mkTrack([[-90,5.2],[56,5.4],[120,2.0],[200,1.6]]),
      R_DEL=mkTrack([[-90,3.3],[30,3.3],[120,1.65],[200,1.6]]);
  /* Points between P0 and P1 for a cord that passes the joint centre C at distance r on the side whose turning sense is
     sg (sign of (T - C) x (direction of travel), page units with y down; -1 for a pull that draws the arm down and back).
     Where the straight line from P0 to P1 would pass nearer than r, or on the other side, the cord wraps round the circle
     of radius r about C (tangent point from P0, points round the arc, tangent point to P1).  Where it would pass further
     away, one point at distance r, nearest the line, draws the cord in towards the joint (in life the tendon winds round
     the bone out of the plane of the page).  Either way the drawn line of pull passes the joint centre at r. */
  function wrapCord(P0,P1,C,r,sg){
    var vx=P1[0]-P0[0],vy=P1[1]-P0[1],vl=Math.hypot(vx,vy)||1,m=((P0[0]-C[0])*vy-(P0[1]-C[1])*vx)/vl;
    if(m*sg>=r){var nx=-vy/vl*sg,ny=vx/vl*sg;return [[C[0]-nx*r,C[1]-ny*r]];}
    function tang(X,out){var dx=X[0]-C[0],dy=X[1]-C[1],L=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos(Math.min(1,r/Math.max(L,1e-6))),best=th;
      [th+al,th-al].forEach(function(an){var T=[C[0]+r*Math.cos(an),C[1]+r*Math.sin(an)],tv=out?[X[0]-T[0],X[1]-T[1]]:[T[0]-X[0],T[1]-X[1]];
        if(((T[0]-C[0])*tv[1]-(T[1]-C[1])*tv[0])*sg>0)best=an;});return best;}
    var a1=tang(P0,false),a2=tang(P1,true),dA=a2-a1;
    if(sg>0){while(dA<0)dA+=2*Math.PI;while(dA>=2*Math.PI)dA-=2*Math.PI;}else{while(dA>0)dA-=2*Math.PI;while(dA<=-2*Math.PI)dA+=2*Math.PI;}
    var n=Math.max(1,Math.ceil(Math.abs(dA)/0.35)),out=[],k;
    for(k=0;k<=n;k++){var an=a1+dA*k/n;out.push([C[0]+r*Math.cos(an),C[1]+r*Math.sin(an)]);}
    return out;}
  var DEF={
    biceps_long:{P:function(g){return [g.SC(-2,-15),g.H(1,16),g.H(42,20),g.H(100,20),g.F(24,5)];},tp:44,td:30,wt:2.6,wb:11.5},
    biceps_short:{P:function(g){return [g.SC(17,-13),g.H(24,27),g.H(60,34),g.H(100,32),g.F(24,5)];},tp:22,td:30,wt:2.6,wb:11},
    brachialis:{P:function(g){return [g.H(66,9),g.H(98,14),g.H(127,13),g.F(14,2)];},tp:2,td:9,wt:3,wb:13},
    brachioradialis:{P:function(g){var o=g.H(112,3),b=g.F(56,8),w=sm((g.thDeg-50)/75);return [o,mixP(g.F(22,9),mid(o,b),w),b,g.F(LF-6,6)];},tp:3,td:46,wt:2.3,wb:10,kmax:1.25},
    triceps_long:{P:function(g){var o=g.SC(-7,15),p1=g.H(34,-25),w=sm((g.phiDeg-40)/70);return [o,mixP(mid(o,p1),g.H(8,-23),w),p1,g.H(95,-28),g.H(124,-17),g.F(-9,-6)];},tp:10,td:38,wt:2.8,wb:13},
    triceps_lateral:{P:function(g){return [g.H(30,-9),g.H(66,-16),g.H(112,-13),g.F(-9,-6)];},tp:3,td:42,wt:2.8,wb:10.5},
    triceps_medial:{P:function(g){return [g.H(72,-6),g.H(104,-11),g.H(128,-10),g.F(-9,-6)];},tp:2,td:8,wt:2.8,wb:8},
    /* Teres major: lower corner of the shoulder blade to the arm bone.  From 20 to 45 degrees of arm lift and above, a
       middle point draws it in towards the joint (wrapCord) so that its line of pull passes the joint centre at the
       measured leverage (R_TER); below 20 degrees it runs straight, as drawn before. */
    teres_major:{P:function(g){var o=g.SC(-24,58),i=g.H(40,-1),w=sm((g.phiDeg-20)/25),wc=wrapCord(o,i,g.S,R_TER(g.phiDeg)*4.8,-1);
      return wc.length===1?[o,mixP(mid(o,i),wc[0],w),i]:[o].concat(wc,[i]);},tp:4,td:10,wt:2.6,wb:10},
    /* Rear deltoid: spine of the shoulder blade, round the back and underside of the humeral head (a wrap point on a
       circle about the joint, midway round the arc from the arm's underside to the origin, so the muscle stays behind
       and below the joint centre at every angle), along the back of the arm to the tuberosity. */
    deltoid_post:{P:function(g){var S=g.S,o=g.SC(-22,-22),p2=g.H(28,-17),a1=Math.atan2(p2[1]-S[1],p2[0]-S[0]),a0=Math.atan2(o[1]-S[1],o[0]-S[0]);
      while(a0<=a1)a0+=2*Math.PI;while(a0-a1>2*Math.PI)a0-=2*Math.PI;var am=(a0+a1)/2;
      var rr=R_DEL(g.phiDeg)*4.8;return [o,[S[0]+rr*Math.cos(am),S[1]+rr*Math.sin(am)],p2,g.H(72,-3)];},tp:6,td:8,wt:2.6,wb:7.5},
    /* Latissimus: fan origin line (spine T7 to L5 and the back of the hip crest, trunk frame), the armpit point where
       it converges (beside the shoulder blade, under the joint), and the tendon to the bone, wrapping round the upper
       end of the arm bone (a circle about the joint whose radius follows the measured leverage, wrapCord). */
    latissimus:{fan:true,O:function(g){return [g.T(-45,55),g.T(-47,112),g.T(-45,165),g.T(-40,200),g.T(-30,188),g.T(-14,184)];},
      A:function(g){var w=sm((g.phiDeg-30)/80);return mixP(g.T(-20,22),g.T(-8,26),w);},I:function(g){return g.H(32,-1);},tp:0,td:12,wt:2.4,wb:7}
  };
  /* The latissimus in one pose: fan (origin line to a short line across the armpit point) and tendon (from inside the
     fan's narrow end, through the armpit point, to the bone). */
  function latGeom(g,rest){var D=DEF.latissimus,O=D.O(g),a=D.A(g),I=D.I(g),om=O[2],dx=a[0]-om[0],dy=a[1]-om[1],dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    var fanR=U.fan(O,[[a[0]-dy*9,a[1]+dx*9],[a[0]+dy*9,a[1]-dx*9]],{n:6,rest:rest&&rest.fan,b0:0.06}),
        back=[a[0]-dx*16,a[1]-dy*16],ten=ribbon([back,a].concat(wrapCord(a,I,g.S,R_LAT(g.phiDeg)*4.8,-1),[I]),{n:40,tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,Lb0:rest&&rest.Lb});
    return {fan:fanR,ten:ten,L:fanR.L+Math.hypot(I[0]-a[0],I[1]-a[1]),pts:ten.pts.concat(fanR.pts)};}
  /* Resting lengths: arm by the side, elbow nearly straight. */
  var g0=geom({pose:{shoulder:[0,0],shoulderFlex:5}},10),REST={};
  order.forEach(function(id){if(id==='latissimus'){var lg=latGeom(g0,null);REST[id]={fan:{L:lg.fan.L,A:lg.fan.A},Lb:lg.ten.Lb,L:lg.L};return;}
    var D=DEF[id],r=ribbon(D.P(g0),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb});REST[id]={Lb:r.Lb,L:r.L};});

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr[0].setAttribute('cx',p[0]);pr[0].setAttribute('cy',p[1]);pr[1].setAttribute('cx',p[0]);pr[1].setAttribute('cy',p[1]);}

  function update(t,vi){
    var v=A.variants[vi||0],th=trk[v.pose.elbow||'elbow'](t),P=v.pose,
        phiN=P.shoulderTrack?trk[P.shoulderTrack](t):null,leanN=P.leanTrack?trk[P.leanTrack](t):null,
        g=geom(v,th,phiN,leanN),S=g.S,E=g.E,W=g.F(LF,0);
    /* torso and head, facing right */
    if(P.trunk==='long'){
      /* trunk outline in trunk-frame points, thigh straight down the page from the hip joint */
      var hj=g.T(HIPJ[0],HIPJ[1]),TT=function(x,y){return g.T(x,y);},TH=function(x,y){return [hj[0]+x,hj[1]+y];};
      torso.setAttribute('d',closedSpline([TT(-20,-54),TT(20,-52),TT(38,-34),TT(56,20),TT(62,110),TT(58,170),TT(48,212),TH(46,40),TH(42,200),TH(40,330),
        TH(-44,330),TH(-50,200),TH(-60,50),TT(-56,226),TT(-48,190),TT(-50,150),TT(-55,90),TT(-55,30),TT(-40,-40)]));
      tb.g.setAttribute('transform','translate('+S[0].toFixed(2)+','+S[1].toFixed(2)+') rotate('+(-deg(g.lam)).toFixed(3)+')');
      var fd='M'+f1(hj)+'L'+f1([hj[0]+6,hj[1]+300]);tb.femO.setAttribute('d',fd);tb.femF.setAttribute('d',fd);
      [tb.fhO,tb.fhF].forEach(function(e){e.setAttribute('cx',hj[0].toFixed(1));e.setAttribute('cy',hj[1].toFixed(1));});
      [tb.femO,tb.femF,tb.fhO,tb.fhF,tb.g].forEach(function(e){e.style.display='';});}
    else{if(tb)[tb.femO,tb.femF,tb.fhO,tb.fhF,tb.g].forEach(function(e){e.style.display='none';});
    torso.setAttribute('d','M'+(S[0]-36)+','+(S[1]-44)+'C'+(S[0]-54)+','+(S[1]+40)+' '+(S[0]-52)+','+(S[1]+170)+' '+(S[0]-46)+','+(S[1]+360)+'L'+(S[0]+50)+','+(S[1]+360)+'C'+(S[0]+62)+','+(S[1]+170)+' '+(S[0]+58)+','+(S[1]+30)+' '+(S[0]+34)+','+(S[1]-38)+'C'+(S[0]+20)+','+(S[1]-52)+' '+(S[0]-20)+','+(S[1]-54)+' '+(S[0]-36)+','+(S[1]-44)+'Z');}
    var hx=S[0]+16,hy=S[1]-104;
    var hd='M'+(hx-44)+','+hy+'a44,52 0 1,1 88,0l9,15l-10,5a44,52 0 0,1 -87,-20Z';head.setAttribute('d',hd);
    if(!head2)head2=s('path',{fill:'none',stroke:'#bdbab3','stroke-width':1.2},gHead2);head2.setAttribute('d',hd);
    var lean=leanN==null?(v.pose.lean||0):leanN,rot='rotate('+(-lean)+' '+S[0]+' '+S[1]+')';
    [torso,head,head2].forEach(function(e){if(lean&&!(e===torso&&P.trunk==='long'))e.setAttribute('transform',rot);else e.removeAttribute('transform');});
    if(bench){if(v.pose.bench){bench.setAttribute('d','M'+[g.T(-72,-176),g.T(-56,-176),g.T(-56,330),g.T(-72,330)].map(f1).join('L')+'Z');
        var bl=g.T(-64,250);benchLeg.setAttribute('d','M'+f1(bl)+'L'+f1([bl[0],460]));bench.style.display='';benchLeg.style.display='';}
      else{bench.style.display='none';benchLeg.style.display='none';}
      if(v.pose.pad){var p0=g.H(26,-39),p1=g.H(LH-6,-39),pm=g.H(LH*0.6,-46);pad.setAttribute('d','M'+f1(p0)+'L'+f1(p1));padLeg.setAttribute('d','M'+f1(pm)+'L'+f1([pm[0],460]));
        pad.style.display='';padLeg.style.display='';}
      else{pad.style.display='none';padLeg.style.display='none';}}
    line(fUp,g.H(10,fOff),g.H(LH-8,fOff*0.55));line(fFo,g.F(10,1),g.F(LF-8,0));line(fCap,g.H(0,0),g.H(0.1,0));
    scapO.setAttribute('transform','translate('+S[0]+','+S[1]+') rotate('+(-g.scDeg).toFixed(2)+')');scapF.setAttribute('transform',scapO.getAttribute('transform'));
    line(bHum,g.H(6,0),g.H(LH-5,0));at(kHead,S);at(kCond,E);
    line(bUln,g.F(-4,-4),g.F(LF,-3.5));at(kOle,g.F(-8,-5.5));line(bRad,g.F(8,4),g.F(LF,4));at(kRad,g.F(7,4));
    var a0=v.pose.act?act[v.pose.act](t):act.flex?act.flex(t):act.ext(t),out={act:{},len:{}};
    order.forEach(function(id){if(id==='latissimus'){var lg=latGeom(g,REST[id]),la=Math.min(1,a0*(v.gain[id]==null?1:v.gain[id]));
        mus[id].set(lg,la);out.act[id]=la;out.len[id]=lg.L/REST[id].L;(rings[id]||[]).forEach(function(x){x.ring.at(lg.ten.pts,S);});out.latA=lg;return;}
      var D=DEF[id],r=ribbon(D.P(g),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,kmax:D.kmax,Lb0:REST[id].Lb}),a=Math.min(1,a0*(v.gain[id]==null?1:v.gain[id]));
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
    if(hRope){var hd2=v.pose.load==='cable'?v.pose.handle:null;
      if(hd2==='rope'){var cp=g.F(LF+22,0),ax=v.pose.anchor[0]-cp[0],ay=v.pose.anchor[1]-cp[1],al=Math.hypot(ax,ay)||1;ax/=al;ay/=al;
        var r1=[cp[0]-ax*26-ay*5,cp[1]-ay*26+ax*5],r2=[cp[0]-ax*24+ay*5,cp[1]-ay*24-ax*5];
        hRope.setAttribute('d','M'+f1(cp)+'L'+f1(r1)+'M'+f1(cp)+'L'+f1(r2));hRope.style.display='';}else hRope.style.display='none';
      if(hd2==='bar'){var bp=g.F(LF+19,2);hBar.setAttribute('transform','translate('+bp[0].toFixed(1)+','+bp[1].toFixed(1)+')');hBar.style.display='';}else hBar.style.display='none';}
    var anchors={radius:g.F(74,6),ulna:g.F(62,-5),scapula:g.SC(-34,20),tubercle:g.SC(-7,15),olecranon:g.F(-9,-6),elbow:E,shoulder:S};
    if(P.trunk==='long'){anchors.spine=g.T(-46,98);anchors.crest=g.T(-28,188);anchors.armpit=out.latA?DEF.latissimus.A(g):g.H(14,-20);}
    var VW=needView&&P.view?P.view:null;
    if(needView){if(VW)svg.setAttribute('transform','translate('+VW[1]+','+VW[2]+') scale('+VW[0]+')');else svg.removeAttribute('transform');}
    labels.forEach(function(o){var LL=(o.L.by&&o.L.by[v.id])||o.L,p=anchors[o.L.anchor];if(VW)p=[p[0]*VW[0]+VW[1],p[1]*VW[0]+VW[2]];var q=[p[0]+LL.dx,p[1]+LL.dy];o.tx.setAttribute('text-anchor',LL.align||'middle');o.dot.setAttribute('cx',p[0]);o.dot.setAttribute('cy',p[1]);
      o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(o.t2?16:4):11);o.tx.setAttribute('x',q[0]);o.tx.setAttribute('y',ty);if(o.t2)o.t2.setAttribute('x',q[0]);});
    var sf=Math.round(phiN==null?v.pose.shoulderFlex:phiN);
    out.read={elbow:Math.round(th)+'° bent',shoulder:sf<0?(-sf)+'° behind the trunk':sf+'° raised'};
    if(out.len.triceps_long)out.read.longhead=Math.round(out.len.triceps_long*100)+'% of resting';
    delete out.latA;
    /* the cable's lever at the shoulder: distance from the drawn joint centre to the drawn cable line; positive when the
       pull tends to raise the arm (anticlockwise on the page, the arm's front being to the right) */
    if(P.load==='cable'&&(A.readouts||[]).indexOf('lever')>=0){var cg=g.F(LF+22,0),cx=P.anchor[0]-cg[0],cy=P.anchor[1]-cg[1],cl=Math.hypot(cx,cy)||1,
        lc=-((cg[0]-S[0])*cy-(cg[1]-S[1])*cx)/cl/4.8;
      out.read.lever=Math.abs(lc)<0.5?'through the shoulder':Math.round(Math.abs(lc))+' cm, '+(lc>0?'lifts arm':'lowers arm');}
    return out;
  }
  var fr=A.variants&&A.variants[0]&&A.variants[0].pose&&A.variants[0].pose.frame;
  return {update:update,viewBox:fr?fr.join(' '):'0 0 400 440'};
}

U.rigs['arm-side']=armRig;
})();
