/* Rig: the right shoulder girdle and arm seen from above, looking straight down from above the head.
   The person faces the top of the page: pushing moves the hand up the page; the back is towards the bottom.
   The person's right side is drawn on the right of the picture, from the midline outwards; the left side is a
   pale outline (rib cage, collarbone, shoulder blade, head of the upper arm bone) without muscles.

   SCALE: 3.8 px to the centimetre.  Upper arm bone (humerus) 122 px = 32 cm; elbow to wrist 99 px = 26 cm; fist
   centre 114 px from the elbow; collarbone 59 px = 15.5 cm; rib cage at shoulder level 112 px wide by 60 px deep
   (29 cm by 16 cm, schematic).  Midline at x = 74, centre of the rib cage at y = 330.  View box 400 wide.

   ANGLES, degrees.  Directions on the page: 0 points right (outwards), 90 points up the page (forwards).
     armH   angle of the upper arm bone, as drawn, to the line across the shoulders: 0 = straight out to the side;
            positive = swung forwards (horizontal adduction; 90 = pointing straight forwards; more than 90 = across
            the chest); negative = behind the line of the shoulders (horizontal abduction).
     elbow  elbow bend in the plane of the page, 0 = straight; the forearm turns forwards (towards the front of the
            upper arm).  The elbow readout reports the true elbow angle, allowing for drop (below).
     drop   how far the upper arm points out of the page (degrees, 0 to 90): the drawn upper arm, and every muscle
            point along it, is shortened by cos(drop).  Positive = towards the feet (elbows below shoulder height);
            a negative value (towards the head, as at the top of an incline press) shortens it the same way.
            With drop 90 the upper arm hangs at the side and is seen end on as a disc under the point of the shoulder.
     fdrop  the same for the forearm (default 0: the forearm lies in the page).  Its drawn length is shortened
            by cos(fdrop).  Use it where the whole arm tilts, as at the top of an incline press.
     rot    rotation of the upper arm about its own axis, 0 = forearm pointing where armH + elbow puts it;
            positive = turned outwards (external rotation).  It turns the forearm and the front of the upper arm
            bone together.  Use it with drop 90 (upper arm hanging); keep it 0 otherwise.
     blade  shoulder blade round the rib cage: 0 = drawn back to the spine (retraction), 1 = fully forward round the
            chest wall (protraction).  It swings the collarbone about its joint with the breastbone (34 degrees
            behind the line across the chest at 0, 6 degrees at 1); the shoulder blade hangs from the end of the
            collarbone and turns so that its inner border stays on the rib cage, so the socket moves and turns with it.

   POSE FIELDS (variant.pose)
     tracks   {name: trackName}  Optional.  For this variant, read track trackName in place of the track called name
              (for example {"drop": "drop_incline"}).  Names: armH, elbow, drop, fdrop, rot, blade, reach.
     drop     number  Used when no drop track exists (default 0).
     ik       {x}     Optional.  Closed chain: the fist centre travels on a straight line up and down the page at x
              (view-box units), at y = 330 - reach (track "reach", px in front of the centre of the rib cage).  armH
              and the in-plane elbow bend are then solved (elbow on the outer side); the tracks armH and elbow are
              not read.  If the fist is out of reach the arm points straight at it.
     load     "handle" (a dumbbell or press handle in the fist, across the forearm), "bar" (a straight bar across
              both hands, cut by the frame) or "cable" (from the fist to pose.anchor).  Absent: fist only.
     anchor   [x, y]  With load "cable": the pulley (may lie outside the view box).
     props    ["bench"] or ["pad"]: the back pad behind the trunk, seen from above as a rectangle.
     act      {structureId: curveName}  Optional.  For this variant, the activity curve a structure follows in place
              of its "act" in data.structures.  variant.gain still scales it.
     frame    [x, y, w, h]  Read from the FIRST variant only: the view box (default [0, 0, 400, 440]).  Keep w 400 and
              h at most 440.

   TRACKS (data.tracks), keyframes [[percent, value], ...]: armH, elbow, drop, fdrop, rot, blade, reach (as above).
     Missing tracks default to: armH 0, elbow 0, drop pose.drop or 0, fdrop 0, rot 0, blade 0.4, reach 200.
   ACTIVITY CURVES (data.activity): any names; each structure's "act" names its curve (0 to 1).

   READOUT KEYS the rig fills: armH ("40° forward", "out to the side", "15° back"), elbow ("90° bent", the true
     angle allowing for drop and fdrop), blade ("drawn back", "midway", "forward"), rot ("25° turned out"), lever (with load
     "cable": the perpendicular distance from the shoulder joint to the cable, in cm, worked out from the drawing).
     The player knows "elbow" only: give readoutLabels for the others.

   STRUCTURE IDS and colours (one colour table for this rig, the torso from the front and the torso from behind):
     pec_sternal    pectoralis major, sternocostal part: breastbone and rib cartilages, round the front of the rib
                    cage and in front of the shoulder joint, to the front of the humerus below its head    red    ring: shoulder
     pec_clav       pectoralis major, clavicular part: inner half of the collarbone to the same line, a little
                    further down; drawn over pec_sternal                                                 amber  ring: shoulder
     deltoid_ant    deltoid, front part: outer third of the collarbone, in front of the joint, to the deltoid
                    tuberosity halfway down the outside of the humerus                                    blue   ring: shoulder
     deltoid_mid    deltoid, middle part: point of the shoulder (acromion), over the top of the joint, same
                    tuberosity                                                                           violet ring: shoulder
     deltoid_post   deltoid, rear part: spine of the shoulder blade, behind the joint, same tuberosity    teal (only without serratus_ant)  ring: shoulder
     triceps        triceps, three heads as one: below the socket (long head), behind the humerus, round the
                    point of the elbow (olecranon)                                                        green  rings: shoulder, elbow
     serratus_ant   serratus anterior: side of the rib cage, backwards round the chest wall between the ribs and
                    the shoulder blade, to the inner border of the shoulder blade                        teal   ring: between blade and chest wall
     trapezius_mid  middle trapezius with the rhomboids beneath: spine to the inner border and spine of the
                    shoulder blade                                                                       amber (only without pec_clav)  no ring
     infraspinatus  infraspinatus with teres minor: back of the shoulder blade, behind the joint, to the back of
                    the head of the humerus                                                              red (only without pec_sternal)  ring: shoulder
     biceps         biceps, both heads as one: shoulder blade above and in front of the socket, in front of the
                    humerus, to the forearm just past the elbow                                          violet (only without deltoid_mid)  rings: shoulder, elbow
     The colour drawn is the one given in data.structures.  Ids the rig does not know are ignored (their activity
     is still reported to the key).  drawOrder (deepest first) is honoured; serratus_ant is always drawn beneath the
     shoulder blade.

   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?: {variantId: {dx, dy, align}}}):
     sternum, spine, ribs (side of the rib cage), clavicle (middle of the collarbone), scapula (middle of the shoulder
     blade), acromion, head (head of the humerus), humerus (middle of the shaft), elbow, forearm, fist.
   The words "Front" and "Back" are drawn by the rig at the top and bottom left of the frame (not in thumbnails). */
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mixP=U.mixP,f1=U.f1,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,closedSpline=U.closedSpline;
var MX=74,CY=330,RA=53,RB=28,LH=122,LF=99,FC=114,LC=59,SC=[MX+10,CY-RB+5],PX=3.8;
var BO='#98958e',BFc='#e6e4df',FO='#d2cfc8',FFc='#f6f5f2',DK='#3c4045',MD='#62676d',PO='#d6d3cc',PF='#eeece8';
function vec(a){a=rad(a);return [Math.cos(a),-Math.sin(a)];}
function pang(v){return deg(Math.atan2(-v[1],v[0]));}
function add(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1]];}
function len(v){return Math.hypot(v[0],v[1]);}
function unit(v){var l=len(v)||1;return [v[0]/l,v[1]/l];}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
/* point on the rib cage outline: th 0 = front midline, 90 = side, 180 = back midline; off = px outwards */
function rib(th,off){var a=rad(th);return [MX+(RA+off)*Math.sin(a),CY-(RB+off)*Math.cos(a)];}
function ribTh(p){return deg(Math.atan2((p[0]-MX)/RA,-(p[1]-CY)/RB));}
/* push a point out of an ellipse (centre c, semi-axes ra, rb), radially in the ellipse's own scaling */
function outE(p,c,ra,rb){var x=(p[0]-c[0])/ra,y=(p[1]-c[1])/rb,r=Math.hypot(x,y);
  if(r>=1||r<1e-6)return p;var q=[c[0]+x/r*ra,c[1]+y/r*rb];
  /* near the centre the outward direction is undefined: fade the push out there so the line never flips sides */
  return mixP(p,q,sm(r/0.35));}
/* densify a polyline (keeping its points) and push the inner points out of the obstacles */
/* a ring's place: the point of the centre line nearest the joint, softened (a weighted mean of the nearest points)
   so that it slides rather than jumps when the line passes the joint twice */
function softNear(pts,J){var i,d,m=1e12,D=[];for(i=0;i<pts.length;i++){d=Math.hypot(pts[i][0]-J[0],pts[i][1]-J[1]);D.push(d);if(d<m)m=d;}
  var x=0,y=0,w=0,k;for(i=0;i<pts.length;i++){k=Math.exp(-(D[i]-m)/3);x+=pts[i][0]*k;y+=pts[i][1]*k;w+=k;}return [x/w,y/w];}
function wrap(P,obs,per){per=per||3;obs=obs.filter(function(o){return o[1]>1&&o[2]>1;});var out=[P[0]],i,j;
  for(i=1;i<P.length;i++){for(j=1;j<=per;j++){var q=mixP(P[i-1],P[i],j/per);if(!(i===P.length-1&&j===per)){obs.forEach(function(o){q=outE(q,o[0],o[1],o[2]);});}out.push(q);}}
  return out;}

function shoulderAbove(svg,A,opt){
  opt=opt||{};
  var T={},act={},k;for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  var poses=A.variants.map(function(v){return v.pose||{};}),fr=poses[0].frame||[0,0,400,440];
  var needPad=poses.some(function(p){return (p.props||[]).some(function(n){return n==='bench'||n==='pad';});});
  var needCable=poses.some(function(p){return p.load==='cable';}),needBar=poses.some(function(p){return p.load==='bar';}),needHandle=poses.some(function(p){return p.load==='handle';});

  /* ---------- the chain ---------- */
  function tr(P,name,t,def){var n=(P.tracks&&P.tracks[name])||name;return T[n]?T[n](t):def;}
  function girdle(b){
    var psi=34-28*b,AC=add(SC,[Math.cos(rad(psi)),Math.sin(rad(psi))],LC);
    /* shoulder blade hangs from the end of the collarbone (local point AC_L) and turns so that its inner border
       (local point M_L) lies on the rib cage, 3 px out: solve the turn by bisection (continuous in b) */
    function frame(be){var r=rad(be),d=[Math.cos(r),-Math.sin(r)],nb=[Math.sin(r),Math.cos(r)];return {d:d,nb:nb};}
    function Mof(be){var F=frame(be);return [AC[0]+F.d[0]*(-54+5)+F.nb[0]*(0-4),AC[1]+F.d[1]*(-54+5)+F.nb[1]*(0-4)];}
    function f(be){var M=Mof(be),x=(M[0]-MX)/(RA+3),y=(M[1]-CY)/(RB+3);return x*x+y*y-1;}
    var lo=0,hi=88,i;for(i=0;i<40;i++){var m=(lo+hi)/2;if(f(m)<0)lo=m;else hi=m;}
    var be=(lo+hi)/2,F=frame(be),H=[AC[0]+F.d[0]*5-F.nb[0]*4,AC[1]+F.d[1]*5-F.nb[1]*4];
    return {psi:psi,AC:AC,be:be,d:F.d,nb:F.nb,H:H,M:Mof(be)};
  }
  function solve(t,v){
    var P=v.pose||{},o={};
    o.blade=clamp(tr(P,'blade',t,0.4),0,1);var G=girdle(o.blade);for(var kk in G)o[kk]=G[kk];
    o.drop=tr(P,'drop',t,P.drop||0);o.c=Math.max(0,Math.cos(rad(clamp(o.drop,-90,90))));o.rot=tr(P,'rot',t,0);
    o.fdrop=tr(P,'fdrop',t,0);o.cf=Math.max(0.05,Math.cos(rad(clamp(o.fdrop,-85,85))));
    var l1=LH*o.c,l2=FC*o.cf;
    if(P.ik){
      var Fp=[P.ik.x,CY-tr(P,'reach',t,200)],dv=sub(Fp,o.H),D=len(dv),th=pang(dv);
      D=clamp(D,Math.abs(l1-l2)+0.01,l1+l2-0.01);
      var ca=(l1*l1+D*D-l2*l2)/(2*Math.max(l1,1e-6)*D),al=l1<1e-3?0:deg(Math.acos(clamp(ca,-1,1)));
      o.A=th-al;var E=add(o.H,vec(o.A),l1),Fq=add(o.H,vec(th),D);o.el=pang(sub(Fq,E))-o.A;
      while(o.el>180)o.el-=360;while(o.el<-180)o.el+=360;
    }else{o.A=tr(P,'armH',t,0);o.el=tr(P,'elbow',t,0);}
    o.u=vec(o.A);o.na=vec(o.A+90-o.rot);o.f=vec(o.A+o.el-o.rot);o.fa=vec(o.A+o.el-o.rot+90);
    o.E=add(o.H,o.u,l1);o.W=add(o.E,o.f,LF*o.cf);o.FC=add(o.E,o.f,l2);
    /* true elbow angle: the upper arm leaves the page by drop, the forearm stays in it */
    var dot=o.c*o.cf*(o.u[0]*o.f[0]+o.u[1]*o.f[1])+Math.sin(rad(o.drop))*Math.sin(rad(o.fdrop));o.elTrue=deg(Math.acos(clamp(dot,-1,1)));
    return o;
  }
  /* point helpers: along the humerus (a px down the bone as if unshortened, o px towards its front),
     along the forearm, and in the shoulder blade's own frame (p towards the socket, q backwards) */
  function frames(o){
    var g={o:o};
    g.Hm=function(a,q){return [o.H[0]+o.u[0]*a*o.c+o.na[0]*q,o.H[1]+o.u[1]*a*o.c+o.na[1]*q];};
    g.Fm=function(a,q){return [o.E[0]+o.f[0]*a*o.cf+o.fa[0]*q,o.E[1]+o.f[1]*a*o.cf+o.fa[1]*q];};
    g.Sc=function(p,q){return [o.H[0]+o.d[0]*p+o.nb[0]*q,o.H[1]+o.d[1]*p+o.nb[1]*q];};
    g.Cl=function(w,q){var dc=unit(sub(o.AC,SC)),an=[dc[1],-dc[0]];return [SC[0]+(o.AC[0]-SC[0])*w+an[0]*q,SC[1]+(o.AC[1]-SC[1])*w+an[1]*q];};
    var h=rad(o.el/2);g.ole=add(o.E,unit([-o.na[0]*Math.cos(h)+o.u[0]*Math.sin(h),-o.na[1]*Math.cos(h)+o.u[1]*Math.sin(h)]),7);
    return g;
  }
  var RIBS=function(off){return [[MX,CY],RA+off,RB+off];};
  /* the deltoids' circle shrinks as the upper arm leaves the page: seen from above, a hanging arm's deltoid covers the head */
  function HEAD(o,r){return [o.H,r,r];}

  /* ---------- muscles: centre lines from origin to insertion ---------- */
  var DEF={
    serratus_ant:{P:function(g){var o=g.o,tM=ribTh(o.M),pts=[],i;for(i=0;i<=5;i++)pts.push(rib(66+(tM-6-66)*i/5,2.5));pts.push(add(o.M,o.nb,-1.5));return pts;},
      obs:function(o){return [];},tp:2,td:4,wt:2.2,wb:4.6,J:['B']},
    trapezius_mid:{P:function(g){var o=g.o;return [[MX,CY+RB+9],[MX+8,CY+RB+10],add(g.Sc(-54,0),o.nb,7),g.Sc(-34,9),g.Sc(-16,10)];},
      obs:function(o){return [RIBS(8)];},tp:3,td:4,wt:3,wb:6,J:[]},
    infraspinatus:{P:function(g){return [g.Sc(-42,4),g.Sc(-24,7),g.Sc(-6,11),g.Hm(2,-11),g.Hm(6,-9)];},
      obs:function(o){return [HEAD(o,12)];},tp:3,td:6,wt:2.6,wb:6.5,J:['S']},
    triceps:{P:function(g){return [g.Sc(-11,4),g.Hm(14,-15),g.Hm(50,-15),g.Hm(92,-13),g.Hm(LH-14,-10),g.ole];},
      obs:function(o){return [HEAD(o,13)];},tp:8,td:22,wt:2.6,wb:9,J:['S','E']},
    biceps:{P:function(g){return [g.Sc(-8,-6),g.Hm(4,12),g.Hm(42,12),g.Hm(LH-26,10),g.Fm(16,4)];},
      obs:function(o){return [HEAD(o,13)];},tp:22,td:18,wt:2.2,wb:7,J:['S','E']},
    pec_sternal:{P:function(g){return [[MX+9,CY-RB-4],rib(40,7),g.Hm(26,6)];},
      obs:function(o){return [RIBS(7),HEAD(o,15)];},tp:2,td:12,wt:3,wb:11,J:['S']},
    pec_clav:{P:function(g){return [g.Cl(0.32,4),g.Hm(36,8)];},
      obs:function(o){return [RIBS(11),HEAD(o,16)];},tp:2,td:12,wt:2.6,wb:7.5,J:['S']},
    deltoid_post:{P:function(g){return [g.Sc(-28,9),g.Sc(-6,13),g.Hm(4,-14),g.Hm(30,-8),g.Hm(55,-1.5)];},
      obs:function(o){return [HEAD(o,14*Math.min(1,2*o.c))];},tp:3,td:6,wt:2.4,wb:6.5,J:['S']},
    deltoid_mid:{P:function(g){return [g.Sc(8,7),g.Hm(12,1),g.Hm(55,0)];},
      obs:function(o){return [];},tp:3,td:6,wt:2.4,wb:6.5,J:['S']},
    deltoid_ant:{P:function(g){return [g.Cl(0.8,3),g.Hm(4,14),g.Hm(30,8),g.Hm(55,1.5)];},
      obs:function(o){return [HEAD(o,14*Math.min(1,2*o.c))];},tp:3,td:6,wt:2.4,wb:6.5,J:['S']}
  };
  var DEFAULT_ORDER=['serratus_ant','trapezius_mid','infraspinatus','triceps','biceps','pec_sternal','pec_clav','deltoid_post','deltoid_mid','deltoid_ant'];
  var order=(A.drawOrder||DEFAULT_ORDER.filter(function(id){return byId[id];})).filter(function(id){return DEF[id]&&byId[id]&&id!=='serratus_ant';});
  var hasSerr=!!(byId.serratus_ant);

  /* ---------- layers ---------- */
  var gProp=s('g',{},svg),gFO=s('g',{stroke:FO,fill:'none','stroke-linecap':'round'},svg),gFF=s('g',{stroke:FFc,fill:'none','stroke-linecap':'round'},svg),
      gHead=s('g',{},svg),gRib=s('g',{},svg),gLeft=s('g',{transform:'matrix(-1,0,0,1,'+(2*MX)+',0)'},svg),gDeep=s('g',{},svg),
      gBO=s('g',{stroke:BO,fill:BO,'stroke-linecap':'round'},svg),gBF=s('g',{stroke:BFc,fill:BFc,'stroke-linecap':'round'},svg),
      gMus=s('g',{},svg),gX=s('g',{},svg),gLoad=s('g',{},svg),gHand=s('g',{},svg),gLab=s('g',{},svg);
  var pad=needPad?s('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'},gProp):null;
  /* trunk flesh (both sides), arm flesh */
  var trunkO=s('path',{fill:FO,stroke:FO,'stroke-width':2.6,'stroke-linejoin':'round'},gFO),trunkF=s('path',{fill:FFc,stroke:'none'},gFF);
  function fl(w){return [s('path',{'stroke-width':w+2.6},gFO),s('path',{'stroke-width':w},gFF)];}
  var fUp=fl(40),fFo=fl(29);
  /* head: a pale oval over the neck, beneath the bones */
  s('ellipse',{cx:MX,cy:CY-2,rx:31,ry:37,fill:'#f1efeb',stroke:'#d9d6cf','stroke-width':1.2,'stroke-dasharray':'4 3'},gHead);
  /* rib cage outline at shoulder level, breastbone, spine */
  s('ellipse',{cx:MX,cy:CY,rx:RA,ry:RB,fill:'none',stroke:BO,'stroke-width':6.4},gRib);
  s('ellipse',{cx:MX,cy:CY,rx:RA,ry:RB,fill:'none',stroke:BFc,'stroke-width':4},gRib);
  s('rect',{x:MX-11,y:CY-RB-5,width:22,height:9,rx:3.5,fill:BFc,stroke:BO,'stroke-width':1.3},gRib);
  s('ellipse',{cx:MX,cy:CY+RB-13,rx:9,ry:7,fill:BFc,stroke:BO,'stroke-width':1.3},gRib);
  s('path',{d:'M'+MX+','+(CY+RB-6)+'L'+MX+','+(CY+RB+9),stroke:BO,'stroke-width':5.6,'stroke-linecap':'round'},gRib);
  s('path',{d:'M'+MX+','+(CY+RB-6)+'L'+MX+','+(CY+RB+9),stroke:BFc,'stroke-width':3.4,'stroke-linecap':'round'},gRib);
  s('path',{d:'M'+(MX-13)+','+(CY+RB-4)+'L'+(MX+13)+','+(CY+RB-4),stroke:BO,'stroke-width':4.6,'stroke-linecap':'round'},gRib);
  s('path',{d:'M'+(MX-13)+','+(CY+RB-4)+'L'+(MX+13)+','+(CY+RB-4),stroke:BFc,'stroke-width':2.6,'stroke-linecap':'round'},gRib);
  /* shoulder blade in its own frame (p towards the socket, q backwards; head of the humerus at the origin) */
  var BLADE='M-55,-1.6L-20,-3L-12,-6.5L-8,-7L-8.5,7L-12,6.5L-20,3L-55,1.6Z',SPINE='M-50,1L-30,5.5L-14,8L-6,10L4,11.5L9,9L8,5L2,6L-10,5L-30,3Z',CORA='M-14,-4C-14,-10-11,-14-5,-17';
  function blade(parentO,parentF,cO,cF){var gO=s('g',{},parentO),gF=s('g',{},parentF);
    s('path',{d:BLADE,fill:cO,stroke:cO,'stroke-width':2.4,'stroke-linejoin':'round'},gO);s('path',{d:SPINE,fill:cO,stroke:cO,'stroke-width':2.4,'stroke-linejoin':'round'},gO);s('path',{d:CORA,fill:'none',stroke:cO,'stroke-width':6.4},gO);
    s('path',{d:BLADE,fill:cF,stroke:'none'},gF);s('path',{d:SPINE,fill:cF,stroke:'none'},gF);s('path',{d:CORA,fill:'none',stroke:cF,'stroke-width':4},gF);
    return [gO,gF];}
  function clav(parentO,parentF,cO,cF){return [s('path',{fill:'none',stroke:cO,'stroke-width':9,'stroke-linecap':'round'},parentO),s('path',{fill:'none',stroke:cF,'stroke-width':6.6,'stroke-linecap':'round'},parentF)];}
  /* left side, pale, mirrored about the midline */
  var gLO=s('g',{},gLeft),gLF=s('g',{},gLeft),lBlade=blade(gLO,gLF,PO,PF),lClav=clav(gLO,gLF,PO,PF);
  var lHead=[s('circle',{r:10.7,fill:PO},gLO),s('circle',{r:9.5,fill:PF},gLF)];
  /* serratus anterior: beneath the shoulder blade */
  var mus={},rings={};
  if(hasSerr)mus.serratus_ant=musclePair(gDeep,byId.serratus_ant.colour);
  /* right bones */
  var rBlade=blade(gBO,gBF,BO,BFc),rClav=clav(gBO,gBF,BO,BFc);
  function bone(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},gBO),s('path',{'stroke-width':w,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r+1.2,stroke:'none'},gBO),s('circle',{r:r,stroke:'none'},gBF)];}
  var bHum=bone(10),kHead=knob(9.5),kCond=knob(7.5),bFore=bone(8.5),kOle=knob(4.6),kWr=knob(5);
  /* acromion, drawn over the head of the humerus */
  var ACRO='M-6,10L4,11.5L9,9L8,5L2,6Z',acO=s('path',{d:ACRO,fill:BO,stroke:BO,'stroke-width':2.4,'stroke-linejoin':'round'},gBO),acF=s('path',{d:ACRO,fill:BFc,stroke:'none'},gBF);
  order.forEach(function(id){mus[id]=musclePair(gMus,byId[id].colour);});
  if(!opt.thumb){(hasSerr?['serratus_ant']:[]).concat(order).forEach(function(id){rings[id]=DEF[id].J.map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});}
  /* load */
  var cable=needCable?s('path',{stroke:'#55595e','stroke-width':1.6,fill:'none'},gLoad):null;
  var bar=needBar?[s('path',{stroke:DK,'stroke-width':6.4,fill:'none','stroke-linecap':'round'},gLoad),s('path',{stroke:'#80858b','stroke-width':4,fill:'none','stroke-linecap':'round'},gLoad)]:null;
  var dbB=needHandle?s('path',{stroke:DK,'stroke-width':4,fill:'none'},gHand):null,dbH=needHandle?s('path',{stroke:MD,'stroke-width':13,fill:'none'},gHand):null;
  var fist=s('circle',{r:13,fill:FFc,stroke:'#c9c6bf','stroke-width':1.4},gHand),thumb=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.2,'stroke-linecap':'round'},gHand);
  var cHand=needCable?s('circle',{r:3,fill:DK},gHand):null;
  /* labels; Front and Back */
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});
  if(!opt.thumb){var gFix=s('g',{fill:'#55595e','font-size':11,'font-weight':600},svg),x0=fr[0]+6,yT=CY-RB-12,yB=Math.min(fr[1]+fr[3]-6,CY+RB+70);
    var tF=s('text',{x:x0+11,y:yT},gFix);tF.textContent='Front';var tB=s('text',{x:x0+11,y:yB},gFix);tB.textContent='Back';
    s('path',{d:'M'+(x0+4)+','+(yT+2)+'L'+(x0+4)+','+(yT-10)+'M'+x0+','+(yT-6)+'L'+(x0+4)+','+(yT-10)+'L'+(x0+8)+','+(yT-6),stroke:'#55595e','stroke-width':1.3,fill:'none'},gFix);
    s('path',{d:'M'+(x0+4)+','+(yB-12)+'L'+(x0+4)+','+yB+'M'+x0+','+(yB-4)+'L'+(x0+4)+','+yB+'L'+(x0+8)+','+(yB-4),stroke:'#55595e','stroke-width':1.3,fill:'none'},gFix);}

  /* resting lengths: arm out to the side, elbow nearly straight, shoulder blade midway */
  function restState(){var o={blade:0.4};var G=girdle(0.4);for(var kk in G)o[kk]=G[kk];o.drop=0;o.c=1;o.fdrop=0;o.cf=1;o.rot=0;o.A=0;o.el=10;
    o.u=vec(0);o.na=vec(90);o.f=vec(10);o.fa=vec(100);o.E=add(o.H,o.u,LH);o.W=add(o.E,o.f,LF);o.FC=add(o.E,o.f,FC);return o;}
  var g0=frames(restState()),REST={};
  Object.keys(DEF).forEach(function(id){var D=DEF[id],r=ribbon(wrap(D.P(g0),D.obs(g0.o)),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb});REST[id]={Lb:r.Lb,L:r.L};});

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr.forEach(function(e){e.setAttribute('cx',p[0].toFixed(1));e.setAttribute('cy',p[1].toFixed(1));});}
  function show(e,on){if(e)e.style.display=on?'':'none';}
  function clavD(o){var dc=unit(sub(o.AC,SC)),an=[dc[1],-dc[0]],L=len(sub(o.AC,SC));
    return 'M'+f1(SC)+'C'+f1(add(add(SC,dc,L*0.33),an,5))+' '+f1(add(add(SC,dc,L*0.7),an,-3))+' '+f1(o.AC);}

  function update(t,vi){
    vi=vi||0;var v=A.variants[vi],P=v.pose||{},o=solve(t,v),g=frames(o),H=o.H,E=o.E;
    /* trunk flesh: both sides, through the shoulders */
    var Hl=[2*MX-H[0],H[1]],Ml=[2*MX-o.M[0],o.M[1]];
    var R=[[MX,CY-RB-12],[MX+30,CY-RB-9],add(H,[-14,-17],1),add(H,[10,-17],1),add(H,[22,0],1),add(H,[8,19],1),add(o.M,o.nb,13),[MX+16,CY+RB+14],[MX,CY+RB+14]];
    var Lp=R.slice(1,-1).reverse().map(function(p){return [2*MX-p[0],p[1]];});
    var td=closedSpline(R.concat(Lp));trunkO.setAttribute('d',td);trunkF.setAttribute('d',td);
    line(fUp,H,add(E,o.u,-2*o.c));line(fFo,g.Fm(8,0),g.Fm(LF-8,0));
    /* girdle */
    var bm='matrix('+[o.d[0],o.d[1],o.nb[0],o.nb[1],H[0],H[1]].map(function(x){return x.toFixed(4);}).join(',')+')';
    rBlade[0].setAttribute('transform',bm);rBlade[1].setAttribute('transform',bm);acO.setAttribute('transform',bm);acF.setAttribute('transform',bm);
    lBlade[0].setAttribute('transform',bm);lBlade[1].setAttribute('transform',bm);
    var cd=clavD(o);rClav[0].setAttribute('d',cd);rClav[1].setAttribute('d',cd);lClav[0].setAttribute('d',cd);lClav[1].setAttribute('d',cd);
    at(lHead,H);
    /* arm bones */
    line(bHum,add(H,o.u,6*o.c),add(E,o.u,-4*o.c));at(kHead,H);at(kCond,E);
    line(bFore,g.Fm(3,0),g.Fm(LF-3,0));at(kOle,g.ole);at(kWr,o.W);
    /* muscles */
    var out={act:{},read:{}},gain=v.gain||{},pact=P.act||{};
    A.structures.forEach(function(x){var cn=pact[x.id]||x.act,a0=act[cn]?act[cn](t):0;out.act[x.id]=clamp(a0*(gain[x.id]==null?1:gain[x.id]),0,1);});
    var JW={S:H,E:E,B:g.Sc(-32,0)};
    (hasSerr?['serratus_ant']:[]).concat(order).forEach(function(id){var D=DEF[id],r=ribbon(wrap(D.P(g),D.obs(o)),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,Lb0:REST[id].Lb});
      mus[id].set(r,out.act[id]);(rings[id]||[]).forEach(function(x){x.ring.put(softNear(r.pts,JW[x.j]));});});
    /* props and load */
    if(pad){var on=(P.props||[]).some(function(n){return n==='bench'||n==='pad';});show(pad,on);
      if(on)pad.setAttribute('d','M'+[[MX-60,CY+RB+15],[MX+58,CY+RB+15],[MX+58,CY+RB+37],[MX-60,CY+RB+37]].map(f1).join('L')+'Z');}
    var F=o.FC;fist.setAttribute('cx',F[0].toFixed(1));fist.setAttribute('cy',F[1].toFixed(1));
    thumb.setAttribute('d','M'+f1(add(add(F,o.f,-10),o.fa,9))+'L'+f1(add(add(F,o.f,2),o.fa,11)));
    if(cable){var cOn=P.load==='cable';show(cable,cOn);show(cHand,cOn);if(cOn){cable.setAttribute('d','M'+f1(F)+'L'+P.anchor[0]+','+P.anchor[1]);cHand.setAttribute('cx',F[0].toFixed(1));cHand.setAttribute('cy',F[1].toFixed(1));}}
    if(bar){var bOn=P.load==='bar';show(bar[0],bOn);show(bar[1],bOn);if(bOn){var bd='M'+(fr[0]-20)+','+F[1].toFixed(1)+'L'+(F[0]+46).toFixed(1)+','+F[1].toFixed(1);bar[0].setAttribute('d',bd);bar[1].setAttribute('d',bd);}}
    if(dbB){var hOn=P.load==='handle';show(dbB,hOn);show(dbH,hOn);if(hOn){var e1=add(F,o.fa,-30),e2=add(F,o.fa,30);dbB.setAttribute('d','M'+f1(e1)+'L'+f1(e2));
      dbH.setAttribute('d','M'+f1(add(e1,o.f,-17))+'L'+f1(add(e1,o.f,17))+'M'+f1(add(e2,o.f,-17))+'L'+f1(add(e2,o.f,17)));}}
    /* labels */
    var anchors={sternum:[MX,CY-RB-1],spine:[MX,CY+RB+7],ribs:rib(96,0),clavicle:g.Cl(0.5,0),scapula:g.Sc(-34,0),acromion:g.Sc(4,10),head:H,humerus:g.Hm(70,0),elbow:E,forearm:g.Fm(55,0),fist:F};
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');
      lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));
      var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    /* readouts */
    var Ar=Math.round(o.A);
    out.read.armH=Ar===0?'out to the side':Ar>0?Ar+'° forward':(-Ar)+'° back';
    out.read.elbow=Math.round(o.elTrue)+'° bent';
    out.read.blade=o.blade<0.34?'drawn back':o.blade<0.67?'midway':'forward';
    var rr=Math.round(o.rot);out.read.rot=rr===0?'forearm forwards':rr>0?rr+'° turned out':(-rr)+'° turned in';
    if(P.load==='cable'&&P.anchor){var cv=unit(sub(P.anchor,F)),hv=sub(H,F);out.read.lever=Math.round(Math.abs(hv[0]*cv[1]-hv[1]*cv[0])/PX)+' cm';}
    else out.read.lever='none';
    return out;
  }
  return {update:update,viewBox:fr.join(' ')};
}
U.rigs['shoulder-above']=shoulderAbove;
})();
