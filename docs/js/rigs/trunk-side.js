/* Rig: the trunk from the side, the person facing the right of the picture (the body seen from its right side).
   Pelvis and thigh bone as in the leg-side rig (same outlines and attachment points), the lumbar spine as five
   vertebrae and the lower thoracic spine (T12, T11) as two more, all able to bend; the rib cage as one rigid basket
   carried on the rest of the thoracic spine (T10 to T1), with the breastbone at its front; a simple neck and head;
   the shin and foot (the leg rig's outlines, no muscles); the near upper arm and forearm as a faint outline only
   where a pose places the hand. Deep structures (iliopsoas, the spine itself) are drawn as if seen through.
   Everything moves in the plane of the page.

   SCALE: geometry is written at the leg rig's scale, 3.6 px to the centimetre (thigh bone 150 px = 42 cm, shin
   135 px = 37.5 cm), and drawn at pose.scale px to the centimetre (default 3.6), so a long lying or planking figure
   can be drawn smaller while rings, labels and line widths of muscle edges keep their size. At 3.6: hip joint to the
   top of the sacrum 42 px; lumbar vertebrae 13 px each (L1 to S1 about 18 cm); T12 and T11 9.5 px each; T10 to T1 a
   fixed chain about 82 px; neck and head about 100 px above T1. Upper arm 108 px (30 cm), elbow to the middle of the
   grip 115 px (32 cm). Lengths are typical adult values from memory, not measured.

   ANGLES (degrees). Directions in the picture: 0 points right, 90 points down (screen y grows downwards).
     spine  : forward bend of the rib cage on the pelvis, shared out over eight joints:
              L5/S1 12%, L4/5 15%, L3/4 14%, L2/3 13%, L1/2 11% (lumbar 65%), T12/L1 13%, T11/12 12%, T10/11 10%
              (lower thoracic 35%). Above T10 the thoracic spine and rib cage are rigid. The share is a drawing
              choice from memory (the lower lumbar joints move most), not a measurement. 0 = the standing upright
              curve (lumbar hollow, thoracic hump); negative = arching back (extension).
     pelvis : tilt of the pelvis from its set attitude; positive = posterior tilt (top of the pelvis tipped
              backwards, tail tucked under), negative = anterior tilt.
     hip    : hip flexion, the thigh on the pelvis (0 = thigh in line with the standing pelvis, positive = bent).
     knee   : knee flexion, 0 = straight.
     ankle  : positive = foot-up, negative = foot-down, 0 = shin at right angles to the sole.
   Readouts report the angles of the bones as drawn, so a mode that fixes the thigh shows the resulting hip angle.

   POSE FIELDS (variant.pose). Every family sets "mode". What stays fixed in each mode is fixed in the drawing.
     mode "seat"    Seated (crunch machine). The sitting bone rests on a fixed point; the pelvis tilts about it
                    (track "pelvis"); the thigh keeps a fixed direction (held under a pad); the spine bends from
                    track "spine"; the rib cage, arms, neck and head ride on the spine.
        seat [x,y]      contact point under the sitting bone (10 px at 3.6, about 2.5 cm, of flesh below the bone).
        base            direction of the pelvis's upward axis at tilt 0 (default -90 = upright).
        thigh           direction of the thigh from hip to knee (default 0 = level, pointing forwards).
        knee            knee bend (default 90), or track "knee";  ankle  (default 0).
     mode "kneel"   Kneeling (cable crunch). The knee is fixed on the floor and the shin lies along it; the thigh
                    keeps its direction (track "thigh" or pose.thigh); the pelvis tilts from track "pelvis" about
                    the hip joint, which stays where the thigh puts it; the spine bends from track "spine".
        knee [x,y]      knee joint centre.  thigh  direction of the thigh from hip to knee (default 90 = upright).
        shin            direction of the shin from knee to ankle (default 176: back along the floor).
        base            pelvis attitude at tilt 0 (default -90; -50 = leaning 40 degrees forward, hip bent 40).
        ankle           (default -40).
     mode "supine"  Lying on the back on a bench (leg raise), head to the left. The rib cage is fixed (the hands
                    hold the bench); the pelvis hangs from the spine. With the rib cage fixed, a posterior tilt of the
                    pelvis IS a forward bend of the spine: the rig adds tracks "spine" and "pelvis" into one bend, so
                    tilting the pelvis back curls the lower back and lifts the buttocks off the bench. Both readouts
                    show it. Thigh from track "hip" (relative to the pelvis), knee from track "knee" or pose.knee.
        back [x,y]      contact point of the upper back (behind the shoulder blades) on the bench top.
        lie             slope of the bench (default 0 = level). The body is turned so that at zero bend the
                        buttocks also touch the bench top.
        hand [x,y]      the grip on the bench, beyond the head (the arm is solved: shoulder to grip, elbow up).
        ankle           (default -15).  knee (default 0).
     mode "prone"   Plank on forearms and toes, head to the right. The elbows and forearms are fixed on the floor
                    with the upper arm straight up from the elbow, the ball of the foot is fixed on the floor with the
                    toes flat; the knees are straight (pose.knee, default 0). The rib cage hangs from the shoulders at
                    a fixed attitude, chosen so that the hip is straight (pose.hipRest, default 0) at zero bend. As in
                    "supine", tracks "spine" and "pelvis" add into one bend; the hip and ankle angles are solved so the
                    feet stay put.
        elbow [x,y]     elbow joint centre.  armDir  direction from elbow to shoulder (default -90 = straight up).
        foreDir         direction of the forearm along the floor (default 0 = forwards).
        toe [x,y]       ball-of-foot contact on the floor.
     OPTIONAL, any mode:
        scale           px to the centimetre (default 3.6).
        frame [x,y,w,h] FIRST variant only: the view box (default [0,0,400,440]).
        neck            forward bend of the neck and head on the rib cage (default 0), or a track named by pose.track.
        hand [x,y]      "seat" and "kneel": the grip in the rib cage's own frame, in 3.6 px-to-the-cm units: x forwards
                        from the T10/11 joint, y down along the thoracic spine (a hand beside the head, by the ear, is about
                        [38,-126]). The arm is solved from the shoulder (rib-cage frame [20,-80]) with the elbow
                        pointing forwards and down; the hand rides with the rib cage.
        elbowUp         true puts the elbow on the other side of the shoulder-to-hand line.
        track {name: dataTrack}   this variant reads data.tracks[dataTrack] where the rig reads "name"
                        (spine, pelvis, hip, knee, thigh, neck).
        act {structureId: curve}  this variant's activity curve for that structure.
        comAt           "lever" readout: where the legs' centre of mass lies along the line hip joint to ankle, as a
                        fraction (default 0.42; a drawing choice from memory).
        props [..]      from: "seat" (seat top at the sitting contact; seatLen, default 120), "thigh-pad" (roller on
                        the thigh, thighPadAt along the thigh, default 112), "handles" (a grip at the hand, end on, with
                        a short stub of the machine arm), "cable" (rope from the hand to pulley [x,y], pulley drawn),
                        "bench" (bench top through the back contact, from bench [x0,x1]; legs to floorY), "floor" (line
                        at floorY with hatching).
        floorY          y of the floor (kneel: below the knee; supine: below the bench; prone: under elbow and toe).

   TRACKS (data.tracks): spine, pelvis, hip, knee, thigh, neck as above; a variant may rename them with pose.track.
   READOUT KEYS the rig fills:
        spine  ("28° bent forward", "neutral", "6° arched"),  pelvis ("10° tucked under", "level", "8° tipped
        forward"),  hip ("95° bent", "5° extended"),  knee ("90° bent", "straight"),
        abs    rectus abdominis length, pubic bone to rib cage along its drawn centre line, as % of its length with
               the spine at 0 and the pelvis at 0 ("82% of standing length"),
        lever  horizontal distance from the drawn hip joint to the legs' centre of mass (comAt), in cm at 3.6 px to
               the centimetre, scaled back by pose.scale ("31 cm"). Meaningful with the legs off the floor.
        The player has no labels for these: give readoutLabels.

   STRUCTURE IDS (colours fixed for every family on this rig; leg muscles keep their leg-rig colours):
        rectus_abdominis  pubic bone up the front of the abdomen to the cartilages of ribs 5 to 7 and the lower end
                          of the breastbone; three faint tendinous bands across it            red    #c0504d  ring: mid-lumbar level
        obliques          external and internal obliques as one side wall between the lower ribs and the hip crest.
                          Fibre lines in BOTH directions: external (down and forwards, darker) and internal (up and
                          forwards, fainter, dashed)                                                    green  #4e9a5a  ring: mid-lumbar level
        iliopsoas         psoas from the fronts and sides of the lumbar vertebrae, and iliacus from the inner face of
                          the hip bone, over the front rim of the pelvis and in front of the hip joint to the lesser
                          trochanter (a knob behind the thigh bone just below the head). Drawn as if seen through
                                                                                                violet #8a5fb0  ring: hip
        rectus_femoris    front lower spine of the hip bone to the kneecap and shin (as the leg rig)  amber #d0872a  rings: hip, knee
        gluteus_max       back of the pelvis and sacrum to the upper thigh bone (as the leg rig)    blue   #4f63c6  ring: hip
        erector_spinae    back of the sacrum and hip crest up behind the spine to the ribs         teal   #3a9a9a  ring: mid-lumbar level
        Ids the rig does not know are ignored (their activity is still reported to the key).
   LABEL ANCHORS (data.labels, each {text, text2?, anchor, dx, dy, align?, by?:{variantId:{dx,dy,align}}}):
        pubis, xiphoid (lower end of the breastbone), ribs (side of the rib cage), crest (hip crest), spine (front
        lower spine of the hip bone), lumbar (third lumbar vertebra), sacrum, hip (hip joint), trochanter (lesser
        trochanter), femur, kneecap, head, hand, elbow.
*/
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,deg=U.deg,f1=U.f1,mixC=U.mixC,mixCHex=U.mixCHex,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
var LT=150,LS=135,KF=0.30,LU=108,LF=115;
/* Foot points and outlines copied from the leg-side rig (foot-inside rig coordinates, 1 px to the millimetre there). */
var R={A:[120,264],HC:[82,352],BC:[288,352],MH:[286,326]};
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
/* Pelvis and sacrum outlines from the leg-side rig (pelvis frame: x forwards, y down the trunk, origin the hip joint). */
var PELV='M18,-32C10,-40-4,-52-18,-50C-32,-48-42,-38-42,-26C-40,-16-34,-8-30,0C-26,8-24,14-22,18C-20,24-16,28-11,28C-6,28-2,24 2,22C8,20 16,18 22,14C26,10 24,4 20,2C14,4 8,4 4,0C9,-6 11,-12 9,-16C14,-20 18,-26 18,-32Z';
var SACR='M-38,-40C-46,-30-52,-14-52,0C-52,8-50,14-46,18C-42,14-40,4-38,-6C-36,-18-34,-30-38,-40Z';
/* Spine: S1 endplate centre in the pelvis frame; seven bending segments L5..T11 (length, rest lean from the pelvis's
   axis, positive forwards); eight joints L5/S1..T10/11 with their share of "spine". */
var B0=[-33,-42],SEG=[13,13,13,13,13,9.5,9.5],REST=[32,20,8,-2,-9,-13,-15],RTH=-6;
var SHARE=[0.12,0.15,0.14,0.13,0.11,0.13,0.12,0.10],CUM=[];(function(){var c=0;for(var i=0;i<SHARE.length;i++){c+=SHARE[i];CUM.push(c);}})();
/* depth of the rectus abdominis centre line and of the erector spinae centre line from each segment's centre */
var FD=[58,62,63,63,63,62,61],ED=[19,20,20,20,20,19,18],SKF=11,SKB=14;
/* rib-cage frame: origin the T10/11 joint, x forwards, y down the thoracic spine */
var TSP=[[0,-5],[-1.5,-14],[-2.5,-23],[-3,-32],[-3,-41],[-2,-50],[0,-59],[3,-67],[6,-75],[10,-83]];
var SHO=[20,-76],T1=[11,-88];
var CAGE=[[-20,-86],[-25,-55],[-24,-22],[-18,4],[-6,18],[12,28],[30,30],[48,20],[62,6],[72,-12],[72,-40],[66,-66],[54,-86],[34,-96],[8,-96]];
var RIBS=[[[-16,-78],[18,-82],[50,-84]],[[-21,-62],[16,-64],[60,-70]],[[-22,-46],[16,-46],[66,-52]],[[-22,-30],[18,-26],[70,-34]],[[-20,-14],[20,-6],[66,-12]],[[-16,0],[18,12],[52,8]]];
var COSTAL=[[-10,16],[12,26],[30,28],[48,18],[62,4]];
var HEAD={c:[48,-140],rx:30,ry:35};
function dir(a){a=rad(a);return [Math.cos(a),Math.sin(a)];}
function add(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];}
function ang(v){return deg(Math.atan2(v[1],v[0]));}
function unit(v){var l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];}
function wrapAng(a){while(a>180)a-=360;while(a<-180)a+=360;return a;}
function neg(v){return [-v[0],-v[1]];}
function plen(P){var L=0;for(var i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;}
function crs(P,k){ /* Catmull-Rom samples of an open polyline */
  if(P.length<3)return P.slice();var out=[],m=P.length-1,i,j;
  for(i=0;i<m;i++){var p0=P[Math.max(i-1,0)],p1=P[i],p2=P[i+1],p3=P[Math.min(i+2,m)];
    for(j=0;j<k;j++){var t=j/k,t2=t*t,t3=t2*t;out.push([0,1].map(function(c){return 0.5*(2*p1[c]+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3);}));}}
  out.push(P[m].slice());return out;}
function along(P,u){ /* point at fraction u of a polyline's length */
  var L=plen(P),x=u*L,i=1;for(;i<P.length;i++){var l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(x<=l||i===P.length-1){var w=l?Math.min(1,x/l):0;return [P[i-1][0]+(P[i][0]-P[i-1][0])*w,P[i-1][1]+(P[i][1]-P[i-1][1])*w];}x-=l;}return P[P.length-1];}
/* frame matrix: local (x forwards, y down the segment) to world, scale k, "up" direction a, origin O */
function frameM(O,a,k){var up=dir(a),fw=dir(a+90);return [k*fw[0],k*fw[1],-k*up[0],-k*up[1],O[0],O[1]];}
function footM(A,thF,k){var e1=dir(thF),e2=dir(thF+90);return mulM([e1[0],e1[1],e2[0],e2[1],A[0],A[1]],[KF*k,0,0,KF*k,-R.A[0]*KF*k,-R.A[1]*KF*k]);}
function triangle(P0,P1,L1,L2){var D=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]),c=(L1*L1+D*D-L2*L2)/(2*L1*D);c=Math.max(-1,Math.min(1,c));return ang([P1[0]-P0[0],P1[1]-P0[1]])-deg(Math.acos(c));}
function circles(C1,r1,C2,r2){ /* the two crossings of two circles (clamped when they do not meet) */
  var dx=C2[0]-C1[0],dy=C2[1]-C1[1],d=Math.hypot(dx,dy)||1e-6;d=Math.max(Math.abs(r1-r2)+1e-6,Math.min(r1+r2-1e-6,d));
  var a=(r1*r1-r2*r2+d*d)/(2*d),h=Math.sqrt(Math.max(0,r1*r1-a*a)),ux=dx/Math.hypot(dx,dy),uy=dy/Math.hypot(dx,dy),M=[C1[0]+ux*a,C1[1]+uy*a];
  return [[M[0]-uy*h,M[1]+ux*h],[M[0]+uy*h,M[1]-ux*h]];}

function trunkRig(svg,A,opt){
  opt=opt||{};
  var T={},act={},k0;for(k0 in A.tracks)T[k0]=mkTrack(A.tracks[k0]);for(k0 in A.activity)act[k0]=mkTrack(A.activity[k0]);
  var byId={};A.structures.forEach(function(x){byId[x.id]=x;});
  function trv(v,name,t,def){var m=v.pose.track,f=T[(m&&m[name])||name];return f?f(t):def;}
  var scale0=A.variants[0].pose.scale||3.6;
  function kOf(v){return (v.pose.scale||scale0)/3.6;}

  /* ---------- the chain ---------- */
  function Pl(H,pu,k,x,y){var up=dir(pu),fw=dir(pu+90);return [H[0]+k*(fw[0]*x-up[0]*y),H[1]+k*(fw[1]*x-up[1]*y)];}
  function chainUp(H,pu,sp,k){var o={H:H,pu:pu,s:sp,k:k,B:[Pl(H,pu,k,B0[0],B0[1])],a:[]};
    for(var i=0;i<SEG.length;i++){o.a[i]=pu+REST[i]+sp*CUM[i];o.B[i+1]=add(o.B[i],dir(o.a[i]),k*SEG[i]);}
    o.ta=pu+RTH+sp;o.TH=o.B[SEG.length];return o;}
  function chainDown(TH,ta,sp,k){var pu=ta-RTH-sp,o={pu:pu,s:sp,k:k,B:[],a:[],ta:ta,TH:TH},i;o.B[SEG.length]=TH;
    for(i=SEG.length-1;i>=0;i--){o.a[i]=pu+REST[i]+sp*CUM[i];o.B[i]=add(o.B[i+1],dir(o.a[i]),-k*SEG[i]);}
    var up=dir(pu),fw=dir(pu+90);o.H=[o.B[0][0]-k*(fw[0]*B0[0]-up[0]*B0[1]),o.B[0][1]-k*(fw[1]*B0[0]-up[1]*B0[1])];return o;}
  function Tl(o,x,y){var up=dir(o.ta),fw=dir(o.ta+90);return [o.TH[0]+o.k*(fw[0]*x-up[0]*y),o.TH[1]+o.k*(fw[1]*x-up[1]*y)];}
  /* rest attitudes for the lying and planking modes */
  var THC=[-30,-52],PBC=[-55,4];
  var rest0=chainUp([0,0],-90,0,1),phi0=ang([Pl([0,0],-90,1,PBC[0],PBC[1])[0]-Tl(rest0,THC[0],THC[1])[0],Pl([0,0],-90,1,PBC[0],PBC[1])[1]-Tl(rest0,THC[0],THC[1])[1]]);
  function legsTo(o,v,B){ /* prone: knee held, ankle free, ball of the foot fixed at B */
    var k=o.k,kn=v.pose.knee||0,D=k*Math.sqrt(LT*LT+LS*LS+2*LT*LS*Math.cos(rad(kn))),bc=[R.BC[0]-R.A[0],R.BC[1]-R.A[1]],rf=k*KF*Math.hypot(bc[0],bc[1]);
    var c=circles(o.H,D,B,rf),Ak=c[0][1]<c[1][1]?c[0]:c[1];o.thT=triangle(o.H,Ak,k*LT,k*LS);var K=add(o.H,dir(o.thT),k*LT);o.thS=ang([Ak[0]-K[0],Ak[1]-K[1]]);
    o.thF=ang([B[0]-Ak[0],B[1]-Ak[1]])-ang(bc);o.toe=Math.max(0,wrapAng(o.thF));return o;}
  var taP={};
  function proneAt(v,ta,sp){var P=v.pose,k=kOf(v),S=add(P.elbow,dir(P.armDir!=null?P.armDir:-90),k*LU),up=dir(ta),fw=dir(ta+90);
    var TH=[S[0]-k*(fw[0]*SHO[0]-up[0]*SHO[1]),S[1]-k*(fw[1]*SHO[0]-up[1]*SHO[1])],o=chainDown(TH,ta,sp,k);o.S=S;return legsTo(o,v,P.toe);}
  function taProne(vi){if(taP[vi]!=null)return taP[vi];var v=A.variants[vi],target=v.pose.hipRest||0,best=0,bd=1e9,a;
    function hipOf(ta){var o=proneAt(v,ta,0);return wrapAng(o.pu+180-o.thT);}
    for(a=-60;a<=40;a+=1){var e=Math.abs(hipOf(a)-target);if(e<bd){bd=e;best=a;}}
    var lo=best-1,hi=best+1;for(var i=0;i<30;i++){var m=(lo+hi)/2;if((hipOf(lo)-target)*(hipOf(m)-target)<=0)hi=m;else lo=m;}
    taP[vi]=(lo+hi)/2;return taP[vi];}

  function solve(t,v,vi){
    var P=v.pose,m=P.mode,k=kOf(v),sp=trv(v,'spine',t,0),tl=trv(v,'pelvis',t,0),o;
    if(m==='supine'){var ta0=(-90+RTH)+((P.lie||0)-phi0),up=dir(ta0),fw=dir(ta0+90),TH=[P.back[0]-k*(fw[0]*THC[0]-up[0]*THC[1]),P.back[1]-k*(fw[1]*THC[0]-up[1]*THC[1])];
      o=chainDown(TH,ta0,sp+tl,k);o.tilt=sp+tl;o.hip=trv(v,'hip',t,0);o.thT=o.pu+180-o.hip;o.thS=o.thT+trv(v,'knee',t,P.knee||0);o.thF=o.thS-90-(P.ankle!=null?P.ankle:-15);o.toe=0;}
    else if(m==='prone'){o=proneAt(v,taProne(vi),sp+tl);o.tilt=sp+tl;}
    else if(m==='kneel'){var td=trv(v,'thigh',t,P.thigh!=null?P.thigh:90),Hk=add(P.knee,dir(td),-k*LT),pu=(P.base!=null?P.base:-90)-tl;
      o=chainUp(Hk,pu,sp,k);o.tilt=tl;o.thT=td;o.thS=P.shin!=null?P.shin:176;o.thF=o.thS-90-(P.ankle!=null?P.ankle:-40);o.toe=0;}
    else{var pu2=(P.base!=null?P.base:-90)-tl,up2=dir(pu2),fw2=dir(pu2+90),Hs=[P.seat[0]-k*(fw2[0]*-12-up2[0]*36),P.seat[1]-k*(fw2[1]*-12-up2[1]*36)];
      o=chainUp(Hs,pu2,sp,k);o.tilt=tl;o.thT=P.thigh!=null?P.thigh:0;o.thS=o.thT+trv(v,'knee',t,P.knee!=null?P.knee:90);o.thF=o.thS-90-(P.ankle||0);o.toe=0;}
    o.K=add(o.H,dir(o.thT),k*LT);o.A=add(o.K,dir(o.thS),k*LS);
    o.hip=wrapAng(o.pu+180-o.thT);o.knee=wrapAng(o.thS-o.thT);o.ankle=wrapAng(o.thS-90-o.thF);o.neck=trv(v,'neck',t,P.neck||0);
    return o;
  }
  /* point helpers for a solved state */
  function frames(o){
    var k=o.k,g={o:o,k:k},fw=dir(o.pu+90),up=dir(o.pu),ta=dir(o.thT),tn=dir(o.thT-90),sa=dir(o.thS),sn=dir(o.thS-90);
    g.fw=fw;g.up=up;g.ta=ta;g.tn=tn;g.sa=sa;g.sn=sn;
    g.Pv=function(x,y){return Pl(o.H,o.pu,k,x,y);};
    g.Th=function(x,y){return Tl(o,x,y);};
    g.T=function(a,n){return [o.H[0]+k*(ta[0]*a+tn[0]*n),o.H[1]+k*(ta[1]*a+tn[1]*n)];};
    g.S=function(a,n){return [o.K[0]+k*(sa[0]*a+sn[0]*n),o.K[1]+k*(sa[1]*a+sn[1]*n)];};
    g.MF=footM(o.A,o.thF,k);g.MT=mulM(g.MF,rotM(R.MH,rad(-o.toe)));
    g.F=function(x,y){return ap(g.MF,[x,y]);};g.Tt=function(x,y){return ap(g.MT,[x,y]);};
    g.MP=frameM(o.H,o.pu,k);g.MTh=frameM(o.TH,o.ta,k);g.MN=mulM(g.MTh,rotM(T1,rad(o.neck)));
    /* segment centres and the body-axis normal at each (the rest hollow taken out, so the walls stay level at rest) */
    g.C=[];g.n=[];g.sa2=[];for(var i=0;i<SEG.length;i++){var d=dir(o.a[i]);g.C[i]=add(o.B[i],d,k*SEG[i]/2);g.n[i]=dir(o.pu+o.s*(i?(CUM[i-1]+CUM[i])/2:CUM[0]/2)+90);g.sa2[i]=d;}
    g.W=function(i,dd){return add(g.C[i],g.n[i],k*dd);};
    var pa=o.thT-90+(-20+0.6*Math.max(0,o.knee));g.Pc=add(o.K,dir(pa),k*15);g.pt=dir(pa+90);g.pAng=pa+90;
    g.Ptop=add(g.Pc,g.pt,-8*k);g.Pbot=add(g.Pc,g.pt,8*k);g.tub=g.S(22,8);
    return g;
  }
  function bis(a,b,J,r){var u=unit([a[0]+b[0],a[1]+b[1]]);return [J[0]+u[0]*r,J[1]+u[1]*r];}

  /* ---------- muscles: centre lines from origin to insertion ---------- */
  var DEF={
    rectus_abdominis:{P:function(g){var P=[g.Pv(21,3)];for(var i=0;i<5;i++)P.push(g.W(i,FD[i]));P.push(g.Th(64,10),g.Th(70,-24));return P;},tp:3,td:3,wt:2.2,wb:6.5,J:'L'},
    erector_spinae:{P:function(g){var P=[g.Pv(-48,-6),g.Pv(-46,-30)];for(var i=0;i<7;i++)P.push(g.W(i,-ED[i]));P.push(g.Th(-24,-34),g.Th(-22,-66));return P;},tp:6,td:10,wt:2.4,wb:8.5,J:'L'},
    psoas:{P:function(g){return [g.W(4,9),g.W(3,10),g.W(2,11),g.W(1,12),g.W(0,13),g.Pv(4,-22),g.Pv(13,-8),bis(g.fw,g.tn,g.o.H,16*g.k),g.T(16,5),g.T(21,-5)];},tp:4,td:26,wt:2,wb:7,J:'H'},
    iliacus:{P:function(g){return [g.Pv(-16,-40),g.Pv(-6,-30),g.Pv(6,-17),g.Pv(13,-8),bis(g.fw,g.tn,g.o.H,16*g.k),g.T(16,5),g.T(21,-5)];},tp:3,td:24,wt:2,wb:6.5},
    rectus_femoris:{P:function(g){return [g.Pv(9,-14),g.T(30,20),g.T(85,23),g.T(122,16),g.Ptop,g.Pc,g.Pbot,g.tub];},tp:14,td:44,wt:2.4,wb:8.5,J:'HK'},
    gluteus_max:{P:function(g){return [g.Pv(-40,-26),g.Pv(-38,-4),bis(neg(g.fw),neg(g.tn),g.o.H,20*g.k),g.T(32,-13),g.T(50,-7)];},tp:3,td:8,wt:3.5,wb:10,J:'H'}
  };
  var KNOWN=['iliopsoas','erector_spinae','obliques','rectus_abdominis','gluteus_max','rectus_femoris'];
  var order=(A.drawOrder||A.structures.map(function(x){return x.id;})).filter(function(id){return KNOWN.indexOf(id)>=0&&byId[id];});

  /* ---------- layers ---------- */
  var poses=A.variants.map(function(v){return v.pose;}),PR={};poses.forEach(function(p){(p.props||[]).forEach(function(n){PR[n]=1;});});
  var anyHand=poses.some(function(p){return !!(p.hand||p.mode==='prone');});
  var gProp=s('g',{},svg),gFO=s('g',{},svg),gFF=s('g',{},svg),gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gFoot=s('g',{},svg),gMus=s('g',{},svg),gPat=s('g',{},svg),gFront=anyHand?s('g',{},svg):null,gX=s('g',{},svg),gLab=s('g',{},svg);
  var DK='#3c4045',MD='#62676d';
  var props={};
  if(PR['floor']||PR['bench']){props.floor=s('path',{stroke:'#aaa7a0','stroke-width':1.5,fill:'none'},gProp);props.ticks=s('path',{stroke:'#cfccc5','stroke-width':1.2,fill:'none'},gProp);}
  if(PR['seat'])props.seat=s('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'},gProp);
  if(PR['bench'])props.bench=s('path',{fill:MD,stroke:DK,'stroke-width':1.2,'stroke-linejoin':'round'},gProp);
  if(PR['cable'])props.pulley=s('circle',{r:7,fill:MD,stroke:DK,'stroke-width':1.2},gProp);

  /* flesh: every outline first, then every fill, so the pieces merge */
  function fl(){return [s('path',{stroke:'#d2cfc8',fill:'none','stroke-linecap':'round'},gFO),s('path',{stroke:'#f6f5f2',fill:'none','stroke-linecap':'round'},gFF)];}
  function fs(){return [s('path',{fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'stroke-linejoin':'round'},gFO),s('path',{fill:'#f6f5f2',stroke:'none'},gFF)];}
  function setW(pr,w,k){pr[0].setAttribute('stroke-width',(w*k+2.6).toFixed(2));pr[1].setAttribute('stroke-width',(w*k).toFixed(2));}
  var trunkF=fs(),butt=fl(),thighU=fl(),thighL=fl(),calfU=fl(),calfL=fl(),footF=fs();
  /* neck and head ride in the rib-cage frame (turned by pose.neck): static paths under one transform each */
  var neckO=s('g',{},gFO),neckF=s('g',{},gFF);
  (function(){var hc=HEAD.c,pts=[];for(var i=0;i<12;i++){var a=i*Math.PI/6;pts.push([hc[0]+HEAD.rx*Math.cos(a),hc[1]+HEAD.ry*Math.sin(a)]);}
    pts.splice(1,0,[hc[0]+HEAD.rx+5,hc[1]+8]);var hd=closedSpline(pts),nd='M10,-84L32,-118';
    s('path',{d:nd,stroke:'#d2cfc8','stroke-width':40,fill:'none','stroke-linecap':'round'},neckO);s('path',{d:hd,fill:'#d2cfc8',stroke:'#d2cfc8','stroke-width':2.6,'vector-effect':'non-scaling-stroke'},neckO);
    s('path',{d:nd,stroke:'#f6f5f2','stroke-width':37,fill:'none','stroke-linecap':'round'},neckF);s('path',{d:hd,fill:'#f6f5f2',stroke:'none'},neckF);})();
  /* bones */
  function bone(){return [s('path',{fill:'none'},gBO),s('path',{fill:'none'},gBF)];}
  function knob(){return [s('circle',{stroke:'none'},gBO),s('circle',{stroke:'none'},gBF)];}
  var pelO=s('g',{},gBO),pelF=s('g',{},gBF);
  s('path',{d:PELV,'stroke-width':2.4},pelO);s('path',{d:SACR,'stroke-width':2.4},pelO);s('path',{d:PELV,'stroke-width':0.1},pelF);s('path',{d:SACR,'stroke-width':0.1},pelF);
  /* rib cage, thoracic spine and breastbone: rigid, under one transform */
  var cageG=s('g',{},gBF),neckB=s('g',{},gBF);
  s('path',{d:closedSpline(CAGE),fill:'#e6e4df','fill-opacity':0.35,stroke:'#98958e','stroke-width':1.1,'vector-effect':'non-scaling-stroke'},cageG);
  RIBS.forEach(function(r){s('path',{d:'M'+crs(r,6).map(f1).join('L'),fill:'none',stroke:'#b3b0a9','stroke-width':0.9,'vector-effect':'non-scaling-stroke'},cageG);});
  s('path',{d:'M'+crs(COSTAL,6).map(f1).join('L'),fill:'none',stroke:'#98958e','stroke-width':1.1,'vector-effect':'non-scaling-stroke'},cageG);
  s('path',{d:'M56,-86L66,-60L72,-20',fill:'none',stroke:'#98958e','stroke-width':6.4},cageG);s('path',{d:'M56,-86L66,-60L72,-20',fill:'none',stroke:'#e6e4df','stroke-width':4.4},cageG);
  TSP.forEach(function(p,i){if(i===0)return;var q=TSP[i-1],u=unit([p[0]-q[0],p[1]-q[1]]),nn=[-u[1],u[0]],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],hw=6.5,hh=3.4;
    var c=[add(add(m,nn,hw),u,-hh),add(add(m,nn,hw),u,hh),add(add(m,nn,-hw),u,hh),add(add(m,nn,-hw),u,-hh)];
    s('path',{d:'M'+c.map(f1).join('L')+'Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1,'vector-effect':'non-scaling-stroke'},cageG);});
  [[13,-92],[17,-98.5],[21,-105],[25,-111.5],[29,-118],[33,-124.5]].forEach(function(p){s('rect',{x:p[0]-5,y:p[1]-2.6,width:10,height:5.2,rx:1.2,fill:'#e6e4df',stroke:'#98958e','stroke-width':1,'vector-effect':'non-scaling-stroke'},neckB);});
  /* lumbar and lower thoracic vertebrae: body and spinous process, re-placed every frame */
  var vb=SEG.map(function(){return {b:s('path',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1},gBF),p:s('path',{fill:'none',stroke:'#98958e','stroke-width':3.2,'stroke-linecap':'round'},gBF)};});
  var cup=s('circle',{fill:'none',stroke:'#98958e','stroke-width':1.2},gBF);
  var bFem=bone(),kHead=knob(),kLT=knob(),kCond=knob(),bTib=bone(),kPlat=knob(),kMal=knob();
  var patTen=s('path',{stroke:'#d2cfc8',fill:'none','stroke-linecap':'round'},gBF);
  var footG=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-linejoin':'round'},gFoot),toeG=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-linejoin':'round'},gFoot);
  FOOT.rear.concat(FOOT.fore).forEach(function(d){s('path',{d:d,'stroke-width':4.2},footG);});FOOT.hal.forEach(function(d){s('path',{d:d,'stroke-width':4.2},toeG);});
  /* muscles */
  var mus={},obl=null,bands=null;
  order.forEach(function(id){var c=byId[id].colour;
    if(id==='obliques'){var pale=mixCHex(c,'#f6f5f2',0.66);obl={c:c,pale:pale,p:s('path',{'stroke-linejoin':'round','stroke-width':1.1,'fill-opacity':0.85,stroke:mixC(c,'#000000',0.28)},gMus),
      fe:s('path',{fill:'none','stroke-width':0.8,'stroke-linecap':'round',stroke:mixC(c,'#000000',0.45),opacity:0.6},gMus),fi:s('path',{fill:'none','stroke-width':0.7,'stroke-linecap':'round',stroke:mixC(c,'#000000',0.35),opacity:0.35,'stroke-dasharray':'2.5 2'},gMus)};return;}
    if(id==='iliopsoas'){mus.iliacus=musclePair(gMus,c);mus.psoas=musclePair(gMus,c);return;}
    mus[id]=musclePair(gMus,c);
    if(id==='rectus_abdominis')bands=s('path',{fill:'none',stroke:mixC(c,'#000000',0.35),'stroke-width':0.9,opacity:0.55,'stroke-linecap':'round'},gMus);});
  var pat=s('ellipse',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3},gPat);
  /* the near arm: faint outline, drawn in front */
  var arm=anyHand?{up:s('path',{fill:'#f6f5f2','fill-opacity':0.3,stroke:'#8d8a84','stroke-width':1.1,'stroke-linejoin':'round'},gFront),
    fo:s('path',{fill:'#f6f5f2','fill-opacity':0.3,stroke:'#8d8a84','stroke-width':1.1,'stroke-linejoin':'round'},gFront),
    sh:s('circle',{r:5,fill:'none',stroke:'#8d8a84','stroke-width':1.1},gFront),
    stub:PR['handles']?s('path',{stroke:DK,'stroke-width':3.4,fill:'none','stroke-linecap':'round'},gFront):null,
    grip:PR['handles']?s('circle',{r:4.2,fill:MD,stroke:DK,'stroke-width':1.2},gFront):null,
    rope:PR['cable']?s('path',{stroke:DK,'stroke-width':1.5,fill:'none'},gFront):null,
    knot:PR['cable']?s('circle',{r:3.2,fill:DK,stroke:'none'},gFront):null}:null;
  var thighPad=PR['thigh-pad']?s('circle',{fill:MD,stroke:DK,'stroke-width':1.2},gFront||gPat):null;
  var rings={};
  if(!opt.thumb)order.forEach(function(id){var J=id==='iliopsoas'?'H':id==='obliques'?'L':DEF[id].J;rings[id]=J.split('').map(function(j){return {j:j,ring:U.crossing(gX,byId[id].colour)};});});
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});

  /* resting lengths: standing upright, spine and pelvis at 0, hip and knee straight, at 3.6 px to the cm */
  var o0=chainUp([0,0],-90,0,1);o0.thT=90;o0.thS=90;o0.thF=0;o0.toe=0;o0.K=[0,LT];o0.A=[0,LT+LS];o0.hip=0;o0.knee=0;o0.neck=0;
  var g0=frames(o0),RL={};['rectus_abdominis','erector_spinae','psoas','iliacus','rectus_femoris','gluteus_max'].forEach(function(id){var D=DEF[id],r=ribbon(D.P(g0),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb});RL[id]=r.Lb;});
  var RA0=plen(DEF.rectus_abdominis.P(g0));
  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p,r){pr.forEach(function(e,i){e.setAttribute('cx',p[0].toFixed(1));e.setAttribute('cy',p[1].toFixed(1));if(r!=null)e.setAttribute('r',(r+(pr.length>1&&i===0?1.2:0)).toFixed(2));});}
  function boneW(pr,w,k){pr[0].setAttribute('stroke-width',(w*k+2.4).toFixed(2));pr[1].setAttribute('stroke-width',(w*k).toFixed(2));}
  function show(el,on){if(el)el.style.display=on?'':'none';}
  function capsule(a,b,w0,w1){var u=unit([b[0]-a[0],b[1]-a[1]]),n=[-u[1],u[0]];return closedSpline([add(a,n,w0),add(a,u,-w0*0.9),add(a,n,-w0),add(b,n,-w1),add(b,u,w1*0.9),add(b,n,w1)]);}

  function update(t,vi){
    vi=vi||0;var v=A.variants[vi],P=v.pose,o=solve(t,v,vi),g=frames(o),k=o.k,H=o.H,on={};(P.props||[]).forEach(function(n){on[n]=1;});
    /* trunk flesh: back from the upper back to the buttock, front from the groin to the chest */
    var tp=[g.Th(-24,-90),g.Th(-30,-60),g.Th(-30,-24)];for(var i=6;i>=0;i--)tp.push(g.W(i,-(ED[i]+SKB)));
    tp.push(g.Pv(-54,-18),g.Pv(-58,6),g.Pv(-44,24),g.Pv(-22,32),g.Pv(10,27),g.Pv(32,8));
    for(i=0;i<5;i++)tp.push(g.W(i,FD[i]+SKF));tp.push(g.Th(74,12),g.Th(80,-14),g.Th(78,-42),g.Th(70,-72),g.Th(52,-96),g.Th(20,-100));
    var td=closedSpline(tp);trunkF[0].setAttribute('d',td);trunkF[1].setAttribute('d',td);
    var nm=mstr(g.MN);neckO.setAttribute('transform',nm);neckF.setAttribute('transform',nm);neckB.setAttribute('transform',nm);
    line(butt,g.Pv(-26,6),g.Pv(-20,8));setW(butt,68,k);line(thighU,g.T(16,0),g.T(70,0));setW(thighU,62,k);line(thighL,g.T(60,0),g.T(LT-8,-1));setW(thighL,50,k);
    line(calfU,g.S(16,-10),g.S(62,-11));setW(calfU,42,k);line(calfL,g.S(60,-5),g.S(LS-14,-4));setW(calfL,24,k);
    var fsk=closedSpline(FSKIN.map(function(q){return q[0]==='S'?g.S(q[1],q[2]):q[0]==='F'?g.F(q[1],q[2]):g.Tt(q[1],q[2]);}));footF[0].setAttribute('d',fsk);footF[1].setAttribute('d',fsk);
    /* bones */
    var pm=mstr(g.MP);pelO.setAttribute('transform',pm);pelF.setAttribute('transform',pm);cageG.setAttribute('transform',mstr(g.MTh));
    cup.setAttribute('cx',H[0].toFixed(1));cup.setAttribute('cy',H[1].toFixed(1));cup.setAttribute('r',(12*k).toFixed(2));
    for(i=0;i<SEG.length;i++){var u=g.sa2[i],nn=dir(o.a[i]+90),c=g.C[i],hw=(i<5?8:7)*k,hh=SEG[i]*0.36*k;
      vb[i].b.setAttribute('d','M'+[add(add(c,nn,hw),u,-hh),add(add(c,nn,hw),u,hh),add(add(c,nn,-hw),u,hh),add(add(c,nn,-hw),u,-hh)].map(f1).join('L')+'Z');
      vb[i].p.setAttribute('d','M'+f1(add(c,nn,-hw))+'L'+f1(add(add(c,nn,-(i<5?20:17)*k),u,-2*k)));vb[i].p.setAttribute('stroke-width',(3.2*k).toFixed(2));}
    line(bFem,g.T(8,0),g.T(LT-8,0));boneW(bFem,11,k);at(kHead,H,9.5*k);at(kLT,g.T(21,-5),3.2*k);at(kCond,g.T(LT-1,-1.5),10.5*k);
    line(bTib,g.S(8,0.5),g.S(LS-4,0.5));boneW(bTib,9,k);at(kPlat,g.S(6,0),8*k);at(kMal,g.S(LS+1,0.5),4.5*k);
    patTen.setAttribute('d','M'+f1(g.Pbot)+'L'+f1(g.tub));patTen.setAttribute('stroke-width',(5*k).toFixed(2));
    footG.setAttribute('transform',mstr(g.MF));toeG.setAttribute('transform',mstr(g.MT));
    pat.setAttribute('transform','translate('+f1(g.Pc).replace(' ',',')+') rotate('+(g.pAng-90).toFixed(2)+')');pat.setAttribute('rx',(4.2*k).toFixed(2));pat.setAttribute('ry',(9*k).toFixed(2));
    /* activity */
    var out={act:{},read:{}};
    A.structures.forEach(function(x){var an0=(P.act&&P.act[x.id])||x.act,a0=act[an0]?act[an0](t):0;out.act[x.id]=Math.max(0,Math.min(1,a0*(v.gain&&v.gain[x.id]!=null?v.gain[x.id]:1)));});
    /* muscles */
    var JW={H:H,K:o.K,L:g.C[2]},raR=null;
    function rib(id,n){var D=DEF[id];return ribbon(D.P(g),{tp:D.tp*k,td:D.td*k,wt:D.wt*k,wb:D.wb*k,Lb0:RL[id]*k,n:n||28});}
    order.forEach(function(id){
      if(id==='obliques'){
        var top=crs([[4,24],[16,30],[30,32],[48,22],[62,8]].map(function(p){return g.Th(p[0],p[1]);}),5),bot=crs([g.Pv(-20,-47),g.Pv(-8,-48),g.Pv(4,-44),g.Pv(13,-37),g.Pv(19,-30)],5);
        var d='M'+top.map(f1).join('L')+'L'+bot.slice().reverse().map(f1).join('L')+'Z',fe='',fi='',q;
        for(q=0;q<6;q++){var u0=0.05+q*0.13;fe+='M'+f1(along(top,u0))+'L'+f1(along(bot,Math.min(1,u0+0.3)));fi+='M'+f1(along(bot,u0))+'L'+f1(along(top,Math.min(1,u0+0.3)));}
        var a=out.act.obliques;obl.p.setAttribute('d',d);obl.p.setAttribute('fill',mixC(obl.pale,obl.c,a));obl.fe.setAttribute('d',fe);obl.fi.setAttribute('d',fi);
        var mt=along(top,0.5),mb=along(bot,0.5),mpts=[];for(q=0;q<=16;q++)mpts.push([mt[0]+(mb[0]-mt[0])*q/16,mt[1]+(mb[1]-mt[1])*q/16]);
        (rings.obliques||[]).forEach(function(x){x.ring.at(mpts,JW.L);});return;}
      if(id==='iliopsoas'){var ri=rib('iliacus'),rp=rib('psoas',32),ai=out.act.iliopsoas;mus.iliacus.set(ri,ai);mus.psoas.set(rp,ai);(rings.iliopsoas||[]).forEach(function(x){x.ring.at(rp.pts,H);});return;}
      var r=rib(id);mus[id].set(r,out.act[id]);if(id==='rectus_abdominis')raR=r;
      (rings[id]||[]).forEach(function(x){x.ring.at(r.pts,JW[x.j]);});});
    if(bands&&raR){var bd='',pts=raR.pts,N=pts.length-1;[0.52,0.68,0.84].forEach(function(f){var j=Math.round(f*N),p=pts[j],q=pts[Math.min(N,j+1)],uu=unit([q[0]-p[0],q[1]-p[1]]),nq=[-uu[1],uu[0]],w=4.2*k;bd+='M'+f1(add(p,nq,-w))+'L'+f1(add(p,nq,w));});bands.setAttribute('d',bd);}
    /* arm and hand */
    var hand=null,elbow=null;
    if(arm){var hon=!!(P.hand||P.mode==='prone');show(gFront,hon);if(hon){var Sh=g.Th(SHO[0],SHO[1]);
      if(P.mode==='prone'){elbow=P.elbow;hand=add(elbow,dir(P.foreDir||0),k*LF);Sh=o.S;}
      else{hand=P.mode==='supine'?P.hand:g.Th(P.hand[0],P.hand[1]);var D=Math.hypot(hand[0]-Sh[0],hand[1]-Sh[1]),cc=(LU*LU*k*k+D*D-LF*LF*k*k)/(2*LU*k*D);cc=Math.max(-1,Math.min(1,cc));
        var a1=ang([hand[0]-Sh[0],hand[1]-Sh[1]]),ac=deg(Math.acos(cc)),e1=add(Sh,dir(a1+ac),LU*k),e2=add(Sh,dir(a1-ac),LU*k),
          pref=P.mode==='supine'?dir(o.ta+90):unit(add(dir(o.ta+90),dir(o.ta),-1)),p1=(e1[0]-Sh[0])*pref[0]+(e1[1]-Sh[1])*pref[1],p2=(e2[0]-Sh[0])*pref[0]+(e2[1]-Sh[1])*pref[1];
        elbow=((p1>=p2)!==!!P.elbowUp)?e1:e2;}
      arm.up.setAttribute('d',capsule(Sh,elbow,13*k,10*k));arm.fo.setAttribute('d',capsule(elbow,hand,9.5*k,8*k));arm.sh.setAttribute('cx',Sh[0].toFixed(1));arm.sh.setAttribute('cy',Sh[1].toFixed(1));
      if(arm.grip){show(arm.grip,on.handles);show(arm.stub,on.handles);if(on.handles){at([arm.grip],hand);arm.stub.setAttribute('d','M'+f1(hand)+'L'+f1(add(hand,dir(o.ta+200),26*k)));}}
      if(arm.rope){show(arm.rope,on.cable);show(arm.knot,on.cable);if(on.cable){arm.rope.setAttribute('d','M'+f1(hand)+'L'+f1(P.pulley));at([arm.knot],hand);}}}}
    if(thighPad){show(thighPad,on['thigh-pad']);at([thighPad],g.T(P.thighPadAt||112,33),12*k);}
    /* props */
    var fy=P.floorY;
    if(props.floor){var fon=(on.floor||on.bench)&&fy!=null;show(props.floor,fon);show(props.ticks,fon);if(fon){props.floor.setAttribute('d','M-20,'+fy.toFixed(1)+'L420,'+fy.toFixed(1));
      var tk='';for(var x=-20;x<440;x+=40)tk+='M'+x+','+fy.toFixed(1)+'l-9,11';props.ticks.setAttribute('d',tk);}}
    if(props.seat){show(props.seat,on.seat);if(on.seat){var sx=P.seat[0],sy=P.seat[1],sl=P.seatLen||120;props.seat.setAttribute('d','M'+[[sx-55,sy],[sx+sl,sy],[sx+sl,sy+12],[sx+18,sy+12],[sx+18,sy+80],[sx+4,sy+80],[sx+4,sy+12],[sx-55,sy+12]].map(f1).join('L')+'Z');}}
    if(props.bench){show(props.bench,on.bench);if(on.bench){var bx=P.bench||[P.back[0]-60,P.back[0]+260],by=P.back[1],bf=fy!=null?fy:by+120;props.bench.setAttribute('d','M'+[[bx[0],by],[bx[1],by],[bx[1],by+14],[bx[1]-22,by+14],[bx[1]-22,bf],[bx[1]-34,bf],[bx[1]-34,by+14],[bx[0]+34,by+14],[bx[0]+34,bf],[bx[0]+22,bf],[bx[0]+22,by+14],[bx[0],by+14]].map(f1).join('L')+'Z');}}
    if(props.pulley){show(props.pulley,on.cable);if(on.cable)at([props.pulley],P.pulley);}
    /* labels */
    var anchors={pubis:g.Pv(21,3),xiphoid:g.Th(72,-20),ribs:g.Th(30,-40),crest:g.Pv(-18,-50),spine:g.Pv(9,-14),lumbar:g.C[2],sacrum:g.Pv(-44,-10),hip:H,trochanter:g.T(21,-5),femur:g.T(80,0),kneecap:g.Pc,head:ap(g.MN,HEAD.c),hand:hand||H,elbow:elbow||H};
    labels.forEach(function(lb){var LL=(lb.L.by&&lb.L.by[v.id])||lb.L,p=anchors[lb.L.anchor]||[0,0],q=[p[0]+LL.dx,p[1]+LL.dy];lb.tx.setAttribute('text-anchor',LL.align||lb.L.align||'middle');lb.dot.setAttribute('cx',p[0].toFixed(1));lb.dot.setAttribute('cy',p[1].toFixed(1));
      lb.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(lb.t2?16:4):11);lb.tx.setAttribute('x',q[0].toFixed(1));lb.tx.setAttribute('y',ty.toFixed(1));if(lb.t2)lb.t2.setAttribute('x',q[0].toFixed(1));});
    /* readouts */
    var sp=o.s,tl=o.tilt;
    out.read.spine=Math.abs(sp)<0.5?'neutral':Math.round(Math.abs(sp))+'° '+(sp>0?'bent forward':'arched');
    out.read.pelvis=Math.abs(tl)<0.5?'level':Math.round(Math.abs(tl))+'° '+(tl>0?'tucked under':'tipped forward');
    out.read.hip=o.hip<=-0.5?Math.round(-o.hip)+'° extended':Math.round(o.hip)+'° bent';
    out.read.knee=Math.abs(o.knee)<0.5?'straight':Math.round(o.knee)+'° bent';
    out.read.abs=Math.round(plen(DEF.rectus_abdominis.P(g))/k/RA0*100)+'% of standing length';
    var com=mixPt(H,o.A,P.comAt!=null?P.comAt:0.42);out.read.lever=Math.round(Math.abs(com[0]-H[0])/k/3.6)+' cm';
    return out;
  }
  function mixPt(a,b,w){return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w];}
  var fr=A.variants[0].pose.frame;
  return {update:update,viewBox:fr?fr.join(' '):'0 0 400 440'};
}
U.rigs['trunk-side']=trunkRig;
})();
