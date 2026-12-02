/* Anatomation core: small helpers shared by the rigs, the player and the browse page. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function h(tag,attrs){var e=document.createElement(tag),k;attrs=attrs||{};for(k in attrs){if(k==='class')e.className=attrs[k];else if(k==='text')e.textContent=attrs[k];else e.setAttribute(k,attrs[k]);}
  for(var i=2;i<arguments.length;i++){var c=arguments[i];if(c==null)continue;if(Array.isArray(c)){c.forEach(function(x){if(x!=null)e.append(x.nodeType?x:document.createTextNode(x));});}else e.append(c.nodeType?c:document.createTextNode(c));}return e;}
function s(tag,attrs,parent){var e=document.createElementNS(NS,tag),k;for(k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function rad(d){return d*Math.PI/180;}
function deg(r){return r*180/Math.PI;}
function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2];}
function mixP(a,b,w){return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w];}
function f1(p){return p[0].toFixed(1)+' '+p[1].toFixed(1);}
function hex(c){return [parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)];}
function mixC(a,b,w){var A=hex(a),B=hex(b);return 'rgb('+[0,1,2].map(function(i){return Math.round(A[i]+(B[i]-A[i])*w);}).join(',')+')';}
function level(a){return a<0.2?'Low':a<0.6?'Moderate':'High';}

/* Smooth curve through keyframes [[percent,value],...] that never overshoots. */
function mkTrack(kf){
  var n=kf.length,x=kf.map(function(k){return k[0];}),y=kf.map(function(k){return k[1];}),d=[],m=[],i;
  for(i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);
  for(i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  var e=(Math.abs(y[0]-y[n-1])<1e-9&&d[0]*d[n-2]>0)?(d[0]+d[n-2])/2:0;m[0]=e;m[n-1]=e;
  for(i=0;i<n-1;i++){if(d[i]===0){m[i]=0;m[i+1]=0;continue;}var a=m[i]/d[i],b=m[i+1]/d[i],q=a*a+b*b;if(q>9){var t=3/Math.sqrt(q);m[i]=t*a*d[i];m[i+1]=t*b*d[i];}}
  return function(t){t=Math.max(x[0],Math.min(x[n-1],t));var i=0;while(i<n-2&&t>x[i+1])i++;var hh=x[i+1]-x[i],u=(t-x[i])/hh,u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*y[i]+(u3-2*u2+u)*hh*m[i]+(-2*u3+3*u2)*y[i+1]+(u3-u2)*hh*m[i+1];};
}

/* A muscle drawn as a ribbon along a smooth centre line: thin tendon at each end, belly between.
   The belly keeps its volume: when it shortens it thickens. */
function ribbon(P,o){
  var N=o.n||28,m=P.length-1,pts=[],k,i;
  for(k=0;k<=N;k++){var uu=k/N*m;i=Math.min(Math.floor(uu),m-1);var t=uu-i,t2=t*t,t3=t2*t;
    var p0=P[Math.max(i-1,0)],p1=P[i],p2=P[i+1],p3=P[Math.min(i+2,m)];
    pts.push([0,1].map(function(j){return 0.5*(2*p1[j]+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3);}));}
  var S=[0];for(i=1;i<=N;i++)S[i]=S[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  var L=S[N],Lb=Math.max(L-o.tp-o.td,6),kk=o.Lb0?Math.sqrt(o.Lb0/Lb):1,wb=o.wb*Math.max(0.72,Math.min(kk,o.kmax||1.5));
  var Lf=[],Rt=[],fib=[[],[],[]];
  for(i=0;i<=N;i++){var a=pts[Math.max(i-1,0)],b=pts[Math.min(i+1,N)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;
    var xx=(S[i]-o.tp)/Lb,w=o.wt+(xx>0&&xx<1?(wb-o.wt)*Math.pow(Math.sin(Math.PI*xx),0.7):0);
    Lf.push([pts[i][0]-ty*w,pts[i][1]+tx*w]);Rt.push([pts[i][0]+ty*w,pts[i][1]-tx*w]);
    if(xx>0.05&&xx<0.95){[-0.5,0,0.5].forEach(function(q,j){fib[j].push([pts[i][0]-ty*w*q,pts[i][1]+tx*w*q]);});}}
  return {d:'M'+Lf.map(f1).join('L')+'L'+Rt.reverse().map(f1).join('L')+'Z',
          fd:fib.filter(function(a){return a.length>1;}).map(function(a){return 'M'+a.map(f1).join('L');}).join(''),L:L,Lb:Lb,pts:pts};
}
function musclePair(parent,colour){
  var p=s('path',{'stroke-linejoin':'round','stroke-width':1.1},parent),f=s('path',{fill:'none','stroke-width':0.7,'stroke-linecap':'round',opacity:0.45},parent);
  var pale=mixCHex(colour,'#f6f5f2',0.66),edge=mixC(colour,'#000000',0.28),fibc=mixC(colour,'#000000',0.45);
  return {set:function(r,a){p.setAttribute('d',r.d);f.setAttribute('d',r.fd);p.setAttribute('fill',mixC(pale,colour,a));p.setAttribute('stroke',edge);f.setAttribute('stroke',fibc);}};
}

function rotM(c,a){var co=Math.cos(a),si=Math.sin(a);return [co,si,-si,co,c[0]-c[0]*co+c[1]*si,c[1]-c[0]*si-c[1]*co];}
function trM(x,y){return [1,0,0,1,x,y];}
function mulM(A,B){return [A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];}
function ap(M,p){return [M[0]*p[0]+M[2]*p[1]+M[4],M[1]*p[0]+M[3]*p[1]+M[5]];}
function mstr(M){return 'matrix('+M.map(function(v){return v.toFixed(4);}).join(',')+')';}
function closedSpline(P){var n=P.length,d='M'+f1(P[0]),i;for(i=0;i<n;i++){var p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
  d+='C'+f1([p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6])+' '+f1([p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6])+' '+f1(p2);}return d+'Z';}

function mixCHex(a,b,w){var A=hex(a),B=hex(b);return '#'+[0,1,2].map(function(i){return ('0'+Math.round(A[i]+(B[i]-A[i])*w).toString(16)).slice(-2);}).join('');}


/* A ring drawn where a muscle or tendon crosses a joint: the point of its centre line nearest the joint's centre. */
function crossing(parent,colour){var c=s('circle',{r:4.2,fill:'#ffffff','stroke-width':1.7,stroke:mixC(colour,'#000000',0.3)},parent);
  return {at:function(pts,joint){var best=pts[0],bd=1e12;for(var i=0;i<pts.length;i++){var dx=pts[i][0]-joint[0],dy=pts[i][1]-joint[1],d=dx*dx+dy*dy;if(d<bd){bd=d;best=pts[i];}}c.setAttribute('cx',best[0].toFixed(1));c.setAttribute('cy',best[1].toFixed(1));},
          put:function(p){c.setAttribute('cx',p[0].toFixed(1));c.setAttribute('cy',p[1].toFixed(1));}};}
window.ANAT={rigs:{},crossing:crossing,h:h,s:s,rad:rad,deg:deg,sm:sm,mid:mid,mixP:mixP,f1:f1,hex:hex,mixC:mixC,mixCHex:mixCHex,level:level,mkTrack:mkTrack,ribbon:ribbon,musclePair:musclePair,rotM:rotM,trM:trM,mulM:mulM,ap:ap,mstr:mstr,closedSpline:closedSpline};
})();
