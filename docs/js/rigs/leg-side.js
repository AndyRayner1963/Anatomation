/* Rig: left leg from the inside (medial side), toes to the right of the picture.
   Pelvis, thigh bone (femur), kneecap (patella) with its tendon, shin bone (tibia), and the foot as heel block,
   midfoot block and toes (the foot-inside rig's outlines, scaled). Hip, knee, ankle and toe joints move in the
   plane of the page.

   SCALE: 3.6 px to the centimetre (thigh bone 150 px = 42 cm hip to knee; shin 135 px = 37.5 cm knee to ankle;
   foot 91 px heel to toe tip; ankle joint 26 px above the sole). View box 0 0 400 440.

   ANGLES (all in degrees). Directions in the picture: 0 points right, 90 points down (screen y grows downwards).
     hip   : hip flexion, 0 = thigh in line with the trunk, positive = thigh brought forward ("bent").
     knee  : knee flexion, 0 = straight, positive = bent.
     ankle : positive = foot-up (dorsiflexion), negative = foot-down (plantarflexion), 0 = shin at right angles to the sole.
     trunk : trunk lean from upright, positive = leaning forward (towards the toes), negative = reclined back.
   Readouts report the angles of the bones as drawn, so a closed chain shows the true resulting ankle angle.

   POSE FIELDS (variant.pose). Every family sets "mode"; the other fields each mode reads are listed with it.
     mode "press"       Leg press. Pelvis fixed; foot flat on a plate that slides along a rail; knee from track "knee";
                        hip and ankle solved so the sole stays exactly on the plate.
        hip [x,y]         hip joint centre.             trunk     trunk lean (negative = reclined).
        sled              direction the plate moves away from the hip (degrees, e.g. -40 = up and right).
                          The plate face is square to the rail; toes point along sled-90.
        plate [x,y]       a reference point on the plate face at rail position 0 (choose it near mid-range).
        footAt            distance (px) along the plate face, towards the toes, from the reference point to the
                          heel contact. Larger = feet higher on the plate.
        plateSpan [a,b]   extent of the plate face along the toe direction from the reference point (default [-70,150]).
        plateTilt         tilt of the plate face from square to the rail (degrees, default 0; positive turns the
                          top of the plate away from the user, as on many sleds).
     mode "calf-press"  Calf raise on the leg press. As "press", but only the ball of the foot is on the plate, at its
                        lower edge; knee held at pose.knee; ankle from track "ankle"; the hip angle and plate position
                        are solved. Toes stay flat on the plate (they bend up as the heel rises).
        hip, trunk, sled, plate, plateSpan as "press";  ballAt  distance along the plate face to the ball contact;
        knee              knee angle held (degrees).
     mode "seated-calf" Seated calf raise. Pelvis fixed; ball of the foot fixed on the edge of a block; ankle from
                        track "ankle"; thigh and knee solved (the knee and thigh pad rise as the heel rises).
        hip, trunk;  ball [x,y] ball contact point;  footAngle  slope of the block top (0 = level).
     mode "open"        Seated machines (leg extension, hamstring curl). Pelvis fixed; hip from track "hip" or
                        pose.hipFlex; knee from track "knee"; ankle from track "ankle" or pose.ankle (default 0).
        hip, trunk, hipFlex, ankle.
     mode "fixed-foot"  Squat machine, box squat, step-up. Foot fixed flat on floor, step or plate; the hip travels
                        along a straight line as the knee bends (knee from track "knee"); trunk from track "trunk"
                        or pose.trunk.
        foot [x,y]        heel contact point.  footAngle  slope of the surface under the foot (0 = level;
                          negative = toes higher than heel).
        hip [x,y]         a point on the hip's line of travel (choose it near the top position).
        hipDir            direction the hip moves as the knee bends (degrees; 90 = straight down,
                          120 = down and back, 50 = down and forwards along a sloping rail).
     mode "bridge"      Hip thrust. The upper back rests across a fixed pivot (the bench edge); the foot is fixed flat on the
                        floor; the hip is placed by the trunk's tilt from track "tilt", and the knee is solved. Trunk and
                        thigh in line gives hip 0.
        pivot [x,y]       contact point of the back on the bench edge.  backLen  distance up the trunk from the hip to the
                          pivot (default 150).  backAt  depth of the back surface from the trunk's centre line (default -46).
        foot [x,y], footAngle   as "fixed-foot".  head  false hides the simple head drawn beyond the trunk (default shown).
                          Gluteus maximus in this mode: as the hip straightens (45 to 5 degrees bent) its centre line eases
                          onto the straight chord from origin to insertion, so it reads as one band shortening, with no kink.
        barAt [x,y]       "bar": centre of the bar in the pelvis frame (x towards the front of the body, y down the body
                          towards the thighs; default [46,10]).
     OPTIONAL, any mode:
        track {name: dataTrack}   this variant reads data.tracks[dataTrack] wherever the rig reads track "name"
                          (knee, hip, ankle, trunk, tilt, force, cop). Default: the rig's own names.
        act {structureId: curve}  this variant's activity curve for that structure, in place of the structure's "act".
        other {..}        a second leg, pale, behind the working leg (bones and flesh only; no muscles, rings or labels).
                          It hangs from the same hip. Its foot touches a fixed point with the ankle held at a set angle:
           front            true: draw it IN FRONT of the working leg instead (the leg nearer the viewer, as in the lunge
                            seen from the inside of the front leg), as edges only: bone and skin outlines with no fill, so
                            every muscle of the working leg shows through; rings and labels stay on top. Default false.
           foot [x,y]       the contact point.
           contact          "ball" (default: ball of the foot on the floor, toes kept flat on it) or "instep" (the top of
                            the forefoot resting on a bench edge, for the rear-foot-raised split squat).
           ankle            ankle angle held (degrees, sign as above; default -20), or ankleTrack: a data track name.
           floorAngle       slope of the surface under the toes for "ball" (default 0).
        rearBench [a,b]   "rear-bench": the bench under other.foot runs from x+a to x+b (default [-55,30]); floor at foot.
        benchLen          "bench": length of the bench top back from the pivot (default 170).
        cableAnchor [x,y] "cable": the low pulley.
        arm {..}          "cable": an arm that hangs from the shoulder and places the hand (use this; it replaces handleAt).
                          A straight arm of fixed length runs from a shoulder point on the trunk to the grip. The hand lies
                          on the circle the arm describes about the shoulder: the arm points from the shoulder straight at
                          the pulley, unless that would put the hand further back than a limit line running along the
                          thigh at handMin in front of the thigh's long axis (thigh frame, the line between the thighs);
                          then the hand sits where the circle meets that line, at the crossing further down the thigh.
                          No other limit is applied (the cable only ever pulls the hand back). Pure in t, no jumps.
           shoulder         distance up the trunk from the hip joint to the shoulder joint, px (default 180 = 50 cm;
                            the shoulder joint is roughly 48 to 52 cm above the hip joint in an adult: from memory).
           shoulderFw       shoulder forward (+) or back (-) of the trunk's line through the hip, px (default 0).
           len              shoulder joint to grip, px (default 223 = 62 cm; about 60 to 65 cm in an adult: from memory).
           handMin          the limit line's distance in front of the thigh's long axis, px (default 0).
                          The arm, cable and handle are drawn IN FRONT of the leg (they are at the body's midline, nearer
                          the viewer than the left leg): the arm as upper arm (shoulder to half way), forearm and fist, all
                          on the one straight line from shoulder to grip, each a faint outline (fill 30% opacity) with a
                          dark edge, and a ring at the shoulder joint; the cable as a thin line from the grip to the
                          pulley; the handle short. The shape is drawing only: shoulder, grip and cable line are as above.
                          Without "arm" the old rule applies: handleAt [x,y] the handle in the pelvis frame (default
                          [30,40]); shoulderAt [x,y] the shoulder in the pelvis frame (default [0,-(trunkLen-30)]); one pale
                          straight arm from shoulder to handle, all drawn BEHIND the leg. No live family uses it.
     Every mode:
        props [..]        props to draw, from: "press-seat", "plate", "rail" (under the plate's sled, or behind the
                          back pad along the hip's line in "fixed-foot"), "seat", "back-pad", "foot-plate",
                          "floor", "step", "box", "block", "shin-pad", "ankle-pad", "thigh-pad",
                          "bench" (bridge: top edge at the pivot), "bar" (end on, with a pad, in the hip crease),
                          "rear-bench" (under the other foot), "cable" (pulley, cable and handle, with an arm: see "arm").
        seatDrop, seatLen   "seat": seat top this far below the hip (default 27) and length forwards (default 110).
        stepH             "step": height of the step (px, default 90).  The floor is drawn at its foot.
        padAt             "shin-pad"/"ankle-pad": distance down the shin from the knee (default 112);
        thighPadAt        "thigh-pad": distance down the thigh from the hip (default 118).
        trunkLen          length of the trunk outline above the hip (default 240 = 67 cm; it may run out of the frame).
                          200 (56 cm) ends the outline just above a shoulder joint at 50 cm. No head is drawn except in "bridge",
                          or where head is true.
        head              true (any mode but "bridge"): a simple neck and head beyond the end of the trunk outline: neck
                          36 px wide, reaching 34 px past the trunk's end; head an oval 80 px long and 68 px deep, centred
                          70 px past the trunk's end (drawn sizes, not measured). Default: none.
        frame [x,y,w,h]   read from the FIRST variant only: the view box (default [0,0,400,440]). Use it to crop
                          empty space so the page fits a phone; normally w 400 and h at most 440. A figure that does not
                          fit (the pull-through with its full trunk) may use a larger frame, keeping h/w near 1: the stage
                          scales to the phone, so a larger frame only draws the figure smaller. A frame that reaches past
                          x -20 or 420 makes the floor line run on past both edges.
        view [s,x,y]      optional, per variant: draw this variant s times larger, with the world point [x,y] at the centre
                          of the frame (one transform on a root group, fixed for the variant, so pure in t). Labels, rings
                          and line widths scale with it. Use it where one variant needs closer framing than the frame set
                          by the first variant (the knee-straight calf raise); say so in the variant's note.
        forceText         label beside the contact-force arrow (default "push of the plate").
        forceAlign        "start" (default: label to the right of the arrow's tail), "end" or "middle" (label beyond the tail).

   TRACKS (data.tracks), keyframes [[percent, value], ...]:
        knee, hip, ankle, trunk   joint angles as above (each read only by the modes listed).
        tilt                      "bridge": the trunk's slope from level, positive = hips lower than the shoulders.
        force                     size of the contact-force arrow, 0 to about 1.5 (1 = 46 px). 0 hides it.
        cop                       where along the sole the force acts: 0 = under the heel, 1 = under the ball of the foot.
   READOUT KEYS the rig fills: hip, knee, ankle ("95° bent", "12° foot-up"); cop (heel, mid-foot or ball of the foot);
        gastroc, soleus, rectus (rectus femoris), hams (hamstrings): length of that muscle-tendon unit as % of its
        length standing upright; trunk (lean from upright: "32° forward", "upright", "10° back"). A straightened hip
        past 0 reads "5° extended".
        lever ("cable" only): the cable's leverage at the hip, the distance in cm from the drawn hip joint to the drawn
        cable line (grip to pulley): "12 cm, bends hip" when the pull tends to tip the trunk forward (resisted by the
        hip's straightening muscles), "3 cm, straightens hip" when the line passes on the other side of the hip joint,
        "through the hip" under 0.5 cm, "none" without a cable.
        The player has a label for "ankle" only: give readoutLabels for the others.

   STRUCTURE IDS (colours are fixed for every family on this rig):
        vasti           three one-joint quadriceps, front of thigh, through the kneecap to the shin   red    #c0504d  ring: knee
        rectus_femoris  two-joint quadriceps, front lower spine of the hip bone to the shin           amber  #d0872a  rings: hip, knee
        gluteus_max     gluteus maximus, back of pelvis and sacrum to the upper thigh bone            blue   #4f63c6  ring: hip
        hamstrings      sitting bone to the top of the shin, behind the knee                          green  #4e9a5a  rings: hip, knee
        gastrocnemius   back of the thigh bone above the knee to the heel bone (Achilles tendon)       violet #8a5fb0  rings: knee, ankle
        soleus          back of the shin to the heel bone (Achilles tendon), deep to gastrocnemius     teal   #3a9a9a  ring: ankle
        adductor_magnus sitting bone and lower pubic bone to the back of the thigh bone and the adductor     violet #8a5fb0  ring: hip
                        tubercle above the inside of the knee; drawn nearest, narrow, over the hamstrings
                        (only in families that do not list gastrocnemius)
        tib_post        tibialis posterior, back of the shin, behind the inside ankle bone, navicular red    #c0504d  ring: ankle
                        (only in families that do not list vasti)
        plantar_fascia  heel bone to the base of the toes, wound round the big-toe joint               blue   #4f63c6  ring: big-toe joint
                        (only in families that do not list gluteus_max)
        Ids the rig does not know are ignored (their activity is still reported to the key).
   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?:{variantId:{dx,dy,align}}}):
        crest, sitting, spine (front lower spine of the hip bone), femur, kneecap, shin, ankleBone, heel, navicular, ball, toe.
*/
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,mixC=U.mixC,mixCHex=U.mixCHex,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
var LT=150,LS=135,KF=0.30,MASKN=0;
/* Foot points in the foot-inside rig's coordinates (1 px to the millimetre there; ankle centre at 120,264). */
var R={A:[120,264],HC:[82,352],BC:[288,352],MH:[286,326],AT0:[69,306],PF0:[96,333],PF1:[300,337],NT:[178,297],TT:[361,342]};
var FOOT={
 rear:['M68,318C66,304 70,292 78,288C92,282 104,280 114,284C126,290 140,292 152,297C156,303 155,310 150,314C132,318 112,326 98,336C88,341 76,340 71,332C68,327 67,322 68,318Z',
       'M98,268C98,256 108,248 120,248C132,248 141,254 144,262C152,264 162,268 168,276C171,283 168,290 161,291C150,292 140,288 132,286C120,288 106,286 100,280C98,276 98,272 98,268Z'],
 fore:['M170,270C176,265 184,266 187,272C189,280 188,290 184,296C180,301 173,300 171,295C174,288 174,278 170,270Z',
       'M189,273C196,270 206,272 212,277C214,285 213,294 210,300C202,302 194,301 189,297C191,290 191,281 189,273Z',
       'M214,277C222,275 228,279 234,285C248,296 264,305 278,311C288,311 297,317 298,326C299,335 291,340 283,338C275,337 271,331 268,325C252,318 236,311 222,304C216,303 212,301 211,298C213,291 213,284 214,277Z'],
 hal:['M296,319C302,316 310,318 318,323C324,326 329,329 330,334C330,340 325,342 320,341C312,340 304,338 298,336C293,333 293,324 296,319Z',
      'M331,330C338,329 346,332 351,337C353,341 351,345 346,345C340,345 334,343 331,341C329,338 329,333 331,330Z']
};
var FSKIN=[['S',LS-5.4,9],['F',178,256],['F',224,268],['F',282,301],['T',320,315],['T',352,329],['T',361,342],['T',352,351],['T',322,351],
           ['F',292,352],['F',262,350.5],['F',226,345],['F',184,344],['F',128,348],['F',90,352],['F',64,345],['F',57,318],['F',64,290],['S',LS-7.8,-15.6]];
function dir(a){a=rad(a);return [Math.cos(a),Math.sin(a)];}
function add(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];}
function ang(v){return deg(Math.atan2(v[1],v[0]));}
function unit(v){var l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];}
function wrapAng(a){while(a>180)a-=360;while(a<-180)a+=360;return a;}
/* Frame: origin O, x-axis e1, y-axis e2 (world units); M maps foot-inside rig coordinates into the world. */
function footM(A,thF){var e1=dir(thF),e2=dir(thF+90);return mulM([e1[0],e1[1],e2[0],e2[1],A[0],A[1]],[KF,0,0,KF,-R.A[0]*KF,-R.A[1]*KF]);}
function legRig(svg,A,opt){
  opt=opt||{};
  var T={},act={},k;for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  function tr(name,t,def){return T[name]?T[name](t):def;}
  /* a variant may name its own tracks (pose.track {rigName: dataName}) and activity curves (pose.act {structureId: curveName}) */
  function trkOf(v,name){var m=v.pose.track;return T[(m&&m[name])||name];}
  function trv(v,name,t,def){var f=trkOf(v,name);return f?f(t):def;}

  /* ---------- solving the chain ---------- */
  function triangle(P0,P1,L1,L2){ /* knee position: first link from P0 (length L1), second to P1 (length L2), knee bent forwards */
    var D=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]),c=(L1*L1+D*D-L2*L2)/(2*L1*D);c=Math.max(-1,Math.min(1,c));
    return ang([P1[0]-P0[0],P1[1]-P0[1]])-deg(Math.acos(c));}
  function lineRoot(P,u,C,D,far){ /* s so that |P + u s - C| = D */
    var w=[P[0]-C[0],P[1]-C[1]],b=w[0]*u[0]+w[1]*u[1],c=w[0]*w[0]+w[1]*w[1]-D*D,q=Math.sqrt(Math.max(0,b*b-c));return far?-b+q:-b-q;}
  function footVec(thF,p){var M=footM([0,0],thF);return ap(M,p);} /* vector from the ankle centre to foot point p */
  function solve(t,v){
    var P=v.pose,m=P.mode,o={toe:0,s:0};
    var tf=trkOf(v,'trunk'),trunk=tf&&(m==='fixed-foot')?tf(t):(P.trunk||0);o.tu=-90+trunk;
    function tr(name,t,def){return trv(v,name,t,def);}
    if(m==='open'){
      o.H=P.hip;var hip=tr('hip',t,P.hipFlex||90),kn=tr('knee',t,0),an=tr('ankle',t,P.ankle||0);
      o.thT=o.tu+180-hip;o.thS=o.thT+kn;o.thF=o.thS-90-an;
    }else if(m==='press'){
      o.H=P.hip;var kn2=tr('knee',t,10),D=Math.sqrt(LT*LT+LS*LS+2*LT*LS*Math.cos(rad(kn2))),u=dir(P.sled);
      o.thF=P.sled-90+(P.plateTilt||0);var vv=dir(o.thF),C0=add(P.plate,vv,P.footAt),A0=ap(footM([0,0],o.thF),R.HC);A0=[C0[0]-A0[0],C0[1]-A0[1]];
      o.s=lineRoot(A0,u,o.H,D,true);var Ak=add(A0,u,o.s);o.thT=triangle(o.H,Ak,LT,LS);var K=add(o.H,dir(o.thT),LT);o.thS=ang([Ak[0]-K[0],Ak[1]-K[1]]);
    }else if(m==='calf-press'){
      o.H=P.hip;var kn3=P.knee||0,an3=tr('ankle',t,0),u3=dir(P.sled),pl=P.sled-90+(P.plateTilt||0);
      /* hip-to-ball vector with the thigh pointing at angle 0 */
      var thS0=kn3,thF0=thS0-90-an3,V0=add(add([0,0],dir(0),LT),dir(thS0),LS);V0=[V0[0]+footVec(thF0,R.BC)[0],V0[1]+footVec(thF0,R.BC)[1]];
      var r3=Math.hypot(V0[0],V0[1]),B0=add(P.plate,dir(pl),P.ballAt);o.s=lineRoot(B0,u3,o.H,r3,true);var B=add(B0,u3,o.s);
      o.thT=ang([B[0]-o.H[0],B[1]-o.H[1]])-ang(V0);o.thS=o.thT+kn3;o.thF=o.thS-90-an3;o.toe=Math.max(0,wrapAng(o.thF-pl));
    }else if(m==='seated-calf'){
      o.H=P.hip;var an4=tr('ankle',t,0),fa=P.footAngle||0,W0=add([0,0],dir(0),LS),fv=footVec(-90-an4,R.BC);W0=[W0[0]+fv[0],W0[1]+fv[1]];
      var rK=Math.hypot(W0[0],W0[1]);o.thT=triangle(o.H,P.ball,LT,rK);var K4=add(o.H,dir(o.thT),LT);
      o.thS=ang([P.ball[0]-K4[0],P.ball[1]-K4[1]])-ang(W0);o.thF=o.thS-90-an4;o.toe=Math.max(0,wrapAng(o.thF-fa));
    }else if(m==='bridge'){ /* hip thrust: upper back on a fixed pivot, foot flat and fixed, hip placed by the trunk's tilt */
      o.tu=180+tr('tilt',t,0);var bf=dir(o.tu+90),bu=dir(o.tu),bq=P.backAt!=null?P.backAt:-46,bl=P.backLen||150;
      o.H=[P.pivot[0]-bf[0]*bq-bu[0]*bl,P.pivot[1]-bf[1]*bq-bu[1]*bl];o.thF=P.footAngle||0;
      var a6=ap(footM([0,0],o.thF),R.HC),A6=[P.foot[0]-a6[0],P.foot[1]-a6[1]];o.thT=triangle(o.H,A6,LT,LS);
      var K6=add(o.H,dir(o.thT),LT);o.thS=ang([A6[0]-K6[0],A6[1]-K6[1]]);
    }else{ /* fixed-foot */
      var kn5=tr('knee',t,0),D5=Math.sqrt(LT*LT+LS*LS+2*LT*LS*Math.cos(rad(kn5)));o.thF=P.footAngle||0;
      var a5=ap(footM([0,0],o.thF),R.HC),A5=[P.foot[0]-a5[0],P.foot[1]-a5[1]];
      o.s=lineRoot(P.hip,dir(P.hipDir),A5,D5,false);o.H=add(P.hip,dir(P.hipDir),o.s);o.thT=triangle(o.H,A5,LT,LS);
      var K5=add(o.H,dir(o.thT),LT);o.thS=ang([A5[0]-K5[0],A5[1]-K5[1]]);
    }
    o.K=add(o.H,dir(o.thT),LT);o.A=add(o.K,dir(o.thS),LS);o.mode=m;
    o.hip=wrapAng(o.tu+180-o.thT);o.knee=wrapAng(o.thS-o.thT);o.ankle=wrapAng(o.thS-90-o.thF);
    return o;
  }
  /* The other leg (pose.other): hangs from the same hip; its foot touches a fixed point (ball of the foot on the floor,
     or the top of the forefoot on a bench) with the ankle held at a set angle, so knee-to-contact is one rigid link. */
  var CONTACT={ball:R.BC,instep:[252,284]};
  function solveOther(t,v,o){
    var Q=v.pose.other,c=CONTACT[Q.contact||'ball']||R.BC,an=Q.ankleTrack&&T[Q.ankleTrack]?T[Q.ankleTrack](t):(Q.ankle!=null?Q.ankle:-20);
    var fv=footVec(-90-an,c),W0=[LS+fv[0],fv[1]],r=Math.hypot(W0[0],W0[1]),B=Q.foot,q={H:o.H,tu:o.tu,toe:0};
    q.thT=triangle(o.H,B,LT,r);q.K=add(o.H,dir(q.thT),LT);q.thS=ang([B[0]-q.K[0],B[1]-q.K[1]])-ang(W0);q.thF=q.thS-90-an;
    q.A=add(q.K,dir(q.thS),LS);if((Q.contact||'ball')==='ball')q.toe=Math.max(0,wrapAng(q.thF-(Q.floorAngle||0)));
    q.hip=wrapAng(q.tu+180-q.thT);q.knee=wrapAng(q.thS-q.thT);q.ankle=an;return q;
  }
  /* Frames for a solved state: point helpers in pelvis (x forwards, y downwards along the trunk), thigh (a down the
     bone, n forwards), shank (the same) and foot (foot-inside rig coordinates). */
  function frames(o){
    var g={o:o},fw=dir(o.tu+90),up=dir(o.tu),ta=dir(o.thT),tn=dir(o.thT-90),sa=dir(o.thS),sn=dir(o.thS-90);
    g.fw=fw;g.up=up;g.ta=ta;g.tn=tn;g.sa=sa;g.sn=sn;
    g.Pv=function(x,y){return [o.H[0]+fw[0]*x-up[0]*y,o.H[1]+fw[1]*x-up[1]*y];};
    g.T=function(a,n){return [o.H[0]+ta[0]*a+tn[0]*n,o.H[1]+ta[1]*a+tn[1]*n];};
    g.S=function(a,n){return [o.K[0]+sa[0]*a+sn[0]*n,o.K[1]+sa[1]*a+sn[1]*n];};
    g.MF=footM(o.A,o.thF);g.MT=mulM(g.MF,rotM(R.MH,rad(-o.toe)));
    g.F=function(x,y){return ap(g.MF,[x,y]);};g.Tt=function(x,y){return ap(g.MT,[x,y]);};
    g.MP=[fw[0],fw[1],-up[0],-up[1],o.H[0],o.H[1]];
    /* patella: in the groove of the thigh bone, sliding down round it as the knee bends */
    var pa=o.thT-90+(-20+0.6*Math.max(0,o.knee));g.Pc=add(o.K,dir(pa),15);g.pt=dir(pa+90);g.pAng=pa+90;
    g.Ptop=add(g.Pc,g.pt,-8);g.Pbot=add(g.Pc,g.pt,8);g.tub=g.S(22,8);
    return g;
  }
  /* "bridge" only (hip thrust): gluteus maximus as one smooth band as it shortens. With the hip bent past 45 degrees the
     centre line is the usual one (origin, a point behind the pelvis, a wrap point 20 px behind the hip on the bisector,
     insertion). As the hip straightens (45 to 5 degrees, weight k) the second point slides onto the straight chord from
     origin to wrap point, and the wrap point is taken on the chord from that point to the insertion whenever the chord
     passes more than 20 px behind the hip. The larger distance is used, so the change is continuous in t and there is no
     kink at the top. Origin and insertion are the usual points. */
  function gmBridge(g){var O=g.Pv(-40,-26),a0=g.Pv(-38,-4),b=g.T(32,-13),H=g.o.H,k=sm((45-g.o.hip)/40),a=mixP(a0,O,k),
      u=unit(neg([g.fw[0]+g.tn[0],g.fw[1]+g.tn[1]])),d=[b[0]-a[0],b[1]-a[1]],den=u[0]*d[1]-u[1]*d[0],r=20;
    if(Math.abs(den)>1e-6){var w=[a[0]-H[0],a[1]-H[1]],sR=(w[0]*d[1]-w[1]*d[0])/den,kk=(w[0]*u[1]-w[1]*u[0])/den;if(kk>=0&&kk<=1)r=Math.max(20,Math.min(sR,60));}
    var W=[H[0]+u[0]*r,H[1]+u[1]*r],e=[W[0]-O[0],W[1]-O[1]],ee=e[0]*e[0]+e[1]*e[1]||1,q=Math.max(0,Math.min(1,((a0[0]-O[0])*e[0]+(a0[1]-O[1])*e[1])/ee));
    return [O,mixP(a0,[O[0]+e[0]*q,O[1]+e[1]*q],k),W,b,g.T(50,-7)];}
  function bis(a,b,J,r){var u=unit([a[0]+b[0],a[1]+b[1]]);return [J[0]+u[0]*r,J[1]+u[1]*r];}
  function neg(v){return [-v[0],-v[1]];}

  /* ---------- muscles: centre lines from origin to insertion ---------- */
  var DEF={
    gluteus_max:{P:function(g){return g.o.mode==='bridge'?gmBridge(g):[g.Pv(-40,-26),g.Pv(-38,-4),bis(neg(g.fw),neg(g.tn),g.o.H,20),g.T(32,-13),g.T(50,-7)];},tp:3,td:8,wt:3.5,wb:10,J:['H']},
    hamstrings:{P:function(g){return [g.Pv(-15,25),g.T(40,-17),g.T(95,-18),g.T(128,-13),bis(neg(g.tn),neg(g.sn),g.o.K,14),g.S(16,-5)];},tp:16,td:24,wt:2.6,wb:10.5,J:['H','K']},
    vasti:{P:function(g){return [g.T(28,3),g.T(70,7),g.T(112,9),g.Ptop,g.Pc,g.Pbot,g.tub];},tp:2,td:40,wt:3,wb:12.5,J:['K']},
    rectus_femoris:{P:function(g){return [g.Pv(9,-14),g.T(30,20),g.T(85,23),g.T(122,16),g.Ptop,g.Pc,g.Pbot,g.tub];},tp:14,td:44,wt:2.4,wb:8.5,J:['H','K']},
    gastrocnemius:{P:function(g){return [g.T(LT-12,-9),bis(neg(g.tn),neg(g.sn),g.o.K,14),g.S(30,-17),g.S(62,-19),g.S(96,-12),g.S(LS-12,-10),g.F(R.AT0[0],R.AT0[1])];},tp:10,td:62,wt:2.6,wb:10.5,J:['K','A']},
    soleus:{P:function(g){return [g.S(14,-7),g.S(45,-11),g.S(80,-13),g.S(LS-14,-9),g.F(R.AT0[0],R.AT0[1])];},tp:6,td:30,wt:2.6,wb:7.5,J:['A']},
    adductor_magnus:{P:function(g){return [g.Pv(-6,27),g.T(30,-11),g.T(80,-10),g.T(122,-8),g.T(LT-14,-6)];},tp:6,td:22,wt:2.2,wb:6.5,J:['H']},
    tib_post:{P:function(g){return [g.S(22,-4),g.S(55,-6),g.S(92,-6),g.S(LS-12,-6),g.S(LS+3,-7),g.F(140,300),g.F(R.NT[0],R.NT[1])];},tp:6,td:66,wt:2,wb:5,J:['A']}
  };
  var ALL=['gluteus_max','hamstrings','vasti','rectus_femoris','soleus','gastrocnemius','tib_post','adductor_magnus'];
  var order=(A.drawOrder||A.structures.map(function(x){return x.id;})).filter(function(id){return DEF[id]&&byId[id];});
  var hasPF=!!byId.plantar_fascia;

  /* ---------- layers ---------- */
  var poses=A.variants.map(function(v){return v.pose;}),PR={};poses.forEach(function(p){(p.props||[]).forEach(function(n){PR[n]=1;});});
  var anyOther=poses.some(function(p){return !!p.other;}),anyBridge=poses.some(function(p){return p.mode==='bridge';}),anyArm=!!PR['cable'],
      anyReach=poses.some(function(p){return !!p.arm&&(p.props||[]).indexOf('cable')>=0;});
  var anyBack=poses.some(function(p){return !!p.other&&!p.other.front;}),anyFront=poses.some(function(p){return !!p.other&&!!p.other.front;}),
      anyView=poses.some(function(p){return !!p.view;}),anyHead=poses.some(function(p){return p.mode!=='bridge'&&p.head===true;});
  /* pose.view: everything is drawn in one root group, scaled about a point; only when a variant names a view */
  var root=anyView?s('g',{},svg):svg;
  /* every new layer is created only when a variant uses it, so families without these features draw exactly as before */
  var gProp=s('g',{},root),gOth=anyBack?s('g',{opacity:0.5},root):null,gFO=s('g',{},root),gFF=s('g',{},root),gArm=anyArm?s('g',{},root):null,gPad=s('g',{},root),gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},root),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},root),
      gFoot=s('g',{},root),gMus=s('g',{},root),gPat=s('g',{},root),gBar=PR['bar']?s('g',{},root):null,gFront=anyReach?s('g',{},root):null,gOthF=anyFront?s('g',{},root):null,gX=s('g',{},root),gOver=s('g',{},root),gLab=s('g',{},root);
  var DK='#3c4045',MD='#62676d',LG='#b9b6b0';
  function prop(tag,attrs,parent){return s(tag,attrs,parent||gProp);}
  var props={};
  if(PR['rail'])props.rail=prop('path',{stroke:LG,'stroke-width':5,'stroke-linecap':'round',fill:'none'});
  if(PR['press-seat'])props.pseat=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['seat'])props.seat=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['back-pad'])props.bpad=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['floor']||PR['step']||PR['box']||PR['rear-bench']||PR['bench']){props.floor=prop('path',{stroke:'#aaa7a0','stroke-width':1.5,fill:'none'});props.ticks=prop('path',{stroke:'#cfccc5','stroke-width':1.2,fill:'none'});}
  if(PR['step'])props.step=prop('path',{fill:'#d9d6cf',stroke:'#98958e','stroke-width':1.2});
  if(PR['box'])props.box=prop('path',{fill:'#d9d6cf',stroke:'#98958e','stroke-width':1.2});
  if(PR['rear-bench'])props.rbench=prop('path',{fill:'#d9d6cf',stroke:'#98958e','stroke-width':1.2});
  if(PR['bench'])props.bench=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['cable']){props.cable=s('path',{stroke:'#3c4045','stroke-width':1.4,fill:'none'},gProp);props.pulley=prop('circle',{r:7,fill:MD,stroke:DK,'stroke-width':1.2});}
  if(PR['block'])props.block=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['foot-plate'])props.fplate=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  if(PR['plate'])props.plate=prop('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'});
  ['shin-pad','ankle-pad','thigh-pad'].forEach(function(n){if(PR[n])props[n]=s('circle',{r:n==='thigh-pad'?12:10.5,fill:MD,stroke:DK,'stroke-width':1.2},gPad);});
  if(PR['bar']){props.barPad=s('circle',{r:12,fill:MD,stroke:DK,'stroke-width':1.2},gBar);props.bar=s('circle',{r:5.5,fill:DK,stroke:'#1e2226','stroke-width':1},gBar);}
  /* the arm for the cable: one pale straight limb from a shoulder point on the trunk to the handle, with a hand */
  var arm=anyArm?[s('path',{stroke:'#b9b6b0','stroke-width':17.6,fill:'none','stroke-linecap':'round'},gArm),s('path',{stroke:'#f6f5f2','stroke-width':15,fill:'none','stroke-linecap':'round'},gArm)]:null;
  var handle=anyArm?s('path',{stroke:DK,'stroke-width':4,fill:'none','stroke-linecap':'round'},gArm):null;

  /* the arm hanging from the shoulder (pose.arm): drawn in front of the leg, because the hands and cable are at the
     body's midline, nearer the viewer than the left leg. Outline over a faint fill, so the muscles under it can be read. */
  var reach=anyReach?{arm:s('path',{fill:'#f6f5f2','fill-opacity':0.3,stroke:'#6f6c66','stroke-width':1.2,'stroke-linejoin':'round'},gFront),
    sh:s('circle',{r:6,fill:'none',stroke:'#8d8a84','stroke-width':1.1},gFront),
    cable:s('path',{stroke:DK,'stroke-width':1.3,fill:'none'},gFront),
    handle:s('path',{stroke:DK,'stroke-width':3.4,fill:'none','stroke-linecap':'round'},gFront)}:null;
  /* where the hand is: on the circle the straight arm describes about the shoulder, aimed at the pulley, but not further
     back than the line handMin in front of the thigh's long axis (thigh frame). Returns [hand, shoulder, held]. */
  function handOf(P,g,TL){
    var a=P.arm,S=g.Pv(a.shoulderFw||0,-(a.shoulder||180)),La=a.len||223,C=P.cableAnchor,u=unit([C[0]-S[0],C[1]-S[1]]),Hd=add(S,u,La),nm=a.handMin!=null?a.handMin:0;
    var n=(Hd[0]-g.o.H[0])*g.tn[0]+(Hd[1]-g.o.H[1])*g.tn[1];if(n>=nm)return [Hd,S,false];
    /* otherwise the hand sits where the arm's circle meets the limit line (through T(0,nm), along the thigh): the crossing
       further down the thigh, so the hand is never placed up inside the trunk */
    var L0=g.T(0,nm),sR=lineRootXY(L0,g.ta,S,La);return [add(L0,g.ta,sR[1]),S,true];}
  function lineRootXY(P,u,C,D){var w=[P[0]-C[0],P[1]-C[1]],b=w[0]*u[0]+w[1]*u[1],c=w[0]*w[0]+w[1]*w[1]-D*D,q=Math.sqrt(Math.max(0,b*b-c));return [-b-q,-b+q];}
  /* the arm as three outlines on one straight line from the shoulder joint S to the grip Hd: upper arm (to the elbow,
     half way), forearm (to the wrist, 13 px short of the grip) and a closed fist round the grip. Drawing only: the
     points S and Hd, and so the cable line, are the same as for the old single limb. */
  function armPath(S,Hd){var u=unit([Hd[0]-S[0],Hd[1]-S[1]]),n=[-u[1],u[0]],L=Math.hypot(Hd[0]-S[0],Hd[1]-S[1]),
      P=function(a,b){return add(add(S,u,a),n,b);},Le=L*0.5,Lw=L-13;
    var up=closedSpline([P(-13,0),P(-9,-12),P(4,-15),P(Le*0.45,-13.5),P(Le-6,-10.5),P(Le+4,-8.5),P(Le+9,0),P(Le+4,8.5),P(Le-6,10.5),P(Le*0.45,13.5),P(4,15),P(-9,12)]);
    var fo=closedSpline([P(Le-5,-9),P(Le+12,-10.5),P(Le+(Lw-Le)*0.55,-8.5),P(Lw-2,-6),P(Lw+3,0),P(Lw-2,6),P(Le+(Lw-Le)*0.55,8.5),P(Le+12,10.5),P(Le-5,9),P(Le-9,0)]);
    var fi=closedSpline([P(Lw-6,-7),P(L-2,-9.5),P(L+8,-9),P(L+13,-3),P(L+13,3),P(L+8,9),P(L-2,9.5),P(Lw-6,7),P(Lw-9,0)]);
    return up+fo+fi;}

  /* flesh: every outline first, then every fill, so the pieces merge */
  function fl(w){return [s('path',{stroke:'#d2cfc8','stroke-width':w+2.6,fill:'none','stroke-linecap':'round'},gFO),s('path',{stroke:'#f6f5f2','stroke-width':w,fill:'none','stroke-linecap':'round'},gFF)];}
  function fs(){return [s('path',{fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},gFO),s('path',{fill:'#f6f5f2',stroke:'none'},gFF)];}
  var trunkF=fs(),butt=fl(68),thighU=fl(62),thighL=fl(50),calfU=fl(42),calfL=fl(24),footF=fs();
  var headF=anyBridge?fs():null;
  var neckN=anyHead?fl(36):null,headN=anyHead?fs():null;
  /* bones */
  function bone(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},gBO),s('path',{'stroke-width':w,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r+1.2,stroke:'none'},gBO),s('circle',{r:r,stroke:'none'},gBF)];}
  var PELV='M18,-32C10,-40-4,-52-18,-50C-32,-48-42,-38-42,-26C-40,-16-34,-8-30,0C-26,8-24,14-22,18C-20,24-16,28-11,28C-6,28-2,24 2,22C8,20 16,18 22,14C26,10 24,4 20,2C14,4 8,4 4,0C9,-6 11,-12 9,-16C14,-20 18,-26 18,-32Z';
  var SACR='M-38,-40C-46,-30-52,-14-52,0C-52,8-50,14-46,18C-42,14-40,4-38,-6C-36,-18-34,-30-38,-40Z';
  var pelO=s('g',{},gBO),pelF=s('g',{},gBF);
  s('path',{d:PELV,'stroke-width':2.4},pelO);s('path',{d:SACR,'stroke-width':2.4},pelO);s('path',{d:PELV,'stroke-width':0.1},pelF);s('path',{d:SACR,'stroke-width':0.1},pelF);
  var cup=s('circle',{r:12,fill:'none',stroke:'#98958e','stroke-width':1.2},gBF);
  var bFem=bone(11),kHead=knob(9.5),kCond=knob(10.5),bTib=bone(9),kPlat=knob(8),kMal=knob(4.5);
  var patTen=s('path',{stroke:'#d2cfc8','stroke-width':5,fill:'none','stroke-linecap':'round'},gBF);
  var footG=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':4.2,'stroke-linejoin':'round'},gFoot),toeG=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':4.2,'stroke-linejoin':'round'},gFoot);
  FOOT.rear.concat(FOOT.fore).forEach(function(d){s('path',{d:d},footG);});FOOT.hal.forEach(function(d){s('path',{d:d},toeG);});
  /* the other leg: bones and flesh only, in its own pale layer behind the working leg */
  /* pose.other.front: the same leg drawn IN FRONT of the working leg as edges only. Each outline layer is masked by its
     own fill shapes (black in the mask), so only the rim of each shape shows and the working leg reads through it. */
  function makeOther(parent,front){
    var oFO,oFF,oBO,oBF,oFt;
    if(front){var id='leg-oth-'+(++MASKN),defs=s('defs',{},parent);
      var mk=function(nm){var m=s('mask',{id:id+nm,maskUnits:'userSpaceOnUse',x:-2000,y:-2000,width:5000,height:5000},defs);s('rect',{x:-2000,y:-2000,width:5000,height:5000,fill:'#ffffff'},m);return m;};
      var mF=mk('f'),mB=mk('b');
      oFO=s('g',{mask:'url(#'+id+'f)'},parent);oFF=s('g',{stroke:'#000000',fill:'#000000'},mF);
      oBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round',mask:'url(#'+id+'b)'},parent);oBF=s('g',{stroke:'#000000',fill:'#000000','stroke-linecap':'round'},mB);
      oFt=s('g',{},parent);}
    else{oFO=s('g',{},parent);oFF=s('g',{},parent);oBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},parent);oBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},parent);oFt=s('g',{},parent);}
    var fillC=front?'#000000':'#f6f5f2';
    var ofl=function(w){return [s('path',{stroke:'#d2cfc8','stroke-width':w+2.6,fill:'none','stroke-linecap':'round'},oFO),s('path',{stroke:fillC,'stroke-width':w,fill:'none','stroke-linecap':'round'},oFF)];};
    var obone=function(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},oBO),s('path',{'stroke-width':w,fill:'none'},oBF)];};
    var oknob=function(r){return [s('circle',{r:r+1.2,stroke:'none'},oBO),s('circle',{r:r,stroke:'none'},oBF)];};
    var o={thighU:ofl(62),thighL:ofl(50),calfU:ofl(42),calfL:ofl(24),foot:[s('path',{fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},oFO),s('path',{fill:fillC,stroke:'none'},oFF)],
      fem:obone(11),cond:oknob(10.5),tib:obone(9),plat:oknob(8),
      footG:s('g',{fill:front?'none':'#e6e4df',stroke:'#98958e','stroke-width':4.2,'stroke-linejoin':'round'},oFt),toeG:s('g',{fill:front?'none':'#e6e4df',stroke:'#98958e','stroke-width':4.2,'stroke-linejoin':'round'},oFt)};
    FOOT.rear.concat(FOOT.fore).forEach(function(d){s('path',{d:d},o.footG);});FOOT.hal.forEach(function(d){s('path',{d:d},o.toeG);});
    return o;}
  var oth=anyBack?makeOther(gOth,false):null,othF=anyFront?makeOther(gOthF,true):null;
  /* muscles */
  var mus={};order.forEach(function(id){mus[id]=musclePair(gMus,byId[id].colour);});
  var pf=hasPF?s('path',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},gMus):null;
  var pat=s('ellipse',{rx:4.2,ry:9,fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3},gPat);
  var rings={};
  if(!opt.thumb){order.forEach(function(id){rings[id]=DEF[id].J.map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
    if(hasPF)rings.plantar_fascia=[{j:'M',ring:U.crossing(gX,byId.plantar_fascia.colour)}];}
  var arrow=s('path',{fill:'none',stroke:'#1e2226','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round','data-skip':1},gOver),arrowT=s('text',{'font-size':10.5,fill:'#1e2226'},gOver);
  if(opt.thumb)gOver.style.display='none';
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});

  /* resting lengths: standing upright, knee straight, ankle neutral */
  var g0=frames({H:[0,0],K:[0,LT],A:[0,LT+LS],tu:-90,thT:90,thS:90,thF:0,toe:0,hip:0,knee:0,ankle:0}),REST={};
  ALL.forEach(function(id){var D=DEF[id],r=ribbon(D.P(g0),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb});REST[id]={Lb:r.Lb,L:r.L};});
  function plen(P){var L=0;for(var i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;}
  var PL0={gastrocnemius:plen(DEF.gastrocnemius.P(g0)),soleus:plen(DEF.soleus.P(g0)),rectus_femoris:plen(DEF.rectus_femoris.P(g0)),hamstrings:plen(DEF.hamstrings.P(g0))};

  /* static extents for props: rail range, box top */
  var ext={};
  A.variants.forEach(function(v,vi){var lo=1e9,hi=-1e9,low=null,kmax=-1e9;for(var i=0;i<=50;i++){var o=solve(i*2,v);lo=Math.min(lo,o.s);hi=Math.max(hi,o.s);if(o.knee>kmax){kmax=o.knee;low=o;}}
    var gl=frames(low);ext[vi]={lo:lo,hi:hi,isch:gl.Pv(-15,25)};});

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr[0].setAttribute('cx',p[0].toFixed(1));pr[0].setAttribute('cy',p[1].toFixed(1));pr[1].setAttribute('cx',p[0].toFixed(1));pr[1].setAttribute('cy',p[1].toFixed(1));}
  function poly(pts){return 'M'+pts.map(f1).join('L')+'Z';}
  function rect(O,e1,e2,x0,x1,y0,y1){return poly([add(add(O,e1,x0),e2,y0),add(add(O,e1,x1),e2,y0),add(add(O,e1,x1),e2,y1),add(add(O,e1,x0),e2,y1)]);}
  function show(el,on){if(el)el.style.display=on?'':'none';}

  /* the view box (first variant's frame) and each variant's view: [scale, x, y] world point drawn at the frame's centre */
  var fr=A.variants[0].pose.frame,FR=fr||[0,0,400,440];
  function viewT(P){var w=P.view;if(!w)return [1,0,0];return [w[0],FR[0]+FR[2]/2-w[0]*w[1],FR[1]+FR[3]/2-w[0]*w[2]];}
  function update(t,vi){
    vi=vi||0;var v=A.variants[vi],P=v.pose,o=solve(t,v),g=frames(o),H=o.H,K=o.K,An=o.A,on={};(P.props||[]).forEach(function(n){on[n]=1;});
    var VT=viewT(P);if(anyView)root.setAttribute('transform','translate('+VT[1].toFixed(2)+','+VT[2].toFixed(2)+') scale('+VT[0].toFixed(4)+')');
    /* trunk and flesh */
    var TL=P.trunkLen||240,tp=[g.Pv(-44,-TL),g.Pv(-50,-TL*0.6),g.Pv(-52,-TL*0.25),g.Pv(-46,0),g.Pv(-30,22),g.Pv(10,26),g.Pv(34,8),g.Pv(40,-TL*0.3),g.Pv(38,-TL*0.7),g.Pv(32,-TL)];
    var td=closedSpline(tp);trunkF[0].setAttribute('d',td);trunkF[1].setAttribute('d',td);
    line(butt,g.Pv(-26,6),g.Pv(-20,8));line(thighU,g.T(16,0),g.T(70,0));line(thighL,g.T(60,0),g.T(LT-8,-1));
    line(calfU,g.S(16,-10),g.S(62,-11));line(calfL,g.S(60,-5),g.S(LS-14,-4));
    var fsk=closedSpline(FSKIN.map(function(q){return q[0]==='S'?g.S(q[1],q[2]):q[0]==='F'?g.F(q[1],q[2]):g.Tt(q[1],q[2]);}));footF[0].setAttribute('d',fsk);footF[1].setAttribute('d',fsk);
    if(neckN){var non=P.mode!=='bridge'&&P.head===true;show(neckN[0],non);show(neckN[1],non);show(headN[0],non);show(headN[1],non);
      if(non){line(neckN,g.Pv(-6,-TL+12),g.Pv(-4,-TL-34));var hc1=g.Pv(2,-TL-70),hd1=closedSpline([0,1,2,3,4,5,6,7].map(function(i){var a=i*Math.PI/4;return add(add(hc1,g.up,40*Math.sin(a)),g.fw,34*Math.cos(a));}));
        headN[0].setAttribute('d',hd1);headN[1].setAttribute('d',hd1);}}
    if(headF){var hon=P.mode==='bridge'&&P.head!==false;show(headF[0],hon);show(headF[1],hon);if(hon){var hc0=g.Pv(-8,-TL-24),hd0=closedSpline([0,1,2,3,4,5,6,7].map(function(i){var a=i*Math.PI/4;return add(add(hc0,g.up,22*Math.sin(a)),g.fw,20*Math.cos(a));}));
      headF[0].setAttribute('d',hd0);headF[1].setAttribute('d',hd0);}}
    if(oth)show(gOth,!!P.other&&!P.other.front);
    if(othF)show(gOthF,!!P.other&&!!P.other.front);
    var ol=P.other?(P.other.front?othF:oth):null;
    if(ol){var q=solveOther(t,v,o),go=frames(q);line(ol.thighU,go.T(16,0),go.T(70,0));line(ol.thighL,go.T(60,0),go.T(LT-8,-1));
      line(ol.calfU,go.S(16,-10),go.S(62,-11));line(ol.calfL,go.S(60,-5),go.S(LS-14,-4));
      var osk=closedSpline(FSKIN.map(function(qq){return qq[0]==='S'?go.S(qq[1],qq[2]):qq[0]==='F'?go.F(qq[1],qq[2]):go.Tt(qq[1],qq[2]);}));ol.foot[0].setAttribute('d',osk);ol.foot[1].setAttribute('d',osk);
      line(ol.fem,go.T(8,0),go.T(LT-8,0));at(ol.cond,go.T(LT-1,-1.5));line(ol.tib,go.S(8,0.5),go.S(LS-4,0.5));at(ol.plat,go.S(6,0));
      ol.footG.setAttribute('transform',mstr(go.MF));ol.toeG.setAttribute('transform',mstr(go.MT));}
    /* bones */
    var pm=mstr(g.MP);pelO.setAttribute('transform',pm);pelF.setAttribute('transform',pm);cup.setAttribute('cx',H[0].toFixed(1));cup.setAttribute('cy',H[1].toFixed(1));
    line(bFem,g.T(8,0),g.T(LT-8,0));at(kHead,H);at(kCond,g.T(LT-1,-1.5));
    line(bTib,g.S(8,0.5),g.S(LS-4,0.5));at(kPlat,g.S(6,0));at(kMal,g.S(LS+1,0.5));
    patTen.setAttribute('d','M'+f1(g.Pbot)+'L'+f1(g.tub));
    footG.setAttribute('transform',mstr(g.MF));toeG.setAttribute('transform',mstr(g.MT));
    pat.setAttribute('transform','translate('+f1(g.Pc).replace(' ',',')+') rotate('+(g.pAng-90).toFixed(2)+')');
    /* muscles */
    var out={act:{},read:{}},a0;
    A.structures.forEach(function(x){var an0=(P.act&&P.act[x.id])||x.act;a0=act[an0]?act[an0](t):0;out.act[x.id]=Math.max(0,Math.min(1,a0*(v.gain&&v.gain[x.id]!=null?v.gain[x.id]:1)));});
    var JW={H:H,K:K,A:An};
    order.forEach(function(id){var D=DEF[id],r=ribbon(D.P(g),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,Lb0:REST[id].Lb,n:id==='tib_post'?40:28});mus[id].set(r,out.act[id]);
      (rings[id]||[]).forEach(function(x){x.ring.at(r.pts,JW[x.j]);});});
    if(pf){ /* plantar fascia: heel bone to the underside of the big-toe joint, wound round it onto the toe */
      var C=g.F(R.MH[0],R.MH[1]),p0=g.F(R.PF0[0],R.PF0[1]),p1=g.Tt(R.PF1[0],R.PF1[1]),rr=13*KF,dx=p0[0]-C[0],dy=p0[1]-C[1],dist=Math.hypot(dx,dy),b=Math.atan2(dy,dx),al=Math.acos(Math.min(1,rr/dist));
      var cand=[b+al,b-al].map(function(a){return [a,[C[0]+rr*Math.cos(a),C[1]+rr*Math.sin(a)]];}),pick=cand[0];
      cand.forEach(function(c){var tv=[c[1][0]-p0[0],c[1][1]-p0[1]],cv=[C[0]-p0[0],C[1]-p0[1]];if(tv[0]*cv[1]-tv[1]*cv[0]<0)pick=c;});
      var a1=Math.atan2(p1[1]-C[1],p1[0]-C[0]),sw=(pick[0]-a1)%(2*Math.PI);if(sw<0)sw+=2*Math.PI;if(sw>Math.PI)sw=0;
      var d='M'+f1(p0)+'L'+f1(pick[1]);for(var i=1;i<=6;i++){var aa=pick[0]-sw*i/6;d+='L'+f1([C[0]+rr*Math.cos(aa),C[1]+rr*Math.sin(aa)]);}d+='L'+f1(p1);
      var aPF=out.act.plantar_fascia;pf.setAttribute('d',d);pf.setAttribute('stroke',mixC(mixCHex(byId.plantar_fascia.colour,'#f6f5f2',0.6),byId.plantar_fascia.colour,aPF));pf.setAttribute('stroke-width',(2.4+1.8*aPF).toFixed(2));
      if(rings.plantar_fascia){var am=pick[0]-sw*0.5;rings.plantar_fascia[0].ring.put([C[0]+(rr+1)*Math.cos(am),C[1]+(rr+1)*Math.sin(am)]);}}
    /* props */
    var e1=dir(o.thF),e2=dir(o.thF+90);
    if(props.rail&&P.mode==='fixed-foot'){show(props.rail,on.rail);if(on.rail){var hd=dir(P.hipDir),bk=neg(g.fw),q0=add(add(P.hip,hd,ext[vi].lo-60),bk,72),q1=add(add(P.hip,hd,ext[vi].hi+30),bk,72);props.rail.setAttribute('d','M'+f1(q0)+'L'+f1(q1));}}
    else if(props.rail){show(props.rail,on.rail);if(on.rail){var u=dir(P.sled),ps=P.plateSpan||[-70,150],pv0=dir(P.sled-90+(P.plateTilt||0)),r0=add(add(add(P.plate,pv0,ps[0]+20),dir(P.sled+(P.plateTilt||0)),14),u,ext[vi].lo),r1=add(add(add(P.plate,pv0,ps[0]+20),dir(P.sled+(P.plateTilt||0)),14),u,ext[vi].hi+50);props.rail.setAttribute('d','M'+f1(r0)+'L'+f1(r1));}}
    if(props.plate){show(props.plate,on.plate);if(on.plate){var pu=dir(P.sled),pv=dir(P.sled-90+(P.plateTilt||0)),pn=dir(P.sled+(P.plateTilt||0)),sp=P.plateSpan||[-70,150],O=add(P.plate,pu,o.s);props.plate.setAttribute('d',rect(O,pv,pn,sp[0],sp[1],1,10));}}
    if(props.pseat){show(props.pseat,on['press-seat']);if(on['press-seat'])props.pseat.setAttribute('d',
      'M'+[g.Pv(-66,-200),g.Pv(-55,-200),g.Pv(-55,14),g.Pv(-44,36),g.Pv(-34,46),g.Pv(-40,54),g.Pv(-54,42),g.Pv(-66,18)].map(f1).join('L')+'Z');}
    if(props.seat){show(props.seat,on.seat);if(on.seat){var sy=P.hip[1]+(P.seatDrop||27),sx=P.hip[0];props.seat.setAttribute('d',
      'M'+[[sx-60,sy-170],[sx-48,sy-170],[sx-48,sy],[sx+(P.seatLen||110),sy],[sx+(P.seatLen||110),sy+11],[sx-60,sy+11]].map(f1).join('L')+'Z');}}
    if(props.bpad){show(props.bpad,on['back-pad']);if(on['back-pad'])props.bpad.setAttribute('d',
      'M'+[g.Pv(-64,-190),g.Pv(-52,-190),g.Pv(-52,10),g.Pv(-64,10)].map(f1).join('L')+'Z');}
    var floorY=null;
    if(props.step){show(props.step,on.step);if(on.step){var C1=P.foot,sh=P.stepH||90;floorY=C1[1]+sh;props.step.setAttribute('d',poly([[C1[0]-30,C1[1]],[C1[0]+130,C1[1]],[C1[0]+130,floorY],[C1[0]-30,floorY]]));}}
    if(props.box){show(props.box,on.box);if(on.box){var bt=ext[vi].isch[1]+11,bx=ext[vi].isch[0];floorY=P.foot[1];props.box.setAttribute('d',poly([[bx-42,bt],[bx+32,bt],[bx+32,floorY],[bx-42,floorY]]));}}
    if(props.floor){var fon=on.floor||on.step||on.box||on.bench||(on['rear-bench']&&P.other);show(props.floor,fon);show(props.ticks,fon);if(fon){var fy=floorY!=null?floorY:P.foot[1];var wx0=(FR[0]-VT[1])/VT[0],wx1=(FR[0]+FR[2]-VT[1])/VT[0],wide=wx0<-20||wx1>420,fx0=wide?Math.min(-20,wx0-FR[2]/VT[0]):-20,fx1=wide?Math.max(420,wx1+FR[2]/VT[0]):420,tx0=-20-40*Math.ceil(Math.max(0,-20-fx0)/40);
      props.floor.setAttribute('d','M'+(fx0===-20?'-20':fx0.toFixed(1))+','+fy.toFixed(1)+'L'+(fx1===420?'420':fx1.toFixed(1))+','+fy.toFixed(1));
      var tk='';for(var x=tx0;x<Math.max(440,fx1+20);x+=40)tk+='M'+x+','+fy.toFixed(1)+'l-9,11';props.ticks.setAttribute('d',tk);}}
    if(props.rbench){show(props.rbench,on['rear-bench']&&P.other);if(on['rear-bench']&&P.other){var rb=P.other.foot,rbf=P.foot[1],rw=P.rearBench||[-55,30];floorY=rbf;props.rbench.setAttribute('d',poly([[rb[0]+rw[0],rb[1]+2],[rb[0]+rw[1],rb[1]+2],[rb[0]+rw[1],rbf],[rb[0]+rw[0],rbf]]));}}
    if(props.bench){show(props.bench,on.bench);if(on.bench){var pv6=P.pivot,bfy=P.foot[1],bw=P.benchLen||170;floorY=bfy;props.bench.setAttribute('d',
      'M'+[[pv6[0]-bw,pv6[1]+1],[pv6[0]+2,pv6[1]+1],[pv6[0]+6,pv6[1]+7],[pv6[0]+6,pv6[1]+22],[pv6[0]-8,pv6[1]+22],[pv6[0]-8,bfy],[pv6[0]-20,bfy],[pv6[0]-20,pv6[1]+22],[pv6[0]-bw,pv6[1]+22]].map(f1).join('L')+'Z');}}
    if(props.bar){show(props.bar,on.bar);show(props.barPad,on.bar);if(on.bar){var ba=P.barAt||[46,10],bp=g.Pv(ba[0],ba[1]);at([props.bar,props.barPad],bp);}}
    var lever=null;
    if(reach){var rOn=!!(on.cable&&P.arm);show(gFront,rOn);if(rOn){var hs=handOf(P,g,TL),hd2=hs[0],ca2=P.cableAnchor;
      reach.arm.setAttribute('d',armPath(hs[1],hd2));reach.sh.setAttribute('cx',hs[1][0].toFixed(1));reach.sh.setAttribute('cy',hs[1][1].toFixed(1));
      reach.cable.setAttribute('d','M'+f1(hd2)+'L'+f1(ca2));var hn2=unit([ca2[0]-hd2[0],ca2[1]-hd2[1]]),hq2=[-hn2[1],hn2[0]];
      reach.handle.setAttribute('d','M'+f1(add(hd2,hq2,-5))+'L'+f1(add(hd2,hq2,5)));lever=[hd2,ca2];}}
    if(props.cable&&P.arm){show(props.cable,0);show(gArm,0);show(props.pulley,on.cable);if(on.cable)at([props.pulley,props.pulley],P.cableAnchor);}
    else if(props.cable){show(props.cable,on.cable);show(props.pulley,on.cable);show(gArm,on.cable);if(on.cable){var ha=P.handleAt||[30,40],hp=g.Pv(ha[0],ha[1]),sa0=P.shoulderAt||[0,-(TL-30)],sp0=g.Pv(sa0[0],sa0[1]),ca=P.cableAnchor;
      props.cable.setAttribute('d','M'+f1(hp)+'L'+f1(ca));at([props.pulley,props.pulley],ca);line(arm,sp0,hp);var hn=unit([ca[0]-hp[0],ca[1]-hp[1]]),hq=[-hn[1],hn[0]];handle.setAttribute('d','M'+f1(add(hp,hq,-7))+'L'+f1(add(hp,hq,7)));lever=[hp,ca];}}
    if(props.fplate){show(props.fplate,on['foot-plate']);if(on['foot-plate']){var c2=g.F(R.HC[0],R.HC[1]);props.fplate.setAttribute('d',rect(c2,e1,e2,-40,120,1,11));}}
    if(props.block){show(props.block,on.block);if(on.block){var bf=dir(P.footAngle||0),bn=dir((P.footAngle||0)+90);props.block.setAttribute('d',rect(P.ball,bf,bn,-4,80,1,34));}}
    if(props['shin-pad']){show(props['shin-pad'],on['shin-pad']);at([props['shin-pad'],props['shin-pad']],g.S(P.padAt||112,19.5));}
    if(props['ankle-pad']){show(props['ankle-pad'],on['ankle-pad']);at([props['ankle-pad'],props['ankle-pad']],g.S(P.padAt||112,-23));}
    if(props['thigh-pad']){show(props['thigh-pad'],on['thigh-pad']);at([props['thigh-pad'],props['thigh-pad']],g.T(P.thighPadAt||118,33));}
    /* contact force: an arrow pushing on the sole where the force acts */
    var fo=trv(v,'force',t,0),cp=trv(v,'cop',t,0.5);
    if(fo>0.03){var hc=g.F(R.HC[0],R.HC[1]),bc=g.F(R.BC[0],R.BC[1]),Pq=mixP(hc,bc,Math.max(0,Math.min(1,cp))),len=46*fo,a2=add(Pq,e2,3),b2=add(Pq,e2,3+len),n1=add(add(a2,e2,7),e1,-5),n2=add(add(a2,e2,7),e1,5);
      arrow.setAttribute('d','M'+f1(b2)+'L'+f1(a2)+'M'+f1(n1)+'L'+f1(a2)+'L'+f1(n2));show(arrow,1);show(arrowT,1);
      var lp=add(Pq,e2,3+len+(P.forceAlign==='middle'?12:4));arrowT.setAttribute('x',(lp[0]+(P.forceAlign==='middle'?0:5)).toFixed(1));arrowT.setAttribute('y',(lp[1]+4).toFixed(1));arrowT.setAttribute('text-anchor',P.forceAlign||'start');arrowT.textContent=P.forceText||'push of the plate';}
    else{show(arrow,0);show(arrowT,0);}
    /* labels */
    var anchors={crest:g.Pv(-18,-50),sitting:g.Pv(-12,27),spine:g.Pv(9,-14),femur:g.T(80,0),kneecap:g.Pc,shin:g.S(70,4),ankleBone:g.S(LS+1,0.5),heel:g.F(66,330),navicular:g.F(R.NT[0],R.NT[1]),ball:g.F(R.MH[0],R.MH[1]+18),toe:g.Tt(340,336)};
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));
      lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    /* readouts */
    var an=o.ankle;
    out.read.hip=o.hip<=-0.5?Math.round(-o.hip)+'° extended':Math.round(o.hip)+'° bent';out.read.knee=Math.round(o.knee)+'° bent';
    out.read.ankle=Math.abs(an)<0.6?'neutral':Math.round(Math.abs(an))+'° foot-'+(an>0?'up':'down');
    out.read.cop=fo>0.03?(cp<0.3?'heel':cp<0.7?'mid-foot':'ball of the foot'):'none';
    out.read.gastroc=Math.round(plen(DEF.gastrocnemius.P(g))/PL0.gastrocnemius*100)+'% of standing length';
    out.read.soleus=Math.round(plen(DEF.soleus.P(g))/PL0.soleus*100)+'% of standing length';
    out.read.rectus=Math.round(plen(DEF.rectus_femoris.P(g))/PL0.rectus_femoris*100)+'% of standing length';
    out.read.hams=Math.round(plen(DEF.hamstrings.P(g))/PL0.hamstrings*100)+'% of standing length';
    /* the cable's lever at the hip: distance from the drawn hip joint to the drawn cable line; positive when the pull
       tends to bend the hip (tip the trunk forward), so the hip's straightening muscles resist it */
    if(lever){var lv=unit([lever[1][0]-lever[0][0],lever[1][1]-lever[0][1]]),lr=[lever[0][0]-H[0],lever[0][1]-H[1]],lc=(lr[0]*lv[1]-lr[1]*lv[0])/3.6;
      out.read.lever=Math.abs(lc)<0.5?'through the hip':Math.round(Math.abs(lc))+' cm, '+(lc>0?'bends hip':'straightens hip');}
    else out.read.lever='none';
    var lean=wrapAng(o.tu+90);out.read.trunk=Math.abs(lean)<0.6?'upright':Math.round(Math.abs(lean))+'° '+(lean>0?'forward':'back');
    return out;
  }
  return {update:update,viewBox:fr?fr.join(' '):'0 0 400 440'};
}
U.rigs['leg-side']=legRig;
})();
