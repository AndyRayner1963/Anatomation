/* Rig: left lower leg and heel seen from directly behind (tibia, fibula, talus, heel bone).

   View.  For a left foot seen from behind, the inside (medial) side is on the RIGHT of the picture and the outside
   (lateral) side on the LEFT.  Scale about 1.7 px to the millimetre (larger than the 1 px/mm of the inside view, so
   that the tendons behind the ankle bones can be told apart on a phone).  View box 400 x 330.

   What moves.  The heel bone tilts in and out under the talus about a fixed point just under the talus (the tilt
   axis, marked).  The shin, ankle bones and talus move together.  The ankle's up-and-down hinge is out of this plane
   and is not drawn.

   Pose fields (read from data.variants[variantIndex].pose; a family with no variants gets the defaults):
     mode       'walk' or 'tilt'.  Default 'walk' if the family has a grf track, otherwise 'tilt'.
                walk: the heel stands on the floor in stance (lowest point of the heel on the floor), lifts by the
                      lift track, floor-force arrow drawn from the grf and cop tracks while grf > 0.03 and stance.
                tilt: the foot is unloaded, held a little above the floor (see raise); no arrow.
     tiltScale  factor by which heel tilt is drawn larger than life (default 1).  Readout always gives real size.
     liftScale  factor applied to the lift track when drawn (default 1).
     raise      tilt mode only: height in mm of the unloaded heel above the floor at neutral (default 14).

   Tracks (keyframes [[percent, value], ...]; all optional, missing ones are 0):
     tilt   heel tilt relative to the shin, degrees, real size.  Positive = tilted out (eversion, heel's underside
            turned outward); negative = tilted in (inversion).
     lean   shin lean from vertical, degrees, real size, drawn at real size.  Positive = top of the shin leans
            toward the inside (right of the picture).
     lift   height of the heel above the floor in mm, real (walk mode).
     grf    floor force in multiples of body weight (walk mode).  Arrow length 20 px per body weight.
     cop    where the floor force acts across the heel, mm from the heel's centre line; negative = outside (left).
            Only used while the arrow shows, so its swing values do not matter (keep first and last equal).

   Structure ids the rig can draw (only those listed in data.structures are drawn; unknown ids are ignored):
     tib_post         tibialis posterior: back of the shin, tendon behind and under the inside ankle bone, then
                      forward out of view to the navicular.  Ring at the inside ankle bone.
     flexors          flexor digitorum longus and flexor hallucis longus drawn as one: behind the inside ankle bone
                      beside tibialis posterior (on its outer side), under the inner shelf of the heel bone
                      (sustentaculum tali), forward out of view.  Ring at the inside ankle bone.
     peroneus_longus  down the outside of the fibula, tendon behind the outside ankle bone, along the outer wall of
                      the heel bone below its small bump (peroneal trochlea), forward out of view.  Ring at the
                      outside ankle bone.
     peroneus_brevis  belly lower on the fibula, tendon behind the outside ankle bone just in front of longus,
                      above the bump, forward out of view to the fifth metatarsal.  Ring at the outside ankle bone.
     achilles         calf and Achilles tendon down the middle to the back of the heel bone.  Ring at the tilt axis.
                      The tendon is drawn through the tilt axis at every tilt (its centre line passes through the
                      axis point and runs straight from there to the insertion along the heel's middle), so that it
                      shows no leverage to either side: the one measurement read found the calf's lever about this
                      axis small.
   Each structure's activity is activity[structure.act](t) times variant.gain[id] (default 1), capped at 1.

   Readout keys returned (a family lists the ones it wants in readouts):
     heel   real heel tilt: 'neutral', 'N° out' or 'N° in'.  Use readoutLabels {"heel": "Heel tilt"}.
     grf    floor force, 'N × body weight' or 'off the floor'.
     lean   shin lean: 'upright', 'N° inward' or 'N° outward'.  Use readoutLabels {"lean": "Shin lean"}.
     lift   heel height: 'on the floor' or 'N mm up'.  Use readoutLabels {"lift": "Heel"}.

   Overlay (not in thumbnails): 'Inside' and 'Outside' side labels just above the floor, bone labels (kept below the top 53 px), bone labels, the tilt-axis mark, a thin line
   down the shin (dashed below the axis, the zero-tilt reference) and a solid line down the back of the heel. */
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,sm=U.sm,f1=U.f1,mixC=U.mixC,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function behindRig(svg,A,opt){
  opt=opt||{};
  var SC=1.7,CX=200,G=300,HB=58;          /* px per mm; x of the tilt axis; floor; heel underside (flesh) below the axis, mm */
  var T={},act={},k;
  for(k in (A.tracks||{}))T[k]=mkTrack(A.tracks[k]);
  for(k in (A.activity||{}))act[k]=mkTrack(A.activity[k]);
  function tr(n,t){return T[n]?T[n](t):0;}
  var col={},want={};A.structures.forEach(function(x){col[x.id]=x.colour;want[x.id]=x;});

  var gFlesh=s('path',{fill:'#f6f5f2',stroke:'none'},svg),gGround=s('g',{},svg);
  var bw=(1.3/SC).toFixed(3);
  var gShank=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':bw,'stroke-linejoin':'round'},svg),gHeel=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':bw,'stroke-linejoin':'round'},svg);
  /* Bones, in mm about the tilt axis (x to the inside, y down). */
  /* fibula with the outside ankle bone, whose tip sits about 11 mm lower than the inside one */
  s('path',{d:'M-25,-300L-17,-300L-16,-70C-15,-52-15,-38-16,-26C-17,-14-21,-5-26,-2C-31,0-35,-6-35,-16C-35,-32-31,-50-27,-70Z'},gShank);
  /* tibia with the inside ankle bone */
  s('path',{d:'M-7,-300L23,-300L25,-110C27,-90 31,-70 32,-52C33,-40 32,-26 29,-17C27,-12 23,-11 21,-15C20,-21 20,-26 19,-30L-13,-33C-15,-40-15,-50-12,-62C-9,-80-7,-100-7,-130Z'},gShank);
  /* talus, in the ankle mortise */
  s('path',{d:'M-14,-31C-6,-35 10,-35 18,-29C19,-21 18,-12 15,-5C8,-1-6,-1-13,-4C-16,-12-16,-22-14,-31Z'},gShank);
  /* heel bone, its own frame: inner shelf (sustentaculum) on the right, small bump (peroneal trochlea) on the left */
  s('path',{d:'M-17,2C-6,0 8,0 16,2L27,4C30,6 30,10 27,12L19,13C20,22 22,32 21,40C19,46 12,48 0,48C-12,48-19,46-22,40C-24,32-24,24-23,18C-26,17-26,13-23,12C-22,8-21,4-17,2Z'},gHeel);

  /* Centre lines in mm.  Frames: 'shank' moves with the shin; 'heel' with the heel bone.  Origins are above the picture. */
  var DEF={
    tib_post:{P:function(P){return [P('shank',10,-215),P('shank',15,-150),P('shank',21,-90),P('shank',25,-52),P('shank',28,-28),P('shank',29,-12),P('heel',27,-4),P('heel',30,-1)];},
      tp:4,td:150,wt:2.4,wb:11,ring:function(P){return P('shank',26,-14);},end:1},
    flexors:{P:function(P){return [P('shank',1,-215),P('shank',9,-150),P('shank',15,-80),P('shank',19,-44),P('shank',20,-22),P('heel',21,-4),P('heel',23,15),P('heel',25,19)];},
      tp:4,td:90,wt:2.4,wb:10,ring:function(P){return P('shank',26,-14);},end:1},
    peroneus_brevis:{P:function(P){return [P('shank',-23,-215),P('shank',-24,-180),P('shank',-26,-110),P('shank',-28,-62),P('shank',-29,-30),P('shank',-30,-8),P('heel',-27,6),P('heel',-25,9)];},
      tp:4,td:70,wt:2.3,wb:9,ring:function(P){return P('shank',-30,-6);},end:1},
    peroneus_longus:{P:function(P){return [P('shank',-35,-215),P('shank',-37,-160),P('shank',-38,-80),P('shank',-38,-36),P('shank',-38,-10),P('heel',-32,14),P('heel',-26,24),P('heel',-24,27)];},
      tp:4,td:200,wt:2.4,wb:10,ring:function(P){return P('shank',-30,-6);},end:1},
    achilles:{P:function(P){return [P('shank',-3,-215),P('shank',-3,-130),P('shank',-2,-60),P('shank',-1,-24),P('shank',0,0),P('heel',0.5,13),P('heel',1,26)];},
      tp:4,td:120,wt:3.2,wb:16,ring:function(P){return P('shank',0,0);}}
  };
  var order=(A.drawOrder||['tib_post','flexors','peroneus_brevis','peroneus_longus','achilles']).filter(function(id){return want[id];});
  A.structures.forEach(function(x){if(order.indexOf(x.id)<0&&DEF[x.id])order.push(x.id);});
  var gMus=s('g',{},svg),mus={},ends={};
  order.forEach(function(id){if(!DEF[id])return;mus[id]=musclePair(gMus,col[id]);
    if(DEF[id].end)ends[id]=s('circle',{r:2.4,stroke:'none'},gMus);});
  var skinO=s('path',{fill:'none',stroke:'#cfccc5','stroke-width':1.4},svg);
  s('path',{d:'M-20,'+G+'L420,'+G,stroke:'#aaa7a0','stroke-width':1.5},gGround);
  var td='';for(var x=-20;x<420;x+=40)td+='M'+x+','+G+'l-9,11';s('path',{d:td,stroke:'#cfccc5','stroke-width':1.2,'data-skip':1},gGround);
  var gX=s('g',{},svg),rings={};
  if(!opt.thumb)order.forEach(function(id){if(DEF[id])rings[id]=U.crossing(gX,col[id]);});
  var gOver=s('g',{},svg);if(opt.thumb)gOver.style.display='none';
  var shinLine=s('path',{stroke:'#1e2226','stroke-width':1.1,fill:'none'},gOver),refLine=s('path',{stroke:'#1e2226','stroke-width':1.1,'stroke-dasharray':'3 3',fill:'none'},gOver),
      heelLine=s('path',{stroke:'#1e2226','stroke-width':1.6,fill:'none'},gOver),axis=s('path',{stroke:'#1e2226','stroke-width':1.4,fill:'#ffffff'},gOver);
  var arrow=s('path',{fill:'none',stroke:'#3c4045','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round','data-skip':1},gOver),arrowT=s('text',{'font-size':10.5,fill:'#3c4045'},gOver);
  var sideL=s('text',{x:10,y:G-9,'font-size':12,'font-weight':'600',fill:'#55595e'},gOver),sideR=s('text',{x:390,y:G-9,'font-size':12,'font-weight':'600',fill:'#55595e','text-anchor':'end'},gOver);
  sideL.textContent='Outside';sideR.textContent='Inside';
  /* [text, frame, point in mm, offset of the text in px, anchor] */
  var LAB=[['Outside ankle bone','shank',[-34,-22],[-46,-18],'end'],['Inside ankle bone','shank',[31,-34],[44,-22],'start'],['Heel bone','heel',[-21,36],[-40,14],'end'],
           ['Tilt axis','shank',[0,0],[70,66],'start'],['Tibia','shank',[24,-78],[44,0],'start'],['Fibula','shank',[-22,-78],[-44,0],'end']];
  var labs=opt.thumb?[]:LAB.map(function(L){var g=s('g',{},gOver),ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g),dot=s('circle',{r:2,fill:'#55595e'},g),tx=s('text',{'font-size':10,fill:'#55595e','text-anchor':L[4]},g);tx.textContent=L[0];return {L:L,ln:ln,dot:dot,tx:tx};});

  var SKIN=[['shank',-46,-300],['shank',-44,-170],['shank',-41,-90],['shank',-43,-40],['shank',-42,-12],['heel',-33,14],['heel',-32,38],['heel',-24,53],['heel',-8,HB],['heel',8,HB],['heel',23,53],
            ['heel',31,38],['heel',35,12],['shank',39,-14],['shank',40,-46],['shank',36,-90],['shank',38,-170],['shank',40,-300]];
  var PROBE=[[-24,53],[-14,56.6],[-8,HB],[0,HB],[8,HB],[14,56.6],[23,53],[-31,42],[30,42]];

  function pose(vi){return (A.variants&&A.variants[vi||0]&&A.variants[vi||0].pose)||{};}
  function mats(t,vi){
    var p=pose(vi),walk=p.mode?p.mode==='walk':!!T.grf,ks=p.tiltScale||1,lean=tr('lean',t),tilt=tr('tilt',t);
    var Ms=mulM(trM(CX,0),mulM([SC,0,0,SC,0,0],rotM([0,0],rad(lean)))),Mh=mulM(Ms,rotM([0,0],rad(tilt*ks)));
    var low;
    if(walk){low=-1e9;PROBE.forEach(function(q){low=Math.max(low,ap(Mh,q)[1]);});low=G-tr('lift',t)*(p.liftScale||1)*SC-low;}
    else low=G-((p.raise==null?14:p.raise)+HB)*SC;
    var D=trM(0,low);
    return {shank:mulM(D,Ms),heel:mulM(D,Mh),walk:walk,lean:lean,tilt:tilt};
  }

  function update(t,vi){
    var m=mats(t,vi),M={shank:m.shank,heel:m.heel},v=A.variants&&A.variants[vi||0],gain=(v&&v.gain)||{};
    gShank.setAttribute('transform',mstr(M.shank));gHeel.setAttribute('transform',mstr(M.heel));
    function P(fr,x,y){return ap(M[fr],[x,y]);}
    var sk=closedSpline(SKIN.map(function(q){return P(q[0],q[1],q[2]);}));gFlesh.setAttribute('d',sk);skinO.setAttribute('d',sk);
    var out={act:{},read:{}},ax=P('shank',0,0);
    order.forEach(function(id){var D=DEF[id];if(!D)return;
      var r=ribbon(D.P(P),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,Lb0:REST[id],n:D.n||56}),a=Math.min(1,(act[want[id].act]?act[want[id].act](t):0)*(gain[id]==null?1:gain[id]));
      mus[id].set(r,a);out.act[id]=a;
      if(ends[id]){var e=r.pts[r.pts.length-1];ends[id].setAttribute('cx',e[0].toFixed(1));ends[id].setAttribute('cy',e[1].toFixed(1));ends[id].setAttribute('fill',mixC(col[id],'#000000',0.3));}
      if(rings[id])rings[id].at(r.pts,D.ring(P));});
    A.structures.forEach(function(x){if(!(x.id in out.act))out.act[x.id]=0;});
    if(!opt.thumb){
      var s0=P('shank',0,-150),s1=P('shank',0,6),s2=P('shank',0,HB+6);
      shinLine.setAttribute('d','M'+f1(s0)+'L'+f1(ax));refLine.setAttribute('d','M'+f1(ax)+'L'+f1(s2));
      heelLine.setAttribute('d','M'+f1(P('heel',0,10))+'L'+f1(P('heel',0,HB+6)));
      axis.setAttribute('d','M'+f1([ax[0]-5,ax[1]])+'L'+f1([ax[0]+5,ax[1]])+'M'+f1([ax[0],ax[1]-5])+'L'+f1([ax[0],ax[1]+5]));
      var lp=labs.map(function(o){return P(o.L[1],o.L[2][0],o.L[2][1]);}),top=1e9;labs.forEach(function(o,i){top=Math.min(top,lp[i][1]+o.L[3][1]);});var dn=Math.max(0,56-top);
      labs.forEach(function(o,i){var p=lp[i],q=[p[0]+o.L[3][0],p[1]+o.L[3][1]+dn];o.dot.setAttribute('cx',p[0].toFixed(1));o.dot.setAttribute('cy',p[1].toFixed(1));
        o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));o.tx.setAttribute('x',(q[0]+(o.L[4]==='start'?3:-3)).toFixed(1));o.tx.setAttribute('y',(q[1]-3).toFixed(1));});
      var grf=tr('grf',t),stance=true;(A.phases||[]).forEach(function(ph){if(t>=ph.from&&t<ph.to&&ph.stance===false)stance=false;});
      if(m.walk&&stance&&grf>0.03){var cx=CX+tr('cop',t)*SC,len=20*grf,y0=G+6;
        arrow.setAttribute('d','M'+cx.toFixed(1)+','+(y0+len).toFixed(1)+'L'+cx.toFixed(1)+','+y0+'m-5,7l5,-7l5,7');arrow.style.display='';arrowT.style.display='';
        arrowT.setAttribute('x',(cx+9).toFixed(1));arrowT.setAttribute('y',(y0+Math.max(len,16)-2).toFixed(1));arrowT.textContent='floor force '+grf.toFixed(1)+' × body weight';}
      else{arrow.style.display='none';arrowT.style.display='none';}
    }
    var tl=m.tilt,ln=m.lean,lf=tr('lift',t),g2=tr('grf',t),st2=true;(A.phases||[]).forEach(function(ph){if(t>=ph.from&&t<ph.to&&ph.stance===false)st2=false;});
    out.read.heel=Math.abs(tl)<0.25?'neutral':Math.abs(tl).toFixed(Math.abs(tl)<10?1:0)+'° '+(tl>0?'out':'in');
    out.read.lean=Math.abs(ln)<0.25?'upright':Math.abs(ln).toFixed(1)+'° '+(ln>0?'inward':'outward');
    out.read.lift=lf<2?'on the floor':Math.round(lf)+' mm up';
    out.read.grf=st2&&g2>0.03?g2.toFixed(1)+' × body weight':'off the floor';
    return out;
  }

  var REST={};(function(){var m=mats(0,0),Mz={shank:m.shank,heel:m.shank};function P(fr,x,y){return ap(Mz[fr],[x,y]);}
    order.forEach(function(id){var D=DEF[id];if(D)REST[id]=ribbon(D.P(P),{tp:D.tp,td:D.td,wt:D.wt,wb:D.wb,n:D.n||56}).Lb;});})();
  return {update:update,viewBox:'0 0 400 330'};
}
U.rigs['foot-behind']=behindRig;
})();
