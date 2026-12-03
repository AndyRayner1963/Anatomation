/* Rig: torso and right shoulder from the front.  The viewer faces the person, so the person's right arm is on
   the viewer's left.  Head, neck, trunk from the midline outwards (the person's left side is cut by the frame),
   breastbone, collarbone, ribs, the shoulder blade lying behind the rib cage (drawn as if seen through it), the
   upper arm bone with its head in the socket, the forearm and a fist.  Everything moves in the plane of the page:
   the arm lifts sideways (abduction), the shoulder blade turns upwards with it, and the elbow bends in the same
   plane.

   SCALE: geometry is in centimetres and mapped to the view box by pose.scale (px to the centimetre) from the
   sternal notch (top of the breastbone) at pose.notch.  Default 3.1 px to the centimetre with the notch at
   [345, 218]: at that scale the arm reaches from hanging at the side to straight overhead inside a 400 x 440
   view box.  Upper arm bone 31 cm (96 px at 3.1), head radius 2.4 cm; forearm 25 cm elbow to wrist; fist
   centre 3.8 cm beyond the wrist, radius 3.4 cm.  A family that uses less of the range may use a larger scale.

   ANGLES (degrees)
     arm    : the upper arm from the side of the trunk, in the plane of the page.  0 = hanging at the side,
              90 = level with the shoulder, 180 = straight overhead.
     blade  : upward turn of the shoulder blade on the chest wall (scapular upward rotation): its socket tilts up
              and its lower corner swings out.  If the family has no blade track the rig computes it from arm:
                blade = 0.4 x soft(arm - 25), where soft(x) rises smoothly from 0 and equals x once x is well
                above 0 (width 8 degrees).  So the blade hardly turns in the first 25 to 30 degrees, then turns
                0.4 degrees for each degree of arm lift: about 26 degrees with the arm level, 54 at 160.
              pose.rhythm [start, ratio] changes the 25 and the 0.4.
              The joint between the arm bone and the socket (glenohumeral joint) takes the rest: arm - blade.
              The shoulder girdle is a chain of two rigid bones: the collarbone (13.85 cm, breastbone end to the
              joint with the acromion) turns up about its breastbone end by 0.15 degrees for each degree of
              blade (the ratio measured with bone pins, Ludewig and others 2009), and the shoulder blade, hung
              from the collarbone's outer end, turns by blade about that joint.  No other shift is added (except pose.lift).  So the
              head of the arm bone rises, from arm 0: about 3.1 cm at arm 90 (blade 26: 1.7 cm from the collarbone,
              1.4 cm from the blade's turn), about 7.5 cm at arm 165 (blade 56: 3.7 and 3.8 cm).
              (Before phase 9 the blade turned about that fixed point, which shortened the collarbone by up to
              1.2 cm at the top of the range.)
     elbow  : elbow bend, 0 = straight.  The forearm turns towards the front of the arm, which in this plane is
              the outside when the arm hangs and the top when the arm is level: with arm 90 and elbow 90 the
              forearm points straight up (the bottom of an overhead press).

   POSE FIELDS (variant.pose)
     scale     number  px to the centimetre (default 3.1).  Read from the FIRST variant only.
     notch     [x, y]  view-box position of the sternal notch (default [345, 218]).  FIRST variant only.
     frame     [x, y, w, h]  the view box (default [0, 0, 400, 440]).  FIRST variant only.  Keep w 400, h <= 440.
     arm, elbow, blade   text  Optional names of the tracks in data.tracks this variant reads (defaults 'arm',
                       'elbow', 'blade').  A missing elbow track means 0; a missing blade track means the rule.
     rhythm    [start, ratio]  Optional, see blade.
     act       object  Optional map {structure id: activity curve name} overriding that structure's act for
                       this variant, so variants can differ in where the effort peaks.  variant.gain still scales.
     load      text    'dumbbell'        a dumbbell seen end on in the fist (neutral grip, handle front to back);
                       'dumbbell-across' a dumbbell with its handle across the fist, plates either side
                                         (palms forward, as in a dumbbell press);
                       'cable'           a cable from the fist to pose.anchor, with a small handle;
                       'handle'          a machine press handle: a grip across the fist on a short lever;
                       'bar'             a fixed bar overhead through the fist (hanging);
                       absent            the fist alone.
     anchor    [x, y]  With 'cable': the pulley in view-box units (it may lie outside the view box).
     arrow     bool    Draw an arrow for the load's pull on the hand: straight down for a weight or handle,
                       along the cable for a cable, up for a bar (the bar holding the hand up).
     arrowLen  number  Arrow length in px (default 40).
     forceText text    Label at the arrow's tip (default 'pull of the weight', 'pull of the cable' or
                       'bar holds the hand').
     loadTrack text    Optional name of a track (0 to 1) that scales the arrow, and the edge arrow below: 0 = no load
                       yet (no arrow), 1 = the full arrowLen.  Shows a weight being taken up and set down.  Absent = 1.
     edge      object  Optional arrow and label at the frame's edge for a load the frame does not show (a weight
                       in the person's left hand): {x, y, len, text, text2?}.  x, y: view-box position of the top of
                       the arrow; it points straight down, len px long (scaled by loadTrack); the text, right-aligned,
                       sits to the left of the arrow's top (text2 on a second line).  Drawn only in variants that
                       give it; hidden in thumbnails.
     lift      text    Optional name of a track: the shoulder blade lifted (elevation), cm, moved straight up the
                       page together with the socket, acromion and arm; the collarbone turns up about its breastbone
                       end to follow (so with a lift its drawn length is not kept exactly).  Absent = 0 (no lift).
     fixHand   bool    Hold the hand (and a bar) still on the page and move the body instead: the whole drawing except
                       the labels is shifted by the opposite of the hand's travel from where it is at pose.fixAt.
                       Label anchors on the body move with it.  Use with 'bar' (hanging).  Absent = the trunk is still.
     armFromHand bool  With fixHand (both hands fixed on a bar): the arm's angle is not read from the arm track but
                       solved at each position so that the hand keeps the sideways distance from the trunk's midline
                       it has at t = 0; the arm track gives only the angle at t = 0.  The body then moves only up and
                       down the page, as it must when both hands hold a fixed bar.  The arm readout shows the solved
                       angle.
     fixAt     number  With fixHand: the position (0 to 100) at which the hand is where the unshifted drawing has it
                       (default 0).  Choose it so that the body stays inside the frame.
     barEnds   [x1, x2]  With 'bar': draw the bar from x1 to x2 (view-box units, fixed on the page) with an upright at
                       each end, from above the frame down to just below the bar, so that it reads as fixed.  Absent =
                       the bar runs across the whole frame.
     hip       bool    FIRST variant only.  Draw the right half of the pelvis (hip bone with its crest, the sacrum's
                       edge and the pubic bone) and widen the trunk outline at the waist and hips to hold it.  Needed by
                       obliques.  Crest top 37.5 cm below the sternal notch and 15 cm from the midline; the hip
                       socket about 50 cm down.  Set the frame tall enough (the hand hangs about 64 cm below the notch).

   TRACKS (data.tracks): arm, elbow, blade as above, and any track a variant names (loadTrack, lift, or its own
     arm, elbow, blade).
   READOUT KEYS the rig fills: arm ('85°'), blade ('22°'), joint (arm bone on the socket, '63°'),
     elbow ('straight' or '90° bent'), load (the variant's loadTrack as a percentage, '100%' without one).
     The player has a label for elbow only: give readoutLabels for the others.

   STRUCTURE IDS (one colour table shared with the other shoulder rigs; draw only those the family lists)
     deltoid_mid      violet #8a5fb0  Deltoid, middle part: point of the shoulder (acromion) over the outside of
                                      the joint to the deltoid tuberosity, 13 cm down the arm bone.  Fan.  Its origin
                                      (the outer edge of the acromion, which runs front to back and is seen end on) is
                                      drawn as a 4.6 cm line across the fibres, centred on the point of the shoulder,
                                      so the fan keeps its width at every arm angle.
                                      Ring: shoulder joint.
     deltoid_ant      blue   #4f63c6  Deltoid, front part: outer third of the collarbone to the same tuberosity,
                                      passing in front of the head of the arm bone.  Fan.  Ring: shoulder joint.
     triceps          green  #4e9a5a  Triceps, three heads as one: below the socket (infraglenoid tubercle),
                                      round the underside of the head of the arm bone, along the back of the arm
                                      (drawn on the side away from the elbow bend) to the point of the elbow.
                                      Rings: shoulder joint, elbow.
     serratus_ant     teal   #3a9a9a  Serratus anterior: four slips (fans) from the side of the rib cage below the
                                      armpit, back under the shoulder blade to its inner border and lower corner.
                                      Ring: at the lower corner (where it pulls the shoulder blade round).
     pec_clav         amber  #d0872a  Pectoralis major, upper part: inner half of the collarbone to the front of
                                      the arm bone below its head.  Fan.  Ring: shoulder joint.
     pec_sternal      red    #c0504d  Pectoralis major, middle and lower parts: breastbone and rib cartilages, and
                                      the sheath of the abdominal muscle, to the same line.  Two fans.
                                      Ring: shoulder joint.
     trapezius_upper  amber  #d0872a  Upper trapezius: side of the neck to the outer collarbone and acromion.
                                      Fan.  Ring: at its attachment on the collarbone and acromion.
                                      Only in families that do not list pec_clav.
     supraspinatus    red    #c0504d  Supraspinatus: hollow above the ridge of the shoulder blade, under the
                                      acromion and over the top of the head to its top (greater tubercle).
                                      Ring: shoulder joint.  Only in families that do not list pec_sternal.
     trapezius_lower  green  #4e9a5a  Lower trapezius: spine of the mid-back up and out to the inner end of the
                                      ridge of the shoulder blade.  Behind the rib cage, drawn as if seen through.
                                      Fan.  Ring: at that inner end.  Only in families that do not list triceps.
     forearm_flexors  teal   #3a9a9a  The finger and wrist flexors of the forearm (the grip muscles) as one: from the
                                      inner side of the lower end of the arm bone (medial epicondyle, drawn on the
                                      same side of the elbow as triceps), down the front of the forearm (over the two
                                      forearm bones), as tendons across the wrist into the fist.  Belly about 13 cm,
                                      tendons from about halfway down the forearm.
                                      Rings: elbow, wrist.  Only in families that do not list serratus_ant.
     obliques         green  #4e9a5a  The side wall of the abdomen (external and internal obliques, with quadratus
                                      lumborum behind them) as one band: from the lower ribs at the side of the chest
                                      (22 cm below the notch) down to the crest of the hip bone (38 cm).  Seen edge on
                                      from the front, so drawn as a ribbon, not a fan.  Needs pose.hip.
                                      Ring: at the waist, level with the lumbar spine (31 cm below the notch), where
                                      it spans the side of the spine.  Only in families that do not list triceps or
                                      trapezius_lower.
     latissimus       blue   #4f63c6  Latissimus dorsi: from the lower back (its origin is out of sight behind the
                                      trunk; drawn as a line 32 to 36 cm below the notch, running from behind the
                                      trunk out to its side), round the side of the chest below the armpit, to the
                                      front of the arm bone 3.4 to 5.6 cm below the centre of its head.  Fan, drawn
                                      behind the ribs: from the front only its outer edge shows, as the back wall of
                                      the armpit.  Ring: shoulder joint.  Only in families that do not list deltoid_ant.
     Ids the rig does not know are ignored (their activity is still reported to the key).
     Drawn behind the ribs (seen through): latissimus, trapezius_lower, supraspinatus, trapezius_upper.
     serratus_ant is drawn over the ribs, a little transparent: its slips lie on the outside of the ribs; the part
     running back to the shoulder blade is seen through.
     Drawn in front: obliques, pec_sternal, pec_clav, triceps, deltoid_ant, deltoid_mid, forearm_flexors (in that
     order unless drawOrder says).
     Every new id is opt-in: a family that lists none of forearm_flexors, obliques, latissimus and gives none of
     loadTrack, edge, lift, hip draws exactly as before.

   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?:{variantId:{dx,dy,align}}}):
     acromion, clavicle, sternum, ribs, socket, spine (ridge of the shoulder blade), blade (its lower corner),
     humerus, elbow, fist, neck, wrist, waist (side of the trunk 31 cm below the notch), crest (top of the
     hip-bone crest; with pose.hip), bar (with load 'bar': a point on the bar 12% of the way from its left end,
     fixed on the page).
*/
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mixP=U.mixP,f1=U.f1,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,closedSpline=U.closedSpline;
var LH=31,LF=25,RH=2.4,FC=LF+3.8,FR=3.4;
/* Rest positions on the body, cm from the sternal notch; x to the viewer's right (the person's left), y down. */
var SCJ=[-1.8,0.3],ACJ=[-15.6,-0.9],H0=[-17.6,3.9],PIV=[-11.7,-0.65];
/* the collarbone turns up KCL degrees for each degree the shoulder blade turns.  0.15 is the measured ratio: with pins
   in the bones of 12 people, the collarbone rose 6 degrees (11 to 17) while the shoulder blade turned up 39 degrees
   (11 to 50) on the trunk as the arm was raised overhead (Ludewig and others 2009).  It was 0.28 until version 0.7.0,
   a ratio chosen to make the blade turn about a point on the collarbone, which no source supported. */
var KCL=0.15;
var SCAP=[[-16.3,2.0,0],[-13.6,1.5,0],[-12.4,1.1,0],[-8.4,-0.9,0],[-7.3,2.4,0],[-7.2,4.7,0],[-7.5,9,1],[-8.3,13.4,1],[-9.4,16.8,1],[-11.2,14,1],[-13.2,10.4,1],[-14.8,7.8,0],[-15.5,6.4,0],[-15.6,5.6,0]];
var ACRO=[[-15.0,-1.5],[-17.6,-1.75],[-19.7,-1.1],[-20.7,0.05],[-20.1,0.7],[-17.6,0.55],[-15.3,0.25]];
var RIBS=[[1.4,-8.6,5.0],[4.2,-11.2,5.2],[7.0,-12.6,5.6],[9.6,-13.5,6.0],[12.0,-14.0,6.4],[14.2,-14.2,6.8],[16.2,-14.2,7.0]];
function dir(a){a=rad(a);return [Math.cos(a),Math.sin(a)];}
function add(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1];}
function unit(v){var l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];}
function rot(p,c,a){var co=Math.cos(a),si=Math.sin(a),x=p[0]-c[0],y=p[1]-c[1];return [c[0]+x*co-y*si,c[1]+x*si+y*co];}
function soft(x,w){return x/w>30?x:w*Math.log(1+Math.exp(x/w));}
function segDist(p,a,b){var ab=sub(b,a),l2=dot(ab,ab)||1,t=Math.max(0,Math.min(1,dot(sub(p,a),ab)/l2));return Math.hypot(p[0]-a[0]-ab[0]*t,p[1]-a[1]-ab[1]*t);}

function torsoFront(svg,A,opt){
  opt=opt||{};
  var V0=(A.variants&&A.variants[0]&&A.variants[0].pose)||{},K=V0.scale||3.1,NO=V0.notch||[345,218];
  function W(p){return [NO[0]+p[0]*K,NO[1]+p[1]*K];}
  function WL(P){return P.map(W);}
  var T={},act={},k;for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  var variants=A.variants&&A.variants.length?A.variants:[{id:'-',pose:{},gain:{}}];
  var KNOWN={forearm_flexors:1,obliques:1,latissimus:1,serratus_ant:1,trapezius_lower:1,supraspinatus:1,trapezius_upper:1,pec_sternal:1,pec_clav:1,triceps:1,deltoid_ant:1,deltoid_mid:1};
  var DEEP=['latissimus','serratus_ant','trapezius_lower','supraspinatus','trapezius_upper'],FRONT=['obliques','pec_sternal','pec_clav','triceps','deltoid_ant','deltoid_mid','forearm_flexors'];
  var listed=A.structures.map(function(x){return x.id;}).filter(function(id){return KNOWN[id];});
  function ordered(group){var o=(A.drawOrder||[]).filter(function(id){return group.indexOf(id)>=0&&listed.indexOf(id)>=0;});
    group.forEach(function(id){if(listed.indexOf(id)>=0&&o.indexOf(id)<0)o.push(id);});return o;}
  var deepOrder=ordered(DEEP),frontOrder=ordered(FRONT);
  /* side of the trunk below the armpit; wider at the waist and hips when the pelvis is drawn */
  var WAIST=V0.hip?[[-14.9,20],[-15.4,31],[-16.3,41],[-16.9,52],[-16.6,80]]:[[-14.6,20],[-13.4,36],[-14.6,52],[-15.4,80]];

  /* ---------- layers ---------- */
  /* with pose.fixHand the body is drawn in one group that is shifted so that the hand stays still on the page */
  var fixAny=variants.some(function(v){return v.pose&&v.pose.fixHand;}),root=fixAny?s('g',{},svg):svg;
  var gFO=s('g',{},root),gFF=s('g',{},root),gScap=s('g',{},root),gDeep=s('g',{},root),gRib=s('g',{},root),gSerr=s('g',{opacity:0.85},root),gClav=s('g',{},root),
      gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},root),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},root),
      gFront=s('g',{},root),gTop=s('g',{},root),gLoad=s('g',{},root),gHand=s('g',{},root),gX=s('g',{},root),gOver=s('g',{},root),gLab=s('g',{},svg);
  gFront.setAttribute('opacity','0.9');
  var FLO={fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},FLF={fill:'#f6f5f2',stroke:'none'};
  /* head (pale, behind the neck) and trunk: outline first, then fill, so the arm merges with them */
  var headO=s('ellipse',{rx:7.8*K+1.3,ry:11*K+1.3,cx:NO[0],cy:NO[1]-21*K,fill:'#d2cfc8'},gFO),trunkO=s('path',FLO,gFO);
  function fl(w){return [s('path',{stroke:'#d2cfc8','stroke-width':w*K+2.6,fill:'none','stroke-linecap':'round'},gFO),s('path',{stroke:'#f6f5f2','stroke-width':w*K,fill:'none','stroke-linecap':'round'},gFF)];}
  var headF=s('ellipse',{rx:7.8*K,ry:11*K,cx:NO[0],cy:NO[1]-21*K,fill:'#f6f5f2'},gFF),trunkF=s('path',FLF,gFF);
  var fCap=fl(10.5),fUp=fl(9.4),fFo=fl(7.4);
  /* shoulder blade behind the ribs: pale, dashed edge, as if seen through */
  var scapP=s('path',{fill:'#e6e4df','fill-opacity':0.55,stroke:'#98958e','stroke-width':1.1,'stroke-dasharray':'4 2.5','stroke-linejoin':'round'},gScap);
  var spineP=s('path',{fill:'none',stroke:'#98958e','stroke-width':Math.max(1.4,0.5*K),'stroke-linecap':'round','stroke-dasharray':'3 3',opacity:0.85},gScap);
  /* ribs, rib cartilages and breastbone (static) */
  var BE={fill:'none',stroke:'#98958e','stroke-linecap':'round'},BF={fill:'none',stroke:'#e6e4df','stroke-linecap':'round'};
  function ribD(r){var y=r[0],xl=r[1],dr=r[2],a=[-2.0,y],b=[-5.5,y+0.6+dr*0.1],c=[xl+2.6,y+dr*0.55],e=[xl,y+dr];
    return 'M'+f1(W(a))+'C'+f1(W(b))+' '+f1(W(c))+' '+f1(W(e));}
  var ribD2=RIBS.map(ribD).join('');
  var cm='M'+f1(W([-1.2,17.6]))+'C'+f1(W([-4.5,20.5]))+' '+f1(W([-9.5,25.5]))+' '+f1(W([-13.2,29]));
  var low='M'+f1(W([-9,23.6]))+'C'+f1(W([-11,24.2]))+' '+f1(W([-13,24.2]))+' '+f1(W([-14.1,24.6]))+'M'+f1(W([-11.8,27.4]))+'C'+f1(W([-12.8,27.8]))+' '+f1(W([-13.6,28.3]))+' '+f1(W([-14.0,29]));
  s('path',Object.assign({d:ribD2+low,'stroke-width':1.5*K+2.2},BE),gRib);s('path',Object.assign({d:ribD2+low,'stroke-width':1.5*K},BF),gRib);
  s('path',Object.assign({d:cm,'stroke-width':1.3*K+2.2},BE),gRib);s('path',Object.assign({d:cm,'stroke-width':1.3*K},BF),gRib);
  var ST=[[-2.6,0.2],[-1.0,0.9],[1.0,0.9],[2.6,0.2],[2.2,4.6],[1.7,5.2],[1.8,12],[1.5,16.2],[0.7,17.6],[0,19.4],[-0.7,17.6],[-1.5,16.2],[-1.8,12],[-1.7,5.2],[-2.2,4.6]];
  s('path',{d:'M'+WL(ST).map(f1).join('L')+'Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1.4,'stroke-linejoin':'round'},gRib);
  s('path',{d:'M'+f1(W([-1.9,5.0]))+'L'+f1(W([1.9,5.0])),stroke:'#98958e','stroke-width':0.8,fill:'none'},gRib);
  /* right half of the pelvis (pose.hip): hip bone with its crest, and the sacrum between the two hip bones */
  if(V0.hip){
    var HB=[[-5.4,40.4],[-9,37.8],[-12.6,37.3],[-14.9,38.4],[-14.6,41.5],[-13.6,44.2],[-13.0,46],[-12.3,47.6],[-12.6,50.2],[-11.6,54.6],[-9.0,57.6],[-6.2,57.2],[-4.0,56.0],[-0.6,55.6],[-0.6,52.6],[-3.6,51.8],[-7.2,50.6],[-6.4,47.4],[-5.0,45.2]];
    var SAC=[[0,40.2],[-4.6,40.8],[-4.4,45.6],[-3.2,49.6],[-1.4,51.6],[0,52.0]];
    s('path',{d:closedSpline(WL(HB)),fill:'#e6e4df',stroke:'#98958e','stroke-width':1.4,'stroke-linejoin':'round'},gRib);
    s('ellipse',{cx:W([-7.0,54.0])[0],cy:W([-7.0,54.0])[1],rx:1.7*K,ry:1.2*K,fill:'#f6f5f2',stroke:'#98958e','stroke-width':1.1},gRib);
    s('path',{d:'M'+WL(SAC).map(f1).join('L')+'Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,'stroke-linejoin':'round'},gRib);
  }
  /* collarbone (moves with the shoulder blade) */
  var clavO=s('path',{fill:'none',stroke:'#98958e','stroke-width':1.75*K+2.4,'stroke-linecap':'round','stroke-linejoin':'round'},gClav),
      clavF=s('path',{fill:'none',stroke:'#e6e4df','stroke-width':1.75*K,'stroke-linecap':'round','stroke-linejoin':'round'},gClav);
  /* arm bones */
  function bone(w){return [s('path',{'stroke-width':w*K+2.4,fill:'none'},gBO),s('path',{'stroke-width':w*K,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r*K+1.2,stroke:'none'},gBO),s('circle',{r:r*K,stroke:'none'},gBF)];}
  var socket=bone(0.9),bHum=bone(2.1),kHead=knob(RH),kCond=knob(2.0),bUln=bone(1.15),bRad=bone(1.15);
  /* acromion (bony roof over the joint), drawn over the head of the arm bone */
  var acroP=s('path',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.4,'stroke-linejoin':'round'},gTop);
  /* muscles */
  var mus={},slips=['s1','s2','s3','s4'];
  deepOrder.forEach(function(id){var c=byId[id].colour;
    if(id==='serratus_ant'){mus[id]=slips.map(function(){return U.fanPair(gSerr,c);});}
    else if(id==='supraspinatus')mus[id]=musclePair(gDeep,c);else mus[id]=U.fanPair(gDeep,c);});
  frontOrder.forEach(function(id){var c=byId[id].colour;
    if(id==='pec_sternal')mus[id]=[U.fanPair(gFront,c),U.fanPair(gFront,c)];
    else if(id==='triceps'||id==='forearm_flexors'||id==='obliques')mus[id]=musclePair(gFront,c);else mus[id]=U.fanPair(gFront,c);});
  var RING={deltoid_mid:['S'],deltoid_ant:['S'],triceps:['S','E'],supraspinatus:['S'],pec_clav:['S'],pec_sternal:['S'],trapezius_upper:['I'],trapezius_lower:['I'],serratus_ant:['I'],forearm_flexors:['E','W'],obliques:['I'],latissimus:['S']},rings={};
  if(!opt.thumb)deepOrder.concat(frontOrder).forEach(function(id){rings[id]=RING[id].map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  /* loads and hand */
  var DK='#3c4045',MD='#62676d',LD={};
  var kinds={};variants.forEach(function(v){if(v.pose&&v.pose.load)kinds[v.pose.load]=1;});
  if(kinds.bar){LD.bar=s('path',{stroke:MD,'stroke-width':2.6*K,'stroke-linecap':'round',fill:'none'},gLoad);
    if(variants.some(function(v){return v.pose&&v.pose.barEnds;})){
      LD.barS=s('path',{stroke:DK,'stroke-width':2.2*K,'stroke-linecap':'butt',fill:'none'},gLoad);
      LD.barF=s('path',{stroke:DK,'stroke-width':1.6,'stroke-linecap':'round',fill:'none'},gLoad);}}
  if(kinds.cable){LD.cable=s('path',{stroke:'#55595e','stroke-width':1.6,fill:'none'},gLoad);LD.cring=s('circle',{r:1.6*K,fill:'none',stroke:DK,'stroke-width':2.2},gLoad);}
  if(kinds.dumbbell){LD.db=s('circle',{r:5.6*K,fill:MD,stroke:DK,'stroke-width':1.2},gLoad);LD.dbh=s('circle',{r:1.4*K,fill:DK},gLoad);}
  if(kinds['dumbbell-across']){LD.dbx=s('path',{stroke:DK,'stroke-width':1.3*K,'stroke-linecap':'round',fill:'none'},gLoad);LD.dbp=s('path',{stroke:MD,'stroke-width':3.2*K,'stroke-linecap':'butt',fill:'none'},gLoad);}
  if(kinds.handle){LD.lever=s('path',{stroke:'#8b8f94','stroke-width':1.6*K,'stroke-linecap':'round',fill:'none'},gLoad);LD.grip=s('path',{stroke:MD,'stroke-width':1.9*K,'stroke-linecap':'round',fill:'none'},gLoad);}
  var fist=s('circle',{r:FR*K,fill:'#f6f5f2',stroke:'#c9c6bf','stroke-width':1.4},gHand),thumbL=s('path',{fill:'none',stroke:'#c9c6bf','stroke-width':1.2,'stroke-linecap':'round'},gHand);
  var hasArrow=variants.some(function(v){return v.pose&&v.pose.arrow;});
  var arrow=hasArrow?s('path',{fill:'none',stroke:'#1e2226','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'},gOver):null,
      arrowT=hasArrow?s('text',{'font-size':10.5,fill:'#1e2226'},gOver):null;
  var hasEdge=variants.some(function(v){return v.pose&&v.pose.edge;}),edgeA=null,edgeT=null,edgeT1=null,edgeT2=null;
  if(hasEdge){edgeA=s('path',{fill:'none',stroke:'#1e2226','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'},gOver);
    edgeT=s('text',{'font-size':10.5,fill:'#1e2226','text-anchor':'end'},gOver);edgeT1=s('tspan',{},edgeT);edgeT2=s('tspan',{dy:12},edgeT);}
  if(opt.thumb)gOver.style.display='none';
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot2=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot2,tx:tx,t1:t1,t2:t2};});

  /* ---------- geometry ---------- */
  function trk(name,t,def){return T[name]?T[name](t):def;}
  function pose0(t,v,th){
    var P=v.pose||{},el=trk(P.elbow||'elbow',t,0),rh=P.rhythm||[25,0.4],bl;
    bl=T[P.blade||'blade']?T[P.blade||'blade'](t):rh[1]*soft(th-rh[0],8);
    var o={th:th,el:el,bl:bl};if(P.lift&&T[P.lift])o.lf=T[P.lift](t);
    return o;
  }
  function solve(t,v){
    var P=v.pose||{},th=trk(P.arm||'arm',t,0);
    if(P.armFromHand){
      /* both hands fixed on the bar: the hand keeps its sideways distance from the midline at t = 0, and the arm's
         angle is solved for that (Newton steps from the track's angle); the arm track gives only the angle at t = 0 */
      var hx=function(tt,a){return frames(pose0(tt,v,a)).F(FC,0)[0];},X0=hx(0,trk(P.arm||'arm',0,0));
      for(var it=0;it<8;it++){var f=hx(t,th)-X0;if(Math.abs(f)<1e-7)break;var d=(hx(t,th+0.01)-f-X0)/0.01;if(Math.abs(d)<1e-9)break;th-=f/d;}
    }
    return pose0(t,v,th);
  }
  function frames(o){
    var g={o:o},b=rad(o.bl),th=rad(o.th),ps=rad(o.th+o.el);
    /* shoulder girdle as a chain: the collarbone turns up about its breastbone end by KCL x blade (its length kept),
       and the shoulder blade, hung from the collarbone's outer end, turns by blade about that joint */
    var ac=rot(ACJ,SCJ,b*KCL),acx=ac[0]-ACJ[0],acy=ac[1]-ACJ[1];
    g.sc=o.lf?function(p){var q=rot(p,ACJ,b);return [q[0]+acx,q[1]+acy-o.lf];}:function(p){var q=rot(p,ACJ,b);return [q[0]+acx,q[1]+acy];};
    g.scw=function(p,w){var q=g.sc(p);if(w){var ov=-13-q[0];if(ov>-3){var wr=-13-3*Math.tanh(ov/3);q=[q[0]+w*(Math.max(q[0],wr)-q[0]),q[1]];}}return q;};
    g.S=g.sc(H0);g.AC=g.sc(ACJ);
    g.u=[-Math.sin(th),Math.cos(th)];g.nf=[-Math.cos(th),-Math.sin(th)];
    g.uf=[-Math.sin(ps),Math.cos(ps)];g.nff=[-Math.cos(ps),-Math.sin(ps)];
    g.H=function(a,f){return [g.S[0]+g.u[0]*a+g.nf[0]*f,g.S[1]+g.u[1]*a+g.nf[1]*f];};
    g.E=g.H(LH,0);
    g.F=function(a,f){return [g.E[0]+g.uf[0]*a+g.nff[0]*f,g.E[1]+g.uf[1]*a+g.nff[1]*f];};
    /* collarbone: breastbone end to the acromioclavicular joint, a gentle S */
    var d=sub(g.AC,SCJ),L=Math.hypot(d[0],d[1]),dd=[d[0]/L,d[1]/L],down=[dd[1],-dd[0]];if(down[1]<0)down=[-down[0],-down[1]];
    g.C=function(q,off){var bow=0.55*Math.sin(2*Math.PI*q);return add(add(SCJ,d,q),down,bow+(off||0));};
    g.clavDown=down;
    return g;
  }
  /* wrap the middle deltoid round the outside of the head: bow its fibres away from the head where needed */
  function bowAway(O,I,C,clear){
    var Om=O[Math.floor((O.length-1)/2)],o0=O[0],o1=O[O.length-1],Im=I.length>1?mixP(I[0],I[1],0.5):I[0];
    var Oc=O.length%2?Om:mixP(O[O.length/2-1],O[O.length/2],0.5),dl=Math.max(0,clear-segDist(C,Oc,Im));if(dl<=0)return 0;
    var fx=Im[0]-Oc[0],fy=Im[1]-Oc[1],fl2=Math.hypot(fx,fy)||1,n=[-fy/fl2,fx/fl2];if(dot(sub(o1,o0),n)<0)n=[-n[0],-n[1]];
    return (dot(sub(C,Oc),n)>0?-1:1)*dl;}
  function fanAt(O,I,o){return U.fan(WL(O),WL(I),o);}
  var DEF={
    deltoid_mid:function(g){var I=[g.H(10.8,-0.6),g.H(13.6,1.7)],C0=g.sc([-19.2,-0.7]),fv=unit(sub(mixP(I[0],I[1],0.5),C0)),pv=[-fv[1],fv[0]],
        O=[add(C0,pv,-2.3),add(add(C0,fv,-0.6),pv,-0.9),add(add(C0,fv,-0.6),pv,0.9),add(C0,pv,2.3)];
      return {f:fanAt(O,I,{n:7,b0:0.12,bend:bowAway(O,I,g.S,RH+0.9)*K,rest:REST.deltoid_mid}),j:g.S};},
    deltoid_ant:function(g){var O=[g.C(0.62,0.3),g.C(0.8,0.4),g.C(0.97,0.2)],I=[g.H(10.6,0.4),g.H(13.4,0.7)];
      return {f:fanAt(O,I,{n:6,b0:0.1,rest:REST.deltoid_ant}),j:g.S};},
    pec_clav:function(g){var O=[g.C(0.06,0.5),g.C(0.25,0.5),g.C(0.47,0.5)],I=[g.H(5.6,0.4),g.H(7.8,0.4)];
      return {f:fanAt(O,I,{n:6,b0:0.1,drawIn:[1,0],rest:REST.pec_clav}),j:g.S};},
    pec_sternal:function(g){var I1=[g.H(3.6,0.4),g.H(5.6,0.4)],I2=[g.H(2.4,0.4),g.H(3.8,0.4)];
      return {f:fanAt([[-1.7,1.2],[-1.8,6],[-1.9,11],[-2.1,15.6]],I1,{n:7,b0:0.1,drawIn:[0,0],rest:REST.pec_sternal}),
              f2:fanAt([[-2.3,17.4],[-4.6,20.4],[-7.6,22]],I2,{n:5,b0:0.1,drawIn:[0,1],rest:REST.pec_sternal2}),j:g.S};},
    trapezius_upper:function(g){var O=[[-4.4,-12.5],[-5.1,-8.5],[-5.9,-4.6]],I=[g.C(0.6,-0.6),g.sc([-18.2,-1.6])];
      return {f:fanAt(O,I,{n:6,b0:0.08,rest:REST.trapezius_upper}),ip:mixP(I[0],I[1],0.55)};},
    trapezius_lower:function(g){var O=[[-0.5,9],[-0.5,21],[-0.5,33]],I=[g.sc([-7.0,4.2]),g.sc([-8.6,3.7])];
      return {f:fanAt(O,I,{n:6,b0:0.06,rest:REST.trapezius_lower}),ip:mixP(I[0],I[1],0.5)};},
    serratus_ant:function(g){var ins=[[[-7.4,7.6],[-7.6,9.8]],[[-7.8,10.8],[-8.1,12.8]],[[-8.3,13.6],[-8.8,15.4]],[[-9.0,15.8],[-9.5,16.9]]];
      var fs=[13.2,17.4,21.4,25.4].map(function(y,i){var O=[[-13.7,y],[-12.5,y+2.4]],I=ins[i].map(function(p){return g.scw(p,sm((p[1]-7)/5));});
        return fanAt(O,I,{n:3,b0:0.06,rest:REST['serratus_ant'+i]});});
      return {fs:fs,ip:g.scw([-9.2,16.4],1)};},
    supraspinatus:function(g){var o=g.th-g.bl,w2=1-sm((o-20)/40),ins=g.H(-0.9,2.5),w1=g.sc([-16.4,0.95]),w2p=mixP(mixP(w1,ins,0.5),g.sc([-18.6,1.2]),w2);
      return {r:ribbon(WL([g.sc([-8.8,0.9]),g.sc([-12.2,0.9]),w1,w2p,ins]),{tp:0.6*K,td:5.2*K,wt:0.24*K,wb:0.95*K,Lb0:REST.supraspinatus,kmax:1.35}),j:g.S};},
    forearm_flexors:function(g){var P=[g.H(LH-1.0,-2.3),g.F(2.5,-1.3),g.F(8,-0.9),g.F(15,-0.4),g.F(LF-0.3,0),g.F(FC-1.8,0.2)];
      return {r:ribbon(WL(P),{tp:0.8*K,td:12.5*K,wt:0.3*K,wb:1.55*K,Lb0:REST.forearm_flexors,kmax:1.25}),j:g.E};},
    obliques:function(){var P=[[-13.5,22],[-14.1,26.5],[-14.5,31],[-14.7,35],[-14.8,38.2]];
      return {r:ribbon(WL(P),{tp:0.6*K,td:0.8*K,wt:0.5*K,wb:1.25*K,Lb0:REST.obliques,kmax:1.2}),ip:[-14.5,31]};},
    latissimus:function(g){var O=[[-8.4,36.0],[-11.6,34.4],[-14.1,32.0]],I=[g.H(3.4,-0.1),g.H(5.6,-0.1)];
      return {f:fanAt(O,I,{n:6,b0:0.06,rest:REST.latissimus}),j:g.S};},
    triceps:function(g){var bisE=unit([-g.nf[0]-g.nff[0],-g.nf[1]-g.nff[1]]),P=[g.sc([-15.4,6.6]),g.H(2.0,-(RH+0.55)),g.H(9,-2.6),g.H(19,-2.5),g.H(LH-3.5,-2.0),add(g.E,bisE,1.5)];
      return {r:ribbon(WL(P),{tp:2.6*K,td:5.5*K,wt:0.42*K,wb:1.75*K,Lb0:REST.triceps,kmax:1.3}),j:g.S};}
  };
  /* resting shapes: arm hanging, elbow straight */
  var REST={};
  (function(){var g=frames({th:0,el:0,bl:0}),G={sc:g.sc,scw:g.scw,S:g.S,H:g.H,C:g.C,E:g.E,F:g.F,nf:g.nf,nff:g.nff,th:0,bl:0};
    ['deltoid_mid','deltoid_ant','pec_clav','trapezius_upper','trapezius_lower','latissimus'].forEach(function(id){REST[id]=DEF[id](G).f;});
    var p=DEF.pec_sternal(G);REST.pec_sternal=p.f;REST.pec_sternal2=p.f2;
    DEF.serratus_ant(G).fs.forEach(function(f,i){REST['serratus_ant'+i]=f;});
    REST.supraspinatus=DEF.supraspinatus(G).r.Lb;REST.triceps=DEF.triceps(G).r.Lb;
    REST.forearm_flexors=DEF.forearm_flexors(G).r.Lb;REST.obliques=DEF.obliques(G).r.Lb;})();

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr[0].setAttribute('cx',p[0].toFixed(1));pr[0].setAttribute('cy',p[1].toFixed(1));pr[1].setAttribute('cx',p[0].toFixed(1));pr[1].setAttribute('cy',p[1].toFixed(1));}
  function show(el,on){if(el)el.style.display=on?'':'none';}
  function poly(P){return 'M'+P.map(f1).join('L');}

  function update(t,vi){
    vi=vi||0;var v=variants[vi]||variants[0],P=v.pose||{},o=solve(t,v),g=frames(o);g.th=o.th;g.bl=o.bl;
    var sh=[0,0];
    if(P.fixHand){var h0=frames(solve(P.fixAt||0,v)).F(FC,0),h1=g.F(FC,0);sh=[(h0[0]-h1[0])*K,(h0[1]-h1[1])*K];}
    if(fixAny)root.setAttribute('transform','translate('+sh[0].toFixed(2)+','+sh[1].toFixed(2)+')');
    var S=g.S,E=g.E;
    /* trunk outline: neck, the slope of the shoulder to the acromion, the side of the chest; the left side at rest */
    var top=g.sc([-18.6,-2.4]),arm=[-15.0,9.5],R=[[-5.2,-13.5],[-5.9,-7.2],mixP([-10.5,-4.6],top,0.25),top,g.sc([-21.2,1.5]),[-16.5,6.5],arm].concat(WAIST);
    var Lf=WAIST.map(function(q){return [-q[0],q[1]];}).reverse().concat([[15.0,9.5],[16.5,6.5],[21.2,0.6],[18.6,-2.6],[10.5,-4.6],[5.9,-7.2],[5.2,-13.5]]);
    var td=closedSpline(WL(R.concat(Lf)));trunkO.setAttribute('d',td);trunkF.setAttribute('d',td);
    /* arm flesh */
    var Sp=W(S),Ep=W(E);
    line(fCap,W(g.H(1.2,1.4)),W(g.H(1.3,1.4)));line(fUp,W(g.H(2,0.3)),W(g.H(LH-2.5,0)));line(fFo,W(g.F(1.5,0)),W(g.F(LF-1.5,0)));
    /* shoulder blade */
    var sp=SCAP.map(function(q){return W(g.scw([q[0],q[1]],q[2]?sm((q[1]-7)/5):0));});
    scapP.setAttribute('d',closedSpline(sp));
    spineP.setAttribute('d','M'+f1(W(g.sc([-7.4,4.5])))+'Q'+f1(W(g.sc([-11.5,2.0])))+' '+f1(W(g.sc([-15.4,0.4]))));
    acroP.setAttribute('d',closedSpline(ACRO.map(function(q){return W(g.sc(q));})));
    /* collarbone */
    var cl=[];for(var i=0;i<=10;i++)cl.push(W(g.C(i/10,0)));var cd=poly(cl);clavO.setAttribute('d',cd);clavF.setAttribute('d',cd);
    /* socket (rim of the glenoid on the shoulder blade) and arm bones */
    var so=[];for(i=0;i<=6;i++){var a=rad(-48+16*i);so.push(W(g.sc([H0[0]+(RH+0.55)*Math.cos(a),H0[1]+(RH+0.55)*Math.sin(a)])));}
    var sd=poly(so);socket[0].setAttribute('d',sd);socket[1].setAttribute('d',sd);
    line(bHum,W(g.H(1,0)),W(g.H(LH-1.2,0)));at(kHead,Sp);at(kCond,Ep);
    line(bUln,W(g.F(0.6,-0.75)),W(g.F(LF,-0.75)));line(bRad,W(g.F(0.6,0.75)),W(g.F(LF,0.75)));
    /* muscles */
    var out={act:{},read:{}},pa=P.act||{},gain=v.gain||{};
    A.structures.forEach(function(x){var cn=pa[x.id]||x.act,a0=act[cn]?act[cn](t):0;out.act[x.id]=Math.max(0,Math.min(1,a0*(gain[x.id]!=null?gain[x.id]:1)));});
    deepOrder.concat(frontOrder).forEach(function(id){var r=DEF[id](g),a=out.act[id],pts;
      if(id==='serratus_ant'){r.fs.forEach(function(f,j){mus[id][j].set(f,a);});}
      else if(id==='pec_sternal'){mus[id][0].set(r.f,a);mus[id][1].set(r.f2,a);pts=r.f.pts;}
      else if(r.r){mus[id].set(r.r,a);pts=r.r.pts;}else{mus[id].set(r.f,a);pts=r.f.pts;}
      if(!pts&&r.f)pts=r.f.pts;
      (rings[id]||[]).forEach(function(x){if(x.j==='S')x.ring.at(pts,Sp);else if(x.j==='E')x.ring.at(pts,Ep);else if(x.j==='W')x.ring.at(pts,W(g.F(LF,0)));else x.ring.put(W(r.ip));});});
    /* hand and load */
    var fc=W(g.F(FC,0)),uf=g.uf,nff=g.nff;
    fist.setAttribute('cx',fc[0].toFixed(1));fist.setAttribute('cy',fc[1].toFixed(1));
    thumbL.setAttribute('d','M'+f1(W(g.F(FC-1.6,-2.2)))+'L'+f1(W(g.F(FC+1.4,-2.6)))+'M'+f1(W(g.F(FC+2.2,1.8)))+'L'+f1(W(g.F(FC+2.4,-1.4))));
    var ld=P.load;
    show(LD.bar,ld==='bar');show(LD.barS,ld==='bar'&&!!P.barEnds);show(LD.barF,ld==='bar'&&!!P.barEnds);show(LD.cable,ld==='cable');show(LD.cring,ld==='cable');show(LD.db,ld==='dumbbell');show(LD.dbh,ld==='dumbbell');
    show(LD.dbx,ld==='dumbbell-across');show(LD.dbp,ld==='dumbbell-across');show(LD.lever,ld==='handle');show(LD.grip,ld==='handle');
    var pull=[0,1];
    if(ld==='bar'){var be=P.barEnds,by=fc[1];
      if(be){var bx1=be[0]-sh[0],bx2=be[1]-sh[0],bt=(V0.frame?V0.frame[1]:0)-10-sh[1],bh=2.6*K;
        LD.bar.setAttribute('d','M'+bx1.toFixed(1)+','+by.toFixed(1)+'L'+bx2.toFixed(1)+','+by.toFixed(1));
        LD.barS.setAttribute('d','M'+bx1.toFixed(1)+','+bt.toFixed(1)+'L'+bx1.toFixed(1)+','+(by+bh).toFixed(1)+'M'+bx2.toFixed(1)+','+bt.toFixed(1)+'L'+bx2.toFixed(1)+','+(by+bh).toFixed(1));
        LD.barF.setAttribute('d','M'+(bx1-3*K).toFixed(1)+','+(by+bh).toFixed(1)+'L'+(bx1+3*K).toFixed(1)+','+(by+bh).toFixed(1)+'M'+(bx2-3*K).toFixed(1)+','+(by+bh).toFixed(1)+'L'+(bx2+3*K).toFixed(1)+','+(by+bh).toFixed(1));}
      else LD.bar.setAttribute('d','M-30,'+by.toFixed(1)+'L430,'+by.toFixed(1));
      pull=[0,-1];}
    else if(ld==='cable'){var an=P.anchor||[420,560],cp=W(g.F(FC+FR+0.6,0));LD.cable.setAttribute('d','M'+f1(cp)+'L'+f1(an));LD.cring.setAttribute('cx',cp[0].toFixed(1));LD.cring.setAttribute('cy',cp[1].toFixed(1));pull=unit(sub(an,cp));}
    else if(ld==='dumbbell'){[LD.db,LD.dbh].forEach(function(e){e.setAttribute('cx',fc[0].toFixed(1));e.setAttribute('cy',fc[1].toFixed(1));});}
    else if(ld==='dumbbell-across'){var c0=g.F(FC,0);LD.dbx.setAttribute('d','M'+f1(W(add(c0,nff,-8.5)))+'L'+f1(W(add(c0,nff,8.5))));
      LD.dbp.setAttribute('d','M'+f1(W(add(add(c0,nff,-7.4),uf,-4.6)))+'L'+f1(W(add(add(c0,nff,-7.4),uf,4.6)))+'M'+f1(W(add(add(c0,nff,7.4),uf,-4.6)))+'L'+f1(W(add(add(c0,nff,7.4),uf,4.6))));}
    else if(ld==='handle'){var c1=g.F(FC,0),e1=add(c1,nff,6.5),e2=add(c1,nff,-6.5);if(e2[0]>e1[0]){var tq=e1;e1=e2;e2=tq;}var lv=add(e2,[0,1],9);
      LD.grip.setAttribute('d','M'+f1(W(e1))+'L'+f1(W(e2)));LD.lever.setAttribute('d','M'+f1(W(e2))+'L'+f1(W(lv))+'L'+f1(W(add(lv,[-1,0.3],7))));}
    var lk=1;if(P.loadTrack&&T[P.loadTrack])lk=Math.max(0,Math.min(1,T[P.loadTrack](t)));
    if(arrow){show(arrow,P.arrow);show(arrowT,P.arrow);
      if(P.arrow){var len=(P.arrowLen||40)*lk,a0p=add(fc,pull,FR*K+(ld==='dumbbell'?2.4*K:3)),b0p=add(a0p,pull,len),nn=[-pull[1],pull[0]],hk=Math.min(1,len/14),h1=add(add(b0p,pull,-7*hk),nn,5*hk),h2=add(add(b0p,pull,-7*hk),nn,-5*hk);
        arrow.setAttribute('d','M'+f1(a0p)+'L'+f1(b0p)+'M'+f1(h1)+'L'+f1(b0p)+'L'+f1(h2));
        var tp2=add(b0p,pull,6),al=Math.abs(pull[0])<0.35?'middle':pull[0]<0?'end':'start';arrowT.setAttribute('x',tp2[0].toFixed(1));arrowT.setAttribute('y',(tp2[1]+(pull[1]>0.35?9:pull[1]<-0.35?-2:4)).toFixed(1));arrowT.setAttribute('text-anchor',al);
        arrowT.textContent=P.forceText||(ld==='cable'?'pull of the cable':ld==='bar'?'bar holds the hand':'pull of the weight');
        if(P.loadTrack){arrowT.setAttribute('opacity',sm(lk*2.5).toFixed(3));arrow.setAttribute('opacity',sm(lk*4).toFixed(3));}}}
    if(edgeA){var Ed=P.edge;show(edgeA,!!Ed);show(edgeT,!!Ed);
      if(Ed){var el2=(Ed.len||40)*lk,ek=Math.min(1,el2/14),ex=Ed.x,ey=Ed.y,eb=ey+el2;
        edgeA.setAttribute('d','M'+ex+' '+ey+'L'+ex+' '+eb.toFixed(1)+'M'+(ex-5*ek).toFixed(1)+' '+(eb-7*ek).toFixed(1)+'L'+ex+' '+eb.toFixed(1)+'L'+(ex+5*ek).toFixed(1)+' '+(eb-7*ek).toFixed(1));
        edgeT.setAttribute('x',ex-6);edgeT.setAttribute('y',ey+4);edgeT1.textContent=Ed.text||'';edgeT2.setAttribute('x',ex-6);edgeT2.textContent=Ed.text2||'';
        if(P.loadTrack){edgeT.setAttribute('opacity',sm(lk*2.5).toFixed(3));edgeA.setAttribute('opacity',sm(lk*4).toFixed(3));}}}
    /* labels */
    var anchors={acromion:W(g.sc([-19.4,-1.3])),clavicle:W(g.C(0.42,0)),sternum:W([0,9]),ribs:W([-12.6,13.4]),socket:W(g.sc([-15.0,3.9])),spine:W(g.sc([-10.5,2.6])),
      blade:W(g.scw([-9.4,16.6],1)),humerus:W(g.H(LH*0.6,0)),elbow:Ep,fist:fc,neck:W([-4.6,-10]),
      wrist:W(g.F(LF,0)),waist:W([-14.5,31]),crest:W([-12.6,37.4])};
    for(var an in anchors)anchors[an]=[anchors[an][0]+sh[0],anchors[an][1]+sh[1]];
    if(ld==='bar'){var bxs=P.barEnds?P.barEnds:[fc[0]+sh[0]-120,fc[0]+sh[0]+120];anchors.bar=[bxs[0]+(bxs[1]-bxs[0])*0.12,fc[1]+sh[1]];}
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));
      lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    out.read.arm=Math.round(o.th)+'°';out.read.blade=Math.round(o.bl)+'°';out.read.joint=Math.round(o.th-o.bl)+'°';
    out.read.elbow=o.el<0.6?'straight':Math.round(o.el)+'° bent';
    out.read.load=Math.round(lk*100)+'%';
    return out;
  }
  var fr=V0.frame;
  return {update:update,viewBox:fr?fr.join(' '):'0 0 400 440'};
}
U.rigs['torso-front']=torsoFront;
})();
