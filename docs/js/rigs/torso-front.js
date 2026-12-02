/* Rig (prototype): right side of the chest from the front.  The viewer faces the person, so the person's right
   arm is on the viewer's left.  Sternum, clavicle, ribs, humerus and a forearm stub; shoulder abduction in the
   plane of the page.  Pectoralis major is drawn as three fans (ANAT.fan). */
(function(){
'use strict';
var U=window.ANAT,s=U.s,rad=U.rad,mixP=U.mixP,f1=U.f1,mkTrack=U.mkTrack,closedSpline=U.closedSpline;
function torsoFront(svg,A,opt){
  opt=opt||{};
  var LH=150,LF=62,MID=330;
  var shT=mkTrack(A.tracks.shoulder),act={},k;
  for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var gBody=s('g',{},svg),gBone=s('g',{},svg),gArmO=s('g',{stroke:'#d2cfc8',fill:'none','stroke-linecap':'round'},svg),gArmF=s('g',{stroke:'#f6f5f2',fill:'none','stroke-linecap':'round'},svg),
      gBO=s('g',{stroke:'#98958e',fill:'#98958e','stroke-linecap':'round'},svg),gBF=s('g',{stroke:'#e6e4df',fill:'#e6e4df','stroke-linecap':'round'},svg),
      gMus=s('g',{},svg),gTop=s('g',{},svg),gLab=s('g',{},svg);
  var FL={fill:'#f6f5f2',stroke:'#d2cfc8','stroke-width':1.2};
  /* static body: head, neck and trunk (both sides, the left side cut by the frame) */
  s('ellipse',Object.assign({cx:MID,cy:34,rx:34,ry:44},FL),gBody);
  s('path',Object.assign({d:'M306,62L304,112C284,120 252,122 232,130C222,136 224,160 232,186C242,226 248,280 250,330C254,380 256,420 258,446L410,446L410,120C380,116 360,112 356,112L354,62Z'},FL),gBody);
  /* ribs: thin bone arcs, cartilage paler */
  var BE={fill:'none',stroke:'#98958e','stroke-linecap':'round'},BF={fill:'none',stroke:'#e6e4df','stroke-linecap':'round'};
  var ribs=[[142,0],[160,4],[174,8],[186,12],[197,16],[207,20],[215,24]];
  ribs.forEach(function(r,i){var y=r[0],w=MID-12,lat=258+i*1.2-(i>3?(i-3)*0.8:0);
    var d='M'+(w-4)+','+y+'C'+(w-24)+','+(y+r[1]+6)+' '+(lat+20)+','+(y+r[1]+14)+' '+lat+','+(y+r[1]+2);
    s('path',Object.assign({d:d,'stroke-width':5.2},BE),gBone);s('path',Object.assign({d:d,'stroke-width':3},BF),gBone);});
  /* costal margin (ribs 8 to 10) */
  var cm='M'+(MID-6)+',226C'+(MID-20)+',244 '+(MID-50)+',268 268,300';
  s('path',Object.assign({d:cm,'stroke-width':5},BE),gBone);s('path',Object.assign({d:cm,'stroke-width':2.8},BF),gBone);
  /* sternum: manubrium, body, xiphoid */
  s('path',{d:'M318,134C324,131 336,131 342,134L340,160L337,212L334,226L330,234L326,226L323,212L320,160Z',fill:'#e6e4df',stroke:'#98958e','stroke-width':1.4},gBone);
  s('path',{d:'M320,160L340,160',stroke:'#98958e','stroke-width':0.8,fill:'none'},gBone);
  /* clavicle (gentle S) */
  var CLV='M320,134C306,140 290,140 276,134C262,128 248,126 234,128';
  s('path',{d:CLV,fill:'none',stroke:'#98958e','stroke-width':9.4,'stroke-linecap':'round'},gBone);
  s('path',{d:CLV,fill:'none',stroke:'#e6e4df','stroke-width':7,'stroke-linecap':'round'},gBone);
  /* arm: flesh, bones */
  function pair(w){return [s('path',{'stroke-width':w+2.4},gArmO),s('path',{'stroke-width':w},gArmF)];}
  var fUp=pair(50),fFo=pair(40),fCap=pair(54);
  function bone(w){return [s('path',{'stroke-width':w+2.4,fill:'none'},gBO),s('path',{'stroke-width':w,fill:'none'},gBF)];}
  function knob(r){return [s('circle',{r:r+1.2,stroke:'none'},gBO),s('circle',{r:r,stroke:'none'},gBF)];}
  var bHum=bone(12),kHead=knob(14),kCond=knob(10),bUln=bone(6),bRad=bone(6);
  /* acromion over the head of the humerus, drawn over the arm */
  s('path',{d:'M244,129C236,124 226,124 220,130',fill:'none',stroke:'#98958e','stroke-width':8.4,'stroke-linecap':'round'},gTop);
  s('path',{d:'M244,129C236,124 226,124 220,130',fill:'none',stroke:'#e6e4df','stroke-width':6,'stroke-linecap':'round'},gTop);
  /* muscles */
  var byId={},mus={},order=A.drawOrder||A.structures.map(function(x){return x.id;});
  A.structures.forEach(function(x){byId[x.id]=x;});
  order.forEach(function(id){mus[id]=U.fanPair(gMus,byId[id].colour);});
  /* every part crosses the shoulder: a ring on its middle fibre, nearest the joint (when core provides ANAT.crossing) */
  var gX=s('g',{}),rings={};svg.insertBefore(gX,gLab);
  if(!opt.thumb&&U.crossing)order.forEach(function(id){rings[id]=U.crossing(gX,byId[id].colour);});
  /* labels */
  var labels=(opt.thumb?[]:(A.labels||[])).map(function(L){var g=s('g',{},gLab);var ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g);var dot=s('circle',{r:2.2,fill:'#55595e'},g);
    var tx=s('text',{'font-size':10.5,fill:'#55595e','text-anchor':L.align||'middle'},g);var t1=s('tspan',{},tx);t1.textContent=L.text;var t2=null;if(L.text2){t2=s('tspan',{dy:12},tx);t2.textContent=L.text2;}
    return {L:L,ln:ln,dot:dot,tx:tx,t1:t1,t2:t2};});

  function geom(Sh,thDeg){
    var th=rad(thDeg),u=[-Math.sin(th),Math.cos(th)],lat=[-Math.cos(th),-Math.sin(th)];
    var g={S:Sh,u:u,lat:lat};
    g.H=function(a,o){return [Sh[0]+u[0]*a+lat[0]*o,Sh[1]+u[1]*a+lat[1]*o];};
    g.E=g.H(LH,0);
    var ph=th-rad(12),fu=[-Math.sin(ph),Math.cos(ph)],fl=[-Math.cos(ph),-Math.sin(ph)];  /* elbow a little bent towards the midline */
    g.F=function(a,o){return [g.E[0]+fu[0]*a+fl[0]*o,g.E[1]+fu[1]*a+fl[1]*o];};
    return g;
  }
  /* origins: fixed on the trunk.  Insertions: lateral lip of the bicipital groove, ordered along the humerus
     (abdominal part highest, clavicular lowest).  Each insertion is [nearer the head, further down]. */
  var DEF={
    pec_clav:{O:[[282,141],[319,138]],ins:[36,47],n:6,dIn:[1,0]},
    pec_stern:{O:[[321,141],[321,162],[322,186],[324,208],[322,218]],ins:[25,37],n:7,dIn:[0,0]},
    pec_abdo:{O:[[320,222],[312,234],[300,243],[288,248]],ins:[17,26],n:5,dIn:[0,1]}
  };
  var LIP=2.5;
  function fanFor(id,g,rest){var D=DEF[id];return U.fan(D.O,[g.H(D.ins[0],LIP),g.H(D.ins[1],LIP)],{n:D.n,rest:rest,b0:0.1,drawIn:D.dIn});}
  /* resting shape: arm 30 degrees from the side */
  var S0=(A.variants&&A.variants[0]&&A.variants[0].pose&&A.variants[0].pose.shoulder)||[236,152],g0=geom(S0,30),REST={};
  order.forEach(function(id){REST[id]=fanFor(id,g0,null);});

  function line(pr,a,b){var d='M'+f1(a)+'L'+f1(b);pr[0].setAttribute('d',d);pr[1].setAttribute('d',d);}
  function at(pr,p){pr[0].setAttribute('cx',p[0].toFixed(1));pr[0].setAttribute('cy',p[1].toFixed(1));pr[1].setAttribute('cx',p[0].toFixed(1));pr[1].setAttribute('cy',p[1].toFixed(1));}

  function update(t,vi){
    var v=(A.variants&&A.variants[vi||0])||{pose:{},gain:{}},Sh=(v.pose&&v.pose.shoulder)||[236,152],th=shT(t),g=geom(Sh,th),E=g.E;
    line(fUp,g.H(-4,2),g.H(LH-6,0));line(fCap,g.H(0,6),g.H(0.1,6));line(fFo,g.F(6,0),g.F(LF,0));
    line(bHum,g.H(6,0),g.H(LH-4,0));at(kHead,Sh);at(kCond,E);
    line(bUln,g.F(2,-4),g.F(LF-6,-4));line(bRad,g.F(2,4),g.F(LF-6,4));
    var out={act:{},len:{}},gain=v.gain||{};
    order.forEach(function(id){var r=fanFor(id,g,REST[id]),x=byId[id],a=Math.min(1,act[x.act](t)*(gain[id]==null?1:gain[id]));
      a=Math.max(0,a);mus[id].set(r,a);out.act[id]=a;out.len[id]=r.L/REST[id].L;
      if(rings[id])rings[id].at(r.pts,Sh);});
    var anchors={clavicle:[300,137],sternum:[330,186],insertion:g.H(31,LIP),costal:[300,244],shoulder:Sh,elbow:E};
    labels.forEach(function(o){var LL=o.L,p=anchors[o.L.anchor],q=[p[0]+LL.dx,p[1]+LL.dy];o.dot.setAttribute('cx',p[0].toFixed(1));o.dot.setAttribute('cy',p[1].toFixed(1));
      o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));var ty=q[1]+(LL.dy<0?-(o.t2?16:4):11);o.tx.setAttribute('x',q[0].toFixed(1));o.tx.setAttribute('y',ty.toFixed(1));if(o.t2)o.t2.setAttribute('x',q[0].toFixed(1));});
    out.read={shoulder:Math.round(th)+'° from the side'};
    return out;
  }
  return {update:update,viewBox:'0 0 400 440'};
}
U.rigs['torso-front']=torsoFront;
})();
