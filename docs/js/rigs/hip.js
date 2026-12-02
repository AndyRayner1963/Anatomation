/* Rigs: the hips and both legs, in three dimensions, drawn flat.  One file registers two rig names that share
   every attachment point:
     hip-front   standing, seen from the front (the viewer faces the person).  Wide-stance squats.
     hip-above   seated upright with the hips bent about 90 degrees, seen from straight above (looking down on
                 the lap).  Seated hip abduction and adduction machines.

   HOW IT WORKS.  Joint centres and every muscle attachment and wrapping point are three-dimensional points held
   in the frame of the pelvis, the thigh or the shin.  They are posed from the joint angles and projected straight
   onto the page for the view (the depth is dropped), so bones foreshorten and one muscle definition serves both
   views.  Muscles are then drawn flat along the projected centre lines with ANAT.ribbon / ANAT.musclePair and
   ANAT.fan / ANAT.fanPair.  Draw order is fixed for each view, deepest first (see DRAW ORDER below).
   World axes: X to the person's left, Y up, Z forwards.  The pelvis does not rotate (no forward tilt; stated in
   each family's limitations).  Both legs are drawn, the right leg an exact mirror (X to -X) of the left; only the
   person's LEFT leg carries muscles.  Thumbnails (opt.thumb) draw no labels, rings, side names or overlay text.

   SCALE: 3.6 px to the centimetre, as the leg rig.  Thigh bone 150 px (hip centre to knee centre, 42 cm); shin
   135 px (knee to ankle, 37.5 cm); ankle centre 26 px above the floor; hip joint centres 62 px apart (17 cm);
   greater trochanter 28 px outside the hip centre.  View box 400 wide, default 0 0 400 440; pose.frame of the
   FIRST variant sets it ([x, y, w, h], keep w 400 and h at most 440).

   PICTURE.  hip-front: the person's left leg is on the RIGHT of the picture; a floor line, both feet (simple
   feet seen from the front), shins, thigh bones with neck and greater trochanter, pelvis, and the trunk outline
   above the pelvis, cut by the frame (held the same shape: trunk lean is not drawn).
   hip-above: the back of the pelvis at the top, thighs pointing down the page, so the person's left thigh is on
   the RIGHT of the picture.  The pelvis is seen from above (hip-bone crests, sacrum behind, pubic bones meeting
   in front).  The shins hang straight down and are seen end on: a disc at each knee.  The trunk above the pelvis
   and the feet are not drawn.  Pads press on the outside or inside of the knees.

   ANGLES (degrees) and READOUT KEYS.  Readouts report the true angles of the three-dimensional pose:
     hip     hip flexion, "95° bent": the thigh's angle forward of straight down, measured in the side plane.
     knee    knee flexion, "100° bent": the true angle between thigh bone and shin.
     out     hip abduction, "38° out": the thigh's angle out from the side plane (abduction measured after
             flexion).  In hip-above this is the same as spread.
     spread  hip-above: each thigh's angle out from straight ahead, "25° each side".
     between hip-above: angle between the two thighs, "50° apart".
   The player has labels for none of these keys: give readoutLabels.

   POSE FIELDS (variant.pose)
     hip-front:
       stance    distance between the two ankle centres, px (default 220 = 61 cm).
       toe       turn-out of each whole leg, degrees (default 30).  The foot points this far out from straight
                 ahead, and the knee bends towards the toes: the knee moves in the plane through hip, ankle and
                 the toe direction, so the hip's flexion, abduction and rotation follow from the closed chain.
       hipBack   how far the pelvis moves backwards for each px it moves down (default 0.45).  Seen from the
                 front this does not show; it sets the hip and knee angles.  The pelvis moves straight down.
       knee      optional: name of the track this variant reads for the knee bend (default "knee").
       floorY    y of the floor line in the view box (default 430).
       trunkLen  height of the trunk outline above the hip centres, px (default 260; it may leave the frame).
     hip-above:
       spread    optional: name of the track this variant reads for spread (default "spread").
       pads      "outside" (abduction machine: pads on the outside of the knees) or "inside" (adduction
                 machine); absent: no pads.
       seat      true: draw a seat outline beneath the pelvis and thighs.
       top       y of the pelvis centre (the midpoint between the hip centres), before zoom (default 110).
       zoom      read from the first variant only: enlarges the whole drawing about x = 200, y = 0 (default 1).
                 The abduction and adduction family uses 1.12, so about 4 px to the centimetre.
     Both:
       act       optional: an object mapping activity-curve names to the names this variant reads instead,
                 e.g. {"abductors": "abductors_closing"}.  Each structure still names its own curve in
                 data.structures[].act; a variant swaps curves without changing the key (the arm rig's pose.act,
                 one level finer).  variant.gain still scales each structure.
       frame     [x, y, w, h], read from the first variant only.

   TRACKS (data.tracks), keyframes [[percent, value], ...]:
     knee    hip-front: knee flexion, degrees (0 = straight).  Another name may be set by pose.knee.
     spread  hip-above: each thigh's angle out from straight ahead, degrees; may be slightly negative (knees
             together closer than hip width).  Another name may be set by pose.spread.

   STRUCTURE IDS (the leg region's colour table, shared with leg-side; at most six per family).  Rings at the
   joints each crosses: H hip, K knee.
     vasti            three one-joint quadriceps: front of the thigh bone, kneecap, shin    red    #c0504d  K
     rectus_femoris   front lower spine of the hip bone to the shin, through the kneecap     amber  #d0872a  H K
     gluteus_max      fan: back of the hip bone, sacrum and tailbone to the iliotibial band
                      over the greater trochanter and to the upper back of the thigh bone   blue   #4f63c6  H
     hamstrings       sitting bone to the top of the shin, behind the knee                   green  #4e9a5a  H K
     adductor_magnus  two ribbons: lower pubic bone to the back of the thigh bone, and
                      sitting bone to the adductor tubercle above the inner knee            violet #8a5fb0  H
     gluteus_med      fan (with gluteus minimus beneath it): outer face of the hip bone to
                      the greater trochanter                                                 teal   #3a9a9a  H
     adductor_longus  the short adductors as one (longus, brevis, pectineus): pubic bone to
                      the upper and middle back of the thigh bone      red   #c0504d  H  (only without vasti)
     gracilis         pubic bone, down the inside of the thigh, behind the inner knee, to
                      the top of the shin                         green #4e9a5a  H K  (only without hamstrings)
     tfl              tensor fasciae latae from the front of the hip-bone crest, into the
                      iliotibial band down the outside of the thigh to the shin
                                                             amber #d0872a  H K  (only without rectus_femoris)
     Ids the rig does not know are ignored (their activity is still reported to the key).
   DRAW ORDER (fixed per view; data.drawOrder is not used by this rig).
     hip-front: gluteus_max, then the pelvis; hamstrings, adductor_magnus, adductor_longus; then thigh bone and
       shin; then gracilis, vasti, rectus_femoris, tfl, gluteus_med.
     hip-above: hamstrings, adductor_magnus, adductor_longus, gracilis; then thigh bones; then the pelvis; then
       gluteus_max, gluteus_med, tfl, vasti, rectus_femoris.  The gluteal muscles lie beneath and beside the
       pelvis seen from above; they are drawn over it, as if seen through.

   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?:{variantId:{dx,dy,align}}};
   anchors are on the person's left side):
     crest, asis (front upper spine of the hip bone), sacrum, pubis, sitting (sitting bone), trochanter,
     femur, kneecap, knee, shin, ankle.
*/
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,f1=U.f1,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,closedSpline=U.closedSpline;
var LT=150,LS=135,AH=26,HW=31;

/* ---------- small vector helpers (3D) ---------- */
function v3(a,b,c){return [a,b,c];}
function add3(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k,p[2]+v[2]*k];}
function sub3(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function cross3(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function len3(a){return Math.sqrt(dot3(a,a));}
function unit3(a){var l=len3(a)||1;return [a[0]/l,a[1]/l,a[2]/l];}
function lerp3(a,b,w){return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w,a[2]+(b[2]-a[2])*w];}
function plen3(P){var L=0;for(var i=1;i<P.length;i++)L+=len3(sub3(P[i],P[i-1]));return L;}
function plen2(P){var L=0;for(var i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;}
function mir(p){return [-p[0],p[1],p[2]];}

/* ---------- anatomy: points on the person's left side ---------- */
/* Pelvis frame: origin midway between the hip centres; X left, Y up, Z forwards (px). */
var PV={
  H:[HW,0,0], asis:[45,23,16], aiis:[37,12,15], crest:[52,42,-6],
  psis:[16,30,-38], sacrum:[8,12,-43], cocc:[2,-14,-38],
  pubis:[8,-4,17], symph:[0,-8,18], infPub:[9,-18,8], ischRam:[15,-24,-2], sitting:[22,-27,-10]
};
/* Thigh frame: a down the line hip centre to knee centre, l lateral (outwards), f forwards (front of the thigh).
   Shin frame: the same, from the knee centre. */
var FEM={neck:[14,20,0],gt:[3,28,-3],shaft0:[22,20,0],shaft1:[140,3,0],condL:[147,11,-2],condM:[147,-11,-2]};

/* Muscles.  P: pelvis-frame points; T(a,l,f), S(a,l,f): thigh and shin.  Ribbons: centre line, with tp/td the
   fractions of the drawn length that are tendon at each end.  Fans: origin line and two insertion points. */
var DEF={
  vasti:{kind:'r',P:function(g){return [g.T(30,9,6),g.T(75,6,10),g.T(118,4,10),g.Ptop,g.Pc,g.Pbot,g.tub];},tp:0.02,td:0.28,wt:3,wb:12.5,J:['K']},
  rectus_femoris:{kind:'r',P:function(g){return [g.P(PV.aiis),g.T(35,7,16),g.T(85,5,16),g.T(122,4,14),g.Ptop,g.Pc,g.Pbot,g.tub];},tp:0.08,td:0.3,wt:2.4,wb:8.5,J:['H','K']},
  hamstrings:{kind:'r',P:function(g){return [g.P(PV.sitting),g.T(40,9,-18),g.T(95,5,-18),g.T(132,2,-16),g.S(10,0,-12),g.S(18,0,-6)];},tp:0.1,td:0.14,wt:2.6,wb:10,J:['H','K']},
  adductor_longus:{kind:'r',P:function(g){return [g.P(PV.pubis),g.mid(g.P(PV.pubis),g.T(55,10,-7),0.5,[0,-2,0]),g.T(55,10,-7)];},tp:0.1,td:0.06,wt:3,wb:11,J:['H']},
  gracilis:{kind:'r',P:function(g){return [g.P([3,-12,14]),g.T(50,-15,-1),g.T(110,-17,-4),g.T(146,-17,-6),g.S(14,-13,-3),g.S(24,-8,5)];},tp:0.04,td:0.3,wt:1.8,wb:5.2,J:['H','K']},
  tfl:{kind:'r',P:function(g){return [g.P([45,21,15]),g.T(22,31,6),g.T(60,30,2),g.T(110,25,0),g.T(146,17,0),g.S(8,14,5)];},tp:0.03,td:0.72,wt:2.2,wb:7,J:['H','K']},
  gluteus_max:{kind:'f',O:function(g){return [g.P([38,38,-30]),g.P(PV.psis),g.P(PV.sacrum),g.P([5,-2,-44]),g.P(PV.cocc)];},
    I:function(g){return [g.T(6,30,-6),g.T(34,19,-9)];},n:6,b0:0.06,J:['H']},
  gluteus_med:{kind:'f',O:function(g){return [g.P([45,22,14]),g.P([51,35,4]),g.P([51,40,-10]),g.P([42,36,-24]),g.P([31,31,-31])];},
    I:function(g){return [g.T(0,28,1),g.T(7,30,-5)];},n:6,b0:0.06,J:['H']},
  /* adductor magnus: two ribbons, its adductor part (lower pubic bone to the back of the thigh bone) and its
     ischial or hamstring part (sitting bone to the adductor tubercle).  A single fan would be seen edge on from the
     front and fold over. */
  adductor_magnus:{kind:'m',parts:[
    {P:function(g){return [g.P(PV.infPub),g.mid(g.P(PV.infPub),g.T(60,12,-8),0.5,[0,-3,0]),g.T(60,12,-8)];},tp:0.06,td:0.06,wt:3,wb:10},
    {P:function(g){return [g.P(PV.sitting),g.T(55,2,-12),g.T(105,-8,-8),g.T(136,-13,-3)];},tp:0.06,td:0.22,wt:2.6,wb:9}],J:['H']}
};
var KNOWN=Object.keys(DEF);
var ORDER={
  front:{back:['gluteus_max'],mid:['hamstrings','adductor_magnus','adductor_longus'],fore:['gracilis','vasti','rectus_femoris','tfl','gluteus_med']},
  above:{back:['hamstrings','adductor_magnus','adductor_longus','gracilis'],mid:[],fore:['gluteus_max','gluteus_med','tfl','vasti','rectus_femoris']}
};

/* Pelvis outlines, one per view, for the left half (mirrored for the right).  Front: (X, Y).  Above: (X, Z). */
var PEL_FRONT=[[16,38],[24,48],[38,54],[50,50],[56,40],[51,28],[45,22],[41,17],[38,12],[41,6],[44,-2],[41,-12],[35,-20],[30,-28],[22,-31],[15,-25],[9,-18],[2,-14],[2,-2],[10,1],[19,6],[20,14],[18,26]];
var SAC_FRONT=[[-16,40],[16,40],[14,20],[8,4],[3,-7],[-3,-7],[-8,4],[-14,20]];
var PEL_ABOVE=[[2,21],[12,19],[24,16],[34,16],[44,20],[49,16],[53,6],[54,-6],[51,-18],[43,-30],[30,-38],[17,-40],[11,-34]];
var INLET_ABOVE=[[0,-27],[12,-25],[23,-15],[28,0],[23,12],[11,16],[0,17]];
var SAC_ABOVE=[[-15,-48],[15,-48],[17,-32],[9,-27],[-9,-27],[-17,-32]];

/* ---------- frames ---------- */
/* st: {O pelvis origin (world), H, K, A (left), aT, nT, fT (thigh), aS, fS (shin)} */
function frames(st){
  var g={st:st};
  g.P=function(p){return [st.O[0]+p[0],st.O[1]+p[1],st.O[2]+p[2]];};
  g.T=function(a,l,f){return [st.H[0]+st.aT[0]*a+st.nT[0]*l+st.fT[0]*f,st.H[1]+st.aT[1]*a+st.nT[1]*l+st.fT[1]*f,st.H[2]+st.aT[2]*a+st.nT[2]*l+st.fT[2]*f];};
  g.S=function(a,l,f){return [st.K[0]+st.aS[0]*a+st.nT[0]*l+st.fS[0]*f,st.K[1]+st.aS[1]*a+st.nT[1]*l+st.fS[1]*f,st.K[2]+st.aS[2]*a+st.nT[2]*l+st.fS[2]*f];};
  g.mid=function(a,b,w,off){var m=lerp3(a,b,w);return [m[0]+off[0],m[1]+off[1],m[2]+off[2]];};
  /* kneecap: in front of the knee, sliding down round the end of the thigh bone as the knee bends (leg rig's rule) */
  var kn=deg(Math.acos(Math.max(-1,Math.min(1,dot3(st.aT,st.aS))))),dl=rad(-20+0.6*Math.max(0,kn));
  var dirP=[0,1,2].map(function(i){return Math.cos(dl)*st.fT[i]+Math.sin(dl)*st.aT[i];}),tg=[0,1,2].map(function(i){return -Math.sin(dl)*st.fT[i]+Math.cos(dl)*st.aT[i];});
  g.Pc=add3(st.K,dirP,15);g.Ptop=add3(g.Pc,tg,-8);g.Pbot=add3(g.Pc,tg,8);g.tub=g.S(22,1,8);
  return g;
}
function legFrames(O,H,K,A,nT){
  var aT=unit3(sub3(K,H)),aS=unit3(sub3(A,K));
  return {O:O,H:H,K:K,A:A,aT:aT,nT:nT,fT:unit3(cross3(aT,nT)),aS:aS,fS:unit3(cross3(aS,nT))};
}
/* standing at rest: the reference for muscle lengths */
var REST_ST=legFrames([0,0,0],PV.H,[HW,-LT,0],[HW,-LT-LS,0],[1,0,0]);

function angles(st){
  var a=st.aT,flex=deg(Math.atan2(a[2],-a[1])),abd=deg(Math.asin(Math.max(-1,Math.min(1,a[0])))),kn=deg(Math.acos(Math.max(-1,Math.min(1,dot3(st.aT,st.aS)))));
  return {hip:flex,out:abd,knee:kn};
}

/* convex hull of 2D points (monotone chain) */
function hull(P){P=P.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});
  function cr(o,a,b){return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);}
  var lo=[],up=[],i;for(i=0;i<P.length;i++){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],P[i])<=0)lo.pop();lo.push(P[i]);}
  for(i=P.length-1;i>=0;i--){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],P[i])<=0)up.pop();up.push(P[i]);}
  lo.pop();up.pop();return lo.concat(up);}

function hipRig(view,svg,A,opt){
  opt=opt||{};
  var FRONT=view==='front',T={},act={},k;
  for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  var listed=KNOWN.filter(function(id){return byId[id];});
  var P0=A.variants[0].pose;
  var CX=200;

  /* ---------- posing ---------- */
  function solve(t,v){
    var P=v.pose;
    if(FRONT){
      var kn=T[P.knee||'knee']?T[P.knee||'knee'](t):0,stance=P.stance||220,toe=rad(P.toe==null?30:P.toe),b=P.hipBack==null?0.45:P.hipBack;
      var Af=[stance/2,AH,0],dx=Af[0]-HW,D=Math.sqrt(LT*LT+LS*LS+2*LT*LS*Math.cos(rad(kn)));
      var c=Math.sqrt(Math.max(1,(LT+LS)*(LT+LS)-dx*dx)),E=D*D-dx*dx,qa=1+b*b,disc=Math.max(0,c*c-qa*(c*c-E)),d=(c-Math.sqrt(disc))/qa;
      var Y0=AH+c,O=[0,Y0-d,-b*d],H=[HW,O[1],O[2]];
      var u=unit3(sub3(Af,H)),f=[Math.sin(toe),0,Math.cos(toe)],w=unit3(sub3(f,[u[0]*dot3(f,u),u[1]*dot3(f,u),u[2]*dot3(f,u)]));
      var Dm=len3(sub3(Af,H)),al=(LT*LT-LS*LS+Dm*Dm)/(2*Dm),pp=Math.sqrt(Math.max(0,LT*LT-al*al)),K=add3(add3(H,u,al),w,pp);
      var nT=unit3(cross3(w,u));if(nT[0]<0)nT=[-nT[0],-nT[1],-nT[2]];
      var st=legFrames(O,H,K,Af,nT);st.toe=toe;return st;
    }
    var sp=T[P.spread||'spread']?T[P.spread||'spread'](t):0,sg=rad(sp),aT=[Math.sin(sg),0,Math.cos(sg)];
    var K2=add3(PV.H,aT,LT),st2=legFrames([0,0,0],PV.H,K2,add3(K2,[0,-1,0],LS),[Math.cos(sg),0,-Math.sin(sg)]);st2.spread=sp;return st2;
  }
  var floorY=FRONT?(P0.floorY||430):0,top=FRONT?0:(P0.top||110);
  function pr(p){return FRONT?[CX+p[0],floorY-p[1]]:[CX+p[0],top+p[2]];}
  function prR(p){return pr(mir(p));}

  /* ---------- layers ---------- */
  var zoom=P0.zoom||1,root=s('g',zoom!==1?{transform:'matrix('+zoom+',0,0,'+zoom+','+(CX*(1-zoom)).toFixed(2)+',0)'}:{},svg);svg=root;
  var gProp=s('g',{},svg),gFO=s('g',{},svg),gFF=s('g',{},svg),gBack=s('g',{},svg),gPelv=s('g',{},svg),gMid=s('g',{},svg),
      gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gFore=s('g',{},svg),gX=s('g',{},svg),gPad=s('g',{},svg),gLab=s('g',{},svg);
  if(!FRONT){svg.insertBefore(gPelv,gFore);} /* above: pelvis over the thigh bones */
  var DK='#3c4045',MD='#62676d';
  /* flesh: every outline first, then every fill */
  function fl(w){return [s('path',{stroke:'#d2cfc8','stroke-width':w+2.6,fill:'none','stroke-linecap':'round'},gFO),s('path',{stroke:'#f6f5f2','stroke-width':w,fill:'none','stroke-linecap':'round'},gFF)];}
  function fs(){return [s('path',{fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},gFO),s('path',{fill:'#f6f5f2',stroke:'none'},gFF)];}
  var trunkF=FRONT?fs():null,hipsF=fl(FRONT?70:66);
  var legsF=[0,1].map(function(){return {tu:fl(62),tl:fl(48),cu:fl(42),cl:fl(26),foot:FRONT?fs():null};});
  /* props */
  var floor=null,ticks=null,seat=null,back=null;
  if(FRONT){floor=s('path',{stroke:'#aaa7a0','stroke-width':1.5,fill:'none'},gProp);ticks=s('path',{stroke:'#cfccc5','stroke-width':1.2,fill:'none'},gProp);}
  else if(A.variants.some(function(v){return v.pose.seat;})){seat=s('path',{fill:'#ecebe7',stroke:'#c9c6bf','stroke-width':1.2},gProp);}
  var pads=null;
  if(!FRONT&&A.variants.some(function(v){return v.pose.pads;}))pads=[0,1].map(function(){return [s('path',{stroke:DK,'stroke-width':16.4,fill:'none','stroke-linecap':'round'},gPad),s('path',{stroke:MD,'stroke-width':14,fill:'none','stroke-linecap':'round'},gPad)];});
  /* pelvis */
  function poly2(L,f){return L.map(function(q){return f(q);});}
  var pelO=s('g',{},gPelv),pelF=s('g',{},gPelv);
  var pelParts=[],pelHole=null;
  function pelPath(pts){return closedSpline(pts);}
  if(FRONT){
    [1,-1].forEach(function(sg){pelParts.push({pts:PEL_FRONT.map(function(q){return [q[0]*sg,q[1]];}),hole:[sg*21,-12]});});
    pelParts.push({pts:SAC_FRONT});
  }else{
    [1,-1].forEach(function(sg){pelParts.push({pts:PEL_ABOVE.map(function(q){return [q[0]*sg,q[1]];})});});
    pelParts.push({pts:SAC_ABOVE});
  }
  var pelEls=pelParts.map(function(pp){return [s('path',{fill:'#98958e',stroke:'#98958e','stroke-width':2.4,'stroke-linejoin':'round'},pelO),s('path',{fill:'#e6e4df',stroke:'none'},pelF)];});
  var holes=FRONT?[1,-1].map(function(){return s('ellipse',{rx:6.5,ry:8.5,fill:'#f6f5f2',stroke:'#98958e','stroke-width':1.2},pelF);}):null;
  var inlet=!FRONT?s('path',{fill:'#f1f0ec',stroke:'#98958e','stroke-width':1.2},pelF):null;
  var cups=FRONT?[0,1].map(function(){return s('path',{fill:'none',stroke:'#98958e','stroke-width':1.3},pelF);}):null;
  /* bones of each leg */
  function bone(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},gBO),s('path',{'stroke-width':w,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r+1.2,stroke:'none'},gBO),s('circle',{r:r,stroke:'none'},gBF)];}
  var legsB=[0,1].map(function(){var b={neck:bone(10),head:knob(9),gt:knob(7),shaft:bone(11),cL:knob(7.5),cM:knob(7.5),tib:bone(9),pat:bone(8)};
    if(FRONT){b.pL=knob(6.5);b.pM=knob(6.5);b.mL=knob(4.2);b.mM=knob(4.2);}return b;});
  /* muscles: left leg only, in the view's fixed order */
  var O=ORDER[view],mus={};
  function mk(list,parent){list.forEach(function(id){if(!byId[id])return;var D=DEF[id];mus[id]=D.kind==='f'?U.fanPair(parent,byId[id].colour):D.kind==='m'?D.parts.map(function(){return musclePair(parent,byId[id].colour);}):musclePair(parent,byId[id].colour);});}
  mk(O.back,gBack);mk(O.mid,gMid);mk(O.fore,gFore);
  var rings={};
  if(!opt.thumb)listed.forEach(function(id){rings[id]=DEF[id].J.map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  /* labels and side names */
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});
  var fr=P0.frame||[0,0,400,440];
  if(!opt.thumb){
    /* side names, in view-box units (outside the zoom) */
    var sy=FRONT?floorY-8:fr[1]+fr[3]-8,gSide=s('g',{},svg.parentNode);
    var tl=s('text',{'font-size':11,fill:'#55595e','text-anchor':'start','font-weight':600},gSide);tl.textContent='Right';tl.setAttribute('x',fr[0]+8);tl.setAttribute('y',sy);
    var tr=s('text',{'font-size':11,fill:'#55595e','text-anchor':'end','font-weight':600},gSide);tr.textContent='Left';tr.setAttribute('x',fr[0]+fr[2]-8);tr.setAttribute('y',sy);
  }

  /* resting 3D lengths (standing upright) */
  var g0=frames(REST_ST),REST3={};
  listed.forEach(function(id){var D=DEF[id];REST3[id]=D.kind==='f'?fanLen3(D.O(g0),D.I(g0)):D.kind==='m'?D.parts.map(function(q){return plen3(q.P(g0));}):plen3(D.P(g0));});
  function fanLen3(Op,Ip){var n=Op.length,L=0;for(var i=0;i<n;i++)L+=len3(sub3(lerp3(Ip[0],Ip[1],n>1?i/(n-1):0.5),Op[i]));return L/n;}

  /* static foot outlines (hip-front): the feet stay on the floor in every variant */
  var FOOT3=[[-20,12,-24],[-20,-12,-24],[-21,11,-12],[-21,-11,-12],[0,14,6],[0,-14,6],[30,16,-6],[30,-17,-6],[58,21,-20],[58,-21,-20],[58,21,-26],[58,-21,-26],[80,14,-22],[82,-6,-23],[84,-10,-26],[80,15,-26]];
  function footPath(v,right){var st=solve(0,v),fw=[Math.sin(st.toe),0,Math.cos(st.toe)],lat=[Math.cos(st.toe),0,-Math.sin(st.toe)];
    var pts=FOOT3.map(function(q){var p=[st.A[0]+fw[0]*q[0]+lat[0]*q[1],st.A[1]+q[2],st.A[2]+fw[2]*q[0]+lat[2]*q[1]];return right?prR(p):pr(p);});
    return closedSpline(hull(pts));}
  var FEET=FRONT?A.variants.map(function(v){return [footPath(v,false),footPath(v,true)];}):null;

  function line(pp,a,b){var d='M'+f1(a)+'L'+f1(b);pp[0].setAttribute('d',d);pp[1].setAttribute('d',d);}
  function at(pp,p){pp.forEach(function(e){e.setAttribute('cx',p[0].toFixed(1));e.setAttribute('cy',p[1].toFixed(1));});}
  function setD(pp,d){pp[0].setAttribute('d',d);pp[1].setAttribute('d',d);}

  function drawLeg(g,right,vi){
    var q=right?prR:pr,L=legsF[right?1:0],B=legsB[right?1:0];
    line(L.tu,q(g.T(14,4,0)),q(g.T(70,2,0)));line(L.tl,q(g.T(60,1,0)),q(g.T(LT-8,0,0)));
    line(L.cu,q(g.S(16,0,-6)),q(g.S(62,0,-7)));line(L.cl,q(g.S(60,0,-3)),q(g.S(LS-16,0,-2)));
    if(L.foot)setD(L.foot,FEET[vi][right?1:0]);
    line(B.neck,q(g.T(0,0,0)),q(g.T(FEM.neck[0],FEM.neck[1],FEM.neck[2])));at(B.head,q(g.T(0,0,0)));at(B.gt,q(g.T(FEM.gt[0],FEM.gt[1],FEM.gt[2])));
    line(B.shaft,q(g.T(FEM.shaft0[0],FEM.shaft0[1],FEM.shaft0[2])),q(g.T(FEM.shaft1[0],FEM.shaft1[1],FEM.shaft1[2])));
    at(B.cL,q(g.T(FEM.condL[0],FEM.condL[1],FEM.condL[2])));at(B.cM,q(g.T(FEM.condM[0],FEM.condM[1],FEM.condM[2])));
    line(B.tib,q(g.S(8,0,0)),q(g.S(LS-6,0,0)));
    if(B.pL){at(B.pL,q(g.S(6,9,0)));at(B.pM,q(g.S(6,-9,0)));at(B.mL,q(g.S(LS,10,-1)));at(B.mM,q(g.S(LS-3,-10,1)));}
    line(B.pat,q(g.Ptop),q(g.Pbot));
  }

  function rib(D,C3,R3){var C2=C3.map(pr),l2=plen2(C2),tp=D.tp*l2,td=D.td*l2;
    return ribbon(C2,{tp:tp,td:td,wt:D.wt,wb:D.wb,Lb0:Math.max(6,l2-tp-td)*R3/plen3(C3)});}
  function update(t,vi){
    vi=vi||0;var v=A.variants[vi],P=v.pose,st=solve(t,v),g=frames(st),out={act:{},read:{}};
    var amap=P.act||{};
    A.structures.forEach(function(x){var cn=amap[x.act]||x.act,c=act[cn]||act[x.act],a0=c?c(t):0;out.act[x.id]=Math.max(0,Math.min(1,a0*(v.gain&&v.gain[x.id]!=null?v.gain[x.id]:1)));});
    var Op=pr(st.O);
    /* trunk and hips (flesh) */
    if(FRONT){var TL=P.trunkLen||260,tp=[[64,-6],[66,30],[56,72],[50,120],[56,180],[60,TL],[-60,TL],[-56,180],[-50,120],[-56,72],[-66,30],[-64,-6],[-42,-28],[0,-22],[42,-28]].map(function(q){return [Op[0]+q[0],Op[1]-q[1]];});
      setD(trunkF,closedSpline(tp));line(hipsF,[Op[0]-38,Op[1]+2],[Op[0]+38,Op[1]+2]);}
    else{line(hipsF,[Op[0]-42,Op[1]-10],[Op[0]+42,Op[1]-10]);}
    /* pelvis */
    pelParts.forEach(function(pp,i){var d=pelPath(pp.pts.map(function(q){return FRONT?[Op[0]+q[0],Op[1]-q[1]]:[Op[0]+q[0],Op[1]+q[1]];}));pelEls[i][0].setAttribute('d',d);pelEls[i][1].setAttribute('d',d);});
    if(holes)holes.forEach(function(h,i){var sg=i?-1:1;h.setAttribute('cx',(Op[0]+21*sg).toFixed(1));h.setAttribute('cy',(Op[1]+12).toFixed(1));});
    if(inlet)inlet.setAttribute('d',closedSpline(INLET_ABOVE.concat(INLET_ABOVE.slice(1,-1).reverse().map(function(q){return [-q[0],q[1]];})).map(function(q){return [Op[0]+q[0],Op[1]+q[1]];})));
    if(cups)cups.forEach(function(c,i){var hc=i?prR(st.H):pr(st.H),sg=i?-1:1,a0=rad(-150),a1=rad(-20),r=12;
      var p0=[hc[0]+sg*r*Math.cos(a0),hc[1]+r*Math.sin(a0)],p1=[hc[0]+sg*r*Math.cos(a1),hc[1]+r*Math.sin(a1)];
      c.setAttribute('d','M'+f1(p0)+'A'+r+' '+r+' 0 0 '+(sg>0?1:0)+' '+f1(p1));});
    /* legs */
    drawLeg(g,false,vi);drawLeg(g,true,vi);
    /* props */
    if(floor){floor.setAttribute('d','M-20,'+floorY.toFixed(1)+'L420,'+floorY.toFixed(1));var tk='';for(var x=-20;x<440;x+=40)tk+='M'+x+','+floorY.toFixed(1)+'l-9,11';ticks.setAttribute('d',tk);}
    if(seat){var on=!!P.seat;seat.style.display=on?'':'none';
      if(on){seat.setAttribute('d','M'+[[Op[0]-96,Op[1]-30],[Op[0]+96,Op[1]-30],[Op[0]+96,Op[1]+96],[Op[0]-96,Op[1]+96]].map(f1).join('L')+'Z');
}}
    if(pads){[0,1].forEach(function(i){var pp=pads[i],on=!!P.pads;pp[0].style.display=on?'':'none';pp[1].style.display=on?'':'none';if(!on)return;
      var side=P.pads==='inside'?-1:1,q=i?prR:pr,a=q(g.T(LT-16,side*30,0)),b=q(g.T(LT+6,side*30,0));line(pp,a,b);});}
    /* muscles */
    var JW={H:pr(st.H),K:pr(st.K)};
    listed.forEach(function(id){var D=DEF[id],r,L3;
      if(D.kind==='f'){var O3=D.O(g),I3=D.I(g),Op2=O3.map(pr),Ip2=I3.map(pr);L3=fanLen3(O3,I3);
        var r0=U.fan(Op2,Ip2,{n:D.n,b0:D.b0});r=U.fan(Op2,Ip2,{n:D.n,b0:D.b0,rest:{L:r0.L*REST3[id]/L3,A:r0.A*REST3[id]/L3}});}
      else if(D.kind==='m'){D.parts.forEach(function(q,i){r=rib(q,q.P(g),REST3[id][i]);if(mus[id])mus[id][i].set(r,out.act[id]);});}
      else r=rib(D,D.P(g),REST3[id]);
      if(mus[id]&&D.kind!=='m')mus[id].set(r,out.act[id]);
      (rings[id]||[]).forEach(function(x){x.ring.at(r.pts,JW[x.j]);});});
    /* labels */
    var anchors={crest:pr(g.P(PV.crest)),asis:pr(g.P(PV.asis)),sacrum:pr(g.P(PV.sacrum)),pubis:pr(g.P(PV.pubis)),sitting:pr(g.P(PV.sitting)),
      trochanter:pr(g.T(FEM.gt[0],FEM.gt[1],FEM.gt[2])),femur:pr(g.T(80,10,0)),kneecap:pr(g.Pc),knee:pr(st.K),shin:pr(g.S(70,0,0)),ankle:pr(st.A)};
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');
      lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));
      var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    /* readouts: true three-dimensional angles */
    var an=angles(st);
    out.read.hip=Math.round(an.hip)+'° bent';out.read.knee=Math.round(an.knee)+'° bent';out.read.out=Math.round(an.out)+'° out';
    var sp=FRONT?an.out:st.spread;out.read.spread=Math.round(sp)+'° each side';out.read.between=Math.round(2*sp)+'° apart';
    return out;
  }
  return {update:update,viewBox:fr.join(' ')};
}
U.rigs['hip-front']=function(svg,A,opt){return hipRig('front',svg,A,opt);};
U.rigs['hip-above']=function(svg,A,opt){return hipRig('above',svg,A,opt);};
})();
