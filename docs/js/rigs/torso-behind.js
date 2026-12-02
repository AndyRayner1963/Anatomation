/* Rig: the back of the trunk and the right shoulder, seen from behind.  The viewer stands behind the person, so the
   person's right arm is on the viewer's right.  Back of the head and neck, the spine down the midline (spinous
   processes from the base of the neck to the fifth lumbar vertebra, and the top of the sacrum), the back of the rib
   cage, the right shoulder blade lying on the ribs (nearest the viewer), the acromion, the collarbone hinted pale
   beyond it, the upper arm bone, forearm and fist, and the top of the pelvis with the crest of the hip bone.  The
   person's left side is drawn pale (ribs, shoulder blade, hip crest), without muscles or arm, and is mostly cut by
   the frame.  It is the counterpart of torso-front: the same geometry in centimetres, mirrored, and the same rule
   for the shoulder blade.

   SCALE: geometry is in centimetres and mapped to the view box by pose.scale (px to the centimetre) from the point
   on the midline level with the top of the breastbone (the sternal notch of torso-front) at pose.origin.  Default
   3.0 px to the centimetre with that point at [58, 205].  Upper arm bone 31 cm, head radius 2.4 cm; forearm 25 cm
   elbow to wrist; fist centre 3.8 cm beyond the wrist (28.8 cm from the elbow), radius 3.4 cm.  Spinous processes
   about 3 cm apart (seventh neck vertebra 3 cm above the origin, twelfth thoracic 31.8 cm below, fourth lumbar
   43.8 cm, level with the top of the hip crest); the lower corner of the shoulder blade level with the seventh
   thoracic spine.  From the hip crest (44 cm below the origin) to a fist straight overhead (about 56 cm above it)
   is about 100 cm: 300 px at 3.0.

   ANGLES (degrees) AND DISTANCES (cm)
     arm    : the upper arm's direction as drawn, in the plane of the page, measured from hanging at the side:
              0 = down, 90 = straight out to the side, 180 = straight up; more than 180 = up and in over the head.
     out    : how far the upper arm points out of the page (0 to 90 either way).  The drawn upper arm, and every
              muscle point along it, is shortened by cos(out), as drop does in shoulder-above.  Positive = forwards,
              away from the viewer (the elbows coming down in front of the body in a narrow-grip pulldown; the arm
              hanging towards the floor when the person lies face down).  Negative = backwards, towards the viewer.
              The sign changes nothing in the drawing; it is used for the true angles in the readouts.
     elbow  : elbow bend, 0 = straight.  In the page the forearm turns towards the front of the arm, which in this
              plane is the outside when the arm hangs and the top when the arm is level (as in torso-front).
     fout   : the same as out for the forearm: its drawn length is shortened by cos(fout).
     blade  : upward turn of the shoulder blade on the chest wall (upward rotation): its socket tilts up and its
              lower corner swings out.  Without a blade track the rig computes it from the TRUE elevation of the arm,
              e = the angle between the upper arm and hanging (from arm and out: cos e = cos(arm) x cos(out)):
                blade = 0.4 x soft(e - 25), soft as in torso-front (width 8 degrees); pose.rhythm [start, ratio].
              The joint between the arm bone and the socket (glenohumeral joint) takes the rest: e - blade.
              The blade turns about the same point as in torso-front, 4 cm in from the outer end of the collarbone.
     retract: the shoulder blade slid towards the spine (retraction, positive, cm) or away from it round the chest
              wall (protraction, negative).  The whole blade, the socket and the arm move with it.
     lift   : the shoulder blade raised (elevation, positive, cm) or drawn down (depression, negative).
     hand   : with pose.ik only: the height of the fist centre above the origin's level, cm.

   POSE FIELDS (variant.pose)
     scale     number  px to the centimetre (default 3.0).  FIRST variant only.
     origin    [x, y]  view-box position of the midline point level with the top of the breastbone (default
                       [58, 205]).  FIRST variant only.
     frame     [x, y, w, h]  the view box (default [0, 0, 400, 440]).  FIRST variant only.  Keep w 400, h <= 440.
     tracks    {name: trackName}  Optional: read trackName in place of the track called name, for this variant.
               Names: arm, out, elbow, fout, blade, retract, lift, hand.
     out, fout, retract, lift   numbers used when the family has no such track (default 0).
     ik        {x}  Optional.  Closed chain (a wide bar): the fist centre moves straight up and down at x cm from the
                    midline, at the height given by track hand; arm and elbow are then solved in the plane (elbow
                    bent towards the front of the arm, as above) and the tracks arm and elbow are not read.  out and
                    fout should be 0.  If the fist is out of reach the arm points straight at it.
     rhythm    [start, ratio]  Optional, see blade.
     act       {structure id: curve name}  Optional: the activity curve a structure follows for this variant in
                    place of its act.  variant.gain still scales it.
     foreFront bool  The forearm and fist are in front of the body (away from the viewer): they are drawn beneath
                    the trunk, so the trunk and head hide them where they overlap, and a dashed outline shows them
                    as if seen through.  Use for the narrow-grip pulldown, where the hands come down in front of the
                    chest.  The upper arm is always drawn over the trunk.
     load      text  'bar'    a straight pulldown bar across both hands, cut by the frame, with the cable rising from
                              its middle (the midline) to the pulley above the frame;
                     'handle' a close-grip handle held in front of the body: from the fist across to the midline
                              (the other hand is its mirror), with the cable rising from the midline;
                     'dumbbell' a small dumbbell in the fist, seen end on;
                     absent   the fist alone.
               Bar, handle and cable lie in front of the body: they are drawn beneath the trunk and the arm, so the
               body hides them where they overlap, with a dashed outline where hidden.
     arrow     bool  Draw an arrow for the load's pull on the hand: up for a bar or handle (the cable pulling the
                     hand up), down for a dumbbell.  arrowLen (px, default 40), forceText (default 'pull of the
                     cable' or 'pull of the weight'), written to the right of the arrow.

   TRACKS (data.tracks): arm, out, elbow, fout, blade, retract, lift, hand as above, and any track a variant names.
     Missing tracks: arm 0, elbow 0, out/fout/retract/lift pose value or 0, blade the rule.
   READOUT KEYS the rig fills: arm (true elevation from the side, '85°'), blade ('22°'), joint (arm bone on the
     socket, '63°'), elbow (true bend allowing for out and fout: 'straight' or '90° bent'), retract ('2 cm towards
     the spine', 'neutral', '1 cm away from the spine'), lift ('1 cm up', 'neutral', '2 cm down'), out (how far the upper arm points
     out of the page, '40°').  The player has a label for elbow only: give readoutLabels for the others.

   STRUCTURE IDS (one colour table shared with shoulder-above and torso-front; draw only those the family lists)
     latissimus       blue   #4f63c6  Latissimus dorsi: fan from the spines of the lower six thoracic vertebrae, the
                                      lumbar fascia (drawn on the midline down to the sacrum) and the back of the hip
                                      crest, up and out across the lower corner of the shoulder blade, to the inner
                                      edge of the arm bone 4 to 8 cm below its head.  Its insertion is on the FRONT
                                      of the bone (floor of the bicipital groove): the tendon passes round the inner
                                      side, out of sight, so it is drawn beneath the bone and ends at its inner edge.
                                      Ring: shoulder joint.  Only in families without deltoid_ant.
     teres_major      violet #8a5fb0  Teres major: back of the shoulder blade at its lower corner to the front of the
                                      arm bone beside the latissimus (drawn beneath the bone).  Ring: shoulder joint.
                                      Only in families without biceps and deltoid_mid.
     trapezius_lower  green  #4e9a5a  Lower trapezius: fan from the spines of the fifth to twelfth thoracic vertebrae
                                      up and out to the inner end of the ridge of the shoulder blade.  Ring: there.
     trapezius_mid    amber  #d0872a  Middle trapezius with the rhomboids beneath: trapezius from the spines of the
                                      seventh neck to the third thoracic vertebrae straight out to the ridge of the
                                      shoulder blade and the acromion; rhomboids (a second, deeper fan in the same
                                      colour) from the spines of the seventh neck to the fifth thoracic vertebrae
                                      down and out to the inner border of the shoulder blade.  Rings: where each
                                      reaches the shoulder blade.
     trapezius_upper  amber  #d0872a  Upper trapezius: base of the skull and back of the neck to the outer collarbone
                                      and acromion.  Ring: there.  Only in families without trapezius_mid.
     deltoid_post     teal   #3a9a9a  Deltoid, rear part: ridge of the shoulder blade (its outer half) and the back
                                      corner of the acromion, behind the joint, to the deltoid tuberosity 11 to 14 cm
                                      down the outer side of the arm bone.  Fan.  Ring: shoulder joint.
     infraspinatus    red    #c0504d  Infraspinatus with teres minor: back of the shoulder blade below its ridge
                                      (and its outer border) to the back of the head of the arm bone (greater
                                      tubercle).  Fan.  Ring: shoulder joint.
     biceps           violet #8a5fb0  Biceps: above the socket, over the head of the arm bone, down the front of the
                                      arm to the forearm just past the elbow.  It lies in front of the bone, so it is
                                      drawn beneath the bone, pale with a dashed edge, as if seen through.  Drawn on
                                      the side of the arm towards the elbow bend.  Rings: shoulder joint, elbow.
     triceps          green  #4e9a5a  Triceps, long head: below the socket, round the underside of the head of the
                                      arm bone, down the back of the arm (on the side away from the elbow bend) to
                                      the point of the elbow.  Rings: shoulder joint, elbow.
                                      Only in families without trapezius_lower.
     Ids the rig does not know are ignored (their activity is still reported to the key).
     Layers, deepest first: props in front of the body; trunk; ribs and spine; shoulder blade; rhomboids;
     infraspinatus; latissimus, teres major and biceps (beneath the arm bone); arm bones; triceps, trapezius parts,
     rear deltoid.  The muscles over the shoulder blade are drawn a little transparent and the blade's outline is
     repeated, dashed, above them, so its movement stays visible.  drawOrder is honoured within the groups
     beneath the bone (latissimus, teres_major, biceps) and over it (triceps, trapezius parts, deltoid_post).

   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?:{variantId:{dx,dy,align}}}):
     spine (the spinous processes, mid-back), ridge (ridge of the shoulder blade), border (its inner border), corner
     (its lower corner), acromion, humerus (middle of the arm bone), elbow, fist, crest (crest of the hip bone),
     neck, ribs.
   Thumbnails (opt.thumb) draw no labels, rings, arrow or text.
*/
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mixP=U.mixP,f1=U.f1,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,closedSpline=U.closedSpline;
var LH=31,LF=25,RH=2.4,FC=LF+3.8,FR=3.4;
/* Rest positions, cm from the origin; x to the viewer's right (the person's right), y down.  Mirrors torso-front. */
var SCJ=[1.8,0.3],ACJ=[15.6,-0.9],H0=[17.6,3.9],PIV=[11.7,-0.65];
var SCAP=[[16.3,2.0,0],[13.6,1.5,0],[12.4,1.1,0],[8.4,-0.9,0],[7.3,2.4,0],[7.2,4.7,0],[7.5,9,1],[8.3,13.4,1],[9.4,16.8,1],[11.2,14,1],[13.2,10.4,1],[14.8,7.8,0],[15.5,6.4,0],[15.6,5.6,0]];
var ACRO=[[15.0,-1.5],[17.6,-1.75],[19.7,-1.1],[20.7,0.05],[20.1,0.7],[17.6,0.55],[15.3,0.25]];
/* posterior ribs: [y at the spine, outer x, drop to the outer end] */
var RIBS=[[-0.6,6.5,2.6],[2.4,9.4,3.4],[5.4,11.4,4.2],[8.4,12.8,4.8],[11.4,13.7,5.2],[14.4,14.2,5.4],[17.4,14.4,5.4],[20.4,14.3,5.2],[23.4,13.9,4.8],[26.4,13.2,4.2],[29.4,10.6,2.8],[32.0,7.2,1.8]];
var ILIUM=[[3.2,51.5],[4.4,47.2],[7.8,44.4],[12.2,43.6],[15.2,45.4],[16.4,49.2],[15.6,53.5],[11,55.5],[5.4,55.2]];
var SACRUM=[[-3.6,48.4],[3.6,48.4],[3.0,53],[1.6,58],[-1.6,58],[-3.0,53]];
function add(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1];}
function unit(v){var l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];}
function rot(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+x*co-y*si,c[1]+x*si+y*co];}
function soft(x,w){return x/w>30?x:w*Math.log(1+Math.exp(x/w));}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function mirror(p){return [-p[0],p[1]];}

function torsoBehind(svg,A,opt){
  opt=opt||{};
  var V0=(A.variants&&A.variants[0]&&A.variants[0].pose)||{},K=V0.scale||3.0,OR=V0.origin||[58,205];
  function W(p){return [OR[0]+p[0]*K,OR[1]+p[1]*K];}
  function WL(P){return P.map(W);}
  var T={},act={},k;for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  var variants=A.variants&&A.variants.length?A.variants:[{id:'-',pose:{},gain:{}}];
  var KNOWN={latissimus:1,teres_major:1,trapezius_lower:1,trapezius_mid:1,trapezius_upper:1,deltoid_post:1,infraspinatus:1,biceps:1,triceps:1};
  var listed=A.structures.map(function(x){return x.id;}).filter(function(id){return KNOWN[id];});
  function ordered(group){var o=(A.drawOrder||[]).filter(function(id){return group.indexOf(id)>=0&&listed.indexOf(id)>=0;});
    group.forEach(function(id){if(listed.indexOf(id)>=0&&o.indexOf(id)<0)o.push(id);});return o;}
  var underOrder=ordered(['biceps','teres_major','latissimus']),overOrder=ordered(['triceps','trapezius_lower','trapezius_mid','trapezius_upper','deltoid_post']);
  var has=function(id){return listed.indexOf(id)>=0;};

  /* ---------- layers, deepest first ---------- */
  var gProp=s('g',{},svg),gForeBack=s('g',{},svg),gFO=s('g',{},svg),gFF=s('g',{},svg),gBack=s('g',{},svg),gLeft=s('g',{},svg),gScap=s('g',{},svg),
      gDeepM=s('g',{opacity:0.76},svg),gRhom=s('g',{},gDeepM),gInfra=s('g',{},gDeepM),gUnder=s('g',{},gDeepM),gArmF=s('g',{},svg),
      gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gOverM=s('g',{opacity:0.74},svg),gTop=s('g',{},svg),gGhost=s('g',{},svg),gForeFront=s('g',{},svg),gX=s('g',{},svg),gOver=s('g',{},svg),gLab=s('g',{},svg);
  var FLO={fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},FLF={fill:'#f6f5f2',stroke:'none'};
  var DK='#3c4045',MD='#62676d';
  /* props in front of the body: drawn first so that the body hides them */
  var kinds={};variants.forEach(function(v){if(v.pose&&v.pose.load)kinds[v.pose.load]=1;});
  var LD={};
  if(kinds.bar||kinds.handle){LD.cable=s('path',{stroke:'#55595e','stroke-width':1.6,fill:'none'},gProp);}
  if(kinds.bar){LD.bar=[s('path',{stroke:DK,'stroke-width':2.4*K+1.4,fill:'none','stroke-linecap':'round'},gProp),s('path',{stroke:'#80858b','stroke-width':2.4*K-0.4,fill:'none','stroke-linecap':'round'},gProp)];}
  if(kinds.handle){LD.handle=[s('path',{stroke:DK,'stroke-width':2.2*K+1.4,fill:'none','stroke-linecap':'round'},gProp),s('path',{stroke:'#80858b','stroke-width':2.2*K-0.4,fill:'none','stroke-linecap':'round'},gProp)];}
  /* forearm group: moved between the slot behind the trunk and the slot over the arm, as the variant says */
  var gFore=s('g',{},gArmF);
  /* head and trunk */
  var headO=s('ellipse',{rx:7.8*K+1.3,ry:11*K+1.3,cx:OR[0],cy:OR[1]-21*K,fill:'#d2cfc8'},gFO),trunkO=s('path',FLO,gFO);
  var headF=s('ellipse',{rx:7.8*K,ry:11*K,cx:OR[0],cy:OR[1]-21*K,fill:'#f6f5f2'},gFF),trunkF=s('path',FLF,gFF);
  function fl(w,gO,gF){return [s('path',{stroke:'#d2cfc8','stroke-width':w*K+2.6,fill:'none','stroke-linecap':'round'},gO),s('path',{stroke:'#f6f5f2','stroke-width':w*K,fill:'none','stroke-linecap':'round'},gF)];}
  var fCap=fl(10.5,gFO,gFF),fUp=fl(9.4,gFO,gFF);
  var foreO=s('g',{},gFore),foreF=s('g',{},gFore),fFo=fl(7.4,foreO,foreF);
  /* back: ribs (both sides, left pale), spinous processes, sacrum, hip crests */
  var BE={fill:'none',stroke:'#98958e','stroke-linecap':'round'},BF={fill:'none',stroke:'#e6e4df','stroke-linecap':'round'};
  function ribD(r,sg){var y=r[0],xl=r[1],dr=r[2],m=function(p){return W([p[0]*sg,p[1]]);};
    return 'M'+f1(m([1.7,y]))+'C'+f1(m([xl*0.55,y-0.5]))+' '+f1(m([xl+0.6,y+dr*0.35]))+' '+f1(m([xl,y+dr]));}
  var ribR=RIBS.map(function(r){return ribD(r,1);}).join(''),ribL=RIBS.map(function(r){return ribD(r,-1);}).join('');
  s('path',Object.assign({d:ribR,'stroke-width':1.25*K+2.2},BE),gBack);s('path',Object.assign({d:ribR,'stroke-width':1.25*K},BF),gBack);
  s('path',Object.assign({d:ribL,'stroke-width':1.25*K+2.2,opacity:0.5},BE),gBack);s('path',Object.assign({d:ribL,'stroke-width':1.25*K,opacity:0.5},BF),gBack);
  var vd='';for(var vi0=0;vi0<18;vi0++){var y0=-3+3*vi0,hw=vi0<12?0.9:1.3,hh=vi0<12?1.5:1.9;vd+='M'+f1(W([-hw,y0-hh]))+'L'+f1(W([hw,y0-hh]))+'L'+f1(W([hw*0.8,y0+hh]))+'L'+f1(W([-hw*0.8,y0+hh]))+'Z';}
  s('path',{d:vd,fill:'#e6e4df',stroke:'#98958e','stroke-width':1.1,'stroke-linejoin':'round'},gBack);
  s('path',{d:'M'+WL(SACRUM).map(f1).join('L')+'Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1.2,'stroke-linejoin':'round'},gBack);
  s('path',{d:closedSpline(WL(ILIUM)),fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3},gBack);
  s('path',{d:closedSpline(WL(ILIUM.map(mirror))),fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,opacity:0.5},gBack);
  /* left shoulder blade: pale mirror of the right */
  var scapL=s('path',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.1,'stroke-linejoin':'round',opacity:0.55},gLeft),spineL=s('path',{fill:'none',stroke:'#98958e',opacity:0.55,'stroke-width':Math.max(1.4,0.7*K),'stroke-linecap':'round'},gLeft);
  /* collarbone, hinted pale beyond (it lies at the front) */
  var clav=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.6*K,'stroke-linecap':'round','stroke-dasharray':'3 3',opacity:0.8},gScap);
  /* right shoulder blade on the ribs */
  var scapP=s('path',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,'stroke-linejoin':'round'},gScap);
  var spineO=s('path',{fill:'none',stroke:'#98958e','stroke-width':0.9*K+2.2,'stroke-linecap':'round'},gScap),spineF=s('path',{fill:'none',stroke:'#e6e4df','stroke-width':0.9*K,'stroke-linecap':'round'},gScap);
  /* arm bones */
  function bone(w,gO,gF){return [s('path',{'stroke-width':w*K+2.4,fill:'none',stroke:'#98958e','stroke-linecap':'round'},gO),s('path',{'stroke-width':w*K,fill:'none',stroke:'#e6e4df','stroke-linecap':'round'},gF)];}
  function knob(r,gO,gF){return [s('circle',{r:r*K+1.2,stroke:'none',fill:'#98958e'},gO),s('circle',{r:r*K,stroke:'none',fill:'#e6e4df'},gF)];}
  var bHum=bone(2.1,gBO,gBF),kHead=knob(RH,gBO,gBF),kCond=knob(2.0,gBO,gBF);
  var foreBO=s('g',{},gFore),foreBF=s('g',{},gFore),bUln=bone(1.15,foreBO,foreBF),bRad=bone(1.15,foreBO,foreBF);
  var fist=s('circle',{r:FR*K,fill:'#f6f5f2',stroke:'#c9c6bf','stroke-width':1.4},gFore),thumbL=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.2,'stroke-linecap':'round'},gFore);
  if(kinds.dumbbell){LD.db=s('circle',{r:4.6*K,fill:MD,stroke:DK,'stroke-width':1.2},gFore);LD.dbh=s('circle',{r:1.3*K,fill:DK},gFore);gFore.insertBefore(LD.db,fist);gFore.insertBefore(LD.dbh,fist);}
  /* acromion over the head of the arm bone */
  var acroP=s('path',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.4,'stroke-linejoin':'round'},gTop);
  /* the blade's outline again, dashed, over the muscles that cover it */
  var scapH=s('path',{fill:'none',stroke:'#ffffff','stroke-width':2.6,opacity:0.55,'stroke-linejoin':'round'},gTop);
  var scapG=s('path',{fill:'none',stroke:'#4a4843','stroke-width':1.3,'stroke-dasharray':'4 2.5',opacity:0.85,'stroke-linejoin':'round'},gTop);
  /* ghosts of what is hidden behind the body */
  var GH={stroke:'#55595e',fill:'none','stroke-width':1.2,'stroke-dasharray':'4 3',opacity:0.6,'stroke-linecap':'round'};
  var ghost={cable:(kinds.bar||kinds.handle)?s('path',GH,gGhost):null,bar:kinds.bar?s('path',GH,gGhost):null,handle:kinds.handle?s('path',GH,gGhost):null,
    fore:s('path',GH,gGhost),fist:s('circle',Object.assign({r:FR*K},GH),gGhost)};
  /* muscles */
  var mus={},extra={};
  if(has('trapezius_mid'))extra.rhom=U.fanPair(gRhom,byId.trapezius_mid.colour);
  if(has('infraspinatus'))mus.infraspinatus=U.fanPair(gInfra,byId.infraspinatus.colour);
  underOrder.forEach(function(id){var c=byId[id].colour;
    if(id==='biceps'){var p=s('path',{'stroke-linejoin':'round','stroke-width':1.2,'stroke-dasharray':'4 2.5'},gUnder),pale=U.mixCHex(c,'#f6f5f2',0.72),edge=U.mixC(c,'#000000',0.2);
      mus[id]={set:function(r,a){p.setAttribute('d',r.d);p.setAttribute('fill',U.mixC(pale,U.mixCHex(c,'#f6f5f2',0.3),a));p.setAttribute('stroke',edge);}};}
    else mus[id]=U.fanPair(gUnder,c);});
  overOrder.forEach(function(id){var c=byId[id].colour;mus[id]=id==='triceps'?musclePair(gOverM,c):U.fanPair(gOverM,c);});
  var RING={latissimus:['S'],teres_major:['S'],deltoid_post:['S'],infraspinatus:['S'],triceps:['S','E'],biceps:['S','E'],trapezius_lower:['I'],trapezius_upper:['I'],trapezius_mid:['I','R']},rings={};
  if(!opt.thumb)listed.forEach(function(id){rings[id]=RING[id].map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  var hasArrow=variants.some(function(v){return v.pose&&v.pose.arrow;});
  var arrow=hasArrow?s('path',{fill:'none',stroke:'#1e2226','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'},gOver):null,
      arrowT=hasArrow?s('text',{'font-size':10.5,fill:'#1e2226'},gOver):null;
  if(opt.thumb){gOver.style.display='none';gGhost.style.display='none';}
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot2=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot2,tx:tx,t1:t1,t2:t2};});

  /* ---------- geometry ---------- */
  function trk(P,name,t,def){var nm=(P.tracks&&P.tracks[name])||name;return T[nm]?T[nm](t):def;}
  function hasTrk(P,name){var nm=(P.tracks&&P.tracks[name])||name;return !!T[nm];}
  function bladeOf(P,t,th,ou){var rh=P.rhythm||[25,0.4],e=deg(Math.acos(clamp(Math.cos(rad(th))*Math.cos(rad(ou)),-1,1)));
    return {e:e,bl:hasTrk(P,'blade')?trk(P,'blade',t,0):rh[1]*soft(e-rh[0],8)};}
  function solve(t,v){
    var P=v.pose||{},o={};
    o.out=trk(P,'out',t,P.out||0);o.fout=trk(P,'fout',t,P.fout||0);o.rt=trk(P,'retract',t,P.retract||0);o.lf=trk(P,'lift',t,P.lift||0);
    if(P.ik){
      /* fist on a vertical line at x = ik.x, height hand; solve arm and elbow; the shoulder moves with the blade, so iterate */
      var hy=-trk(P,'hand',t,40),tx=P.ik.x,th=150,el=10,i;
      for(i=0;i<6;i++){var b=bladeOf(P,t,th,0),S=shoulder(b.bl,o.rt,o.lf),D=[tx-S[0],hy-S[1]],d=Math.hypot(D[0],D[1]),phiD=deg(Math.atan2(D[0],D[1]));
        if(phiD<-30)phiD+=360;
        d=clamp(d,Math.abs(LH-FC)+0.5,LH+FC-1e-6);
        var al=deg(Math.acos(clamp((LH*LH+d*d-FC*FC)/(2*LH*d),-1,1))),be=deg(Math.acos(clamp((LH*LH+FC*FC-d*d)/(2*LH*FC),-1,1)));
        th=phiD-al;el=180-be;}
      o.th=th;o.el=el;
    } else {o.th=trk(P,'arm',t,0);o.el=trk(P,'elbow',t,0);}
    var bb=bladeOf(P,t,o.th,o.out);o.e=bb.e;o.bl=bb.bl;
    return o;
  }
  function shoulder(bl,rt,lf){return add(rot(H0,PIV,-rad(bl)),[-rt,-lf],1);}
  function frames(o){
    var g={o:o},b=-rad(o.bl),th=rad(o.th),ps=rad(o.th+o.el),c=Math.max(0,Math.cos(rad(clamp(o.out,-90,90)))),cf=Math.max(0,Math.cos(rad(clamp(o.fout,-90,90))));
    var sh=[-o.rt,-o.lf];
    g.sc=function(p){return add(rot(p,PIV,b),sh,1);};
    g.scw=function(p,w){var q=rot(p,PIV,b);if(w){var ov=q[0]-13;if(ov>-3){var wr=13+3*Math.tanh(ov/3);q=[q[0]+w*(Math.min(q[0],wr)-q[0]),q[1]];}}return add(q,sh,1);};
    g.S=g.sc(H0);g.AC=g.sc(ACJ);g.c=c;g.cf=cf;
    g.u=[Math.sin(th),Math.cos(th)];g.nf=[Math.cos(th),-Math.sin(th)];
    g.uf=[Math.sin(ps),Math.cos(ps)];g.nff=[Math.cos(ps),-Math.sin(ps)];
    g.H=function(a,f){return [g.S[0]+g.u[0]*a*c+g.nf[0]*f,g.S[1]+g.u[1]*a*c+g.nf[1]*f];};
    g.E=g.H(LH,0);
    g.F=function(a,f){return [g.E[0]+g.uf[0]*a*cf+g.nff[0]*f,g.E[1]+g.uf[1]*a*cf+g.nff[1]*f];};
    var d=sub(g.AC,SCJ);
    g.C=function(q,off){var L=Math.hypot(d[0],d[1])||1,dn=[-d[1]/L,d[0]/L];if(dn[1]<0)dn=[-dn[0],-dn[1]];return add(add(SCJ,d,q),dn,0.55*Math.sin(2*Math.PI*q)+(off||0));};
    return g;
  }
  function fanAt(O,I,o){return U.fan(WL(O),WL(I),o);}
  var HB=1.05; /* half the drawn width of the arm bone, cm */
  var DEF={
    latissimus:function(g){var O=[[0.4,16.0],[0.4,24],[0.4,32],[0.6,41],[1.6,48.5],[4.4,49.6],[8.2,45.6],[12.6,44.2]],I=[g.H(4.2,-HB),g.H(7.6,-HB)];
      return {f:fanAt(O,I,{n:8,b0:0.05,rest:REST.latissimus}),j:g.S};},
    teres_major:function(g){var O=[g.scw([9.8,13.2],1),g.scw([11.6,15.6],1)],I=[g.H(3.4,-HB),g.H(5.4,-HB)];
      return {f:fanAt(O,I,{n:4,b0:0.1,rest:REST.teres_major}),j:g.S};},
    trapezius_lower:function(g){var O=[[0.4,9.6],[0.4,20],[0.4,30.8]],I=[g.sc([7.0,4.0]),g.sc([8.8,3.6])];
      return {f:fanAt(O,I,{n:6,b0:0.06,rest:REST.trapezius_lower}),ip:mixP(I[0],I[1],0.5)};},
    trapezius_mid:function(g){var O=[[0.4,-4.4],[0.4,0.6],[0.4,5.6]],I=[g.sc([18.2,-1.3]),g.sc([8.4,3.9])],
        RO=[[0.4,-2.6],[0.4,4],[0.4,11.2]],RI=[g.sc([7.3,3.2]),g.scw([9.0,16.0],1)];
      return {f:fanAt(O,I,{n:7,b0:0.05,rest:REST.trapezius_mid}),r:fanAt(RO,RI,{n:6,b0:0.05,rest:REST.rhomboids}),ip:g.sc([12.6,1.9]),rp:g.scw([7.9,10.5],1)};},
    trapezius_upper:function(g){var O=[[1.2,-19],[2.4,-12.5],[3.6,-5.0]],I=[g.C(0.72,-0.5),g.sc([18.6,-1.6])];
      return {f:fanAt(O,I,{n:6,b0:0.08,rest:REST.trapezius_upper}),ip:mixP(I[0],I[1],0.55)};},
    deltoid_post:function(g){var O=[g.sc([11.2,2.9]),g.sc([14.6,1.6]),g.sc([18.0,0.2]),g.sc([19.8,-0.4])],I=[g.H(10.6,HB),g.H(13.6,HB+0.4)];
      return {f:fanAt(O,I,{n:7,b0:0.1,rest:REST.deltoid_post}),j:g.S};},
    infraspinatus:function(g){var O=[g.sc([7.8,5.6]),g.sc([8.0,9.5]),g.scw([8.8,13.4],1),g.scw([10.6,14.8],1),g.scw([13.4,10.2],1)],I=[g.H(-0.9,RH*0.85),g.H(1.4,RH*0.95)];
      return {f:fanAt(O,I,{n:7,b0:0.08,rest:REST.infraspinatus}),j:g.S};},
    biceps:function(g){var P=[g.sc([16.6,1.6]),g.H(-0.6,RH+0.3),g.H(5,1.9),g.H(16,2.1),g.H(LH-4,1.5),g.F(3.2,0.5)];
      return {r:ribbon(WL(P),{tp:4.5*K,td:2.6*K,wt:0.3*K,wb:1.5*K,Lb0:REST.biceps,kmax:1.35}),j:g.S};},
    triceps:function(g){var bv=[-g.nf[0]-g.nff[0],-g.nf[1]-g.nff[1]],bw=sm(Math.hypot(bv[0],bv[1])/0.6),bisE=unit([bv[0]*bw-g.nf[0]*(1-bw),bv[1]*bw-g.nf[1]*(1-bw)]),P=[g.sc([15.4,6.6]),g.H(2.0,-(RH+0.55)),g.H(9,-2.4),g.H(19,-2.3),g.H(LH-3.5,-1.9),add(g.E,bisE,1.5)];
      return {r:ribbon(WL(P),{tp:2.6*K,td:5.5*K,wt:0.42*K,wb:1.5*K,Lb0:REST.triceps,kmax:1.3}),j:g.S};}
  };
  var REST={};
  (function(){var g=frames({th:0,el:0,bl:0,out:0,fout:0,rt:0,lf:0});
    ['latissimus','teres_major','trapezius_lower','trapezius_upper','deltoid_post','infraspinatus'].forEach(function(id){REST[id]=DEF[id](g).f;});
    var m=DEF.trapezius_mid(g);REST.trapezius_mid=m.f;REST.rhomboids=m.r;
    REST.biceps=DEF.biceps(g).r.Lb;REST.triceps=DEF.triceps(g).r.Lb;})();

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr.forEach(function(e){e.setAttribute('cx',p[0].toFixed(1));e.setAttribute('cy',p[1].toFixed(1));});}
  function show(el,on){if(el)el.style.display=on?'':'none';}
  function poly(P){return 'M'+P.map(f1).join('L');}
  var fr=V0.frame||[0,0,400,440];

  function update(t,vi){
    vi=vi||0;var v=variants[vi]||variants[0],P=v.pose||{},o=solve(t,v),g=frames(o);
    var S=g.S,E=g.E,Sp=W(S),Ep=W(E);
    /* forearm in front of the body or not */
    var slot=P.foreFront?gForeBack:gArmF;if(gFore.parentNode!==slot)slot.appendChild(gFore);
    /* trunk: the right side follows the shoulder; the left side mirrors it */
    var top=g.sc([18.6,-2.4]),Rr=[[5.2,-13.5],[5.9,-7.2],mixP([10.5,-4.6],top,0.25),top,g.sc([21.2,1.5]),[16.8,6.5],[15.4,9.5],[14.8,20],[13.8,34],[16.6,47],[17.6,64]];
    var Ll=Rr.slice().reverse().map(mirror);
    var td=closedSpline(WL(Rr.concat(Ll)));trunkO.setAttribute('d',td);trunkF.setAttribute('d',td);
    /* arm flesh */
    line(fCap,W(g.H(1.2,1.0)),W(g.H(1.3,1.0)));line(fUp,W(g.H(2*g.c,0)),W(g.H(LH-2.5,0)));line(fFo,W(g.F(1.5,0)),W(g.F(LF-1.5,0)));
    /* shoulder blades */
    var sp=SCAP.map(function(q){return g.scw([q[0],q[1]],q[2]?sm((q[1]-7)/5):0);});
    var sd=closedSpline(WL(sp));scapP.setAttribute('d',sd);scapG.setAttribute('d',sd);scapH.setAttribute('d',sd);
    scapL.setAttribute('d',closedSpline(WL(sp.map(mirror))));
    var spd='M'+f1(W(g.sc([7.4,4.5])))+'Q'+f1(W(g.sc([11.5,2.0])))+' '+f1(W(g.sc([15.6,0.3])));
    spineO.setAttribute('d',spd);spineF.setAttribute('d',spd);
    spineL.setAttribute('d','M'+f1(W(mirror(g.sc([7.4,4.5]))))+'Q'+f1(W(mirror(g.sc([11.5,2.0]))))+' '+f1(W(mirror(g.sc([15.6,0.3])))));
    acroP.setAttribute('d',closedSpline(ACRO.map(function(q){return W(g.sc(q));})));
    var cl=[];for(var i=0;i<=10;i++)cl.push(W(g.C(i/10,0)));clav.setAttribute('d',poly(cl));
    /* arm bones */
    line(bHum,W(g.H(Math.min(1,LH*g.c),0)),W(g.H(LH-1.2,0)));at(kHead,Sp);at(kCond,Ep);
    line(bUln,W(g.F(0.6,-0.75)),W(g.F(LF,-0.75)));line(bRad,W(g.F(0.6,0.75)),W(g.F(LF,0.75)));
    /* muscles */
    var out={act:{},read:{}},pa=P.act||{},gain=v.gain||{};
    A.structures.forEach(function(x){var cn=pa[x.id]||x.act,a0=act[cn]?act[cn](t):0;out.act[x.id]=Math.max(0,Math.min(1,a0*(gain[x.id]!=null?gain[x.id]:1)));});
    listed.forEach(function(id){var r=DEF[id](g),a=out.act[id],pts;
      if(id==='trapezius_mid'){mus[id].set(r.f,a);extra.rhom.set(r.r,a);}
      else if(r.r){mus[id].set(r.r,a);pts=r.r.pts;}else{mus[id].set(r.f,a);pts=r.f.pts;}
      (rings[id]||[]).forEach(function(x){if(x.j==='S')x.ring.at(pts,Sp);else if(x.j==='E')x.ring.at(pts,Ep);else if(x.j==='R')x.ring.put(W(r.rp));else x.ring.put(W(r.ip));});});
    /* hand and load */
    var fcC=g.F(FC,0),fc=W(fcC);
    fist.setAttribute('cx',fc[0].toFixed(1));fist.setAttribute('cy',fc[1].toFixed(1));
    thumbL.setAttribute('d','M'+f1(W(g.F(FC*g.cf-1.6*g.cf,2.2)))+'L'+f1(W(g.F(FC*g.cf+1.4*g.cf,2.6))));
    var ld=P.load,fore=P.foreFront;
    show(ghost.fore,fore);show(ghost.fist,fore);
    if(fore){ghost.fore.setAttribute('d','M'+f1(Ep)+'L'+f1(fc));ghost.fist.setAttribute('cx',fc[0].toFixed(1));ghost.fist.setAttribute('cy',fc[1].toFixed(1));}
    show(LD.cable,ld==='bar'||ld==='handle');show(ghost.cable,ld==='bar'||ld==='handle');
    if(LD.bar){LD.bar.forEach(function(e){show(e,ld==='bar');});show(ghost.bar,ld==='bar');}
    if(LD.handle){LD.handle.forEach(function(e){show(e,ld==='handle');});show(ghost.handle,ld==='handle');}
    show(LD.db,ld==='dumbbell');show(LD.dbh,ld==='dumbbell');
    var pull=[0,-1];
    if(ld==='bar'||ld==='handle'){var mx=W([0,0])[0],cy0=fc[1]-(ld==='bar'?0:0),cd='M'+mx.toFixed(1)+','+cy0.toFixed(1)+'L'+mx.toFixed(1)+','+(fr[1]-20);
      LD.cable.setAttribute('d',cd);ghost.cable.setAttribute('d',cd);
      if(ld==='bar'){var bd='M'+(fr[0]-20)+','+fc[1].toFixed(1)+'L'+(fc[0]+6*K).toFixed(1)+','+fc[1].toFixed(1);LD.bar.forEach(function(e){e.setAttribute('d',bd);});ghost.bar.setAttribute('d',bd);}
      else{var hd='M'+f1([mx,fc[1]])+'L'+f1([fc[0]+1.5*K,fc[1]]);LD.handle.forEach(function(e){e.setAttribute('d',hd);});ghost.handle.setAttribute('d',hd);}}
    else if(ld==='dumbbell'){[LD.db,LD.dbh].forEach(function(e){e.setAttribute('cx',fc[0].toFixed(1));e.setAttribute('cy',fc[1].toFixed(1));});pull=[0,1];}
    if(arrow){show(arrow,P.arrow);show(arrowT,P.arrow);
      if(P.arrow){var len=P.arrowLen||40,a0p=add(fc,pull,FR*K+3),b0p=add(a0p,pull,len),nn=[-pull[1],pull[0]],h1=add(add(b0p,pull,-7),nn,5),h2=add(add(b0p,pull,-7),nn,-5);
        arrow.setAttribute('d','M'+f1(a0p)+'L'+f1(b0p)+'M'+f1(h1)+'L'+f1(b0p)+'L'+f1(h2));
        var tp2=add(mixP(a0p,b0p,0.6),[1,0],7);arrowT.setAttribute('x',tp2[0].toFixed(1));arrowT.setAttribute('y',(tp2[1]+4).toFixed(1));arrowT.setAttribute('text-anchor','start');
        arrowT.textContent=P.forceText||(ld==='dumbbell'?'pull of the weight':'pull of the cable');}}
    /* labels */
    var anchors={spine:W([0,22]),ridge:W(g.sc([11.6,2.0])),border:W(g.sc([7.4,8.5])),corner:W(g.scw([9.4,16.6],1)),acromion:W(g.sc([19.6,-1.0])),
      humerus:W(g.H(LH*0.6,0)),elbow:Ep,fist:fc,crest:W([12.2,43.7]),neck:W([3.6,-9]),ribs:W([13.4,24])};
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));
      lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    /* readouts: true angles */
    var c=g.c,cf=g.cf,so=Math.sin(rad(o.out)),sf=Math.sin(rad(o.fout)),d1=[c*g.u[0],c*g.u[1],so],d2=[cf*g.uf[0],cf*g.uf[1],sf],
        elT=deg(Math.acos(clamp(d1[0]*d2[0]+d1[1]*d2[1]+d1[2]*d2[2],-1,1)));
    out.read.arm=Math.round(o.e)+'°';out.read.blade=Math.round(o.bl)+'°';out.read.joint=Math.round(o.e-o.bl)+'°';
    out.read.elbow=elT<2?'straight':Math.round(elT)+'° bent';
    out.read.retract=Math.abs(o.rt)<0.25?'neutral':o.rt>0?o.rt.toFixed(1)+' cm towards the spine':(-o.rt).toFixed(1)+' cm away from the spine';
    out.read.lift=Math.abs(o.lf)<0.25?'neutral':o.lf>0?o.lf.toFixed(1)+' cm up':(-o.lf).toFixed(1)+' cm down';
    out.read.out=Math.round(Math.abs(o.out))+'°';
    return out;
  }
  return {update:update,viewBox:fr.join(' ')};
}
U.rigs['torso-behind']=torsoBehind;
})();
