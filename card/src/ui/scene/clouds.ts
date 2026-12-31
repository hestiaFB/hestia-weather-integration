/** The clouds: eight looks, never twice the same. A clear spell shows a few of them; an overcast, rainy or stormy sky is closed by three tight rows.
 *  The two far rows stay where they are, painted once; the near row and the lone clouds drift, by `transform` only. */
import { f, mix, rnd, VH, X0, X1 } from './draw';
import type { Palette, Sky } from './light';

type Puff=[number,number,number];
/** A look: round puffs (x, y, radius; the cloud rests on y = 0), the mass behind then the lumps in front, and how far its underside hangs. */
interface Look {rear:Puff[];near:Puff[];belly:number}
const LOOKS:Look[]=[
  // dome
  {rear:[[-.62,-.05,.27],[-.32,-.24,.36],[.06,-.36,.44],[.42,-.16,.34],[.7,-.04,.22]],near:[[-.54,0,.2],[-.28,-.1,.26],[.04,-.12,.25],[.28,0,.19]],belly:.04},
  // long low bank
  {rear:[[-1.16,0,.16],[-.92,-.06,.24],[-.6,-.09,.3],[-.2,-.16,.31],[.16,-.08,.29],[.52,-.14,.32],[.86,-.05,.25],[1.12,0,.16]],near:[[-.7,0,.17],[-.46,-.04,.21],[-.2,0,.17],[.02,0,.12],[.18,0,.12],[.36,0,.17],[.58,-.03,.2],[.8,0,.14]],belly:.05},
  // tower
  {rear:[[-.54,0,.27],[-.32,-.2,.31],[-.16,-.44,.32],[.06,-.7,.29],[.26,-.44,.32],[.42,-.18,.31],[.6,0,.26]],near:[[-.38,0,.23],[-.16,-.16,.27],[.02,-.36,.25],[.2,-.14,.27],[.38,0,.2]],belly:.04},
  // a big head, then smaller and smaller
  {rear:[[-.72,-.02,.27],[-.42,-.26,.4],[-.02,-.18,.34],[.32,-.08,.27],[.6,-.03,.21],[.84,0,.16],[1.03,0,.1]],near:[[-.6,-.02,.22],[-.32,-.12,.28],[-.02,-.02,.22],[.22,0,.15]],belly:.04},
  // small round puff
  {rear:[[-.4,-.05,.21],[-.12,-.17,.29],[.22,-.12,.27],[.46,-.02,.18]],near:[[-.24,-.02,.16],[0,-.06,.19],[.2,0,.14]],belly:.13},
  // two humps
  {rear:[[-.86,0,.23],[-.56,-.24,.36],[-.2,-.04,.3],[.12,-.06,.3],[.46,-.34,.36],[.76,-.1,.3],[.98,0,.18]],near:[[-.68,0,.22],[-.42,-.09,.24],[-.18,0,.16],[.08,0,.16],[.28,-.02,.22],[.52,-.15,.26],[.76,0,.19]],belly:.04},
  // sheep
  {rear:[[-.74,-.04,.2],[-.5,-.18,.27],[-.17,-.28,.29],[.18,-.27,.3],[.49,-.17,.27],[.74,-.04,.21]],near:[[-.46,-.04,.19],[-.2,-.12,.22],[.1,-.11,.22],[.36,-.03,.18]],belly:.11},
  // thin streak
  {rear:[[-1.28,0,.08],[-1.06,0,.14],[-.74,-.02,.19],[-.38,-.05,.21],[-.02,-.02,.2],[.36,-.04,.21],[.74,-.01,.18],[1.06,0,.13],[1.26,0,.07]],near:[[-.56,0,.11],[-.34,-.01,.13],[-.1,0,.12],[.12,0,.1],[.28,0,.09],[.46,0,.1]],belly:.06}];
/** The frame of a cloud's picture, in hundredths of its size. */
const FX=150,FT=118,FB=20,FW=2*FX,FH=FT+FB;

/** The puffs as one outline: the arcs of their tops from left to right, then an underside in soft bumps. */
function outline(puffs:Puff[],belly:number,seed:number):string {
  const P=puffs.map(([x,y,r],i)=>[x,y,r*(1+.1*rnd(seed+i,77))] as Puff),top=([cx,cy,r]:Puff,x:number)=>{const d=r*r-(x-cx)**2;return d<0?Infinity:cy-Math.sqrt(d);};
  const from=Math.min(...P.map(([x,,r])=>x-r)),to=Math.max(...P.map(([x,,r])=>x+r)),cuts=[from,to];
  P.forEach(([ax,ay,ar],i)=>{cuts.push(ax-ar,ax+ar);for(const [bx,by,br] of P.slice(i+1)) {const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);if(d>=ar+br||d<=Math.abs(ar-br)) continue;
    const u=(d*d+ar*ar-br*br)/(2*d),h=Math.sqrt(Math.max(0,ar*ar-u*u));for(const s of [-1,1]) cuts.push(ax+(dx*u-s*dy*h)/d);}});
  const xs=[...new Set(cuts.map(v=>Math.round(v*1e4)/1e4))].filter(v=>v>=from-1e-4&&v<=to+1e-4).sort((a,b)=>a-b),n=(v:number)=>f(v*100);
  const arcs:[Puff,number,number][]=[];
  for(let i=0;i<xs.length-1;i++) {const m=(xs[i]+xs[i+1])/2,best=P.reduce((a,b)=>top(b,m)<top(a,m)?b:a);if(top(best,m)===Infinity) continue;const last=arcs[arcs.length-1];if(last&&last[0]===best) last[2]=xs[i+1];else arcs.push([best,xs[i],xs[i+1]]);}
  const y=(p:Puff,x:number)=>{const v=top(p,Math.min(p[0]+p[2]-1e-6,Math.max(p[0]-p[2]+1e-6,x)));return Math.min(0,v);};
  let d=`M${n(from)},${n(y(arcs[0][0],from))}`;for(const [p,,x] of arcs) d+=`A${n(p[2])},${n(p[2])} 0 0 1 ${n(x)},${n(y(p,x))}`;
  // the underside, from right to left: it hangs in the middle and closes softly at both ends
  const N=Math.max(2,Math.round((to-from)/.42)),hang=(t:number)=>belly*Math.sqrt(Math.max(0,Math.sin(Math.PI*t)));
  for(let i=N;i>0;i--) {const a=i/N,b=(i-1)/N,x=(t:number)=>from+(to-from)*t,end=i===1?y(arcs[0][0],from):hang(b)*.62;d+=`Q${n(x((a+b)/2))},${n(hang((a+b)/2)*1.45+.012)} ${n(x(b))},${n(end)}`;}
  return d+'Z';
}
/** A colour's shading, from the lit top of a cloud to its underside: the same as in a drawing, without a second coat of paint. */
const shaded=(id:string,c:string)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,#fff 34%,var(${c}))"/><stop offset=".45" style="stop-color:var(${c})"/><stop offset=".6" style="stop-color:var(${c})"/><stop offset="1" style="stop-color:color-mix(in srgb,#16202c 26%,var(${c}))"/></linearGradient>`;
/** When a cloud forms, or fades, once the weather has changed: each in its turn, within eight seconds. */
const turn=(seed:number,rank=0)=>`--at:${f(rank*.9+rnd(seed,83)*3.2)}s`;
/** Its direction, its width and its height: together with its puffs, what makes it the only one of its kind. */
const pose=(seed:number)=>[(rnd(seed,71)<.5?-1:1)*(.92+.26*rnd(seed,72)),.88+.24*rnd(seed,73)];
const paint=(k:Look,seed:number,part:'rear'|'near',fill:string)=>{const [sx,sy]=pose(seed);return `<path transform="scale(${sx.toFixed(2)} ${sy.toFixed(2)})" fill="${fill}" d="${part==='rear'?outline(k.rear,k.belly,seed):outline(k.near,k.belly*.5,seed+20)}"/>`;};
const frame=(cls:string,style:string,inside:string)=>`<svg class="${cls}" style="${style}" viewBox="${-FX} ${-FT} ${FW} ${FH}" aria-hidden="true">${inside}</svg>`;

/** How much the sky is closed: 1 overcast, rain, snow, storm; a little less under showers and a cloudy sky, whose last gaps stay open; 0 with sunny spells. */
export const closing=(o:Sky)=>!o.clouded||!o.grey&&!o.showers&&!o.distant?0:o.showers||o.distant||(o.c==='cloudy'&&o.d!=='overcast')||o.c==='windy-variant'?.8:1;
/** The three rows, from the back to the front, in hundredths of the sky's height: where they rest, the size of their clouds, the step between two, how much of the sky's colour they take, their pace. */
const ROWS=[[36,62,56,.36,74],[50,45,60,.15,56],[60,31,66,0,48]];
/** Sunny spells: place, where it rests (cqh), size (cqh), look. */
const LONE:Record<string,number[][]>={few:[[.62,31,28,3],[.93,45,21,4]],partly:[[.14,39,38,0],[.44,30,24,4],[.7,41,34,5],[.97,35,26,6]]};
/** The clouds of this weather, for a scene `ratio` times as wide as it is high. */
export function clouds(o:Sky,u:string,low:boolean,ratio:number,bare:boolean):string {
  if(!o.clouded) return '';
  const k=closing(o),X=(x:number)=>`calc(var(--z0) + (100% - var(--z0)) * ${x})`,pace=o.windy?.22:o.storm?.6:1;
  if(!k) return (LONE[o.d==='few'?'few':'partly']).slice(0,low?2:9).map(([x,base,size,look],i)=>{const g=i*17+(o.d==='few'?7:3),w=size*FW/100;
    return `<div class="lone" style="left:${X(x)};top:${base}cqh;animation-duration:${f((26+i*7%19)*pace)}s;animation-delay:${-i*4.3}s"><svg width="0" height="0"><defs>${shaded(`${u}a${i}`,'--cl1')}${shaded(`${u}b${i}`,'--cl2')}</defs></svg>${frame('one',`${turn(g)};width:${f(w)}cqh;left:${f(-w/2)}cqh;top:${f(-size*FT/100)}cqh`,paint(LOOKS[look],g,'rear',`url(#${u}a${i})`)+paint(LOOKS[look],g,'near',`url(#${u}b${i})`))}</div>`;}).join('');
  let s='';
  ROWS.slice(low?1:0).forEach(([base0,size0,step0],n)=>{const row=low?n+1:n,big=low&&row===1?1.35:1,size=size0*big*(bare?1.12:1),step=step0*big*(bare?1.12:1)*(k<1?1.22:1),base=base0*(bare?1.22:1);
    const count=Math.ceil((ratio*100+2*size+40)/step)+1,rears:string[]=[],nears:string[]=[];
    for(let i=0;i<count;i++) {const g=row*101+i*17+300,e=size*(.86+.32*rnd(g,51)),x=-size-20+i*step+(rnd(g,52)-.5)*step*.4,y=base+(rnd(g,53)-.5)*11,w=e*FW/100,look=LOOKS[(i*3+row*2)%8],st=`${turn(g,row)};left:${f(x-w/2)}cqh;top:${f(y-e*FT/100)}cqh;width:${f(w)}cqh`;
      // under showers, a gap here and there lets the sky through
      if(k<1&&rnd(g,54)<.16) continue;
      rears.push(frame('one',st,paint(look,g,'rear',`url(#${u}r${row})`)));nears.push(frame('one',st,paint(look,g,'near',`url(#${u}n${row})`)));}
    s+=(row<2?'':`<div class="row" style="animation-duration:${f(ROWS[row][4]*pace)}s;animation-timing-function:steps(${Math.round(ROWS[row][4]*pace*(o.windy?30:10))});animation-delay:${f(-ROWS[row][4]*pace*(.3+row*.37))}s">`)+`<div class="band" style="--cl1:var(--r${row});--cl2:var(--n${row})"><svg width="0" height="0"><defs>${shaded(`${u}r${row}`,'--cl1')}${shaded(`${u}n${row}`,'--cl2')}</defs></svg>${rears.join('')}${nears.join('')}</div>`+(row<2?'':'</div>');
    if(o.storm&&!low&&row===2) s+=[0,1].map(i=>`<svg class="shred" style="top:${[-6,8][i]}cqh;width:${[96,78][i]}cqh;animation-duration:${[44,60][i]}s;animation-delay:${[-14,-36][i]}s" viewBox="${SHRED_BOX}" aria-hidden="true">${shred(i)}</svg>`).join('');});
  return s;
}
/** The colours of the rows and of the grey behind them, from the two greys of this weather (rear, near) and the sky. */
export function inks(o:Sky,q:Palette,[rear,near]:string[]):Record<string,string> {
  const back=o.dark>.8?mix(q.sky[1],'#12141b',.5):q.sky[1],out:Record<string,string>={'--cl1':rear,'--cl2':near,'--cover':mix(mix(rear,back,.4),near,.1)};
  ROWS.forEach(([,,,sky],i)=>{out[`--r${i}`]=mix(rear,back,sky);out[`--n${i}`]=mix(near,back,sky);});return out;
}
/** A shred of low cloud that a storm drives across the sky. */
const shred=(i:number)=>`<path fill="var(--cl1)" transform="${i?'scale(-1 1)':''}" d="${outline(LOOKS[i?1:3].rear,.05,900+i*30)}"/>`;
const SHRED_BOX=`${-FX} ${-FT} ${FW} ${FH}`;
/** The grey behind the rows, painted in the still picture: it replaces the sky and clears towards the horizon. */
export function cover(o:Sky,colour:string,u:string,bare:boolean):string {
  const k=closing(o);if(!k) return '';
  return `<linearGradient id="${u}cv" x1="0" y1="0" x2="0" y2="1"><stop offset="${bare?.6:.44}" stop-color="${colour}"/><stop offset="${bare?1:.8}" stop-color="${colour}" stop-opacity="0"/></linearGradient><rect x="${X0}" width="${X1-X0}" height="${VH}" fill="url(#${u}cv)" opacity="${k<1?.6:1}"/>`;
}
