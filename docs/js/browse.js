/* Browse and search page. U.browse(element, index, loadedFamilies). */
(function(){
'use strict';
var U=window.ANAT,h=U.h,s=U.s,rad=U.rad,deg=U.deg,sm=U.sm,mid=U.mid,mixP=U.mixP,f1=U.f1,hex=U.hex,mixC=U.mixC,mixCHex=U.mixCHex,level=U.level,mkTrack=U.mkTrack,ribbon=U.ribbon,musclePair=U.musclePair,rotM=U.rotM,trM=U.trM,mulM=U.mulM,ap=U.ap,mstr=U.mstr,closedSpline=U.closedSpline;
function browse(app,index,loaded){
  var items=index.families.map(function(f){return {live:f.state==='live'&&!!loaded[f.id],id:f.id,title:f.title,categories:f.categories,exercises:f.exercises,muscles:f.muscles,latin:f.latin||[],A:loaded[f.id]};});
  var nLive=items.filter(function(x){return x.live;}).length;
  var cats=['All','Foot and Ankle','Walking','Legs','Arms','Shoulders','Chest','Back','Core'],cur='All';
  var input=h('input',{type:'search',id:'q',placeholder:'Search by body part, exercise or muscle','aria-label':'Search',autocomplete:'off'});
  var chips=h('div',{class:'chips',role:'group','aria-label':'Body part'}),cbtn=cats.map(function(c){var b=h('button',{type:'button',text:c,'aria-pressed':c==='All'?'true':'false'});b.addEventListener('click',function(){cur=c;cbtn.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});draw();});chips.append(b);return b;});
  var out=h('div',{}),count=h('p',{class:'small'});
  function card(it){
    var th=h('div',{class:'thumb'});
    if(it.live){var sv=s('svg',{});var rg=U.rigs[it.A.rig](sv,it.A,{thumb:true});sv.setAttribute('viewBox',rg.viewBox);rg.update(it.A.thumbAt||0,0);th.append(sv);}else th.textContent='Planned';
    var body=h('div',{},h('b',{},it.title,' ',h('span',{class:'badge'+(it.live?' live':''),text:it.live?'Built':'Planned'}),' ',it.live&&!U.isChecked(it.A)?h('span',{class:'badge unchecked-badge',text:'Unchecked'}):null),h('div',{class:'ex',text:it.exercises.join(' · ')}),h('div',{class:'dots'},it.muscles.slice(0,4).map(function(m){return h('span',{text:m});})));
    return it.live?h('a',{class:'card live',href:'#'+it.id},th,body):h('div',{class:'card plan'},th,body);
  }
  function draw(){
    var q=input.value.trim().toLowerCase(),words=q?q.split(/\s+/):[];
    var hit=items.filter(function(it){if(cur!=='All'&&it.categories.indexOf(cur)<0)return false;var hay=(it.title+' '+it.categories.join(' ')+' '+it.exercises.join(' ')+' '+it.muscles.join(' ')+' '+it.latin.join(' ')).toLowerCase();return words.every(function(w){return hay.indexOf(w)>=0;});});
    out.replaceChildren();
    count.textContent=hit.length+' of '+items.length+' shown.'+(nLive<items.length?' '+nLive+' built; the rest are planned.':'');
    if(!hit.length){out.append(h('p',{class:'none',text:'Nothing matches. Try a muscle name such as soleus, or an exercise such as leg press.'}));return;}
    var order=cur==='All'?cats.slice(1):[cur],seen=[];
    order.forEach(function(c){var list=hit.filter(function(it){return it.categories.indexOf(c)>=0&&seen.indexOf(it)<0&&(cur!=='All'||it.categories[0]===c);});if(!list.length)return;list.forEach(function(it){seen.push(it);});
      list.sort(function(a,b){return (b.live?1:0)-(a.live?1:0);});
      out.append(h('div',{class:'sect'},c,h('span',{text:list.length+(list.length===1?' animation':' animations')})),h('div',{class:'grid'},list.map(card)));});
  }
  input.addEventListener('input',draw);
  app.replaceChildren(h('h1',{text:'Browse'}),h('p',{class:'sub',text:'Search by body part, exercise name or muscle name. English and Latin names both work.'}),h('label',{class:'search','for':'q'},h('span',{'aria-hidden':'true',text:'⌕'}),input),chips,count,out,h('p',{class:'verline',text:window.ANAT_VERSION?'Version '+window.ANAT_VERSION:''}));
  draw();return function(){};
}

U.browse=browse;
})();
