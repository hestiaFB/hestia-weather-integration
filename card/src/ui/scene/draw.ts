/** Drawing tools of the scene: numbers, colours, and the shapes the landscapes are made of. All return SVG paths, as text. */
/** The picture is composed 768 × 240; the house stands at HX, on the ground GY. */
export const VW=768,VH=240,HX=500,GY=208;
/** On a wide card the picture is not magnified: the land goes on, on both sides. Its left and right edges, set by `span` before each drawing (all of it is drawn in one go). */
export let X0=0,X1=VW;
export function span(left=0,right=0) {X0=-left;X1=VW+right;}
/** One decimal: enough for a path, and shorter. */
export const f=(n:number)=>Math.round(n*10)/10;
/** How bright a colour looks, 0 to 1. */
export const bright=(h:string)=>{const [r,g,b]=hx(h);return (.21*r+.72*g+.07*b)/255;};
/** A seeded generator: the same drawing at every render. */
export function RNG(seed:number){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/** A fixed hash: never a comb, never a change from one render to the next. */
export const rnd=(i:number,k:number)=>{const v=Math.sin((i+1)*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};
export const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
// ── colours ──
const hx=(h:string)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=(c:number[])=>'#'+c.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
export const mix=(a:string,b:string,t:number)=>{if(t<=0)return a;if(t>=1)return b;const x=hx(a),y=hx(b);return toHex(x.map((v,i)=>v+(y[i]-v)*t));};
export const mul=(a:string,m:number[])=>toHex(hx(a).map((v,i)=>v*m[i]));
export const desat=(a:string,t:number)=>{const c=hx(a),l=.213*c[0]+.715*c[1]+.072*c[2];return toHex(c.map(v=>v+(l-v)*t));};
export const resample=(a:string[],n:number)=>Array.from({length:n},(_,i)=>{const p=i/(n-1)*(a.length-1),k=Math.min(a.length-2,Math.floor(p));return mix(a[k],a[k+1],p-k);});
/** « Couleurs tamisées »: every colour of a drawing made quieter, as saturate() then brightness() would, but worked out once instead of filtered at each frame. */
export const tame=(drawing:string,dark:boolean)=>{const [keep,light]=dark?[.7,.8]:[.72,.97];
  return drawing.replace(/#([0-9a-f]{6}|[0-9a-f]{3})\b/g,(c,h:string)=>mul(desat(h.length===3?'#'+[...h].map(v=>v+v).join(''):c,1-keep),[light,light,light]));};
/** Two sets of colours, one melting into the other. */
export function blend<T>(a:T,b:T,t:number):T {
  if(typeof a==='string') return (typeof b==='string'?mix(a,b,t):a) as T;
  if(Array.isArray(a)) return a.map((v,i)=>blend(v,(b as unknown[])[i],t)) as T;
  return Object.fromEntries(Object.entries(a as object).map(([k,v])=>[k,blend(v,(b as Record<string,unknown>)[k]??v,t)])) as T;
}
/** The same change made to every colour of a set. */
export function recolour<T>(a:T,g:(c:string)=>string):T {
  if(typeof a==='string') return g(a) as T;
  if(Array.isArray(a)) return a.map(v=>recolour(v,g)) as T;
  return Object.fromEntries(Object.entries(a as object).map(([k,v])=>[k,recolour(v,g)])) as T;
}
// ── shapes ──
type Pt=number[];
type Rand=()=>number;
function smooth(p:Pt[]){let d=`M${f(p[0][0])},${f(p[0][1])}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${f(b[0]+(c[0]-a[0])/6)},${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)},${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])},${f(c[1])}`;}return d;}
/** A line of hills, as a function of x. */
export const ridge=(ph:number,y:number,amp:number)=>(x:number)=>y+amp*(Math.sin(x*.008+ph)*.6+Math.sin(x*.019+ph*2.3)*.3+Math.sin(x*.041+ph*4)*.1);
export const ridgeD=(g:(x:number)=>number,b=VH)=>{const p:Pt[]=[];for(let x=X0-20;x<X1+60;x+=40)p.push([x,g(x)]);return smooth(p)+`L${X1+20},${b}L${X0-20},${b}Z`;};
export function pine(x:number,b:number,h:number,w:number,r:Rand,lean=0){const n=Math.max(4,Math.round(h/8)),R:Pt[]=[],L:Pt[]=[],sx=(y:number)=>x+lean*(b-y);for(let i=1;i<=n;i++){const t=i/n,y=b-h+t*h*.96,wr=w*Math.pow(t,.8)*(.8+r()*.35),wl=w*Math.pow(t,.8)*(.8+r()*.35),c=sx(y);R.push([c+wr,y+2+r()*2],[c+wr*.42,y-1]);L.push([c-wl,y+2+r()*2],[c-wl*.42,y-1]);}
 let d=`M${f(sx(b-h))},${f(b-h)}`;for(const p of R)d+=`L${f(p[0])},${f(p[1])}`;const tw=Math.max(1,w*.07);d+=`L${f(x+tw)},${f(b)}L${f(x-tw)},${f(b)}`;for(let i=L.length-1;i>=0;i-=2)d+=`L${f(L[i][0])},${f(L[i][1])}L${f(L[i-1][0])},${f(L[i-1][1])}`;return d+'Z';}
export const pineSnow=([x,b,h,w]:Pt,lean=0)=>{let d='';for(const [t,k] of [[0,.32],[.34,.55],[.62,.8]]){const y=b-h+t*h,c=x+lean*(b-y),q=w*k*.62,z=h*.17;d+=`M${f(c)},${f(y)}L${f(c+q)},${f(y+z)}L${f(c+q*.3)},${f(y+z*.7)}L${f(c-q*.25)},${f(y+z*1.05)}L${f(c-q)},${f(y+z*.95)}Z`;}return d;};
export const blob=(l:Pt[])=>l.map(([x,y,r])=>`M${f(x-r)},${f(y)}a${f(r)},${f(r)} 0 1,0 ${f(r*2)},0a${f(r)},${f(r)} 0 1,0 ${f(-r*2)},0Z`).join('');
export const cypress=(x:number,b:number,h:number,w:number)=>`M${f(x)},${f(b-h)}C${f(x+w)},${f(b-h*.6)} ${f(x+w)},${f(b-h*.15)} ${f(x+w*.25)},${f(b)}L${f(x-w*.25)},${f(b)}C${f(x-w)},${f(b-h*.15)} ${f(x-w)},${f(b-h*.6)} ${f(x)},${f(b-h)}Z`;
export function peaks(r:Rand,y:number,amp:number,n:number){const p:Pt[]=[];for(let i=0;i<=n*2;i++){const x=-30+i*(VW+60)/(n*2)+(r()-.5)*20;p.push([x,i%2?y-amp*(.55+r()*.45):y+amp*(.1+r()*.25)]);}return onward(p,y,amp,(VW+60)/(n*2));}
/** A line of peaks carried on to both edges, a peak and a hollow at a time. */
export function onward(p:Pt[],y:number,amp:number,step:number){const more=(x:number,i:number)=>[[x+(rnd(i,41)-.5)*16,y-amp*(.5+rnd(i,42)*.5)],[x,y+amp*(.1+rnd(i,43)*.25)]];
 for(let i=1,x=p[0][0];x>X0-30;x-=2*step,i++){const [a,b]=more(x-2*step,i);p.unshift(b,[a[0]+step,a[1]]);}for(let i=101,x=p[p.length-1][0];x<X1+30;x+=2*step,i++){const [a,b]=more(x+2*step,i);p.push([a[0]-step,a[1]],b);}return p;}
export const poly=(p:Pt[],b=VH)=>'M'+p.map(q=>f(q[0])+','+f(q[1])).join('L')+`L${X1+30},${b}L${X0-30},${b}Z`;
/** The side of each peak that the light touches. */
export function facets(p:Pt[],sun:number,b=VH){let o='';for(let i=1;i<p.length-1;i+=2){const[px,py]=p[i],k=sun>px?1:-1,[vx,vy]=p[i+k];o+=`M${f(px)},${f(py)}L${f(vx)},${f(vy)}L${f(vx)},${b}L${f(px+k*4)},${b}`;for(let j=5;j>0;j--){const t=j/5;o+=`L${f(px+k*(j%2?10:-4)*t)},${f(py+(b-py)*t*.9)}`;}o+='Z';}return o;}
export const capsD=(p:Pt[],k:number)=>{let o='';for(let i=1;i<p.length-1;i+=2){const[x,y]=p[i],[lx,ly]=p[i-1],[rx,ry]=p[i+1],a=(t:number)=>[x+(lx-x)*t,y+(ly-y)*t],b=(t:number)=>[x+(rx-x)*t,y+(ry-y)*t],L=a(k),R=b(k*.9),w=R[0]-L[0],yy=Math.max(L[1],R[1]);o+=`M${f(x)},${f(y)}L${f(R[0])},${f(R[1])}L${f(x+w*.22)},${f(yy-6)}L${f(x+w*.06)},${f(yy+3)}L${f(x-w*.14)},${f(yy-7)}L${f(L[0])},${f(L[1])}Z`;}return o;};
export const P=(d:string,c:string,x='')=>`<path d="${d}" fill="${c}"${x?' '+x:''}/>`,B=(x:number,y:number,w:number,h:number)=>`M${f(x)},${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
let GRAIN='';
/** The paper's grain: a small image, painted once in the picture. */
export function grain(){if(GRAIN)return GRAIN;const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d')!,d=x.createImageData(160,160),r=RNG(7);for(let i=0;i<25600;i++){d.data[i*4]=60;d.data[i*4+1]=50;d.data[i*4+2]=45;d.data[i*4+3]=r()*14;}x.putImageData(d,0,0);return GRAIN=c.toDataURL();}
