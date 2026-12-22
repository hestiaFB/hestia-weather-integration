/** Where the home stands: the house of Hestia, the same everywhere, and the six places around it. */
import { B, blob, capsD, clamp, cypress, f, facets, GY, HX, mix, onward, P, peaks, pine, pineSnow, poly, ridge, ridgeD, rnd, RNG, VH, VW, X0, X1 } from './draw';
import type { Palette, Sky } from './light';

// ── the house of Hestia: the emblem, the same everywhere ──
export function house(q:Palette,o:Sky,u:string,way?:string){const H=q.H,g=`url(#${u}hg)`,gl=clamp(.35+(o.up?0:.65)+o.dusk*.4+o.cover*o.dark*.4),W='#ffdf8c',mir=o.flip?' transform="translate(168 0) scale(-1 1)"':'',up=o.lit,dn=o.downstairs,F=(c:string)=>q.F(c,.42);
 const S=o.sc>.3?`<g fill="${F(q.snow)}"><path d="M32 80L50.5 44H117.5L136 80C128 84 122 79 114 82S100 79 92 82 78 79 70 82 56 79 48 82 38 79 32 80Z"/><path d="M95.5 31.5C98 27.5 110 27.5 112.5 31.5V33H95.5Z"/></g><path fill="${F(q.snow2)}"${mir} d="M97 44H117.5L136 80C128 84 122 79 114 82S100 79 90 81Z"/>`:'';
 const D=o.sc>.3?`<path fill="${F(q.snow)}" d="M60.5 58.5L72 47.6L83.5 58.5L81.5 59.6L72 52L62.5 59.6Z"/>`:'';
 return`<g transform="translate(379,35) scale(1.44)">${dn?`<ellipse cx="84" cy="122" rx="62" ry="9" fill="${g}" opacity="${f(gl)}"/>`:''}
 ${way==='street'?P('M74 120H94L98 126H70Z',F(mix(q.T('#ece0c6'),q.snow2,o.sc*.7))):P('M76 120H93L112 150H52Z',F(mix(way?q.T(way):H.path,q.snow2,o.sc*.7)))}${P('M98 34H110V56H98Z',F(H.chim))}${P('M96 31H112V35H96Z',F(H.roof2))}${P('M105 35H110V56H105Z',F(H.roof2),'opacity=".55"')}
 ${P('M44 76H124V120H44Z',F(H.wall))}${P('M98 76H124V120H108Z',F(H.wall2),mir.trim())}${P('M44 76H124V82H44Z','#1a0c18','fill-opacity=".16"')}
 ${P('M33 79L51 45H117L135 79Z',F(H.roof))}${P('M96 45H117L135 79H88Z',F(H.roof2),mir.trim())}<path fill="none" stroke="#1a0c18" stroke-opacity=".16" d="M47 53H121M43 61H125M38.5 70H129.5"/><path fill="none" stroke="${H.edge}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round" d="${o.flip?'M70 45.6H116':'M52 45.6H98'}"/>${S}
 ${P('M64 69V57L72 51L80 57V69Z',F(H.wall))}${P('M60.5 58.5L72 49L83.5 58.5L81 60.5L72 53L63 60.5Z',F(H.roof2))}${D}
 ${P('M73 117H95V120H73Z',F(H.step))}${P('M77 118V98A7 7 0 0 1 91 98V118Z',F(H.door))}<circle fill="${H.edge}" cx="88" cy="109" r="1"/>
 ${P('M46.5 88h4v18h-4zM69.5 88h4v18h-4zM94.5 88h4v18h-4zM117.5 88h4v18h-4z',F(H.shut))}${P('M51 88h18v18H51zM99 88h18v18H99z',F(H.frame))}
 ${up?`<circle cx="72" cy="62" r="12" fill="${g}" opacity="${f(gl)}"/>`:''}${dn?`<circle cx="60" cy="97" r="20" fill="${g}" opacity="${f(gl)}"/><circle cx="108" cy="97" r="20" fill="${g}" opacity="${f(gl)}"/>`:''}
 ${P('M68.5 58h7v8h-7z',up?W:F(H.pane))}${P('M53 90h14v14H53zM101 90h14v14h-14z',dn?W:F(H.pane))}${dn?'':P('M53 90h6l-6 7zM101 90h6l-6 7z','#ffffff',`fill-opacity="${o.up?.3:.12}"`)}
 <path fill="none" stroke="${dn?'#c98a48':F(H.frame)}" stroke-width="1.2" d="M60 90V104M53 97H67M108 90V104M101 97H115"/>${o.lamp?`<circle cx="95.5" cy="93" r="7" fill="${g}"/><circle cx="95.5" cy="93" r="1.7" fill="#fff2c8"/>`:''}
 ${o.sc>.3?P('M50 106.4h20v1.8H50zM98 106.4h20v1.8H98zM72.5 116h23v1.6h-23z',F(q.snow)):''}</g>`;}
// the season's tree: leaves, blossom, bare branches or snow
export function tree(q:Palette,o:Sky,x:number,b:number,s:number,k=.4){const L=q.L,T=q.T,F=(c:string)=>q.F(c,k),tr=F(T('#6b5140'));let d=`<path d="M${f(x-s*.07)},${b}L${f(x-s*.045)},${f(b-s*1.1)}L${f(x+s*.045)},${f(b-s*1.1)}L${f(x+s*.07)},${b}Z" fill="${tr}"/>`;
 const br=`<path d="M${x},${f(b-s*.75)}L${f(x-s*.5)},${f(b-s*1.5)}M${x},${f(b-s*.9)}L${f(x+s*.48)},${f(b-s*1.6)}M${x},${f(b-s*1.05)}L${f(x-s*.12)},${f(b-s*2)}M${f(x-s*.28)},${f(b-s*1.17)}L${f(x-s*.66)},${f(b-s*1.22)}M${f(x+s*.25)},${f(b-s*1.26)}L${f(x+s*.2)},${f(b-s*1.86)}M${f(x+s*.3)},${f(b-s*1.32)}L${f(x+s*.7)},${f(b-s*1.34)}" fill="none" stroke="${tr}" stroke-width="${f(s*.055)}" stroke-linecap="round"/>`;
 if(!L.leaf||!L.leaf2)return d+br+(o.sc>.3?P(blob([[x-s*.5,b-s*1.52,s*.13],[x+s*.48,b-s*1.62,s*.13],[x-s*.12,b-s*2.02,s*.14],[x-s*.66,b-s*1.24,s*.1],[x+s*.7,b-s*1.36,s*.1],[x+s*.2,b-s*1.88,s*.11]]),F(q.snow)):'');
 const c=[[x,b-s*1.45,s*.62],[x-s*.48,b-s*1.18,s*.46],[x+s*.5,b-s*1.2,s*.45],[x-s*.2,b-s*1.9,s*.42],[x+s*.3,b-s*1.82,s*.4]],sg=o.flip?1:-1;
 d+=P(blob(c),F(T(L.leaf2)))+P(blob(c.map(([a,e,r])=>[a+sg*r*.2,e-r*.2,r*.76])),F(T(L.leaf)));
 if(o.season==='spring')d+=P(blob([[-.4,-1.2],[.1,-1.7],[.45,-1.35],[-.15,-1.35],[.25,-1.05],[-.35,-1.8],[.5,-1.75]].map(([a,e])=>[x+a*s,b+e*s,s*.055])),F(T('#fbdbe6')));
 if(o.sc>.3)d+=P(blob(c.slice(3).concat([c[0]]).map(([a,e,r])=>[a,e-r*.45,r*.55])),F(q.snow));return d;}
const lampPost=(q:Palette,o:Sky,u:string,x:number,b:number,h=62)=>`<path d="M${x},${b}V${b-h}M${x},${b-h+2}H${x+9}" fill="none" stroke="${q.F(q.T('#3c444e'),.4)}" stroke-width="2.2"/>${o.lamp?`<circle cx="${x+9}" cy="${b-h+9}" r="18" fill="url(#${u}hg)"/>`:''}${P(`M${x+5},${b-h+3}h8l-1.5,9h-5Z`,o.lamp?'#fff0c0':q.F(q.T('#a8bccb'),.4))}`;
const share=(o:Sky,i:number,k:number)=>o.lit&&rnd(i,k)<(o.late||o.asleep?.14:.55);
const windows=(q:Palette,o:Sky,k:number,x:number,y:number,nx:number,ny:number,dx:number,dy:number,w:number,h:number,seed:number,sh?:string)=>{let off='',on='',s='';for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const X=x+i*dx,Y=y+j*dy;if(share(o,j*nx+i,seed))on+=B(X,Y,w,h);else off+=B(X,Y,w,h);if(sh)s+=B(X-w*.45,Y,w*.36,h)+B(X+w*1.09,Y,w*.36,h);}
 return(s?P(s,q.F(q.T(sh!),k)):'')+P(off,q.F(q.T(o.up?'#8fb0c6':'#5f7690'),k))+(on?P(on,q.F('#ffdc8a',k*.6)):'');};
// a town house with its tiled roof
function facade(q:Palette,o:Sky,x:number,w:number,top:number,b:number,wall:string,shut:string,seed:number,k:number,shop=false){const T=q.T,F=(c:string)=>q.F(c,k),sg=o.flip,sw=w*.24;let s=P(B(x,top,w,b-top),F(T(wall)))+P(B(sg?x:x+w-sw,top,sw,b-top),F(mix(T(wall),T('#5a3a4a'),.2)))+P(B(x,top,w,3.5),'#1a0c18','fill-opacity=".14"');
 s+=P(`M${x-4},${top+1}L${x+7},${top-13}H${x+w-7}L${x+w+4},${top+1}Z`,F(T('#cf7352')))+P(sg?`M${x-4},${top+1}L${x+7},${top-13}h${f(w*.2)}l-6,14Z`:`M${x+w+4},${top+1}L${x+w-7},${top-13}h${f(-w*.2)}l6,14Z`,F(T('#a5503c')));
 if(o.sc>.3)s+=P(`M${x-5},${top+1.5}L${x+6.5},${top-14.5}H${x+w-6.5}L${x+w+5},${top+1.5}q${f(-w*.12)},4 ${f(-w*.25)},0t${f(-w*.25)},0t${f(-w*.25)},0t${f(-w*.2)},0Z`,F(q.snow));
 const n=Math.max(1,Math.round(w/30)),dx=w/n,ny=Math.max(1,Math.floor((b-top-32)/27));s+=windows(q,o,k,x+dx/2-5,top+12,n,ny,dx,27,10,14,seed,shut);
 s+=shop?P(B(x+7,b-24,w-26,20),o.downstairs?'#ffdc8a':F(T('#8fb0c6')))+P(`M${x+4},${b-29}h${w-20}l-3,8h${-(w-26)}Z`,F(T(shut)))+P(B(x+w-15,b-22,9,22),F(T('#5f4a3c'))):P(`M${f(x+w/2-6)},${b}v-17a6,6 0 0 1 12,0v17Z`,F(T(shut)));return s;}
function towers(q:Palette,o:Sky,seed:number,y:number,amp:number,w:number,k:number,col:string,b:number){const r=RNG(seed);let d='',l='',x=X0-10;while(x<X1+10){const ww=w*(.7+r()*.7),t=y-r()*amp;d+=B(x,t,ww+.5,b-t);if(r()<.3)d+=B(x+ww*.4,t-9,2,9);if(o.lit)for(let j=t+7;j<b-10;j+=9)for(let i=x+4;i<x+ww-4;i+=8)if(r()<(o.late||o.asleep?.06:.24))l+=B(i,j,3,4);x+=ww+(r()<.3?4:0);}
 return P(d,q.F(col,k))+(l?P(l,q.F('#ffd98a',k*.5),'opacity=".85"'):'');}
const shadow=(o:Sky,x:number,w:number,b:number)=>{if(!(o.open&&!o.fog))return'';const t=o.up?o.p:o.m,k=o.up?Math.min(1,o.alt*2.2)*.2:o.moonUp?.1*o.moonLit*Math.sin(Math.PI*o.m):0;if(k<.02)return'';const dx=(.5-t)*170;return P(`M${x-w/2},${b}L${x+w/2},${b}L${f(x+w/2+dx)},${b+16}L${f(x-w/2+dx)},${b+16}Z`,'#0e1026',`opacity="${k.toFixed(3)}"`);};
const ground=(q:Palette,o:{sc:number},c:string,k:number)=>q.F(mix(q.T(c),q.snow,o.sc),k);

/** The dark frame stands at the two edges of the picture, however wide it is. */
const edge=(left:string,right:string)=>X0||X1>VW?`<g transform="translate(${X0} 0)">${left}</g><g transform="translate(${X1-VW} 0)">${right}</g>`:left+right;
/** What fills the land added to a wide picture: g(x, i) at each step, from `a` to the left edge, then from `b` to the right one. */
const fill=(a:number,b:number,step:number,g:(x:number,i:number)=>string)=>{let s='';for(let x=a-step,i=0;x>X0-step;x-=step,i++)s+=g(x,i);for(let x=b,i=3;x<X1-(VW-b);x+=step,i++)s+=g(x,i);return s;};
/** A strip of ground, a street, a kerb: from edge to edge. */
const strip=(y:number,h:number)=>B(X0-20,y,X1-X0+40,h);

type Place=(q:Palette,o:Sky,u:string,sx:number)=>string;
/** The six landscapes, from the far hills to the dark frame in front. sx: where the light stands. */
export const PLACES:Record<string,Place>={
 mountain(q,o,u,sx){const r=RNG(23),T=q.T;let s='';const win=o.sc>.3||o.season==='winter';
  [[150,74,4],[176,50,5],[196,30,6]].forEach(([y,a,n],i)=>{const pp=peaks(r,y,a,n),k=[1,.8,.6][i],sn=o.sc*[.55,.45,.4][i];s+=`<clipPath id="${u}k${i}">${`<path d="${poly(pp)}"/>`}</clipPath>`+P(poly(pp),q.F(mix(q.m[i],q.snow2,sn),k))+P(facets(pp,sx),q.F(mix(q.ml[i],q.snow,sn),k),`clip-path="url(#${u}k${i})" opacity=".9"`);if(i===0||(win&&i===1))s+=P(capsD(pp,win?.5:.26),q.F(q.snow,k),`opacity="${win?.95:.75}"`);});
  const g=mix(mix(q.knoll,T(q.L.g),.35),q.snow,o.sc*.92),plain=X0<0;
  // a wide picture: a meadow at the foot of the peaks, with its groups of pines
  if(plain){const y=ridge(2.1,205,7);let far='';const c:number[][]=[];fill(300,VW-120,74,(x,i)=>{for(const[d,h]of[[0,34],[13,24],[-12,20],[27,15]].slice(0,2+i%3)){const H=h*(.8+rnd(i,71)*.6),X=x+d+rnd(i,72)*24;far+=pine(X,y(X)+3,H,H*.28,r,o.lean);c.push([X,y(X)+3,H,H*.28]);}return'';});
   s+=P(ridgeD(y),q.F(mix(g,q.m[2],.35),.55))+P(far,q.F(mix(q.fg,q.m[2],.25),.6))+(o.sc>.3?P(c.map(v=>pineSnow(v,o.lean)).join(''),q.F(mix(q.fg,q.snow,.8),.5)):'')+P(ridgeD(x=>y(x)+11+3*Math.sin(x*.021)),q.F(g,.45));}
  s+=P(`M${HX-150},${VH}C${HX-110},204 ${HX-60},196 ${HX},196C${HX+60},196 ${HX+110},204 ${HX+150},${VH}Z`,q.F(g,.4))+shadow(o,HX,112,GY);
  const fg=q.fg,cap:number[][]=[];let back='';for(const[x,h]of[[HX-92,84],[HX-116,56],[HX+100,96],[HX+124,62],[HX-70,48]]){back+=pine(x,206,h,h*.28,r,o.lean);cap.push([x,206,h,h*.28]);}s+=P(back,q.F(fg,.55),'opacity=".94"');if(o.sc>.3)s+=P(cap.map(c=>pineSnow(c,o.lean)).join(''),q.F(mix(fg,q.snow,.8),.5));
  s+=house(q,o,u);
  const off=(x:number)=>(x<384?Math.max(0,384-(x-X0)):Math.max(0,x-X1+VW-384))/384,rise=(t:number)=>t*t*(3-2*t),bowl=(x:number)=>(plain?230-rise(Math.min(1,off(x)*2.5))*18:212)-Math.pow(off(x),2)*34;let d=`M${X0-20},${VH}L${X0-20},${f(bowl(X0))}`;for(let x=X0;x<=X1;x+=8)d+=`L${x},${f(Math.abs(x-HX)<120?Math.max(bowl(x),222+(1-Math.abs(x-HX)/120)*16):bowl(x))}`;d+=`L${X1+20},${VH}Z`;const cp:number[][]=[];
  for(let x=X0-6;x<X1+10;x+=13+r()*12){const e=off(x);if(e<.16||Math.abs(x-HX)<140)continue;const h=18+Math.pow(e,1.7)*150*(.8+r()*.35);d+=pine(x,bowl(x)+7,h,h*.27,r,o.lean);cp.push([x,bowl(x)+7,h,h*.27]);}
  s+=P(d,q.F(mix(fg,q.snow2,o.sc*.12),.25));if(o.sc>.3)s+=P(cp.map(c=>pineSnow(c,o.lean)).join(''),q.F(mix(fg,q.snow,.78),.25));return s;},

 countryside(q,o,u,sx){const r=RNG(41),L=q.L,T=q.T;let s='';const gr=(y:number,a:number,ph:number)=>ridge(ph,y,a);
  const h0=gr(142,20,1.2),h1=gr(160,16,3.1),h2=gr(178,13,5.2),h3=gr(198,6,2.2);
  const lay=(g:(x:number)=>number,c:string,l:string,k:number)=>P(ridgeD(g),q.F(l,k))+P(ridgeD(x=>g(x)+5+3*Math.sin(x*.03)),q.F(c,k));
  s+=lay(h0,mix(q.m[0],q.snow2,o.sc*.5),mix(q.ml[0],q.snow,o.sc*.5),1);
  const c1=mix(T(L.far),q.m[1],.35);s+=lay(h1,mix(c1,q.snow2,o.sc*.8),mix(mix(c1,T(L.g2),.4),q.snow,o.sc*.8),.8);
  let cy='';for(const x of[96,112,214,300,312,322,392,628,640,706])cy+=cypress(x,h1(x)+5,15+r()*13,3.4);cy+=fill(80,724,58,(x,i)=>[0,11,24].slice(i%3).map((d,j)=>cypress(x+d,h1(x+d)+5,15+rnd(i,60+j)*13,3.4)).join(''));s+=P(cy,q.F(mix(q.fg,c1,.35),.75));
  // a far hamlet
  s+=P(B(236,h1(236)-7,13,11)+B(252,h1(252)-10,10,14)+B(265,h1(265)-6,12,10),q.F(T('#f0e0c2'),.8))+P(`M234,${f(h1(236)-7)}l8.5,-5 8.5,5ZM250,${f(h1(252)-10)}l7,-5 7,5ZM263,${f(h1(265)-6)}l8,-5 8,5Z`,q.F(T(o.sc>.3?'#f6f9fd':'#cf7352'),.8))+(o.lit?P(B(241,h1(236)-4,2.5,3)+B(256,h1(252)-5,2.5,3)+B(270,h1(265)-3,2.5,3),'#ffdc8a'):'');
  s+=lay(h2,ground(q,o,L.g,.6),ground(q,o,L.g2,.6),0);
  // rows running to the horizon: lavender in summer, vines in autumn
  const vx=330,vy=172;let a='',b='';for(let i=-9;i<9;i++){const x0=vx+i*9,x1=vx+i*54;const e=`M${f(x0)},${vy+12}L${f(x0+3.6)},${vy+12}L${x1+24},${VH}L${x1},${VH}Z`;if(i%2)a+=e;else b+=e;}
  const rows=`<g clip-path="url(#${u}rw)">${P(B(100,180,360,60),ground(q,{...o,sc:o.sc*.9},L.g,.45))}${P(a,q.F(mix(T(L.row),q.snow2,o.sc*.7),.45))}${P(b,q.F(mix(T(L.row2),q.snow,o.sc*.7),.45))}</g>`;
  s+=`<clipPath id="${u}rw"><path d="M150,${VH}C190,196 280,184 340,186C390,188 420,204 432,${VH}Z"/></clipPath>`+fill(0,VW,380,x=>x<0?`<g transform="translate(${x+20} 6)">${rows}</g>`:'')+rows;
  s+=P(`M${HX-170},${VH}C${HX-120},202 ${HX-60},195 ${HX},195C${HX+70},195 ${HX+150},202 ${VW+20},212H${X1+20}V${VH}Z`,ground(q,o,mix2(L.g,L.g2),.4))+shadow(o,HX,112,GY);
  s+=P(cypress(HX-82,206,84,9)+cypress(HX-98,207,64,8)+cypress(HX-112,208,46,6.5),q.F(mix(q.fg,T('#4d7a5c'),.45),.5));if(o.sc>.3)s+=P(cypress(HX-83,170,48,5)+cypress(HX-99,180,36,4.4),q.F(q.snow,.5),'opacity=".85"');
  if(!o.lean)s+=tree(q,o,HX+102,207,38);s+=house(q,o,u);
  if((o.season==='spring'||o.season==='summer')&&o.sc<.3)s+=P(blob(Array.from({length:16},(_,i)=>[HX-120+rnd(i,3)*300,214+rnd(i,4)*16,1.3])),T(o.season==='spring'?'#ffe07a':'#fff3da'));
  // dark frame: grass and two big oaks, bare in winter
  let fr=`M-20,${VH}L-20,196C60,190 120,206 190,226C230,236 300,238 340,${VH}Z`,fr2=`M${VW+20},${VH}L${VW+20},204C730,204 690,216 640,${VH}Z`;const dk=q.F(mix(q.fg,q.snow2,o.sc*.12),.25);
  if(L.leaf){fr+=blob([[18,128,40],[62,118,34],[-8,92,40],[44,84,34],[92,142,24],[10,160,40],[60,156,34]]);fr2+=blob([[752,120,36],[716,138,27],[770,86,34],[740,100,26],[700,160,18],[760,160,34],[728,166,26]]);const cap=(l:number[][])=>o.sc>.3?P(blob(l),q.F(mix(q.fg,q.snow,.7),.25)):'';s+=edge(P(fr,dk)+P('M20,206L26,140H40L44,210Z',dk)+cap([[44,62,20],[-6,66,24],[96,128,12]]),P(fr2,dk)+P('M734,216L738,150H750L754,216Z',dk)+cap([[742,82,16],[770,66,18],[712,122,14]]));}
  else{const st=(x:number,b:number,h:number,m:number)=>{const e:string[][]=[[],[],[]],br=(X:number,Y:number,a:number,l:number,n:number)=>{const X2=X+Math.sin(a)*l,Y2=Y-Math.cos(a)*l;e[n].push(`M${f(X)},${f(Y)}L${f(X2)},${f(Y2)}`);if(n<2){br(X2,Y2,a-.52,l*.62,n+1);br(X2,Y2,a+.44,l*.68,n+1);br(X+(X2-X)*.62,Y+(Y2-Y)*.62,a+(n?-.8:.85)*m,l*.5,n+1);}};br(x,b,.04*m,h*.42,0);br(x,b-h*.36,-.55*m,h*.36,0);br(x,b-h*.38,.5*m,h*.38,0);return e;};const A=st(34,214,132,1),C=st(744,218,112,-1);const wood=(t:string[][])=>[7,3.6,1.8].map((w,i)=>`<path d="${t[i].join('')}" fill="none" stroke="${dk}" stroke-width="${w}" stroke-linecap="round"/>`).join('');s+=edge(P(fr,dk)+wood(A),P(fr2,dk)+wood(C));}
  return s;},

 seaside(q,o,u,sx){const r=RNG(77),T=q.T;let s='';const hz=152,sea=mix(q.sky[4],T('#4f9fba'),.62),sea2=mix(q.sky[2],T('#256f92'),.7);
  s+=`<linearGradient id="${u}se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${q.F(sea,.9)}"/><stop offset="1" stop-color="${q.F(sea2,.4)}"/></linearGradient>`;
  // the calanques, pale and faceted
  const cl=(pts:number[][],i:number,k:number)=>`<clipPath id="${u}c${i}"><path d="${poly(pts,hz+1)}"/></clipPath>`+P(poly(pts,hz+1),q.F(mix(mix(q.m[i?1:0],T('#cbbba6'),.3),q.snow2,o.sc*.4),k))+P(facets(pts,sx,hz+1),q.F(mix(mix(q.ml[i?1:0],T('#efe2cc'),.45),q.snow,o.sc*.4),k),`clip-path="url(#${u}c${i})"`);
  s+=cl(onward([[-30,132],[40,104],[96,128],[150,112],[212,138],[262,130],[330,153],[420,153],[520,153],[590,140],[640,118],[700,134],[760,106],[800,130]],134,30,54),0,1)+cl(onward([[-30,120],[20,116],[90,142],[130,132],[196,153],[300,153],[400,153],[640,153],[700,140],[740,136],[800,140]],144,26,62),1,.8);
  s+=`<rect y="${hz}" x="${X0-20}" width="${X1-X0+40}" height="${VH-hz}" fill="url(#${u}se)"/>`;
  let w='';const wide=(X1-X0)/VW;for(let i=0;i<26*wide;i++){const y=hz+4+rnd(i,5)*62,z=(y-hz)/70;w+=B(X0+rnd(i,6)*(X1-X0),y,(16+rnd(i,7)*50)*(.4+z),.7+z);}s+=P(w,'#ffffff',`opacity="${o.up?.26:.12}"`);
  if(o.windy){let wv='';for(let i=0;i<20*wide;i++){const y=hz+8+rnd(i,15)*56,x=X0+rnd(i,16)*(X1-X0);wv+=`M${f(x)},${f(y)}q6,-5 12,0q-6,-2 -12,0Z`;}s+=P(wv,'#ffffff','opacity=".7"');}
  // the path of light under the sun or the moon
  const li=o.showSun&&!o.pale?mix('#fff6d8',q.orb[1],.4):o.showMoon?'#eef0ff':null;if(li){let g='';for(let y=hz+3,i=0;y<VH;y+=3.4,i++){const z=(y-hz)/(VH-hz);for(let j=0;j<2;j++){const ww=(5+rnd(i,20+j)*18)*(.5+z);g+=B(sx+(rnd(i,30+j)-.5)*(12+z*76)-ww/2,y,ww,1+z*1.3);}}s+=P(g,li,`opacity="${o.showSun?.8:.25+.5*o.moonLit}"`);}
  // the lighthouse on its rock
  s+=P('M246,158L256,149L282,147L298,153L306,159Z',q.F(T('#9a8f88'),.7))+P('M266,149L268.5,112H277.5L280,149Z',q.F(T('#fbf3e4'),.65))+P('M267.4,128L267.9,120H278.1L278.6,128ZM266.4,143L266.9,135.5H279.1L279.6,143Z',q.F(T('#d2604a'),.65))+P('M269,112v-7h8v7ZM267.5,105L273,99.5L278.5,105Z',q.F(T('#6a5a5a'),.65))+(o.lamp?`<circle cx="273" cy="108.5" r="22" fill="url(#${u}hg)"/><circle cx="273" cy="108.5" r="2.4" fill="#fff4cc"/>`:'');
  // the headland where the house stands
  s+=P(`M${HX-150},${VH}L${HX-128},222L${HX-112},214L${HX-92},207C${HX-50},198 ${HX+40},196 ${HX+110},198C${HX+190},200 ${HX+250},196 ${VW+20},190H${X1+20}V${VH}Z`,ground(q,o,mix2(q.L.g,'#c8b98c'),.35))+P(`M${HX-150},${VH}L${HX-128},222L${HX-112},214L${HX-92},207L${HX-84},216L${HX-96},224L${HX-88},232L${HX-100},${VH}Z`,q.F(T('#d9c9b0'),.35))+P(`M${HX-84},216L${HX-96},224L${HX-88},232L${HX-100},${VH}H${HX-60}L${HX-66},226Z`,q.F(T('#a3907e'),.35))+shadow(o,HX,112,GY);
  const pd=q.F(mix(q.fg,T('#3f7358'),.4),.45);
  if(!o.lean)s+=umbrella(q,o,`${u}u0`,HX+112,204,104,40,pd,q.F(T('#6b4c3c'),.45));s+=house(q,o,u);
  s+=P(blob([[HX-84,206,9],[HX-73,203,8],[HX+76,206,8],[HX+88,205,10]]),q.F(mix(T(o.season==='winter'?'#6f8a6c':'#5f9460'),q.snow,o.sc*.7),.4));if(o.sc<.3&&o.season!=='winter')s+=P(blob([[HX-88,201,2],[HX-80,204,2],[HX-72,199,2],[HX+74,202,2],[HX+84,200,2],[HX+92,204,2]]),T('#e36f9c'));
  // dark frame: big umbrella pines
  const dk=q.F(mix(q.fg,q.snow2,o.sc*.1),.25);s+=edge(P(`M-20,${VH}L-20,194C40,192 90,206 128,222L150,${VH}Z`,dk)+umbrella(q,o,`${u}u1`,56,214,150,92,dk,dk,true),P(`M${VW+20},${VH}V206C740,206 706,218 676,${VH}Z`,dk)+umbrella(q,o,`${u}u2`,738,216,124,66,dk,dk,true));return s;},

 village(q,o,u,sx){const T=q.T;let s='';const h0=ridge(1.2,140,22),h1=ridge(3.6,158,14);
  s+=P(ridgeD(h0),q.F(mix(q.ml[0],q.snow,o.sc*.5),1))+P(ridgeD(x=>h0(x)+6),q.F(mix(q.m[0],q.snow2,o.sc*.5),1))+P(ridgeD(h1),q.F(mix(mix(T(q.L.far),q.m[1],.35),q.snow2,o.sc*.7),.8));
  // the perched roofs behind, then the bell tower and its wrought-iron campanile
  let w='',ro='',li='';const r=RNG(9);for(let x=120+X0;x<X1-68;x+=20+r()*12){if(x>404&&x<590)continue;const h=16+r()*30+(x>300&&x<420?16:0),W=22+r()*10,y=176-h;w+=B(x,y,W,60);ro+=`M${f(x-2)},${f(y)}l${f(W/2+2)},-8 ${f(W/2+2)},8Z`;if(o.lit&&r()<.7)li+=B(x+W*.4,y+7,3.4,4.6);}
  s+=P(w,q.F(mix(T('#ecd6ae'),q.m[1],.22),.7))+P(ro,q.F(mix(T(o.sc>.3?'#f2f6fb':'#c9704e'),q.m[1],.15),.7))+(li?P(li,'#ffdc8a'):'');
  const st=T('#ead9b8'),st2=T('#c3ad88'),ir=T('#4a4f58');s+=P(B(352,92,32,110),q.F(st,.55))+P(B(o.flip?352:374,92,10,110),q.F(st2,.55))+P(B(348,88,40,5),q.F(st2,.55))+P(`M361,120v-13a7,7 0 0 1 14,0v13Z`,q.F(ir,.5))+P('M364,116a4,5 0 0 1 8,0v2h-8Z',q.F(T('#d9a94a'),.4))+`<path d="M354,88C354,72 382,72 382,88M368,88V60M361,87C361,74 375,74 375,87M364,66H372" fill="none" stroke="${q.F(ir,.5)}" stroke-width="1.6"/>`+`<circle cx="368" cy="136" r="6" fill="${q.F(T('#fbf4e2'),.5)}"/><path d="M368,136V132M368,136l3,1.6" stroke="${ir}" stroke-width="1.1"/>`+(o.sc>.3?P('M347,88.5q20,-7 42,0v2h-42Z',q.F(q.snow,.5)):'');
  // the square
  s+=P(`M${X0-20},206H-20C200,198 560,198 ${VW+20},206H${X1+20}V${VH}H${X0-20}Z`,q.F(mix(T('#d8c5a0'),q.snow,o.sc*.92),.35));let pv='';for(let i=0;i<5;i++)pv+=strip(212+i*6,.9);s+=P(pv,q.F(mix(T('#a48f72'),q.snow2,o.sc),.35),'opacity=".5"');
  s+=fill(166,708,60,(x,i)=>facade(q,o,x,[60,56,60,58,60][i%5],[118,132,108,126,114][i%5],208,['#f1dfb6','#e8b48a','#efc2ae','#f1e2bf','#e9bd86'][i%5],['#8a7fb0','#5f93a6','#6f9a7c','#7f8fbe'][i%4],17+i,.5,i%2===1));
  s+=facade(q,o,166,62,126,208,'#e9bd86','#6f9a7c',3,.5)+facade(q,o,228,58,108,208,'#efc2ae','#7f8fbe',5,.5,true)+facade(q,o,286,60,132,208,'#f1e2bf','#5f93a6',7,.5)+facade(q,o,588,58,116,208,'#e8b48a','#8a7fb0',11,.5,true)+facade(q,o,646,62,134,208,'#f1dfb6','#6f9a7c',13,.5);
  s+=shadow(o,HX,112,GY);if(!o.lean)s+=tree(q,o,392,208,34);s+=house(q,o,u,'#eadfc6')+lampPost(q,o,u,416,212,58);
  // a stone fountain
  s+=P('M306,222h54l-5,11h-44Z',q.F(T('#cbb893'),.3))+P(B(302,218,62,5),q.F(mix(T('#ead9b8'),q.snow,o.sc),.3))+P(B(329,196,8,23),q.F(T('#cbb893'),.3))+P('M325,196h16l-3,-6h-10Z',q.F(mix(T('#ead9b8'),q.snow,o.sc),.3));
  // dark frame: near walls and roofs
  const dk=q.F(q.fg,.25);const near=(d:string,w:string,c:string)=>P(d,dk)+(o.lit?P(w,'#ffd98a','opacity=".9"'):'')+(o.sc>.3?P(c,q.F(mix(q.fg,q.snow,.75),.25)):'');s+=edge(near(`M-20,${VH}V92L52,76L128,96V104H120V${VH}Z`,B(24,128,13,18)+B(72,160,13,18),'M-20,90L52,74L128,94V98L52,80L-20,97Z'),near(`M${VW+20},${VH}V98L752,90L694,108V116H702V${VH}Z`,B(728,146,12,17),'M788,96L752,88L694,106V110L752,94L788,102Z'));return s;},

 city(q,o,u){const T=q.T;let s=towers(q,o,12,128,64,34,1,mix(q.m[0],q.snow2,o.sc*.2),214)+towers(q,o,31,150,56,42,.8,mix(q.m[1],q.snow2,o.sc*.12),214);
  const blk=(x:number,w:number,t:number,wall:string,seed:number,nx:number,ny:number,k=.5)=>{let z=P(B(x,t,w,208-t),q.F(T(wall),k))+P(B(o.flip?x:x+w*.76,t,w*.24,208-t),q.F(mix(T(wall),T('#4a3a56'),.24),k));z+=P(B(x-3,t-4,w+6,5),q.F(mix(T(wall),T('#4a3a56'),.34),k));const dx=(w-10)/nx,dy=(208-t-34)/ny;z+=windows(q,o,k,x+5+dx/2-5,t+9,nx,ny,dx,dy,10,Math.min(13,dy*.6),seed);if(o.sc>.3)z+=P(`M${x-4},${t-3}q${w/2+4},-9 ${w+8},0v2h${-w-8}Z`,q.F(q.snow,k));return z;};
  s+=fill(150,720,74,(x,i)=>blk(x,74,[92,66,104,80,58][i%5],['#a9b6c6','#e6c9a0','#b9786a','#ecdfc6','#c98468'][i%5],15+i,[3,4,3][i%3],[4,6,4,5,6][i%5])+P(B(x+10,186,54,22),o.downstairs?'#ffdc8a':q.F(T('#8fb0c6'),.5))+P(`M${x+8},180h58l-3,9h-52Z`,q.F(T(['#6f9a7c','#d9a552','#cf6a55','#5f93a6'][i%4]),.45)));
  s+=blk(150,78,74,'#c98468',3,3,6)+blk(228,72,98,'#ecdfc6',5,3,4)+blk(300,76,62,'#a9b6c6',7,4,6)+blk(588,62,84,'#e6c9a0',9,2,5)+blk(650,70,58,'#b9786a',11,3,6);
  // mansard roof on the stone building, awnings on the shops
  s+=P('M226,95L234,78H294L302,95Z',q.F(T(o.sc>.3?'#e6edf5':'#7f8fa2'),.5));for(const[x,w,c]of [[158,62,'#cf6a55'],[236,56,'#5f93a6'],[308,60,'#d9a552'],[656,58,'#6f9a7c']] as [number,number,string][])s+=P(B(x+2,186,w-4,22),o.downstairs?'#ffdc8a':q.F(T('#8fb0c6'),.5))+P(`M${x},180h${w}l-3,9h${-(w-6)}Z`,q.F(T(c),.45));
  s+=P(strip(206,14),q.F(mix(T('#cfc7bb'),q.snow,o.sc*.9),.35))+P(strip(219,21),q.F(mix(T('#6f7484'),q.snow2,o.sc*.7),.3));let l='';for(let x=4+Math.ceil(X0/46)*46;x<X1;x+=46)l+=B(x,229,24,1.8);s+=P(l,q.F(T('#f2ead8'),.3),'opacity=".75"');
  // the little garden kept between the buildings
  s+=P(`M${HX-104},212C${HX-70},198 ${HX+60},198 ${HX+84},212Z`,ground(q,o,mix2(q.L.g,q.L.g2),.4))+shadow(o,HX,112,GY);if(!o.lean)s+=tree(q,o,404,209,30);s+=house(q,o,u,'street');
  s+=P(blob([[HX+66,207,8],[HX+76,208,7],[HX-68,207,7]]),q.F(mix(T('#6f9c66'),q.snow,o.sc*.7),.4))+lampPost(q,o,u,382,216,74)+lampPost(q,o,u,630,216,74);
  const dk=q.F(q.fg,.25);let wl='',wr='';if(o.lit){for(let i=0;i<30;i++)if(rnd(i,91)<(o.late||o.asleep?.12:.4))wl+=B(-8+(i%6)*21,96+Math.floor(i/6)*25+(i%6>4?30:0),7,10);for(let i=0;i<10;i++)if(rnd(i,92)<.4)wr+=B(728+(i%2)*20,112+Math.floor(i/2)*22,7,10);}
  s+=edge(block(q,o,dk,`M-20,${VH}V60H34V84H92V118H124V${VH}Z`,wl,'M-20,57H36V61H-20ZM34,81H94V85H34ZM92,115H126V119H92Z'),block(q,o,dk,`M${VW+20},${VH}V52H744V96H718V${VH}Z`,wr,'M742,49H788V53H742ZM716,93H744V97H716Z'));return s;},

 apartment(q,o,u){const T=q.T,H=q.H,k=.42,F=(c:string)=>q.F(c,k),g=`url(#${u}hg)`;let s=towers(q,o,52,124,56,36,1,mix(q.m[0],q.snow2,o.sc*.2),214)+towers(q,o,71,150,44,46,.8,mix(q.m[1],q.snow2,o.sc*.12),214);
  const ngh=(x:number,w:number,t:number,wall:string,seed:number,nx:number,ny:number)=>{const dx=(w-8)/nx,dy=(206-t-12)/ny;return P(B(x,t,w,208-t),q.F(T(wall),.55))+P(B(o.flip?x:x+w*.8,t,w*.2,208-t),q.F(mix(T(wall),T('#4a3a56'),.22),.55))+P(B(x-2,t-4,w+4,5),q.F(mix(T(wall),T('#4a3a56'),.3),.55))+windows(q,o,.55,x+4+dx/2-5,t+9,nx,ny,dx,dy,10,12,seed)+(o.sc>.3?P(`M${x-3},${t-3}q${w/2+3},-9 ${w+6},0v2h${-w-6}Z`,q.F(q.snow,.55)):'');};
  s+=fill(170,696,84,(x,i)=>ngh(x,84,[98,118,106,90][i%4],['#d08d74','#c0ccd6','#e6cfa6','#b9a0a8'][i%4],13+i,[4,3][i%2],[5,4,4,5][i%4]));
  s+=ngh(170,88,112,'#d9b48e',3,3,4)+ngh(258,92,92,'#c0ccd6',5,4,5)+ngh(616,80,104,'#d08d74',7,3,4);
  s+=P(strip(206,14),q.F(mix(T('#cfc7bb'),q.snow,o.sc*.9),.35))+P(strip(219,21),q.F(mix(T('#6f7484'),q.snow2,o.sc*.7),.3));let l='';for(let x=4+Math.ceil(X0/46)*46;x<X1;x+=46)l+=B(x,229,24,1.8);s+=P(l,q.F(T('#f2ead8'),.3),'opacity=".75"');
  // the building of Hestia: her roof, her dormer, her shutters, on four floors
  const x=412,w=176,t=88,m=o.flip?` transform="translate(${2*HX} 0) scale(-1 1)"`:'';
  s+=shadow(o,HX,w,GY)+(o.downstairs?`<ellipse cx="${HX}" cy="210" rx="110" ry="10" fill="${g}"/>`:'');
  s+=P(B(548,38,16,30),F(H.chim))+P(B(545,34,22,5),F(H.roof2))+P(B(x,t,w,208-t),F(H.wall))+P(`M${x+w-44},${t}h44V208h-30Z`,F(H.wall2),m.trim())+P(B(x,t,w,6),'#1a0c18','fill-opacity=".16"')+P(`M${x-14},${t+2}L${x+14},48H${x+w-14}L${x+w+14},${t+2}Z`,F(H.roof))+P(`M${x+w-48},48h34L${x+w+14},${t+2}h-76Z`,F(H.roof2),m.trim())+`<path fill="none" stroke="#1a0c18" stroke-opacity=".16" stroke-width="1.4" d="M${x+7},58H${x+w-7}M${x},68H${x+w}M${x-7},79H${x+w+7}"/>`;
  if(o.sc>.3)s+=P(`M${x-15},${t+3}L${x+13},46.5H${x+w-13}L${x+w+15},${t+3}q-11,5 -22,0t-22,0t-22,0t-22,0t-22,0t-22,0t-22,0t-22,0t-30,0Z`,F(q.snow))+P('M544,34q12,-6 24,0v2h-24Z',F(q.snow));
  for(const dx of[462,522]){const on=o.lit&&dx===462;s+=P(`M${dx-11},82V65L${dx},56L${dx+11},65V82Z`,F(H.wall))+P(`M${dx-16},67L${dx},53L${dx+16},67L${dx+13},70L${dx},59L${dx-13},70Z`,F(o.sc>.3?q.snow:H.roof2))+(on?`<circle cx="${dx}" cy="72" r="15" fill="${g}"/>`:'')+P(B(dx-5,66,10,12),on?'#ffdf8c':F(H.pane));}
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){const X=x+14+i*41,Y=100+j*31;if(j===2&&(i===1||i===2))continue;const mine=j===1&&(i===1||i===2),on=mine?o.downstairs:share(o,j*4+i,71);
   s+=P(B(X-5,Y,5,19)+B(X+21,Y,5,19),F(H.shut))+P(B(X,Y,21,19),F(H.frame))+(on&&mine?`<circle cx="${X+10.5}" cy="${Y+10}" r="22" fill="${g}"/>`:'')+P(B(X+2,Y+2,17,15),on?'#ffdf8c':F(H.pane))+`<path d="M${X+10.5},${Y+2}V${Y+17}M${X+2},${Y+9.5}H${X+19}" stroke="${on?'#c98a48':F(H.frame)}" stroke-width="1.2"/>`+(o.sc>.3&&!mine?P(B(X-1,Y+18,23,2),F(q.snow)):'');}
  // our balcony, with its plants
  {const X=x+50,Y=150;s+=P(B(X-4,Y,78,3),F(mix(H.step,q.snow,o.sc)));let b='';for(let i=0;i<=12;i++)b+=B(X-3+i*6.2,Y-10,1.1,10);s+=P(b+B(X-4,Y-11,78,1.6),F(H.shut))+P(blob([[X+2,Y-13,5],[X+10,Y-14,4],[X+60,Y-14,4.6],[X+68,Y-13,5],[X+35,Y-13,4]]),F(mix(T('#6f9c66'),q.snow,o.sc*.6)));if(o.season!=='winter'&&o.sc<.3)s+=P(blob([[X+1,Y-16,1.7],[X+9,Y-17,1.7],[X+35,Y-16,1.7],[X+61,Y-17,1.7],[X+69,Y-15,1.7]]),T('#ee7f86'));}
  s+=P(`M${HX-10},208v-25a10,10 0 0 1 20,0v25Z`,F(H.door))+P(B(HX-15,206,30,3),F(H.step))+`<circle cx="${HX+6}" cy="193" r="1.3" fill="${H.edge}"/>`+(o.lamp?`<circle cx="${HX+18}" cy="180" r="11" fill="${g}"/><circle cx="${HX+18}" cy="180" r="2.2" fill="#fff2c8"/>`:'');
  if(!o.lean)s+=tree(q,o,384,210,36);s+=lampPost(q,o,u,604,216,70);
  const dk=q.F(q.fg,.25);let wl='',wr='';if(o.lit)for(let i=0;i<36;i++)if(rnd(i,93)<(o.late||o.asleep?.1:.4)){const a=i%7,y=(a>2&&a<5?124:92)+Math.floor(i/7)*24;if(a<5)wl+=B(-6+a*26,y,8,11);else wr+=B(740+(a-5)*18,y,8,11);}
  s+=edge(block(q,o,dk,`M-20,${VH}V74H60V112H132V${VH}Z`,wl,'M-20,71H62V75H-20ZM60,109H134V113H60Z'),block(q,o,dk,`M${VW+20},${VH}V72H730V${VH}Z`,wr,'M728,69H788V73H728Z'));return s;}
};
const mix2=(a:string,b:string)=>mix(a,b,.45);
/** A near building of the frame: its dark shape, its lit windows, the snow on its roofs. */
const block=(q:Palette,o:Sky,dk:string,d:string,lit:string,snow:string)=>P(d,dk)+(lit?P(lit,'#ffd98a','opacity=".85"'):'')+(o.sc>.3?P(snow,q.F(mix(q.fg,q.snow,.75),.25)):'');
/** An umbrella pine; id: its own clip. */
export function umbrella(q:Palette,o:Sky,id:string,x:number,b:number,h:number,w:number,c:string,tr:string,big=false){const l=o.lean*h*.8,X=x+l,y=b-h;const cr=[[X-w*.62,y+h*.2,w*.34],[X-w*.2,y+h*.1,w*.44],[X+w*.26,y+h*.09,w*.42],[X+w*.66,y+h*.2,w*.32]];
 // flattened crown: round tops over a straight base
 let s=`<path d="M${x-h*.035},${b}C${x-2},${b-h*.4} ${f(X-3)},${b-h*.6} ${f(X-w*.3)},${f(y+h*.24)}M${x},${b}C${x+3},${b-h*.4} ${f(X+3)},${b-h*.6} ${f(X+w*.34)},${f(y+h*.22)}M${x},${b}L${f(X)},${f(y+h*.2)}" fill="none" stroke="${tr}" stroke-width="${f(h*.05)}"/>`;
 s+=`<clipPath id="${id}"><path d="${B(X-w*1.2,y-h*.4,w*2.4,h*.66)}"/></clipPath><g clip-path="url(#${id})">${P(blob(cr),c)}${o.sc>.3?P(blob(cr.map(([a,e,r])=>[a,e-r*.5,r*.56])),q.F(big?mix(q.fg,q.snow,.65):q.snow,.3)):''}</g>`;return s;}
