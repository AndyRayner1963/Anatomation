/* App shell: loads the content index and the built families, then routes on the address's #name.
   #family-id opens a family. #Q01 (a Swole exercise ID) opens the family and variant that serve it. */
(function(){
'use strict';
var U=window.ANAT,app=document.getElementById('app'),stop=null,index=null,loaded={},swole={};
function getJSON(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u+' '+r.status);return r.json();});}
function route(){
  if(stop){stop();stop=null;}
  var id=decodeURIComponent(location.hash.replace('#','')),A=loaded[id],v=0,hit=swole[id.toUpperCase()];
  if(!A&&hit){A=loaded[hit.family];v=hit.variant;}
  stop=A?U.player(app,A,v):U.browse(app,index,loaded);window.scrollTo(0,0);
}
getJSON('content/index.json').then(function(ix){
  index=ix;
  var live=ix.families.filter(function(f){return f.state==='live'&&f.file;});
  return Promise.all(live.map(function(f){return getJSON(f.file).then(function(d){
    loaded[d.id]=d;
    Object.keys(d.swole||{}).forEach(function(k){var vi=0;(d.variants||[]).forEach(function(x,i){if(x.id===d.swole[k])vi=i;});swole[k.toUpperCase()]={family:d.id,variant:vi};});
  });}));
}).then(function(){U.index=index;U.loaded=loaded;U.swole=swole;window.addEventListener('hashchange',route);route();})
.catch(function(e){app.textContent='The content could not be loaded: '+e.message;});
})();
