/* Fan-shaped muscles (pectoralis major, deltoid, latissimus, trapezius, gluteus).
   A fan is a sheet of fibres from a broad ORIGIN LINE converging on a narrow INSERTION.

   ANAT.fan(originPts, insertionPts, opts) returns {d, fd, L, Lf, A, b, ins, pts}:
     originPts     polyline of 2 or more points; with 3 or more it is smoothed (Catmull-Rom).
     insertionPts  2 points (a short insertion line) or 1 point.
     Fibre u (0 to 1 across the fan) runs from origin point O(u), by arc length, to insertion point I(u).
     opts.n     number of fibre lines drawn inside the outline (default 6)
     opts.rest  a fan result at the resting pose (or {L, A}); when given, the belly takes up length
                changes so the area stays roughly constant: shorter fan, edges bulge outwards;
                longer fan, edges draw in.  Without it the bulge is opts.b0 alone.
     opts.b0    belly at rest, as a fraction of the mean width (default 0.08)
     opts.bend  a common sideways bow of every fibre, px, signed (default 0)
     opts.tau   how close to edge-on the insertion line may turn before it is narrowed (default 0.3);
                the insertion line turns round (keeping at least half its width across the fibres)
                rather than let the edge fibres cross (no bow-tie)
     opts.drawIn  [e0, e1]: how far the u=0 and u=1 edges may draw in when the fan is stretched (default [1, 1]);
                set 0 on an edge shared with a neighbouring fan so no gap opens between them
     opts.trim  fraction of each fibre line left off at each end (default 0.04)
   d: outline path.  fd: fibre-lines path.  L: mean fibre length.  Lf: mean flat width.  A: flat area.
   b: the belly used (px).  ins: the insertion points used.  pts: points along the middle fibre (for ANAT.crossing).

   ANAT.fanPair(parent, colour) returns {set(fanResult, activity)}, drawn like ANAT.musclePair. */
(function(){
'use strict';
var U=window.ANAT,f1=U.f1,s=U.s,mixC=U.mixC,mixCHex=U.mixCHex,sm=U.sm;

function crSample(P,k){
  if(P.length<3)return P.slice();
  var out=[],m=P.length-1,i,j;
  for(i=0;i<m;i++){var p0=P[Math.max(i-1,0)],p1=P[i],p2=P[i+1],p3=P[Math.min(i+2,m)];
    for(j=0;j<k;j++){var t=j/k,t2=t*t,t3=t2*t;
      out.push([0,1].map(function(c){return 0.5*(2*p1[c]+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3);}));}}
  out.push(P[m].slice());return out;
}
function qPt(a,c,b,t){var u=1-t;return [u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]];}
function qSub(a,c,b,t0,t1){ /* quadratic Bezier between t0 and t1 (blossom) */
  var p=[(1-t1)*a[0]+t1*c[0],(1-t1)*a[1]+t1*c[1]],q=[(1-t1)*c[0]+t1*b[0],(1-t1)*c[1]+t1*b[1]];
  return [qPt(a,c,b,t0),[(1-t0)*p[0]+t0*q[0],(1-t0)*p[1]+t0*q[1]],qPt(a,c,b,t1)];
}
function qLen(a,c,b){var ch=Math.hypot(b[0]-a[0],b[1]-a[1]),pl=Math.hypot(c[0]-a[0],c[1]-a[1])+Math.hypot(b[0]-c[0],b[1]-c[1]);return (2*ch+pl)/3;}

function fan(Op,Ip,o){
  o=o||{};
  var n=o.n||6,b0=o.b0==null?0.08:o.b0,bend=o.bend||0,tau=o.tau||0.3,trim=o.trim==null?0.04:o.trim,dIn=o.drawIn||[1,1],i;
  /* origin: smoothed polyline with an arc-length table */
  var OP=crSample(Op,8),S=[0];
  for(i=1;i<OP.length;i++)S[i]=S[i-1]+Math.hypot(OP[i][0]-OP[i-1][0],OP[i][1]-OP[i-1][1]);
  var Lo=S[S.length-1]||1;
  function O(u){var x=u*Lo,j=0;while(j<OP.length-2&&S[j+1]<x)j++;var w=(x-S[j])/((S[j+1]-S[j])||1);w=Math.max(0,Math.min(1,w));return [OP[j][0]+(OP[j+1][0]-OP[j][0])*w,OP[j][1]+(OP[j+1][1]-OP[j][1])*w];}
  /* insertion: keep its orientation consistent with the origin's, seen across the fibres */
  var I0=Ip[0],I1=Ip.length>1?Ip[1]:Ip[0],Im=[(I0[0]+I1[0])/2,(I0[1]+I1[1])/2],Om=O(0.5);
  var fx=Im[0]-Om[0],fy=Im[1]-Om[1],fl=Math.hypot(fx,fy)||1,nx=-fy/fl,ny=fx/fl;
  var ax=OP[OP.length-1][0]-OP[0][0],ay=OP[OP.length-1][1]-OP[0][1],aP=ax*nx+ay*ny;
  if(aP<0){nx=-nx;ny=-ny;aP=-aP;}           /* n now points from the u=0 side to the u=1 side */
  var bx=I1[0]-I0[0],by=I1[1]-I0[1],bl=Math.hypot(bx,by),k=1;
  if(bl>1e-6){var c=(bx*nx+by*ny)/bl;k=(c<0?-1:1)*sm(Math.abs(c)/tau);}
  /* as |k| falls the line also turns towards n, so it keeps some width across the fibres and never folds */
  var m=0.5*bl*(1-Math.abs(k)),cx=bx*k+nx*m,cy=by*k+ny*m;
  var J0=[Im[0]-cx/2,Im[1]-cy/2],J1=[Im[0]+cx/2,Im[1]+cy/2];
  function I(u){return [J0[0]+(J1[0]-J0[0])*u,J0[1]+(J1[1]-J0[1])*u];}
  /* flat shape: area and mean fibre length */
  var M=OP.length,poly=OP.concat([J1,J0]),A=0,L=0,ns=8;
  for(i=0;i<poly.length;i++){var p=poly[i],q=poly[(i+1)%poly.length];A+=p[0]*q[1]-q[0]*p[1];}
  A=Math.abs(A)/2;
  for(i=0;i<=ns;i++){var a=O(i/ns),e=I(i/ns);L+=Math.hypot(e[0]-a[0],e[1]-a[1]);}
  L/=ns+1;
  var Lf=A/(L||1);
  /* belly: constant area about the resting shape, taken up by outward (or inward) bowing of the edges */
  var b=b0*Lf;
  if(o.rest&&o.rest.L){var W0=o.rest.A/o.rest.L;b=b0*W0+0.75*W0*(o.rest.L/L-1);}
  var e0=O(0),e1=O(1),wm=Math.abs(((e1[0]+J1[0])-(e0[0]+J0[0]))/2*nx+((e1[1]+J1[1])-(e0[1]+J0[1]))/2*ny);
  b=Math.max(-0.08*wm,Math.min(b,0.22*L,o.bmax||1e9));
  /* an origin seen nearly end-on along the fibres leaves no room to draw in: fade that out */
  if(b<0)b*=sm(aP/(0.25*(Math.hypot(ax,ay)||1)));
  /* fibre u: quadratic Bezier, control point offset across the fibre so its middle sits (2u-1)*b + bend aside */
  function fib(u){var a=O(u),e=I(u),dx=e[0]-a[0],dy=e[1]-a[1],l=Math.hypot(dx,dy)||1,px=-dy/l,py=dx/l;
    if(px*nx+py*ny<0){px=-px;py=-py;}
    var w=(b<0?dIn[u<0.5?0:1]:1)*(2*u-1),off=2*(w*b+bend);return [a,[(a[0]+e[0])/2+px*off,(a[1]+e[1])/2+py*off],e];}
  var F0=fib(0),F1=fib(1),Lm=0;
  var d='M'+f1(F0[0])+'Q'+f1(F0[1])+' '+f1(F0[2])+'L'+f1(F1[2])+'Q'+f1(F1[1])+' '+f1(F1[0]);
  for(i=M-2;i>=0;i--)d+='L'+f1(OP[i]);
  d+='Z';
  var fd='';
  for(i=1;i<=n;i++){var F=fib(i/(n+1)),T=qSub(F[0],F[1],F[2],trim,1-trim);Lm+=qLen(F[0],F[1],F[2]);
    fd+='M'+f1(T[0])+'Q'+f1(T[1])+' '+f1(T[2]);}
  var C=fib(0.5),pts=[];for(i=0;i<=32;i++)pts.push(qPt(C[0],C[1],C[2],i/32));
  return {d:d,fd:fd,L:Lm/n,Lf:Lf,A:A,b:b,ins:[J0,J1],pts:pts};
}

function fanPair(parent,colour){
  var p=s('path',{'stroke-linejoin':'round','stroke-width':1.1},parent),f=s('path',{fill:'none','stroke-width':0.7,'stroke-linecap':'round',opacity:0.5},parent);
  var pale=mixCHex(colour,'#f6f5f2',0.66),edge=mixC(colour,'#000000',0.28),fibc=mixC(colour,'#000000',0.45);
  return {set:function(r,a){p.setAttribute('d',r.d);f.setAttribute('d',r.fd);p.setAttribute('fill',mixC(pale,colour,a));p.setAttribute('stroke',edge);f.setAttribute('stroke',fibc);}};
}

U.fan=fan;U.fanPair=fanPair;
})();
