/* Player: draws one family in the element given. Self-contained, so another page (Swole, for one) can mount it.
   U.player(element, data, variantIndex) returns a function that stops it. */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
var READ={elbow:'Elbow',shoulder:'Shoulder',longhead:'Long head',ankle:'Ankle',toe:'Big toe',arch:'Arch',grf:'Floor force',fascia:'Fascia tension'};
function ckKey(A){return 'anatomation.checked.'+A.id;}
U.isChecked=function(A){if(A.checked)return true;try{return localStorage.getItem(ckKey(A))==='1';}catch(_){return false;}};
function player(app,A,vStart){
  var svg=s('svg',{role:'img','aria-label':A.title+' animation'}),rig=U.rigs[A.rig](svg,A);svg.setAttribute('viewBox',rig.viewBox);
  var st={t:0,playing:!window.matchMedia('(prefers-reduced-motion: reduce)').matches,speed:1,vi:Math.max(0,vStart||0),last:0};
  var now=h('div',{class:'nowphase'}),view=h('div',{class:'viewnote',text:A.view});
  /* The phase name and the view note sit in a row above the picture, never on it. The name's box is as wide as the family's longest name, so the note beside it wraps the same way at every position. */
  var nameLen=0;A.phases.forEach(function(p){nameLen=Math.max(nameLen,p.name.length);});now.style.flex='0 0 '+((nameLen+7)*0.9).toFixed(1)+'ch';
  var ICON={play:'<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>',pause:'<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>'};
  var pbtn=h('button',{class:'pbtn',type:'button',id:'play'}),sbtn=h('button',{class:'sbtn',type:'button',id:'speed','aria-label':'Playback speed',text:'1×'});
  var strip=h('div',{class:'strip'}),segs=A.phases.map(function(p){var e=h('div',{class:'seg'+(p.stance===false?' swing':''),text:(p.to-p.from)<9?'':p.short});e.style.width=(p.to-p.from)+'%';strip.append(e);return e;});
  var headEl=h('div',{class:'playhead'}),scrub=h('div',{class:'scrub',id:'scrub',role:'slider',tabindex:'0','aria-label':'Position in the movement','aria-valuemin':'0','aria-valuemax':'100'},strip,headEl);
  var pct=h('div',{class:'pct'});
  var controls=h('div',{class:'controls'},pbtn,scrub,sbtn);
  var brace=null;
  if(A.phases.some(function(p){return p.stance===false;})){var stEnd=A.phases.filter(function(p){return p.stance;}).pop().to;brace=h('div',{class:'brace'});var b1=h('span',{text:'On the floor (stance) 0–'+stEnd+'%'}),b2=h('span',{text:'In the air (swing)'});b1.style.width=stEnd+'%';b2.style.width=(100-stEnd)+'%';brace.append(b1,b2);}
  var vbtns=[],vnote=h('p',{class:'vnote'}),vwrap=null;
  if(A.variants&&A.variants.length>1){vwrap=h('div',{class:'variants',role:'group','aria-label':A.variantLabel});vwrap.append(h('span',{class:'small',text:A.variantLabel+':'}));
    A.variants.forEach(function(v,i){var b=h('button',{type:'button',text:v.label,'aria-pressed':i===st.vi?'true':'false'});b.addEventListener('click',function(){st.vi=i;vbtns.forEach(function(x,j){x.setAttribute('aria-pressed',j===i?'true':'false');});vnote.textContent=v.note.replace(/\s*\[\d+\]/g,'');render();});vbtns.push(b);vwrap.append(b);});vwrap.style.alignItems='center';}
  if(A.variants)vnote.textContent=A.variants[st.vi].note.replace(/\s*\[\d+\]/g,'');
  function nocite(x){return x.replace(/\s*\[\d+\]/g,'').replace(/ ([.,;:])/g,'$1');}
  var reads={},readLine=h('div',{class:'readline'});(A.readouts||[]).forEach(function(k){reads[k]=1;});
  var keyRows={},key=h('ul',{class:'key'});
  A.structures.forEach(function(x){var sw=h('span',{class:'sw'});sw.style.background=x.colour;var bar=h('span');bar.style.background=x.colour;var lv=h('span',{class:'lvl'});
    key.append(h('li',{},sw,h('span',{class:'nm',text:x.name}),h('span',{class:'meter'},bar),lv));keyRows[x.id]={bar:bar,lv:lv};});
  var rows=A.phases.map(function(p){return h('tr',{},h('td',{},p.name,h('br'),h('small',{text:p.from+'–'+p.to+'%'})),h('td',{text:nocite(p.joints)}),h('td',{text:nocite(p.active)}));});
  var table=h('table',{},h('thead',{},h('tr',{},h('th',{text:'Phase'}),h('th',{text:'Joint angles'}),h('th',{text:'What is working'}))),h('tbody',{},rows));
  var gait=!!(A.evidence&&A.evidence.kind==='view'),ev=null;if(A.evidence){ev=h('div',{class:'box'},h('h3',{text:A.evidence.claim}),
    h('p',{},h('b',{text:gait?'What it shows. ':'For. '})),h('ul',{},A.evidence['for'].map(function(x){return h('li',{text:nocite(x)});})),
    h('p',{style:'margin-top:8px'},h('b',{text:gait?'What it cannot show. ':'Against, or qualifying. '})),h('ul',{},A.evidence.against.map(function(x){return h('li',{text:nocite(x)});})),
    h('p',{style:'margin:8px 0 0'},h('b',{text:gait?'Next. ':'Verdict. '}),nocite(A.evidence.verdict)));}
  function checkLine(){
    if(U.isChecked(A))return null;
    var line=h('p',{class:'unchecked'},'Not yet checked against the phase table. ',h('button',{type:'button',text:'Mark as checked'}));
    line.querySelector('button').addEventListener('click',function(){try{localStorage.setItem(ckKey(A),'1');}catch(_){ }line.remove();});
    return line;
  }
  var page=h('div',{class:'player'},
    h('div',{class:'stagecol'},h('div',{class:'stage'},h('div',{class:'stagehead'},now,view),svg,h('div',{class:'inkey'},key,readLine,h('div',{class:'ringnote',text:'Rings mark where a muscle or tendon crosses a joint.'}))),controls,brace,vwrap,vwrap?vnote:null,A.stageNote?h('p',{class:'vnote',text:A.stageNote}):null),
    h('div',{},
      h('h2',{style:'margin-top:0',text:'In More Detail'}),A.summary.map(function(x){return h('p',{text:nocite(x)});}),
      h('p',{class:'names',text:'Latin names: '+A.structures.map(function(x){return x.name+' – '+x.latin;}).join('; ')+'.'}),
      ev,
      h('h2',{text:'Phase Table'}),h('div',{class:'tw'},table),
      h('h2',{text:'What Is Simplified'}),h('ul',{class:'plain'},A.simplified.map(function(x){return h('li',{text:nocite(x)});})),checkLine()));
  app.replaceChildren(h('h1',{text:A.title}),h('p',{class:'brief',text:A.brief}),page);

  function render(){
    var t=st.t*100,o=rig.update(t,st.vi),i,ph=0;
    for(i=0;i<A.phases.length;i++)if(t>=A.phases[i].from&&t<=A.phases[i].to){ph=i;if(t<A.phases[i].to)break;}
    segs.forEach(function(e,j){e.classList.toggle('on',j===ph);});rows.forEach(function(e,j){e.classList.toggle('on',j===ph);});
    now.textContent=A.phases[ph].name+' · '+Math.round(t)+'%';
    headEl.style.left=(st.t*100)+'%';scrub.setAttribute('aria-valuenow',Math.round(t));scrub.setAttribute('aria-valuetext',A.phases[ph].name+', '+Math.round(t)+' percent');
    for(var k in keyRows){var a=o.act[k]||0;keyRows[k].bar.style.width=Math.round(a*100)+'%';keyRows[k].lv.textContent=level(a);}
    readLine.textContent=(A.readouts||[]).map(function(k){return ((A.readoutLabels||{})[k]||READ[k]||k)+' '+o.read[k];}).join('  ·  ');
    if(st.shown!==st.playing){st.shown=st.playing;pbtn.innerHTML=st.playing?ICON.pause:ICON.play;pbtn.setAttribute('aria-label',st.playing?'Pause':'Play');}
    window.__anat={t:t,phase:A.phases[ph].name,frames:(window.__anat&&window.__anat.frames)||[],read:o.read};
  }
  var raf=0;
  function tick(ts){
    if(st.playing){if(st.last){var dt=Math.min(ts-st.last,100);window.__anat.frames.push(ts-st.last);if(window.__anat.frames.length>2000)window.__anat.frames.shift();st.t=(st.t+dt/1000/A.loopSeconds*st.speed)%1;}st.last=ts;render();}else st.last=0;
    raf=requestAnimationFrame(tick);
  }
  pbtn.addEventListener('click',function(){st.playing=!st.playing;st.last=0;render();});
  sbtn.addEventListener('click',function(){st.speed=st.speed===1?0.5:st.speed===0.5?0.25:1;sbtn.textContent=(st.speed===1?'1':st.speed===0.5?'½':'¼')+'×';});
  var dragging=false;
  function setFromX(x){var r=strip.getBoundingClientRect();st.t=Math.max(0,Math.min(0.9999,(x-r.left)/r.width));st.playing=false;render();}
  scrub.addEventListener('pointerdown',function(e){dragging=true;try{scrub.setPointerCapture(e.pointerId);}catch(_){ }setFromX(e.clientX);e.preventDefault();});
  scrub.addEventListener('pointermove',function(e){if(dragging)setFromX(e.clientX);});
  ['pointerup','pointercancel'].forEach(function(n){scrub.addEventListener(n,function(){dragging=false;});});
  scrub.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?0.01:e.key==='ArrowLeft'?-0.01:0;if(e.key==='Home'){st.t=0;}else if(e.key==='End'){st.t=0.9999;}else if(!d)return;st.t=Math.max(0,Math.min(0.9999,st.t+d));st.playing=false;render();e.preventDefault();});
  /* One-screen rule: on a phone-width screen the picture gives up height until the controls end on the first screen,
     and until the variant buttons do too when that costs no more than 40 px. */
  function fit(){
    svg.style.maxHeight='';
    if(window.innerWidth>=940)return;
    var vh=window.innerHeight,y=window.scrollY||0,h0=svg.getBoundingClientRect().height;
    var need=controls.getBoundingClientRect().bottom+y+2-vh;if(need<0)need=0;
    if(vwrap){var nv=vwrap.getBoundingClientRect().bottom+y+2-vh;if(nv>need&&nv<=need+40)need=nv;}
    if(need>0)svg.style.maxHeight=Math.max(140,Math.floor(h0-need))+'px';
  }
  window.__anat={frames:[]};render();fit();var fitRaf=requestAnimationFrame(fit);window.addEventListener('resize',fit);raf=requestAnimationFrame(tick);
  return function(){cancelAnimationFrame(raf);cancelAnimationFrame(fitRaf);window.removeEventListener('resize',fit);};
}

U.player=player;
})();
