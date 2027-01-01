// Tracks as control points [x, north, height] in metres; everything else is derived. No three.js here, so it runs in Node tests.
export const HALF=10, RAIL=8.75, STEP=2;
/** a sprint road ends with a run-out behind the finish, `out` metres long, where the cars slow down and line up */
export const TRACKS=[
 {id:'pass',name:'Mountain Pass',env:'desert',laps:0,out:635.1,stars:0,pts:[[0,0,20],[0,250,20],[87,480,24],[319,640,32],[609,700,40],[870,820,46],[928,1020,44],[783,1200,38],[551,1330,36],[493,1520,42],[667,1700,50],[986,1760,52],[1276,1860,44],[1392,2060,34],[1305,2280,28],[1276,2520,26],[1305,2760,26],[1350,3010,26],[1420,3230,26]]},
 {id:'pine',name:'Pine Valley',env:'forest',laps:2,stars:2,pts:[[0,0,10],[0,220,10],[-20,420,14],[-130,560,20],[-300,590,26],[-420,490,28],[-460,320,24],[-570,200,18],[-720,120,14],[-760,-40,12],[-650,-170,10],[-470,-170,9],[-320,-120,9],[-170,-200,8],[-30,-180,8]]},
 {id:'coast',name:'Sunset Coast',env:'coast',laps:0,out:622.8,stars:5,pts:[[0,0,14],[0,260,14],[-88,500,18],[-315,680,26],[-420,880,32],[-280,1080,30],[-35,1220,22],[70,1420,14],[-70,1620,12],[-385,1740,16],[-665,1880,24],[-735,2090,30],[-595,2290,26],[-350,2450,16],[-280,2660,10],[-315,2900,9],[-332,3100,9],[-360,3340,9],[-430,3560,9]]},
 {id:'neon',name:'Neon Harbour',env:'city',laps:2,stars:9,pts:[[0,0,6],[0,300,6],[30,480,6],[170,570,6],[380,570,6],[520,480,6],[560,320,6],[680,210,6],[860,180,6],[950,60,6],[900,-100,6],[740,-170,6],[520,-160,6],[370,-220,6],[190,-270,6],[40,-200,6]]},
 {id:'snow',name:'Snow Summit',env:'snow',laps:0,out:618.8,stars:13,pts:[[0,0,30],[0,240,30],[108,440,38],[324,560,50],[594,560,62],[796,660,72],[810,850,80],[621,980,86],[364,1020,92],[202,1160,96],[243,1350,92],[459,1460,82],[729,1480,70],[945,1580,58],[999,1780,48],[878,1970,42],[756,2150,38],[756,2380,36],[756,2600,36],[770,2840,36],[830,3060,36]]},
 {id:'storm',name:'Storm Ridge',env:'storm',laps:2,stars:18,pts:[[0,0,40],[0,260,42],[60,450,50],[230,540,60],[410,480,66],[520,330,64],[690,260,58],[860,340,50],[1010,240,44],[1020,50,40],[880,-80,38],[690,-60,40],[540,-160,44],[380,-260,44],[180,-270,42],[40,-180,40]]}];
export const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function spline(p,closed){ // dense centripetal Catmull-Rom
  const n=p.length,out=[],g=i=>closed?p[(i+n)%n]:i<0?p[0].map((v,k)=>2*v-p[1][k]):i>=n?p[n-1].map((v,k)=>2*v-p[n-2][k]):p[i];
  for(let i=0;i<(closed?n:n-1);i++){
    const P=[g(i-1),g(i),g(i+1),g(i+2)],t=[0];
    for(let k=1;k<4;k++)t[k]=t[k-1]+Math.sqrt(Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));
    for(let q=0;q<60;q++){const u=lerp(t[1],t[2],q/60),L=(a,b,i,j)=>a.map((v,k)=>v+(b[k]-v)*(u-t[i])/(t[j]-t[i]));
      const A=L(P[0],P[1],0,1),B=L(P[1],P[2],1,2),C=L(P[2],P[3],2,3);out.push(L(L(A,B,0,2),L(B,C,1,3),1,2))}
  }
  out.push(closed?out[0]:p[n-1]);return out;
}
export function makeTrack(def){
  const closed=def.laps>0,c=spline(def.pts,closed),d=[0];
  for(let i=1;i<c.length;i++)d[i]=d[i-1]+Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);
  const N=Math.round(d.at(-1)/STEP),ds=d.at(-1)/N,M=closed?N:N+1;
  let X=new Float64Array(M),Z=new Float64Array(M),Y=new Float64Array(M);
  for(let i=0,j=0;i<M;i++){const s=i*ds;while(j<d.length-2&&d[j+1]<s)j++;const t=(s-d[j])/(d[j+1]-d[j]||1);X[i]=lerp(c[j][0],c[j+1][0],t);Z[i]=-lerp(c[j][1],c[j+1][1],t);Y[i]=lerp(c[j][2],c[j+1][2],t)}
  const ix=i=>closed?(i%M+M)%M:clamp(i,0,M-1);
  const blur=(A,r,n)=>{for(let k=0;k<n;k++){const B=new Float64Array(M);let s=0;for(let i=-r;i<=r;i++)s+=A[ix(i)];for(let i=0;i<M;i++){B[i]=s/(2*r+1);s+=A[ix(i+r+1)]-A[ix(i-r)]}A=B}return A};
  const keep=[X[0],Z[0],X[M-1],Z[M-1]];X=blur(X,6,2);Z=blur(Z,6,2);Y=blur(Y,22,2);
  if(!closed){X[0]=keep[0];Z[0]=keep[1];X[M-1]=keep[2];Z[M-1]=keep[3]}
  const H=new Float64Array(M);let prev=0;
  for(let i=0;i<M;i++){const a=ix(i-1),b=ix(i+1);let h=Math.atan2(-(X[b]-X[a]),-(Z[b]-Z[a]));while(h-prev>Math.PI)h-=2*Math.PI;while(h-prev<-Math.PI)h+=2*Math.PI;H[i]=prev=h}
  let K=new Float64Array(M),G=new Float64Array(M);
  for(let i=0;i<M;i++){const a=ix(i-1),b=ix(i+1),l=Math.hypot(X[b]-X[a],Z[b]-Z[a])||1;let dh=H[b]-H[a];dh=Math.atan2(Math.sin(dh),Math.cos(dh));K[i]=-dh/l;G[i]=(Y[b]-Y[a])/l}
  K=blur(K,7,2);const B=Float64Array.from(K,k=>clamp(k*9,-.085,.085)),L=N*ds;
  const T={def,id:def.id,closed,N:M,ds,len:L,X,Y,Z,H,K,G,B,start:closed?0:70,
    wrap:s=>closed?(s%L+L)%L:clamp(s,0,L-.01),
    /** frame at distance s: position, heading, curvature, slope, bank */
    at(s,o={}){s=T.wrap(s)/ds;const i=Math.min(Math.floor(s),M-1),j=ix(i+1),t=s-i;o.x=lerp(X[i],X[j],t);o.y=lerp(Y[i],Y[j],t);o.z=lerp(Z[i],Z[j],t);
      let dh=H[j]-H[i];if(dh>3)dh-=2*Math.PI;if(dh<-3)dh+=2*Math.PI;o.h=H[i]+dh*t;o.k=lerp(K[i],K[j],t);o.g=lerp(G[i],G[j],t);o.b=lerp(B[i],B[j],t);return o},
    /** world point at distance s and lateral offset a (right is positive) */
    point(s,a,o={}){T.at(s,o);o.x+=Math.cos(o.h)*a;o.z-=Math.sin(o.h)*a;o.y-=a*o.b;return o},
    k:s=>K[Math.min(Math.floor(T.wrap(s)/ds),M-1)]};
  T.total=closed?L*def.laps:L-T.start-def.out;
  // spatial lookup of the nearest centre-line point
  const cell=48,map=new Map();for(let i=0;i<M;i+=2){const k=Math.floor(X[i]/cell)+','+Math.floor(Z[i]/cell);(map.get(k)||map.set(k,[]).get(k)).push(i)}
  T.near=(x,z,max=6)=>{const cx=Math.floor(x/cell),cz=Math.floor(z/cell);let best=1e12,bi=-1;
    for(let r=0;r<=max;r++){for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const l=map.get((cx+i)+','+(cz+j));if(l)for(const q of l){const e=(X[q]-x)**2+(Z[q]-z)**2;if(e<best){best=e;bi=q}}}
      if(bi>=0&&best<(r*cell)**2)break}
    if(bi<0)return null;const a=(x-X[bi])*Math.cos(H[bi])-(z-Z[bi])*Math.sin(H[bi]);return{i:bi,d:Math.sqrt(best),a,s:bi*ds}};
  return T;
}
