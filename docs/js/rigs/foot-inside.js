/* Rig: left foot from the inside (shin, heel block, midfoot block and big toe).

   View.  The left foot seen from its inside (medial) side: toes to the RIGHT of the picture, heel to the left, so
   the front of the shin is on the right and the calf on the left.  Scale about 1 px to the millimetre.  The foot is
   three rigid blocks: 'rear' (heel bone and talus), 'fore' (navicular, inside cuneiform and first metatarsal) and
   'hal' (big toe), under the 'shank' (tibia with the inside ankle bone).  The ankle hinge is at the joint centre
   between the shank and the talus; the big-toe joint is at the head of the first metatarsal.

   Pose fields (read from data.variants[variantIndex].pose; a family with no variants gets the defaults):
     mode       'walk' (default), 'stand' or 'hinge'.
                walk:  one step of walking, as in Walking: One Step of One Foot.  Heel contact, foot flat, heel lift
                       about the big-toe joint (heel off at 31%, toe off at 62% are built in), swing with the ground
                       scrolling.  Floor-force arrow from grf and cop.  Arch marker shown up to 60%.
                stand: the foot stays on the floor on heel and ball.  The heel block does not turn: its underside stays
                       on the floor.  The arch movement is taken by the 'fore' block, turning about the first
                       metatarsal head on the floor (which slides a little), and by the talus, drawn in its own
                       group in stand families and turning on the heel bone so that its head follows the navicular;
                       the shin sits on the talus.  The navicular's drawn change in height is the same as in the
                       one-block model of walk mode.  The arch track lowers or raises the arch; the
                       toe track bends the big toe up while the rest of the foot stays down; the heel track raises
                       the heel, the foot turning about the big-toe joint with the toes flat (as in walking after
                       heel lift).  The shin keeps the angle of the lean track (default upright), so the ankle
                       angle follows: raising the heel points the foot.  Arch marker always shown.
                hinge: the foot is off the floor and hinges up and down at the ankle from the ankle track, under a
                       still, upright shin.  Floor and arch marker hidden.
     archScale  stand and hinge: factor by which arch movement is drawn larger than life (default 2, as in walk).
                The readout always gives real size.
     ax, ay     hinge only: where the ankle hinge sits in the picture (default 138, 100).
     tracks     optional map from a track name the rig reads to the name of the track in data.tracks to use for this
                variant, e.g. {"toe": "toe_lift", "arch": "arch_lift"}.  Unmapped names are used as they are; a name
                with no track gives 0.  Lets variants of one family move differently.
     act        optional map from structure id to the activity curve this variant uses in place of structure.act,
                e.g. {"achilles": "calf_raise"}.
     archZero   stand and hinge: arch readout text when the arch is at its zero (default 'as unloaded'; a family
                that starts standing can say 'as in standing').
   The view box is taken from variant 0's mode: walk '0 0 400 420', stand '0 20 400 370' (no room kept for the
   floor-force arrow), hinge '0 12 400 318'.

   Tracks (keyframes [[percent, value], ...]; missing ones are 0):
     ankle  walk and hinge: ankle angle in degrees, positive = foot-up (dorsiflexion), negative = foot-down
            (plantarflexion, pointing).  In stand the angle is not a track: it follows the heel and lean tracks.
     pitch  walk only: the foot's angle to the floor, positive = toes up (heel strike), negative = heel raised.
     arch   all modes: degrees by which the arch is flatter (positive) or higher (negative) than unloaded, real size.
     toe    walk: big toe bent up, used outside 10 to 62% (in between the toe stays flat on the floor).
            stand: big toe bent up from the floor, degrees, with the foot flat.  hinge: bent up from rest (negative
            bends it down).
     heel   stand only: heel raise, degrees the foot turns about the big-toe joint (positive = heel up).
     lean   stand only: shin lean from upright, degrees, positive = forward over the toes.
     grf    walk: floor force in multiples of body weight; arrow 46 px per body weight, shown while grf > 0.03 and
            in stance.  stand: shown the same way if the family gives the track; hinge: never.
     cop    where the floor force acts, x in px (heel contact at 82).  A position travelled once in walking.

   Structure ids the rig can draw (only those listed in data.structures are drawn; unknown ids are ignored):
     tib_post        tibialis posterior: deep in the back of the shin, tendon behind and under the inside ankle
                     bone, to the navicular, with short slips onward.  Ring at the ankle.  Red.
     plantar_fascia  plantar fascia: heel bone to the underside of the big-toe joint, wound round it to the toe
                     (the windlass: the winding follows the toe angle).  Line thickens with tension.  Ring at the
                     big-toe joint.  Blue.
     achilles        calf and Achilles tendon: back of the shin to the back of the heel bone.  Ring at the ankle.
                     Amber.
     flexors         flexor hallucis longus with flexor digitorum longus, drawn as one: back of the shin, behind the
                     inside ankle bone just behind tibialis posterior, under the ledge of the heel bone, along the
                     sole to the base of the end bone of the big toe.  Rings at the ankle and the big-toe joint.
                     Violet.
     peroneals       peroneus longus and brevis as one, on the far (outer) side: down the fibula, behind the outside
                     ankle bone (drawn dashed, seen through), forward along the outer heel bone to the outer
                     midfoot.  Drawn pale and dashed.  Listing it also draws the outside ankle bone, dashed.  Ring at
                     the ankle.  Green.
     tib_ant         tibialis anterior: front of the shin, across the front of the ankle, to the inside cuneiform
                     and base of the first metatarsal.  Ring at the ankle.  Teal.
     toe_extensors   extensor hallucis longus with extensor digitorum longus, drawn as one: front of the shin, across
                     the front of the ankle in front of tibialis anterior, along the top of the foot to the big toe.
                     Rings at the ankle and the big-toe joint.  Blue (only in families without the plantar fascia).
   Listing tib_ant or toe_extensors also gives the shin a fuller front (the muscles of the front of the shin).
   Each structure's activity is activity[pose.act[id] or structure.act](t) times variant.gain[id] (default 1), capped at 1.
   In stand and hinge every belly keeps its volume as it shortens (ribbon Lb0, rest length from the neutral pose); in
   walk tibialis posterior and the calf are drawn without it, exactly as before, so the walking family is unchanged.
   data.drawOrder (deepest first) sets the drawing order of flexors, peroneals, tib_ant and toe_extensors; the
   other three keep their fixed places (calf behind the bones, tibialis posterior and the fascia over them).

   Readout keys returned (a family lists the ones it wants in readouts):
     ankle   'neutral' or 'N° foot-up' / 'N° foot-down'.  walk and hinge: the ankle track.  stand: lean minus heel
             (the turning of the heel block that the drawn arch movement causes is left out of the readout).
     toe     big toe bent up, 'N° bent up' (stand: heel raise plus toe track).
     arch    walk: 'as unloaded', 'N° flatter' or 'N° higher', real size.  stand and hinge: the change in height of
             the navicular above the line from heel bone to first metatarsal head, real size, from this drawing's
             geometry (about 0.7 mm per degree of the arch track): archZero, 'N mm lower' or 'N mm higher'.
     heel    stand only: 'on the floor' or 'raised N°'.  Use readoutLabels {"heel": "Heel"}.
     grf     floor force or 'off the floor'.   fascia   walking fascia-tension figure (walk only).

   Labels (data.labels, optional): a list of ids, each a string or {"id", "dx", "dy"} to move the text.  Default,
   when the field is absent: ankle, navicular, heel, toejoint.  Ids: ankle 'Inside ankle bone'; navicular
   'Navicular'; heel 'Heel bone'; toejoint 'Big-toe joint'; outer 'Outside ankle bone (far side)';
   hinge 'Ankle hinge' (also draws a cross on the hinge and a dashed line down the shin's axis through it, so that
   what passes in front of and behind the hinge can be seen).  Not drawn in thumbnails. */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function footRig(svg,A,opt){
  opt=opt||{};
  var G=352,Xh=82,EX=2,HO=31,TO=62;
  var R={A:[120,264],M:[168,282],MH:[286,326],Hc:[82,352],Fc:[288,352],PF0:[96,333],PF1:[300,337],NT:[178,297],AT0:[69,306]};
  var T={},k;for(k in (A.tracks||{}))T[k]=mkTrack(A.tracks[k]);
  var curP={};function tr(n,t){var m=(curP.tracks&&curP.tracks[n])||n;return T[m]?T[m](t):0;}
  var act={};for(k in (A.activity||{}))act[k]=mkTrack(A.activity[k]);
  var col={},want={};A.structures.forEach(function(x){col[x.id]=x.colour;want[x.id]=x;});
  function pose(vi){return (A.variants&&A.variants[vi||0]&&A.variants[vi||0].pose)||{};}
  var modes=(A.variants&&A.variants.length?A.variants:[{}]).map(function(v){return (v.pose&&v.pose.mode)||'walk';});
  var other=modes.some(function(m){return m!=='walk';});          /* any stand or hinge variant: extra attributes are set only then */
  var NEW=['flexors','peroneals','tib_ant','toe_extensors'],front=!!(want.tib_ant||want.toe_extensors);
  var gGround=s('g',{},svg),skinF=s('path',{fill:'#f6f5f2',stroke:'none'},svg),gCalf=s('g',{},svg);
  var seg={};['shank','rear','fore','hal'].forEach(function(n){seg[n]=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,'stroke-linejoin':'round'},svg);});
  var B={
   shank:['M106,-80L106,200C104,222 100,236 100,246C104,251 110,251 114,253C114,263 117,273 123,277C130,275 134,265 135,253C138,251 141,248 141,244C138,232 135,218 134,200L134,-80Z'],
   rear:['M68,318C66,304 70,292 78,288C92,282 104,280 114,284C126,290 140,292 152,297C156,303 155,310 150,314C132,318 112,326 98,336C88,341 76,340 71,332C68,327 67,322 68,318Z',
         'M98,268C98,256 108,248 120,248C132,248 141,254 144,262C152,264 162,268 168,276C171,283 168,290 161,291C150,292 140,288 132,286C120,288 106,286 100,280C98,276 98,272 98,268Z'],
   fore:['M170,270C176,265 184,266 187,272C189,280 188,290 184,296C180,301 173,300 171,295C174,288 174,278 170,270Z',
         'M189,273C196,270 206,272 212,277C214,285 213,294 210,300C202,302 194,301 189,297C191,290 191,281 189,273Z',
         'M214,277C222,275 228,279 234,285C248,296 264,305 278,311C288,311 297,317 298,326C299,335 291,340 283,338C275,337 271,331 268,325C252,318 236,311 222,304C216,303 212,301 211,298C213,291 213,284 214,277Z'],
   hal:['M296,319C302,316 310,318 318,323C324,326 329,329 330,334C330,340 325,342 320,341C312,340 304,338 298,336C293,333 293,324 296,319Z',
        'M331,330C338,329 346,332 351,337C353,341 351,345 346,345C340,345 334,343 331,341C329,338 329,333 331,330Z']
  };
  /* Stand families: the talus gets its own group ('tal'), so that the arch can move while the heel bone stays on the
     floor.  Other families keep it in 'rear', unchanged. */
  var split=modes.indexOf('stand')>=0;
  if(split){seg.tal=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.3,'stroke-linejoin':'round'});svg.insertBefore(seg.tal,seg.fore);}
  for(k in B)B[k].forEach(function(d,i){s('path',{d:d},split&&k==='rear'&&i===1?seg.tal:seg[k]);});
  /* the outside ankle bone (fibula's lower end), on the far side: dashed outline, drawn only with the peroneals */
  if(want.peroneals)s('path',{d:'M94,236C93,252 94,270 98,282C101,290 108,293 113,289C118,282 119,268 117,252C116,244 112,236 106,232',fill:'none','stroke-dasharray':'3 2.5','stroke-width':1.1},seg.shank);
  var gTP=want.tib_post?s('g',{},svg):null,tp=gTP?musclePair(gTP,col.tib_post):null,tpSlips=gTP?s('path',{fill:'none','stroke-width':1.7,'stroke-linecap':'round',opacity:0.85},gTP):null;
  var calf=want.achilles?musclePair(gCalf,col.achilles):null;
  var pf=want.plantar_fascia?s('path',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},svg):null;
  var skinO=s('path',{fill:'none',stroke:'#cfccc5','stroke-width':1.4},svg);
  /* the four new structures, in data.drawOrder (deepest first); peroneals pale and dashed, as seen through the foot */
  var order=(A.drawOrder||NEW).filter(function(id){return NEW.indexOf(id)>=0&&want[id];});
  NEW.forEach(function(id){if(want[id]&&order.indexOf(id)<0)order.push(id);});
  var gNew=order.length?s('g',{},svg):null,mus={},ends={};
  order.forEach(function(id){var g=id==='peroneals'?s('g',{opacity:0.62,'stroke-dasharray':'3.5 2.5'},gNew):gNew;mus[id]=musclePair(g,col[id]);
    ends[id]=s('circle',{r:2.2,stroke:'none',fill:mixC(col[id],'#000000',0.3)},g);});
  var ground=s('path',{d:'M-20,'+G+'L420,'+G,stroke:'#aaa7a0','stroke-width':1.5},gGround),ticks=s('path',{stroke:'#cfccc5','stroke-width':1.2,'data-skip':1},gGround);
  var gX=s('g',{},svg),xTP=opt.thumb||!want.tib_post?null:U.crossing(gX,col.tib_post),xAT=opt.thumb||!want.achilles?null:U.crossing(gX,col.achilles),xPF=opt.thumb||!want.plantar_fascia?null:U.crossing(gX,col.plantar_fascia);
  var xN={};if(!opt.thumb)order.forEach(function(id){xN[id]=[U.crossing(gX,col[id])];if(id==='flexors'||id==='toe_extensors')xN[id].push(U.crossing(gX,col[id]));});
  var gOver=s('g',{},svg);
  var arrow=s('path',{fill:'none',stroke:'#3c4045','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round','data-skip':1},gOver),arrowT=s('text',{'font-size':10.5,fill:'#3c4045'},gOver);
  var refLine=s('path',{stroke:'#1e2226','stroke-width':1.3,'stroke-dasharray':'2.5 2.5',fill:'none'},gOver),nowLine=s('path',{stroke:'#1e2226','stroke-width':1.5,fill:'none'},gOver);
  var H0=(function(){var a=[96,333],c=[286,339],n=[178,297],cx=c[0]-a[0],cy=c[1]-a[1],l=Math.hypot(cx,cy);return Math.abs((n[0]-a[0])*cy-(n[1]-a[1])*cx)/l;})();
  var LABDEF={ankle:['Inside ankle bone','shank',[124,268],[62,-80],'start'],navicular:['Navicular','fore',[181,273],[44,-32],'start'],heel:['Heel bone','rear',[76,318],[-12,-46],'end'],
    toejoint:['Big-toe joint','fore',[288,316],[14,-40],'start'],outer:['Outside ankle bone (far side)','shank',[96,262],[-30,40],'end'],hinge:['Ankle hinge','shank',[120,264],[-50,-60],'end']};
  var labIds=(A.labels&&A.labels.length!=null?A.labels:['ankle','navicular','heel','toejoint']).map(function(x){return typeof x==='string'?{id:x}:x;}).filter(function(x){return LABDEF[x.id];});
  var labs=opt.thumb?[]:labIds.map(function(o){var D=LABDEF[o.id],L=[D[0],D[1],D[2],[o.dx==null?D[3][0]:o.dx,o.dy==null?D[3][1]:o.dy],D[4]];
    var g=s('g',{},gOver),ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g),dot=s('circle',{r:2,fill:'#55595e'},g),tx=s('text',{'font-size':10,fill:'#55595e','text-anchor':L[4]},g);tx.textContent=L[0];return {L:L,ln:ln,dot:dot,tx:tx};});
  var hingeOn=!opt.thumb&&labIds.some(function(o){return o.id==='hinge';});
  var axisLine=hingeOn?s('path',{stroke:'#1e2226','stroke-width':1.1,'stroke-dasharray':'4 3',fill:'none'},gOver):null,axisX=hingeOn?s('path',{stroke:'#1e2226','stroke-width':1.6,fill:'none'},gOver):null;
  if(opt.thumb){gOver.style.display='none';}
  var SKIN=[['shank',148,-80],['shank',146,200],['shank',150,246],['fore',178,256],['fore',224,268],['fore',282,301],['hal',320,315],['hal',352,329],['hal',361,342],['hal',352,351],['hal',322,351],
            ['fore',292,352],['fore',262,350.5],['fore',226,345],['fore',184,344],['rear',128,348],['rear',90,352],['rear',64,345],['rear',57,318],['rear',64,290],['shank',68,238],['shank',56,150],['shank',52,-80]];
  if(front){SKIN=SKIN.slice();SKIN[0]=['shank',164,-80];SKIN[1]=['shank',162,200];SKIN[2]=['shank',160,244];}
  var PROBE=[['hal',[358,347]],['hal',[350,352]],['fore',[288,352]],['rear',[82,352]],['rear',[66,346]]];

  /* Centre lines of the four new structures, local coordinates.  Frames: shank, rear, fore, hal, and 'mid' (half
     way between shank and rear: the retinacula that hold the tendons to the front of the ankle). */
  var DEF={
    flexors:{P:function(P){return [P('shank',89,-110),P('shank',89,30),P('shank',91,130),P('shank',93,200),P('shank',96,238),P('shank',100,260),P('shank',106,279),P('rear',124,298),P('rear',146,307),
      P('fore',185,313),P('fore',220,319),P('fore',255,332),P('fore',284,344),P('hal',300,345),P('hal',318,346),P('hal',335,345)];},tp:10,td:250,wt:2.2,wb:8,toeRing:1},
    peroneals:{P:function(P){return [P('shank',84,-110),P('shank',85,40),P('shank',86,150),P('shank',88,220),P('shank',90,258),P('shank',97,286),P('mid',110,300),P('rear',134,313),P('rear',160,321),
      P('fore',186,327),P('fore',204,331)];},tp:10,td:170,wt:2.4,wb:8},
    tib_ant:{P:function(P){return [P('shank',142,-110),P('shank',143,30),P('shank',144,140),P('shank',145,200),P('shank',147,234),P('mid',152,252),P('fore',178,263),P('fore',194,274),P('fore',199,286),P('fore',200,293)];},
      tp:10,td:140,wt:2.4,wb:8},
    toe_extensors:{P:function(P){return [P('shank',152,-60),P('shank',152,60),P('shank',152,160),P('shank',152,215),P('shank',154,240),P('mid',159,254),P('fore',182,261),P('fore',210,268),P('fore',232,277),
      P('fore',255,291),P('fore',278,305),P('fore',292,310),P('hal',306,313),P('hal',320,318),P('hal',335,326)];},tp:10,td:220,wt:2,wb:5.5,toeRing:1}
  };

  /* Long straight runs of a centre line are split into pieces of at most 20 px (counts fixed from the neutral pose),
     so that the ribbon's samples are evenly spaced and no sample point jumps as the joints move. */
  var SUB={},NS={};(function(){function P(fr,x,y){return [x,y];}for(var id in DEF){var q=DEF[id].P(P),c=[],L=0;
    for(var i=0;i<q.length-1;i++){var l=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);c.push(Math.max(1,Math.ceil(l/20)));L+=l;}SUB[id]=c;NS[id]=Math.round(L/5);}})();
  function dens(id,q){var c=SUB[id],o=[q[0]];for(var i=0;i<q.length-1;i++)for(var j=1;j<=c[i];j++)o.push(mixP(q[i],q[i+1],j/c[i]));return o;}
  function local(t){
    var dV=tr('arch',t)*EX,rho=tr('pitch',t);
    var Tf=rotM(R.M,rad(-dV)),Fc=ap(Tf,R.Fc),aflat=-Math.atan2(Fc[1]-R.Hc[1],Fc[0]-R.Hc[0]);
    var extra=(t>=10&&t<=TO)?-rho:tr('toe',t),e=deg(aflat)-dV+extra;
    return {dV:dV,rho:rho,Tf:Tf,Th:mulM(Tf,rotM(R.MH,rad(-e))),Ts:rotM(R.A,rad(tr('ankle',t))),Fc:Fc,aflat:aflat,aw:aflat-rad(rho),toe:extra};
  }
  /* Until the heel lifts the foot pivots on the heel. After that it turns about the big-toe joint, which stays where it is while the toes stay flat. */
  function heelW(Lc){return mulM(trM(Xh-R.Hc[0],G-R.Hc[1]),rotM(R.Hc,Lc.aw));}
  var L31=local(HO),MHw=ap(mulM(heelW(L31),L31.Tf),R.MH);
  function stanceW(t,Lc){if(t<=HO)return heelW(Lc);var c=ap(Lc.Tf,R.MH);return mulM(trM(MHw[0]-c[0],MHw[1]-c[1]),rotM(c,Lc.aw));}
  var A_TO=ap(stanceW(TO,local(TO)),R.A),A_HS=ap(stanceW(0,local(0)),R.A);

  /* stand and hinge: the frames of the four blocks in the picture */
  function otherM(t,p,mode){
    var dV=tr('arch',t)*(p.archScale==null?EX:p.archScale),Tf=rotM(R.M,rad(-dV)),toe=tr('toe',t),W,Wt=null,Th,an,anR,heel=0,toeR;
    if(mode==='stand'){
      var ch=chain(dV),W0=trM(Xh-R.Hc[0],G-R.Hc[1]),MH0=ap(mulM(W0,ch.Tf),R.MH);Tf=ch.Tf;
      heel=tr('heel',t);W=mulM(rotM(MH0,rad(heel)),W0);Th=mulM(ch.Tf,rotM(R.MH,rad(-(deg(ch.th)+heel+toe))));
      Wt=mulM(W,ch.Tt);an=tr('lean',t)-heel-deg(ch.b);toeR=heel+toe;anR=tr('lean',t)-heel;
    }else{
      an=tr('ankle',t);W=mulM(trM((p.ax==null?138:p.ax)-R.A[0],(p.ay==null?100:p.ay)-R.A[1]),rotM(R.A,rad(-an)));Th=mulM(Tf,rotM(R.MH,rad(-toe)));toeR=toe;anR=an;
    }
    var Ts=rotM(R.A,rad(an));
    var Wb=Wt||W,Mo={rear:W,fore:mulM(W,Tf),hal:mulM(W,Th),shank:mulM(Wb,Ts),mid:mulM(Wb,rotM(R.A,rad(an/2)))};
    if(Wt)Mo.tal=Wt;
    return {M:Mo,an:anR,heel:heel,toe:toeR,stand:mode==='stand'};
  }
  var REST={};(function(){var I=[1,0,0,1,0,0];function P(fr,x,y){return [x,y];}
    var ex={tib_post:[[99,-110],[99,30],[100,130],[102,200],[105,236],[108,258],[114,278],[134,290],[158,295],[178,297]],achilles:[[77,-110],[78,30],[79,125],[80,185],[79,236],[69,306]]};
    REST.tib_post=ribbon(ex.tib_post,{tp:10,td:150,wt:2.6,wb:9,n:44}).Lb;REST.achilles=ribbon(ex.achilles,{tp:10,td:124,wt:3.2,wb:15,n:36}).Lb;
    for(var id in DEF){var D=DEF[id];REST[id]=ribbon(dens(id,D.P(P)),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,n:NS[id]}).Lb;}})();
  /* navicular height above the line from the heel bone to the first metatarsal head, mm, with the arch at real size a */
  function navH(a){var Tf=rotM(R.M,rad(-a)),c=ap(Tf,[286,339]),n=ap(Tf,R.NT),q=[96,333],ux=c[0]-q[0],uy=c[1]-q[1];return Math.abs((n[0]-q[0])*uy-(n[1]-q[1])*ux)/Math.hypot(ux,uy);}
  var NAV0=navH(0);
  /* stand: the arch moves with the heel bone still on the floor.  The block of navicular, cuneiform and first
     metatarsal turns by th about the first metatarsal head on the floor (R.Fc), which may slide a little along the
     floor (s); the talus turns by b about the back of its lower surface, where it sits on the heel bone (PT), so that
     its head stays against the navicular (R.M).  th is chosen so that the navicular's height above the line from the
     heel bone to the first metatarsal head changes exactly as in the one-block model (navH): the drawn change is the
     same as before, but the heel bone no longer turns.  The shin sits on the talus. */
  var PT=[108,284],TR=Math.hypot(R.M[0]-PT[0],R.M[1]-PT[1]),TA=Math.atan2(R.M[1]-PT[1],R.M[0]-PT[0]),chainC={},nC=0;
  function chainAt(th){var Tr=rotM(R.Fc,th),m=ap(Tr,R.M),q=Math.max(-1,Math.min(1,(m[1]-PT[1])/TR)),b=Math.asin(q)-TA,sx=PT[0]+TR*Math.cos(TA+b)-m[0];
    var Tf=mulM(trM(sx,0),Tr),n=ap(Tf,R.NT),c=ap(Tf,[286,339]),a=[96,333],ux=c[0]-a[0],uy=c[1]-a[1];
    return {Tf:Tf,Tt:rotM(PT,b),th:th,b:b,h:Math.abs((n[0]-a[0])*uy-(n[1]-a[1])*ux)/Math.hypot(ux,uy)};}
  function chain(dV){var key=dV.toFixed(4);if(chainC[key])return chainC[key];
    var target=navH(dV),lo=-0.5,hi=0.5,i,m;for(i=0;i<44;i++){m=(lo+hi)/2;if(chainAt(m).h>target)hi=m;else lo=m;}
    var r=chainAt((lo+hi)/2);if(++nC>4000){chainC={};nC=0;}chainC[key]=r;return r;}
  function actOf(id,t,gain){var x=want[id],c=x&&act[(curP.act&&curP.act[id])||x.act];if(!c)return 0;var a=c(t);return gain[id]==null?a:Math.min(1,a*gain[id]);}

  function update(t,vi){
    var p=pose(vi);curP=p;var mode=p.mode||'walk',walk=mode==='walk',v=A.variants&&A.variants[vi||0],gain=(v&&v.gain)||{};
    var Lc=local(t),W,scroll=0,M,om=null;
    if(walk){
    if(t<=TO)W=stanceW(t,Lc);
    else{var s0=sm((t-TO)/(100-TO));W=mulM(trM(A_TO[0]+(A_HS[0]-A_TO[0])*s0-R.A[0],0),rotM(R.A,Lc.aw));
      var loc={rear:trM(0,0),fore:Lc.Tf,hal:Lc.Th},low=-1e9;PROBE.forEach(function(q){low=Math.max(low,ap(mulM(W,loc[q[0]]),q[1])[1]);});
      W=mulM(trM(0,(G-20*Math.sin(Math.PI*s0))-low),W);scroll=-1200*s0;}
    M={rear:W,fore:mulM(W,Lc.Tf),hal:mulM(W,Lc.Th),shank:mulM(W,Lc.Ts)};
    }else{om=otherM(t,p,mode);M=om.M;}
    for(var n in seg)seg[n].setAttribute('transform',mstr(M[n]||M.fore));
    if(!walk&&!M.mid)M.mid=M.shank;
    function P(fr,x,y){if(fr==='mid'&&!M.mid)M.mid=mulM(M.rear,rotM(R.A,rad(tr('ankle',t)/2)));return ap(M[fr],[x,y]);}
    var sk=closedSpline(SKIN.map(function(q){return P(q[0],q[1],q[2]);}));skinF.setAttribute('d',sk);skinO.setAttribute('d',sk);
    var aTP=actOf('tib_post',t,gain),aPF=actOf('plantar_fascia',t,gain),aAT=actOf('achilles',t,gain),out={act:{},read:{}};
    var ank=P(M.tal?'tal':'rear',120,264),Lb=function(id){return walk?undefined:REST[id];};
    if(tp){
    var rTP=ribbon([P('shank',99,-110),P('shank',99,30),P('shank',100,130),P('shank',102,200),P('shank',105,236),P('shank',108,258),P('shank',114,278),P('rear',134,290),P('rear',158,295),P('fore',178,297)],{tp:10,td:150,wt:2.6,wb:9,n:44,Lb0:Lb('tib_post')});tp.set(rTP,aTP);
    var nt0=P('fore',178,297);tpSlips.setAttribute('d','M'+f1(nt0)+'L'+f1(P('fore',204,304))+'M'+f1(nt0)+'L'+f1(P('fore',226,307))+'M'+f1(P('rear',150,296))+'L'+f1(P('rear',140,303)));
    tpSlips.setAttribute('stroke',mixC(mixCHex(col.tib_post,'#f6f5f2',0.66),col.tib_post,aTP));out.act.tib_post=aTP;}
    if(calf){var rAT=ribbon([P('shank',77,-110),P('shank',78,30),P('shank',79,125),P('shank',80,185),P('shank',79,236),P('rear',69,306)],{tp:10,td:124,wt:3.2,wb:15,n:36,Lb0:Lb('achilles')});calf.set(rAT,aAT);}
    var nt=P('fore',178,297),p0=P('rear',96,333);
    /* plantar fascia: straight from the heel bone to the underside of the big-toe joint, then wound round it to the toe */
    if(pf){
    var C=P('fore',286,326),p1=P('hal',300,337),r=13,dx=p0[0]-C[0],dy=p0[1]-C[1],dist=Math.hypot(dx,dy),b=Math.atan2(dy,dx),al=Math.acos(r/dist);
    var cand=[b+al,b-al].map(function(a){return [a,[C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)]];}),pick=cand[0];
    cand.forEach(function(c){var tv=[c[1][0]-p0[0],c[1][1]-p0[1]],cv=[C[0]-p0[0],C[1]-p0[1]];if(tv[0]*cv[1]-tv[1]*cv[0]<0)pick=c;});
    var a1=Math.atan2(p1[1]-C[1],p1[0]-C[0]),sweep=(pick[0]-a1)%(2*Math.PI);if(sweep<0)sweep+=2*Math.PI;if(sweep>Math.PI)sweep=0;
    var d='M'+f1(p0)+'L'+f1(pick[1]);for(var i=1;i<=8;i++){var a=pick[0]-sweep*i/8;d+='L'+f1([C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)]);}d+='L'+f1(p1);}
    if(xTP)xTP.at(rTP.pts,ank);if(xAT)xAT.at(rAT.pts,ank);if(xPF){var am=pick[0]-sweep*0.5;xPF.put([C[0]+r*Math.cos(am),C[1]+r*Math.sin(am)]);}
    if(pf){pf.setAttribute('d',d);pf.setAttribute('stroke',mixC(mixCHex(col.plantar_fascia,'#f6f5f2',0.6),col.plantar_fascia,aPF));pf.setAttribute('stroke-width',(3.6+2.6*aPF).toFixed(2));out.act.plantar_fascia=aPF;}
    if(calf)out.act.achilles=aAT;
    var toeJ=P('fore',286,326);
    order.forEach(function(id){var D=DEF[id],rr=ribbon(dens(id,D.P(P)),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,Lb0:REST[id],n:NS[id]}),a=actOf(id,t,gain);mus[id].set(rr,a);out.act[id]=a;
      var e=rr.pts[rr.pts.length-1];ends[id].setAttribute('cx',e[0].toFixed(1));ends[id].setAttribute('cy',e[1].toFixed(1));
      if(xN[id]){xN[id][0].at(rr.pts,ank);if(xN[id][1])xN[id][1].at(rr.pts,toeJ);}});
    /* ground, floor force, arch marker */
    var td='';for(var x=-40+(scroll%40);x<440;x+=40)td+='M'+x.toFixed(1)+','+G+'l-9,11';ticks.setAttribute('d',td);
    if(other)gGround.style.display=mode==='hinge'?'none':'';
    var grf=tr('grf',t),cx=tr('cop',t)+(Xh-82);
    if(grf>0.03&&(walk?t<TO:mode==='stand')){var len=46*grf,y0=G+8;arrow.setAttribute('d','M'+cx.toFixed(1)+','+(y0+len).toFixed(1)+'L'+cx.toFixed(1)+','+y0+'m-5,7l5,-7l5,7');arrow.style.display='';arrowT.style.display='';
      arrowT.setAttribute('x',cx+(cx>200?-9:9));arrowT.setAttribute('text-anchor',cx>200?'end':'start');arrowT.setAttribute('y',y0+Math.max(len,16)-2);arrowT.textContent='floor force '+grf.toFixed(1)+' × body weight';}
    else{arrow.style.display='none';arrowT.style.display='none';}
    var show=walk?(t<=60):mode==='stand';refLine.style.display=nowLine.style.display=show?'':'none';
    if(show){var ca=p0,cb=P('fore',286,339),ux=cb[0]-ca[0],uy=cb[1]-ca[1],ul=Math.hypot(ux,uy);ux/=ul;uy/=ul;var pr=(nt[0]-ca[0])*ux+(nt[1]-ca[1])*uy,Q=[ca[0]+ux*pr,ca[1]+uy*pr],hn=Math.hypot(nt[0]-Q[0],nt[1]-Q[1]),nx=(nt[0]-Q[0])/hn,ny=(nt[1]-Q[1])/hn,G0=[Q[0]+nx*H0,Q[1]+ny*H0];
      nowLine.setAttribute('d','M'+f1(Q)+'L'+f1(nt)+'M'+f1([nt[0]-ux*7,nt[1]-uy*7])+'L'+f1([nt[0]+ux*7,nt[1]+uy*7]));
      refLine.setAttribute('d','M'+f1([G0[0]-ux*13,G0[1]-uy*13])+'L'+f1([G0[0]+ux*13,G0[1]+uy*13]));}
    labs.forEach(function(o){var p=P(o.L[1],o.L[2][0],o.L[2][1]),q=[p[0]+o.L[3][0],p[1]+o.L[3][1]];o.dot.setAttribute('cx',p[0]);o.dot.setAttribute('cy',p[1]);o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));o.tx.setAttribute('x',q[0]+(o.L[4]==='start'?3:0));o.tx.setAttribute('y',q[1]-3);});
    if(axisLine){var ax=P('shank',120,264);axisLine.setAttribute('d','M'+f1(P('shank',120,140))+'L'+f1(P('shank',120,330)));
      axisX.setAttribute('d','M'+f1([ax[0]-5,ax[1]])+'L'+f1([ax[0]+5,ax[1]])+'M'+f1([ax[0],ax[1]-5])+'L'+f1([ax[0],ax[1]+5]));}
    A.structures.forEach(function(x){if(!(x.id in out.act))out.act[x.id]=0;});
    var an=walk?tr('ankle',t):om.an,ar=tr('arch',t),toeR=walk?Lc.toe:om.toe,hl=walk?0:om.heel;
    out.read={
      ankle:Math.abs(an)<0.6?'neutral':Math.round(Math.abs(an))+'° foot-'+(an>0?'up':'down'),
      toe:Math.round(Math.max(0,toeR))+'° bent up',
      arch:ar>0.4?ar.toFixed(1)+'° flatter':ar<-0.4?(-ar).toFixed(1)+'° higher':'as unloaded',
      grf:(walk?t<TO:mode==='stand'&&grf>0.03)?tr('grf',t).toFixed(1)+' × body weight':'off the floor',
      fascia:(aPF*0.96).toFixed(1)+' × body weight'};
    if(!walk){if(mode==='stand')out.read.heel=hl<0.5?'on the floor':'raised '+Math.round(hl)+'°';var mm=navH(ar)-NAV0;
      out.read.arch=Math.abs(mm)<0.3?(p.archZero||'as unloaded'):Math.abs(mm).toFixed(1)+' mm '+(mm>0?'higher':'lower');}
    return out;
  }
  return {update:update,viewBox:modes[0]==='hinge'?'0 12 400 318':modes[0]==='stand'?'0 20 400 370':'0 0 400 420'};
}
U.rigs['foot-inside']=footRig;
})();
