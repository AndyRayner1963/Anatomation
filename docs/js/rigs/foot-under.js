/* Rig: sole of the left foot seen from underneath (heel bone, navicular, cuboid, cuneiforms, metatarsals, toes).

   View.  Toes at the top of the picture, heel at the bottom.  For a left foot seen from below, the inside (medial,
   big-toe) side is on the LEFT of the picture and the outside (lateral) side on the RIGHT.  Scale 1.35 px to the
   millimetre (a foot about 264 mm long fills about 356 px of the 410 px height).  View box 400 x 410.

   Coordinates used below, in mm: x across the foot, positive toward the OUTSIDE (right of the picture); y along
   the foot, 0 at the back of the heel, positive toward the toes (up the picture).  The bones do not move: this view
   shows where the floor presses and which structures are tense, not joint movement.

   Layering, nearest the viewer first: floor-contact patches and pressure marker; plantar fascia (drawn as a light
   outline and bands so that what is above it shows through); tendons; bones; outline of the sole.

   Pose fields (read from data.variants[variantIndex].pose; a family with no variants gets the defaults):
     mode   'walk' or 'stand'.  Default 'walk' if any phase has stance: false, otherwise 'stand'.
            walk:  the centre-of-pressure marker shows only in stance phases while grf > 0.03, and leaves its
                   travelled path (sampled from 0% to now) drawn behind it.  Hidden in swing.
            stand: the marker shows wherever grf > 0.03; its strength follows grf.
     trail  'full' (default in walk mode): the path travelled from 0% to now.  'tail' (default in stand mode): only
            the last 15% of the path, for a pressure point that sways in standing.  'none': no path.

   Tracks (keyframes [[percent, value], ...]; all optional, missing ones are 0):
     copx     centre of pressure across the foot, mm; positive = toward the outside (right of the picture).
     copy     centre of pressure along the foot, mm from the back of the heel (toe tip at about 264).
              In walk mode copx and copy are positions travelled once (heel to toe): name them in the checker's
              OPEN_ENDED allow-list.  Their swing values are not used.
     grf      floor force in multiples of body weight (marker strength and the grf readout).
     arch     arch lowering in degrees (as in the inside view); used only for the arch readout, not drawn.
     p_heel   floor contact under the heel, 0 to 1 (strength of the soft patch).
     p_mid    floor contact under the outer midfoot, 0 to 1.
     p_ball   floor contact under the ball of the foot (the metatarsal heads), 0 to 1.
     p_toes   floor contact under the toes, 0 to 1.

   Structure ids the rig can draw (only those listed in data.structures are drawn; unknown ids are ignored):
     tib_post         tibialis posterior tendon: arrives from behind the inside ankle bone (hinted, dashed, at the
                      inner edge), runs forward to the tuberosity of the navicular (main attachment, dot), then
                      fans out under the sole in thin slips to the three cuneiforms, the cuboid, the bases of the
                      second to fourth metatarsals, and one slip back to the inner shelf of the heel bone
                      (sustentaculum tali).  Ring at the inside ankle bone.  The slips are always drawn at no less
                      than 35% colour strength, so that the attachments stay visible when the muscle is quiet; the
                      activity returned (and shown in the bars) is not changed.
     plantar_fascia   plantar fascia: from the underside of the heel bone forward, widening into five slips to the
                      bases of the toes; the central band drawn strongest.  Tension is shown by the colour and width
                      of the outline and bands; the fill and the bands' opacity are capped low so that the bones and
                      tendons under it stay readable at full tension.
                      Ring at the toe joint of the second toe (central slip).
     peroneus_longus  peroneus longus tendon: arrives along the outer edge (from behind the outside ankle bone),
                      turns under the cuboid and crosses the sole obliquely to the base of the first metatarsal and
                      the inside cuneiform.  Ring where it turns at the cuboid.
     flexor_hallucis  flexor hallucis longus tendon: arrives from behind the ankle, runs under the inner shelf of
                      the heel bone, forward along the inside of the sole to the end of the big toe.  Ring at the
                      big-toe joint.
   Each structure's activity is activity[structure.act](t) times variant.gain[id] (default 1), capped at 1.

   Readout keys returned (a family lists the ones it wants in readouts):
     grf    floor force: 'N × body weight'; in walk mode 'off the floor' in swing or when grf <= 0.03.
            For a standing family use readoutLabels {"grf": "Load on this foot"}.
     cop    where the centre of pressure is. Walk: 'under the heel', 'under the midfoot', 'under the ball of the
            foot', 'under the big toe', 'under the toes' or 'off the floor'. Stand: 'between heel and ball' or
            'none'.  Use readoutLabels {"cop": "Pressure"}.
     arch   as the inside view: 'as unloaded', 'N° flatter' or 'N° higher'.

   Overlay (not in thumbnails): 'Inside' and 'Outside' side labels, bone labels with leader lines, rings. */
(function(){
'use strict';
var U=window.ANAT,s=U.s,f1=U.f1,mixC=U.mixC,mixCHex=U.mixCHex,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair;
var NUM=0;
function underRig(svg,A,opt){
  opt=opt||{};
  var SC=1.35,CX=204,YB=402;                 /* px per mm; picture x of the foot's x = 0; picture y of the back of the heel */
  function P(x,y){return [CX+x*SC,YB-y*SC];}
  function PL(a){return a.map(function(q){return P(q[0],q[1]);});}
  function poly(a){return 'M'+PL(a).map(f1).join('L')+'Z';}
  var T={},act={},k;
  for(k in (A.tracks||{}))T[k]=mkTrack(A.tracks[k]);
  for(k in (A.activity||{}))act[k]=mkTrack(A.activity[k]);
  function tr(n,t){return T[n]?T[n](t):0;}
  var col={},want={};A.structures.forEach(function(x){col[x.id]=x.colour;want[x.id]=x;});
  var walk=false;(A.phases||[]).forEach(function(ph){if(ph.stance===false)walk=true;});
  function pose(vi){return (A.variants&&A.variants[vi||0]&&A.variants[vi||0].pose)||{};}
  function isWalk(vi){var p=pose(vi);return p.mode?p.mode==='walk':walk;}
  function inStance(t){var st=true;(A.phases||[]).forEach(function(ph){if(t>=ph.from&&t<ph.to&&ph.stance===false)st=false;});return st;}
  var uid='fu'+(++NUM)+'_'+Math.floor(Math.random()*1e6);

  /* Outline of the sole (flesh), mm. */
  var SOLE=[[2,0],[18,3],[29,14],[33,38],[34,70],[37,100],[42,124],[46,150],[48,172],[46,186],[39,200],[36,214],[30,224],[20,237],[6,248],[-10,256],
            [-24,263],[-38,260],[-45,247],[-47,224],[-49,200],[-46,172],[-40,142],[-36,112],[-35,86],[-33,60],[-29,36],[-23,14],[-12,3]];
  s('path',{d:U.closedSpline(PL(SOLE)),fill:'#f6f5f2',stroke:'#d2cfc8','stroke-width':1.4},svg);
  /* Floor-contact patches (soft), drawn later on top; gradient defined here. */
  var defs=s('defs',{},svg),gr=s('radialGradient',{id:uid+'g'},defs);
  s('stop',{offset:'0','stop-color':'#3c4045','stop-opacity':'1'},gr);s('stop',{offset:'0.6','stop-color':'#3c4045','stop-opacity':'0.6'},gr);s('stop',{offset:'1','stop-color':'#3c4045','stop-opacity':'0'},gr);

  /* Bones, mm. */
  var gB=s('g',{fill:'#e6e4df',stroke:'#98958e','stroke-width':1.2,'stroke-linejoin':'round'},svg);
  var BONES=[
    /* heel bone: tuberosity at the back, inner shelf (sustentaculum) at the inside, front end meeting the cuboid */
    [[-4,5],[10,5],[21,10],[25,24],[25,44],[27,62],[30,80],[24,87],[8,86],[-4,80],[-14,72],[-27,68],[-30,60],[-24,52],[-16,46],[-17,28],[-15,12]],
    /* navicular, with its tuberosity at the inner edge */
    [[-34,88],[-38,93],[-36,99],[-26,104],[-12,104],[-8,98],[-12,90],[-24,87]],
    /* cuboid */
    [[4,88],[24,86],[31,92],[34,108],[30,122],[18,124],[6,121],[3,104]],
    /* cuneiforms as one block (faint divisions drawn separately) */
    [[-36,103],[-26,106],[-12,106],[2,106],[4,121],[4,132],[-8,133],[-20,142],[-34,142],[-38,124]]
  ];
  BONES.forEach(function(b){s('path',{d:U.closedSpline(PL(b))},gB);});
  s('path',{d:'M'+f1(P(-21,106))+'L'+f1(P(-21,141))+'M'+f1(P(-8,106))+'L'+f1(P(-8,132)),fill:'none',stroke:'#b5b2ab','stroke-width':0.8},svg);
  /* metatarsals: [base, head, half-width of base, half-width of head] */
  var MT=[[[-27,146],[-31,196],8,8.5],[[-14,136],[-14,205],4.2,5],[[-2,136],[0,200],4,4.8],[[10,128],[13,192],4,4.6],[[23,126],[30,180],4.4,4.6]];
  function bone(a,b,wa,wb){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,m=[(a[0]+b[0])/2,(a[1]+b[1])/2],wm=Math.min(wa,wb)*0.62;
    return U.closedSpline(PL([[a[0]+nx*wa,a[1]+ny*wa],[m[0]+nx*wm,m[1]+ny*wm],[b[0]+nx*wb,b[1]+ny*wb],[b[0]+dx/l*wb*0.8,b[1]+dy/l*wb*0.8],[b[0]-nx*wb,b[1]-ny*wb],[m[0]-nx*wm,m[1]-ny*wm],[a[0]-nx*wa,a[1]-ny*wa],[a[0]-dx/l*wa*0.4,a[1]-dy/l*wa*0.4]]));}
  MT.forEach(function(m){s('path',{d:bone(m[0],m[1],m[2],m[3])},gB);});
  s('path',{d:U.closedSpline(PL([[28,118],[38,118],[40,124],[34,130],[27,130]]))},gB);   /* tuberosity of the fifth metatarsal */
  /* toes: big toe two bones; others single tapered pieces */
  var TOES=[[[-32,206],[-33,232],7,6],[[-33,236],[-34,256],6,4.5],[[-14,212],[-11,248],4,3],[[1,207],[5,241],3.8,2.8],[[14,199],[19,230],3.6,2.6],[[30,187],[33,214],3.4,2.4]];
  TOES.forEach(function(m){s('path',{d:bone(m[0],m[1],m[2],m[3])},gB);});
  /* inside ankle bone, above the sole: dashed hint at the inner edge */
  var ankle=[-34,56];
  s('ellipse',{cx:P(ankle[0],0)[0].toFixed(1),cy:P(0,ankle[1])[1].toFixed(1),rx:(8*SC).toFixed(1),ry:(10*SC).toFixed(1),fill:'none',stroke:'#98958e','stroke-width':1.1,'stroke-dasharray':'3 2.5'},svg);

  /* Structures.  Centre lines in mm. */
  var DEF={
    tib_post:{P:[[-20,20],[-27,35],[-33,50],[-36,64],[-37,80],[-37,93]],w:2.5,ring:ankle,
      slips:[[-27,124],[-14,118],[-2,117],[14,110],[-13,135],[-1,136],[11,131],[-24,62]]},
    peroneus_longus:{P:[[32,24],[32,42],[32,62],[33,84],[34,100],[29,110],[16,117],[0,125],[-14,133],[-24,139]],w:2.3,ring:[33,104]},
    flexor_hallucis:{P:[[-12,24],[-17,42],[-24,60],[-28,84],[-30,120],[-31,160],[-32,198],[-33,226],[-34,252]],w:2.3,ring:[-32,199]},
    plantar_fascia:{ring:[-14,207]}
  };
  var order=(A.drawOrder||['tib_post','peroneus_longus','flexor_hallucis','plantar_fascia']).filter(function(id){return want[id]&&DEF[id];});
  A.structures.forEach(function(x){if(order.indexOf(x.id)<0&&DEF[x.id])order.push(x.id);});
  var gM=s('g',{},svg),draw={};
  order.forEach(function(id){
    if(id==='plantar_fascia'){
      var g=s('g',{},gM);
      draw[id]={body:s('path',{'stroke-linejoin':'round'},g),bands:s('path',{fill:'none','stroke-linecap':'round'},g),centre:s('path',{fill:'none','stroke-linecap':'round'},g)};
      var o=[[-4,20],[-6,60],[-8,110],[-6,150]];
      /* body: from the heel to where the slips separate */
      draw[id].bodyD=U.closedSpline(PL([[-14,16],[-4,13],[8,16],[18,40],[26,90],[30,140],[26,152],[10,156],[-6,158],[-22,156],[-34,150],[-30,120],[-22,70],[-18,36]]));
      var ends=[[-31,210],[-13,214],[2,209],[16,200],[31,188]],starts=[[-26,150],[-14,154],[-2,154],[10,152],[22,146]];
      draw[id].bandD=ends.map(function(e,i){return 'M'+f1(P(starts[i][0],starts[i][1]))+'Q'+f1(P((starts[i][0]+e[0])/2,(starts[i][1]+e[1])/2-6))+' '+f1(P(e[0],e[1]));}).join('');
      draw[id].centreD='M'+PL(o.concat([[-10,180],[-13,212]])).map(f1).join('L');
      draw[id].pts=PL([[-6,150],[-10,180],[-13,212]]);
      draw[id].body.setAttribute('d',draw[id].bodyD);draw[id].bands.setAttribute('d',draw[id].bandD);draw[id].centre.setAttribute('d',draw[id].centreD);
      return;
    }
    var D=DEF[id],o2={mp:musclePair(gM,col[id]),end:s('circle',{r:2.6,stroke:'none'},gM)};
    if(D.slips)o2.slips=s('path',{fill:'none','stroke-width':1.9,'stroke-linecap':'round'},gM);
    draw[id]=o2;
  });
  /* draw fixed geometry once */
  var R={};
  order.forEach(function(id){var D=DEF[id];if(!D.P)return;
    var r=ribbon(PL(D.P),{tp:3,td:3,wt:D.w,wb:D.w,n:48});R[id]=r;
    var e=r.pts[r.pts.length-1];draw[id].end.setAttribute('cx',e[0].toFixed(1));draw[id].end.setAttribute('cy',e[1].toFixed(1));
    if(D.slips){var n=D.P[D.P.length-1];draw[id].slips.setAttribute('d',D.slips.map(function(q){var c=[(n[0]+q[0])/2+3,(n[1]+q[1])/2];return 'M'+f1(P(n[0],n[1]))+'Q'+f1(P(c[0],c[1]))+' '+f1(P(q[0],q[1]));}).join(''));}});

  /* floor contact patches: [track, centre mm, rx mm, ry mm, rotation deg] */
  var gP=s('g',{},svg);
  var PAT=[['p_heel',[3,26],20,24,0],['p_mid',[27,100],10,30,-4],['p_ball',[-8,190],40,13,12],['p_toes',[-33,246],9,11,0],['p_toes',[11,226],26,8,30]];
  var patches=PAT.map(function(q){var c=P(q[1][0],q[1][1]);return s('ellipse',{cx:c[0].toFixed(1),cy:c[1].toFixed(1),rx:(q[2]*SC).toFixed(1),ry:(q[3]*SC).toFixed(1),
    transform:'rotate('+q[4]+' '+c[0].toFixed(1)+' '+c[1].toFixed(1)+')',fill:'url(#'+uid+'g)',opacity:0,'data-skip':1},gP);});

  var gX=s('g',{},svg),rings={};
  if(!opt.thumb)order.forEach(function(id){rings[id]=U.crossing(gX,col[id]);});
  /* centre-of-pressure path and marker */
  var gC=s('g',{},svg);
  var trail=s('path',{fill:'none',stroke:'#1e2226','stroke-width':1.6,'stroke-dasharray':'1 3.2','stroke-linecap':'round'},gC);
  var mark=s('circle',{r:opt.thumb?6:5.2,fill:'#1e2226',stroke:'#ffffff','stroke-width':1.6},gC);

  var gOver=s('g',{},svg);if(opt.thumb)gOver.style.display='none';
  var sideL=s('text',{x:12,y:200,'font-size':12,'font-weight':'600',fill:'#55595e'},gOver),sideR=s('text',{x:388,y:200,'font-size':12,'font-weight':'600',fill:'#55595e','text-anchor':'end'},gOver);
  sideL.textContent='Inside';sideR.textContent='Outside';
  var sub=s('text',{x:12,y:213,'font-size':9.5,fill:'#55595e'},gOver);sub.textContent='big-toe side';
  /* [text, point mm, label position px, anchor] */
  var LAB=[['Big-toe joint',[-38,198],[18,140],'start'],['Cuneiforms',[-30,128],[18,240],'start'],['Navicular',[-37,96],[18,280],'start'],['Inside ankle bone',[-40,52],[18,330],'start'],['(above the sole)',null,[18,342],'start'],
           ['Fifth metatarsal',[38,124],[392,222],'end'],['Cuboid',[30,110],[392,262],'end'],['Heel bone',[22,30],[392,362],'end']];
  if(!opt.thumb)LAB.forEach(function(L){var q=L[2],g=s('g',{},gOver);
    if(!L[1]){var t0=s('text',{x:q[0],y:q[1]-3,'font-size':9.5,fill:'#55595e','text-anchor':L[3]},g);t0.textContent=L[0];return;}
    var p=P(L[1][0],L[1][1]);
    var qx=L[3]==='start'?q[0]+(L[0].length*5.1):q[0]-(L[0].length*5.1);
    s('path',{d:'M'+f1(p)+'L'+f1([L[3]==='start'?Math.max(qx+2,q[0]):Math.min(qx-2,q[0]),q[1]-6]),stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);
    s('circle',{cx:p[0].toFixed(1),cy:p[1].toFixed(1),r:1.8,fill:'#55595e'},g);
    var tx=s('text',{x:q[0],y:q[1]-3,'font-size':10,fill:'#55595e','text-anchor':L[3]},g);tx.textContent=L[0];});

  function update(t,vi){
    var v=A.variants&&A.variants[vi||0],gain=(v&&v.gain)||{},out={act:{},read:{}},wk=isWalk(vi);
    order.forEach(function(id){
      var a=Math.min(1,(act[want[id].act]?act[want[id].act](t):0)*(gain[id]==null?1:gain[id])),c=col[id],pale=mixCHex(c,'#f6f5f2',0.66),full=mixC(pale,c,a);
      out.act[id]=a;
      if(id==='plantar_fascia'){var d=draw[id];
        /* Tension shows mainly in the strength of the outline and of thin bands; the fill and the bands' opacity are
           capped so that the bones and tendons under the fascia stay readable at full tension. */
        d.body.setAttribute('fill',full);d.body.setAttribute('fill-opacity',(0.04+0.05*a).toFixed(3));d.body.setAttribute('stroke',mixC(pale,c,0.4+0.6*a));d.body.setAttribute('stroke-width',(1.1+1.1*a).toFixed(2));
        d.bands.setAttribute('stroke',full);d.bands.setAttribute('stroke-width',(1.6+0.9*a).toFixed(2));d.bands.setAttribute('stroke-opacity',(0.5+0.2*a).toFixed(3));
        d.centre.setAttribute('stroke',full);d.centre.setAttribute('stroke-width',(2.6+1.4*a).toFixed(2));d.centre.setAttribute('stroke-opacity',(0.45+0.2*a).toFixed(3));
        if(rings[id])rings[id].put(P(DEF[id].ring[0],DEF[id].ring[1]));
        return;}
      draw[id].mp.set(R[id],a);draw[id].end.setAttribute('fill',mixC(c,'#000000',0.3));
      if(draw[id].slips)draw[id].slips.setAttribute('stroke',mixC(pale,c,0.35+0.65*a));
      if(rings[id])rings[id].at(R[id].pts,P(DEF[id].ring[0],DEF[id].ring[1]));
    });
    A.structures.forEach(function(x){if(!(x.id in out.act))out.act[x.id]=0;});
    var stance=inStance(t),grf=tr('grf',t),on=wk?(stance&&grf>0.03):grf>0.03;
    PAT.forEach(function(q,i){patches[i].setAttribute('opacity',on?(Math.max(0,Math.min(1,tr(q[0],t)))*0.5).toFixed(3):'0');});
    if(on){var cp=P(tr('copx',t),tr('copy',t));mark.style.display='';mark.setAttribute('cx',cp[0].toFixed(1));mark.setAttribute('cy',cp[1].toFixed(1));
      mark.setAttribute('opacity',Math.min(1,grf/(wk?0.3:0.15)).toFixed(3));
      var tm=pose(vi).trail||(wk?'full':'tail');
      if(tm!=='none'){var pts=[],u,u0=tm==='tail'?Math.max(0,t-15):0;pts.push(P(tr('copx',u0),tr('copy',u0)));for(u=Math.floor(u0)+1;u<t;u+=1)pts.push(P(tr('copx',u),tr('copy',u)));pts.push(cp);trail.style.display='';trail.setAttribute('d','M'+pts.map(f1).join('L'));}
      else trail.style.display='none';}
    else{mark.style.display='none';trail.style.display='none';}
    out.read.grf=on||!wk?grf.toFixed(1)+' × body weight':'off the floor';
    var cy=tr('copy',t),cx=tr('copx',t);
    out.read.cop=!on?(wk?'off the floor':'none'):!wk?'between heel and ball':cy<62?'under the heel':cy<150?'under the midfoot':cy<212?'under the ball of the foot':cx<-20?'under the big toe':'under the toes';
    var ar=tr('arch',t);out.read.arch=ar>0.4?ar.toFixed(1)+'° flatter':ar<-0.4?(-ar).toFixed(1)+'° higher':'as unloaded';
    return out;
  }
  return {update:update,viewBox:'0 0 400 410'};
}
U.rigs['foot-under']=underRig;
})();
