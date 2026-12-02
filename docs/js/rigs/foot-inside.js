/* Rig: left foot from the inside (shin, heel block, midfoot block and big toe). */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function footRig(svg,A,opt){
  opt=opt||{};
  var G=352,Xh=82,EX=2,HO=31,TO=62;
  var R={A:[120,264],M:[168,282],MH:[286,326],Hc:[82,352],Fc:[288,352],PF0:[96,333],PF1:[300,337],NT:[178,297],AT0:[69,306]};
  var T={},k;for(k in A.tracks)T[k]=mkTrack(A.tracks[k]);
  var act={};for(k in A.activity)act[k]=mkTrack(A.activity[k]);
  var col={};A.structures.forEach(function(x){col[x.id]=x.colour;});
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
  for(k in B)B[k].forEach(function(d){s('path',{d:d},seg[k]);});
  var gTP=s('g',{},svg),tp=musclePair(gTP,col.tib_post),tpSlips=s('path',{fill:'none','stroke-width':1.7,'stroke-linecap':'round',opacity:0.85},gTP);
  var calf=musclePair(gCalf,col.achilles);
  var pf=s('path',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},svg);
  var skinO=s('path',{fill:'none',stroke:'#cfccc5','stroke-width':1.4},svg);
  var ground=s('path',{d:'M-20,'+G+'L420,'+G,stroke:'#aaa7a0','stroke-width':1.5},gGround),ticks=s('path',{stroke:'#cfccc5','stroke-width':1.2,'data-skip':1},gGround);
  var gX=s('g',{},svg),xTP=opt.thumb?null:U.crossing(gX,col.tib_post),xAT=opt.thumb?null:U.crossing(gX,col.achilles),xPF=opt.thumb?null:U.crossing(gX,col.plantar_fascia);
  var gOver=s('g',{},svg);
  var arrow=s('path',{fill:'none',stroke:'#3c4045','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round','data-skip':1},gOver),arrowT=s('text',{'font-size':10.5,fill:'#3c4045'},gOver);
  var refLine=s('path',{stroke:'#1e2226','stroke-width':1.3,'stroke-dasharray':'2.5 2.5',fill:'none'},gOver),nowLine=s('path',{stroke:'#1e2226','stroke-width':1.5,fill:'none'},gOver);
  var H0=(function(){var a=[96,333],c=[286,339],n=[178,297],cx=c[0]-a[0],cy=c[1]-a[1],l=Math.hypot(cx,cy);return Math.abs((n[0]-a[0])*cy-(n[1]-a[1])*cx)/l;})();
  var labs=opt.thumb?[]:[['Inside ankle bone','shank',[124,268],[62,-80],'start'],['Navicular','fore',[181,273],[44,-32],'start'],['Heel bone','rear',[76,318],[-12,-46],'end'],['Big-toe joint','fore',[288,316],[14,-40],'start']].map(function(L){
    var g=s('g',{},gOver),ln=s('path',{stroke:'#9a9892','stroke-width':0.8,fill:'none'},g),dot=s('circle',{r:2,fill:'#55595e'},g),tx=s('text',{'font-size':10,fill:'#55595e','text-anchor':L[4]},g);tx.textContent=L[0];return {L:L,ln:ln,dot:dot,tx:tx};});
  if(opt.thumb){gOver.style.display='none';}
  var SKIN=[['shank',148,-80],['shank',146,200],['shank',150,246],['fore',178,256],['fore',224,268],['fore',282,301],['hal',320,315],['hal',352,329],['hal',361,342],['hal',352,351],['hal',322,351],
            ['fore',292,352],['fore',262,350.5],['fore',226,345],['fore',184,344],['rear',128,348],['rear',90,352],['rear',64,345],['rear',57,318],['rear',64,290],['shank',68,238],['shank',56,150],['shank',52,-80]];
  var PROBE=[['hal',[358,347]],['hal',[350,352]],['fore',[288,352]],['rear',[82,352]],['rear',[66,346]]];

  function local(t){
    var dV=T.arch(t)*EX,rho=T.pitch(t);
    var Tf=rotM(R.M,rad(-dV)),Fc=ap(Tf,R.Fc),aflat=-Math.atan2(Fc[1]-R.Hc[1],Fc[0]-R.Hc[0]);
    var extra=(t>=10&&t<=TO)?-rho:T.toe(t),e=deg(aflat)-dV+extra;
    return {dV:dV,rho:rho,Tf:Tf,Th:mulM(Tf,rotM(R.MH,rad(-e))),Ts:rotM(R.A,rad(T.ankle(t))),Fc:Fc,aflat:aflat,aw:aflat-rad(rho),toe:extra};
  }
  /* Until the heel lifts the foot pivots on the heel. After that it turns about the big-toe joint, which stays where it is while the toes stay flat. */
  function heelW(Lc){return mulM(trM(Xh-R.Hc[0],G-R.Hc[1]),rotM(R.Hc,Lc.aw));}
  var L31=local(HO),MHw=ap(mulM(heelW(L31),L31.Tf),R.MH);
  function stanceW(t,Lc){if(t<=HO)return heelW(Lc);var c=ap(Lc.Tf,R.MH);return mulM(trM(MHw[0]-c[0],MHw[1]-c[1]),rotM(c,Lc.aw));}
  var A_TO=ap(stanceW(TO,local(TO)),R.A),A_HS=ap(stanceW(0,local(0)),R.A);

  function update(t){
    var Lc=local(t),W,scroll=0;
    if(t<=TO)W=stanceW(t,Lc);
    else{var s0=sm((t-TO)/(100-TO));W=mulM(trM(A_TO[0]+(A_HS[0]-A_TO[0])*s0-R.A[0],0),rotM(R.A,Lc.aw));
      var loc={rear:trM(0,0),fore:Lc.Tf,hal:Lc.Th},low=-1e9;PROBE.forEach(function(q){low=Math.max(low,ap(mulM(W,loc[q[0]]),q[1])[1]);});
      W=mulM(trM(0,(G-20*Math.sin(Math.PI*s0))-low),W);scroll=-1200*s0;}
    var M={rear:W,fore:mulM(W,Lc.Tf),hal:mulM(W,Lc.Th),shank:mulM(W,Lc.Ts)};
    for(var n in seg)seg[n].setAttribute('transform',mstr(M[n]));
    function P(fr,x,y){return ap(M[fr],[x,y]);}
    var sk=closedSpline(SKIN.map(function(q){return P(q[0],q[1],q[2]);}));skinF.setAttribute('d',sk);skinO.setAttribute('d',sk);
    var aTP=act.tib_post(t),aPF=act.plantar_fascia(t),aAT=act.achilles(t);
    var rTP=ribbon([P('shank',99,-110),P('shank',99,30),P('shank',100,130),P('shank',102,200),P('shank',105,236),P('shank',108,258),P('shank',114,278),P('rear',134,290),P('rear',158,295),P('fore',178,297)],{tp:10,td:150,wt:2.6,wb:9,n:44});tp.set(rTP,aTP);
    var nt=P('fore',178,297);tpSlips.setAttribute('d','M'+f1(nt)+'L'+f1(P('fore',204,304))+'M'+f1(nt)+'L'+f1(P('fore',226,307))+'M'+f1(P('rear',150,296))+'L'+f1(P('rear',140,303)));
    tpSlips.setAttribute('stroke',mixC(mixCHex(col.tib_post,'#f6f5f2',0.66),col.tib_post,aTP));
    var rAT=ribbon([P('shank',77,-110),P('shank',78,30),P('shank',79,125),P('shank',80,185),P('shank',79,236),P('rear',69,306)],{tp:10,td:124,wt:3.2,wb:15,n:36});calf.set(rAT,aAT);
    /* plantar fascia: straight from the heel bone to the underside of the big-toe joint, then wound round it to the toe */
    var C=P('fore',286,326),p0=P('rear',96,333),p1=P('hal',300,337),r=13,dx=p0[0]-C[0],dy=p0[1]-C[1],dist=Math.hypot(dx,dy),b=Math.atan2(dy,dx),al=Math.acos(r/dist);
    var cand=[b+al,b-al].map(function(a){return [a,[C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)]];}),pick=cand[0];
    cand.forEach(function(c){var tv=[c[1][0]-p0[0],c[1][1]-p0[1]],cv=[C[0]-p0[0],C[1]-p0[1]];if(tv[0]*cv[1]-tv[1]*cv[0]<0)pick=c;});
    var a1=Math.atan2(p1[1]-C[1],p1[0]-C[0]),sweep=(pick[0]-a1)%(2*Math.PI);if(sweep<0)sweep+=2*Math.PI;if(sweep>Math.PI)sweep=0;
    var d='M'+f1(p0)+'L'+f1(pick[1]);for(var i=1;i<=8;i++){var a=pick[0]-sweep*i/8;d+='L'+f1([C[0]+r*Math.cos(a),C[1]+r*Math.sin(a)]);}d+='L'+f1(p1);
    if(xTP){var ank=P('rear',120,264);xTP.at(rTP.pts,ank);xAT.at(rAT.pts,ank);var am=pick[0]-sweep*0.5;xPF.put([C[0]+r*Math.cos(am),C[1]+r*Math.sin(am)]);}
    pf.setAttribute('d',d);pf.setAttribute('stroke',mixC(mixCHex(col.plantar_fascia,'#f6f5f2',0.6),col.plantar_fascia,aPF));pf.setAttribute('stroke-width',(3.6+2.6*aPF).toFixed(2));
    /* ground, floor force, arch marker */
    var td='';for(var x=-40+(scroll%40);x<440;x+=40)td+='M'+x.toFixed(1)+','+G+'l-9,11';ticks.setAttribute('d',td);
    var grf=T.grf(t),cx=T.cop(t)+(Xh-82);
    if(grf>0.03&&t<TO){var len=46*grf,y0=G+8;arrow.setAttribute('d','M'+cx.toFixed(1)+','+(y0+len).toFixed(1)+'L'+cx.toFixed(1)+','+y0+'m-5,7l5,-7l5,7');arrow.style.display='';arrowT.style.display='';
      arrowT.setAttribute('x',cx+(cx>200?-9:9));arrowT.setAttribute('text-anchor',cx>200?'end':'start');arrowT.setAttribute('y',y0+Math.max(len,16)-2);arrowT.textContent='floor force '+grf.toFixed(1)+' × body weight';}
    else{arrow.style.display='none';arrowT.style.display='none';}
    var show=(t<=60);refLine.style.display=nowLine.style.display=show?'':'none';
    if(show){var ca=p0,cb=P('fore',286,339),ux=cb[0]-ca[0],uy=cb[1]-ca[1],ul=Math.hypot(ux,uy);ux/=ul;uy/=ul;var pr=(nt[0]-ca[0])*ux+(nt[1]-ca[1])*uy,Q=[ca[0]+ux*pr,ca[1]+uy*pr],hn=Math.hypot(nt[0]-Q[0],nt[1]-Q[1]),nx=(nt[0]-Q[0])/hn,ny=(nt[1]-Q[1])/hn,G0=[Q[0]+nx*H0,Q[1]+ny*H0];
      nowLine.setAttribute('d','M'+f1(Q)+'L'+f1(nt)+'M'+f1([nt[0]-ux*7,nt[1]-uy*7])+'L'+f1([nt[0]+ux*7,nt[1]+uy*7]));
      refLine.setAttribute('d','M'+f1([G0[0]-ux*13,G0[1]-uy*13])+'L'+f1([G0[0]+ux*13,G0[1]+uy*13]));}
    labs.forEach(function(o){var p=P(o.L[1],o.L[2][0],o.L[2][1]),q=[p[0]+o.L[3][0],p[1]+o.L[3][1]];o.dot.setAttribute('cx',p[0]);o.dot.setAttribute('cy',p[1]);o.ln.setAttribute('d','M'+f1(p)+'L'+f1(q));o.tx.setAttribute('x',q[0]+(o.L[4]==='start'?3:0));o.tx.setAttribute('y',q[1]-3);});
    var an=T.ankle(t),ar=T.arch(t);
    return {act:{tib_post:aTP,plantar_fascia:aPF,achilles:aAT},read:{
      ankle:Math.abs(an)<0.6?'neutral':Math.round(Math.abs(an))+'° foot-'+(an>0?'up':'down'),
      toe:Math.round(Math.max(0,Lc.toe))+'° bent up',
      arch:ar>0.4?ar.toFixed(1)+'° flatter':ar<-0.4?(-ar).toFixed(1)+'° higher':'as unloaded',
      grf:t<TO?T.grf(t).toFixed(1)+' × body weight':'off the floor',
      fascia:(aPF*0.96).toFixed(1)+' × body weight'}};
  }
  return {update:update,viewBox:'0 0 400 420'};
}
U.rigs['foot-inside']=footRig;
})();
