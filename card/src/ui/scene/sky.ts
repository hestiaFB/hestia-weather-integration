/** The sky: the still picture, the clouds and the storm over it, then everything that falls, flies or blows. */
import { blend, clamp, f, grain, HX, mix, P, rnd, RNG, VH, VW, X0, X1 } from './draw';
import { TONES, type Palette, type SceneProps, type Sky } from './light';
import { PLACES, tree, umbrella } from './places';

/** The still picture: the sky, its stars, sun and moon, then the place. With clouds it comes in two: they pass between the sky and the land.
 *  arc: where the sun and the moon rise, set and culminate. */
export function picture(p:SceneProps,o:Sky,q:Palette,u:string,arc:number[]):{sky:string;land:string} {const bare=p.skyOnly,base=bare?238:150;const at=(t:number)=>{const s=Math.sin(Math.PI*clamp(t));return[arc[0]+(arc[1]-arc[0])*clamp(t),base-s*(base-arc[2])];};
 const [sx,sy]=o.up?at(o.p):at(o.m);o.flip=(o.up||o.moonUp)?sx>HX+10:false;
 let defs=`<linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1">${q.sky.map((c,i)=>`<stop offset="${f(i/5*(bare?1.02:.86)*100)/100}" stop-color="${q.F(c,.35+.12*i)}"/>`).join('')}</linearGradient><radialGradient id="${u}hg"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient><pattern id="${u}gr" width="160" height="160" patternUnits="userSpaceOnUse"><image href="${grain()}" width="160" height="160"/></pattern>`;
 let s=`<rect x="${X0}" width="${X1-X0}" height="${VH}" fill="url(#${u}s)"/>`;const r=RNG(23);
 if(!o.up&&o.open&&!o.fog){const op=(1-o.dusk*.75)*(1-o.cover*.6);let a='';for(let i=0;i<64*(X1-X0)/VW;i++){const x=X0+r()*(X1-X0),y=r()*(bare?228:132);if(o.showMoon&&Math.hypot(x-sx,y-sy)<44)continue;a+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.5+r()*.9)}" opacity="${f((.35+r()*.65)*op)}"/>`;}s+=`<g fill="#fff6dc">${a}</g>`;}
 const halo=(R:number,k:number,c:string)=>[[96,.06],[56,.08],[22,.12]].map(([a,b])=>`<circle cx="${f(sx)}" cy="${f(sy)}" r="${R+a}" fill="${c}" opacity="${f(b*k*100)/100}"/>`).join('');
 const glow=(R:number,c:string,k:number)=>{defs+=`<radialGradient id="${u}g" cx="${f(sx)}" cy="${f(sy)}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c}" stop-opacity="${k}"/><stop offset=".35" stop-color="${c}" stop-opacity="${f(k*.4*100)/100}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;return`<circle cx="${f(sx)}" cy="${f(sy)}" r="${R}" fill="url(#${u}g)"/>`;};
 if(o.showSun){const low=1-clamp(o.alt/.5),R=Math.round((p.season==='summer'?28:25)+24*low*low),k=o.pale?.45:1,c=blend(TONES.day.orb,o.evening?TONES.sunset.orb:['#fff6d2','#ffc98e'],clamp(low*1.1));defs+=`<linearGradient id="${u}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`;
  s+=glow(170+90*low,q.glowc,.42*k)+halo(R,k*(1-o.cover*.5),q.ring)+`<circle cx="${f(sx)}" cy="${f(sy)}" r="${R}" fill="url(#${u}o)" opacity="${o.pale?.6:1}"/>`;}
 if(o.showMoon&&!(o.showSun&&Math.abs(at(o.m)[0]-sx)<46)){const day=o.up&&o.dusk<.6,[mx,my]=at(o.m),R=day?20:30,F=o.moon,wax=F<.5,g=wax?F:1-F,k=day?.35:.35+.65*o.moonLit;const ph=`M0,-1A1,1 0 0 ${wax?1:0} 0,1A${Math.abs(Math.cos(2*Math.PI*F)).toFixed(3)},1 0 0 ${(g<.25)===wax?0:1} 0,-1Z`;
  if(!day&&!o.showSun)s+=glow(170,q.glowc,f(.4*k*100)/100)+halo(R,k*.6,q.ring);defs+=`<clipPath id="${u}mc"><path d="${ph}"/></clipPath>`;
  s+=`<g transform="translate(${f(mx)},${f(my)}) scale(${R})"${day?' opacity=".6"':''}>${day?'':`<circle r="1" fill="${mix(q.sky[1],'#ffffff',.1)}"/>`}<g clip-path="url(#${u}mc)"><circle r="1" fill="#fbf6e2"/><g fill="#d8d0b4" opacity=".55"><circle cx="-.33" cy="-.26" r=".2"/><circle cx=".4" cy=".22" r=".29"/><circle cx="-.2" cy=".55" r=".14"/><circle cx=".25" cy="-.5" r=".12"/></g></g></g>`;}
 if(o.d==='mist'){let v='';for(const[x,y,w]of[[180,40,260],[360,62,220],[90,74,190],[470,30,210],[-150,52,230],[-330,34,250],[-420,70,200]].filter(([x])=>x>X0-60))v+=`M${x},${y}q${w/2},-9 ${w},0q${-w/2},7 ${-w},0Z`;s+=P(v,'#ffffff',`opacity="${o.up?.42:.14}"`);}
 if(o.dusk>.3&&o.open&&!o.fog&&o.evening&&o.up){let b='';for(let i=0;i<4;i++)b+=`<rect x="${f(sx-70+rnd(i,55)*80)}" y="${f(sy-6+i*7)}" width="${f(30+rnd(i,56)*80)}" height="2.6" rx="1.3" opacity="${f(.3+rnd(i,57)*.3)}"/>`;s+=`<g fill="#ffe0b0">${b}</g>`;}
 const dim=o.dark>.6&&o.up?(o.dark-.6)*.4:0,split=o.clouded&&!bare;let sky='';
 if(split){sky=s+(dim?`<rect x="${X0}" width="${X1-X0}" height="${VH}" fill="#2a2c44" opacity="${f(dim*100)/100}"/>`:'');s='';}
 if(!bare)s+=(PLACES[p.place]||PLACES.countryside)(q,o,u,sx);
 if(!bare&&o.rain&&!o.freezing&&!o.drizzle&&o.sc<.3)s+=`<g fill="${mix(q.sky[4],'#ffffff',.25)}" opacity=".4"><ellipse cx="${HX-122}" cy="230" rx="26" ry="2.6"/><ellipse cx="${HX+96}" cy="226" rx="20" ry="2"/><ellipse cx="${HX-34}" cy="235" rx="14" ry="1.6"/></g>`;
 if(o.freezing&&!bare)s+=`<rect x="${X0}" y="208" width="${X1-X0}" height="32" fill="#dcecff" opacity="${o.up?.28:.12}"/>`;
 if(o.fog&&o.d!=='patches')s+=`<rect x="${X0}" width="${X1-X0}" height="${VH}" fill="${q.fogc}" opacity="${({mist:.05,dense:.42,'freezing-fog':.24} as Record<string,number>)[o.d]??.18}"/>`;
 if(dim&&split)s=s.replace(/#[0-9a-f]{6}\b/g,c=>mix(c,'#2a2c44',dim));else if(dim)s+=`<rect x="${X0}" width="${X1-X0}" height="${VH}" fill="#2a2c44" opacity="${f((o.dark-.6)*.4*100)/100}"/>`;
 s+=`<rect x="${X0}" width="${X1-X0}" height="${VH}" fill="url(#${u}gr)"/>`;
 const pic=(d:string,c:string)=>`<svg class="pic" viewBox="${X0} 0 ${X1-X0} ${VH}" preserveAspectRatio="none" aria-hidden="true">${d}${c}</svg>`;defs=`<defs>${defs}</defs>`;
 return split?{sky:pic(defs,sky),land:pic('',s)}:{sky:pic(defs,s),land:''};}
const CLOUD_REAR0='M40 112C20 112 6 99 6 80C6 63 18 51 34 48C35 26 51 9 72 9C92 9 107 22 110 40C116 37 122 35 129 35C153 35 173 52 173 76C173 96 158 110 140 111C132 118 114 120 104 114C94 120 73 120 64 114C56 119 45 118 40 112Z';
const CLOUD_NEAR0='M38 114C25 114 17 105 17 93C17 81 26 73 37 72C39 58 50 49 63 49C77 49 88 59 89 72C105 69 121 79 121 93C121 105 112 113 98 114C90 120 76 121 68 116C60 121 45 120 38 114Z';
// three clouds: a towering cumulus, a long flat bank, a round puff
const CLOUDS=[[CLOUD_REAR0,CLOUD_NEAR0],
  ['M30 110C14 110 4 100 4 88C4 76 13 67 25 66C27 50 41 38 58 38C68 38 77 42 83 49C90 36 104 28 120 28C142 28 160 44 162 64C171 67 177 76 177 87C177 100 167 110 153 110C144 116 128 117 118 112C106 118 88 118 78 112C66 118 42 117 30 110Z',
   'M44 114C32 114 24 106 24 96C24 86 32 79 42 78C45 67 55 60 67 60C78 60 87 66 91 75C95 72 100 71 105 71C119 71 130 81 131 94C139 96 144 102 144 109C138 116 126 117 118 113C108 118 92 118 84 113C74 118 54 118 44 114Z'],
  ['M46 112C26 112 12 99 12 82C12 68 21 57 34 53C33 30 50 12 74 12C91 12 105 21 112 35C117 33 122 32 128 32C150 32 168 49 168 71C168 94 151 110 130 111C120 118 102 118 92 112C80 118 58 118 46 112Z',
   'M56 116C42 116 32 106 32 94C32 83 40 74 51 72C54 60 65 52 78 52C92 52 103 61 106 74C118 74 128 83 128 95C128 107 118 116 105 116C96 120 84 120 78 116C70 120 62 119 56 116Z']];
const BOLTS=['M58 0 43 40 61 52 35 88 49 97 24 144 37 151 12 217M43 40 23 56 34 67 17 91M35 88 72 107 64 121 88 147',
  'M42 0 62 35 48 52 81 87 67 102 92 153 80 171 104 216M62 35 85 40 81 58 105 80M81 87 58 104 66 118 44 140',
  'M70 0 52 30 66 44 40 78 58 86 30 130 44 136 26 190 34 196 22 218M52 30 34 42 40 56M40 78 18 96 26 108 10 124'];
/** Three strikes of one 12 s sequence: animation, place along the sky, shape, height in %. Never more than two flashes in a second (photosensitivity limit: three). */
const STRIKES:[string,number,number,number][]=[['sA',.12,0,58],['sB',.93,1,52],['sC',.3,2,66]];
/** The clouds of each sky: place, top (cqh), width (for a scene 280 px high), opacity, shape. */
const SETS={few:[[.64,6,124,.95,1],[.92,17,82,.7,2]],partly:[[.16,3,172,.95,0],[.46,18,108,.78,1],[.7,6,150,1,2],[.97,21,92,.72,0]],
 cloudy:[[0,0,204,1,1],[.25,14,138,.84,2],[.5,2,190,1,0],[.73,16,126,.84,1],[.96,3,180,1,2]],
 closed:[[-.06,-13,272,1,2],[.2,-6,238,1,0],[.46,-15,292,1,1],[.72,-7,246,1,2],[1,-12,268,1,0],[.1,12,172,.92,1],[.58,14,182,.92,0],[.9,13,162,.92,2]]};
// ── the clouds and the storm: they pass between the sky and the land ──
/** Their two greys: the mass behind, the lump in front. */
export function cloudInk(o:Sky){const s=o.closed&&o.storm?.6:o.closed?.7:o.grey?.86:1,b=o.up?s:.33+(o.open&&o.moonUp?.1*o.moonLit:0),L=b+(.66*Math.max(s,.85)-b)*o.dusk,w=o.open?o.dusk:0;
 const m=(o.closed&&o.storm)||o.heavy||o.hail?['#4b4e52','#787b7f']:o.d==='overcast'?['#7b858f','#a7b0b8']:o.grey?['#8493a3','#bcc7d1']:['#dce4ea','#ffffff'];
 return m.map(c=>mix(mix(c,'#182038',(1-L)*.63),'#ff9664',w*.1));}
/** Three stars that twinkle, behind the clouds. */
export function twinkling(o:Sky){let s='';
 if(!o.up&&o.open&&!o.fog&&o.dusk<.7)for(const[x,y,z,i]of[[318,18,6,0],[596,64,7,1],[452,20,5,2]])s+=`<svg class="tw" style="left:${x}px;top:${y}px;animation-delay:${-i*1.3}s" width="${z*2}" height="${z*2}" viewBox="-1 -1 2 2"><path d="M0,-1Q0,0 1,0Q0,0 0,1Q0,0 -1,0Q0,0 0,-1Z" fill="#fff6dc"/></svg>`;
 return s;}
export function clouding(o:Sky,u:string,low:boolean){if(!o.clouded)return'';let s='';const X=(x:number)=>`calc(var(--z0) + (100% - var(--z0)) * ${x})`;
 if(o.d==='veil')return[0,1,2].map(i=>`<i class="cirrus" style="left:${X([.05,.3,.18][i])};top:${[10,24,37][i]}%;width:${[62,50,44][i]}%;animation-delay:${-i*9}s"></i>`).join('');
 if(o.closed)s+=`<i class="ceiling${o.storm?' dark':''}"></i>`;
 SETS[o.closed?'closed':o.d==='few'?'few':o.grey?'cloudy':'partly'].filter((_,i,a)=>!low||i<a.length/2).forEach(([x,top,w,op,k],i)=>{const W=`min(${w}px,${(w/2.8).toFixed(1)}cqh)`,[a,b]=CLOUDS[k];
  s+=`<svg class="cloud" style="left:${X(x)};top:${top}cqh;width:${W};margin-left:calc(${W} / -2);opacity:${op};animation-duration:${o.windy?6+i%4*1.5:o.storm?12+(i*5)%9:22+(i*7)%19}s;animation-delay:${-i*4.3}s" viewBox="0 0 180 124" aria-hidden="true"><defs><linearGradient id="${u}n${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#16202c" stop-opacity="0"/><stop offset="1" stop-color="#16202c" stop-opacity=".26"/></linearGradient></defs><g${rnd(i,31)<.5?' transform="translate(180 0) scale(-1 1)"':''}><path fill="var(--cl1)" d="${a}"/><path fill="url(#${u}n${i})" d="${a}"/><path fill="var(--cl2)" d="${b}"/><path fill="url(#${u}n${i})" d="${b}"/></g></svg>`;});
 if(o.storm)s+='<i class="sky-lit"></i>';
 if(o.bolts)s+=STRIKES.slice(0,low?1:3).map(([k,x,b,h])=>`<svg class="bolt" style="left:${X(x)};height:${h}%;animation-name:${k}" viewBox="0 0 120 220" preserveAspectRatio="none" aria-hidden="true"><path class="aura" d="${BOLTS[b]}"/><path class="halo" d="${BOLTS[b]}"/><path class="core" d="${BOLTS[b]}"/></svg>`).join('')+'<i class="hit"></i>';
 if(o.storm&&o.closed&&!low)s+=[0,1].map(i=>`<svg class="scud" style="top:${[16,27][i]}cqh;width:min(${[128,96][i]}px,${[46,34][i]}cqh);animation-duration:${[40,56][i]}s;animation-delay:${[-14,-36][i]}s" viewBox="0 0 180 124" aria-hidden="true"><g${i?' transform="translate(180 0) scale(-1 1)"':''}><path fill="var(--cl1)" d="${CLOUDS[1][0]}"/><path fill="var(--cl1)" fill-opacity=".7" d="${CLOUDS[1][1]}"/></g></svg>`).join('');
 return s;}
/** What moves in front: birds, bending trees, smoke, rain, snow, hail, fog, wind. Each is a small element animated by transform and opacity only. */
export function moving(p:SceneProps,o:Sky,q:Palette,u:string,low:boolean){let s='';const slant=o.windy?(o.gale?32:24):o.breeze?16:o.heavy?14:9,wide=(X1-X0)/VW,some=(n:number)=>Math.ceil(n*(low?.55:1)*Math.min(wide,1.6)),drop=q.F(mix(q.T('#ffffff'),'#ffffff',.35),.2);
 if(o.up&&o.open&&!o.windy&&!o.breeze&&!o.fog&&!o.rain&&!o.snow&&p.season!=='winter'&&o.dusk<.8){
  // a flock in a loose V crosses the sky. A bird is a strip of nine wing poses that slides behind a small window: a few beats, then a glide
  const ink=mix(q.fg,q.sky[2],.2);let d='';for(let k=0;k<9;k++){const a=k*Math.PI/4,t=-.5-3.3*Math.cos(a),c=-1-2.9*Math.cos(a-.7),w=5.7-Math.abs(t)*.3,x=7+k*14,b=6.6+.5*Math.cos(a);d+=`M${f(x-w)},${f(b+t)}Q${f(x-2.3)},${f(b+c)} ${x},${f(b)}Q${f(x+2.3)},${f(b+c)} ${f(x+w)},${f(b+t)}`;}
  s+=`<div class="flock" style="left:${f((X0+X1)/2-54)}px;--fly:${f(66+(X1-X0)/2)}px;animation-duration:${f(58*wide)}s"><div>${[[88,20,1.42],[69,10,1.3],[65,31,1.3],[47,3,1.14],[40,40,1.2]].map(([x,y,z],i)=>`<i class="bird" style="left:${x}px;top:${y}px;width:${f(14*z)}px;height:${f(12*z)}px"><svg style="animation-duration:${(3.6+i*.43).toFixed(2)}s;animation-delay:${(-i*.97).toFixed(2)}s" width="${f(14*z)*9}" height="${f(12*z)}" viewBox="0 0 126 12" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${ink}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg></i>`).join('')}</div></div>`;}
 // the tree by the house bends with the wind (still when calm: it is then in the picture)
 const bare=p.skyOnly;
 if(o.lean&&!bare){const [tx,tb,ts]=({countryside:[HX+102,207,38],village:[392,208,34],city:[404,209,30],apartment:[384,210,36]} as Record<string,number[]>)[p.place]||[];if(ts){const W=Math.ceil(ts*2.4),H=Math.ceil(ts*2.5);s+=`<svg class="sway" style="left:${f(tx-W/2)}px;top:${tb-H}px;--a:${o.windy?(o.gale?9:6):2}deg;--b:${o.windy?(o.gale?16:11):4}deg;animation-duration:${o.windy?.9:2.2}s" width="${W}" height="${H}" viewBox="${f(tx-W/2)} ${tb-H} ${W} ${H}">${tree(q,o,tx,tb,ts)}</svg>`;}
  if(p.place==='seaside')s+=`<svg style="left:${HX+50}px;top:88px" width="170" height="120" viewBox="${HX+50} 88 170 120">${umbrella(q,o,`${u}u3`,HX+112,204,104,40,q.F(mix(q.fg,q.T('#3f7358'),.4),.45),q.F(q.T('#6b4c3c'),.45))}</svg>`;}
 if(p.smoke&&!bare){const [x,y]=p.place==='apartment'?[556,32]:[529,76];const mv=o.windy?[70,-14,2.6]:o.breeze?[44,-30,3.8]:[14,-52,6];for(let i=0;i<2;i++)s+=`<i class="smk" style="left:${x-7}px;top:${y-7}px;--x:${mv[0]}px;--y:${mv[1]}px;background:${q.H.smoke};animation-duration:${mv[2]}s;animation-delay:${-i*mv[2]/2}s"></i>`;}
 if(p.place==='seaside'&&!bare){const y=163;s+=`<svg class="sail" style="left:330px;top:${y-22}px;${o.windy?'animation-duration:50s':''}" width="26" height="26" viewBox="0 0 26 26">${P('M12,2V19H2Z',q.F(q.T('#ffffff'),.6))}${P('M14,5V19H22Z',q.F(q.T('#f0b27a'),.6))}${P('M2,20.5H24L20.5,25H6Z',q.F(q.T('#6a4a52'),.6))}</svg>`;}
 // rain, snow, hail
 let fall='';const L=o.heavy?22:o.drizzle?7:o.freezing?12:15,nr=!o.rain?0:o.heavy?46:o.storm?38:o.drizzle?22:o.d==='showers-light'?14:o.hail?12:o.snow?16:32;
 for(let i=0;i<some(nr);i++){const R=(k:number)=>rnd(i,k+100),dur=(o.heavy?.5:o.drizzle?1.3:.72)*(.85+R(4)*.4),dx=-Math.tan(slant*Math.PI/180)*280;fall+=`<i class="d" style="left:${f(X0+R(1)*(X1-X0-dx)-4)}px;height:${f(L*(.65+R(5)*.6))}px;width:${o.heavy?1.7:o.drizzle?1:1.35}px;background:${drop};opacity:${f(.4+R(8)*.5)};--x:${f(dx)}px;--r:${slant}deg;animation-duration:${dur.toFixed(2)}s;animation-delay:${(-R(7)*dur).toFixed(2)}s"></i>`;}
 const ns=!o.snow?0:o.d==='heavy-snow'?64:o.d==='flurries'?14:o.rain?20:40;
 for(let i=0;i<some(ns);i++){const R=(k:number)=>rnd(i,k+200),z=R(3)<.5?2.2:R(3)<.85?3.4:5,dur=(z<3?11:z<4?8.5:6.5)*(.85+R(4)*.3)*(o.windy?.45:o.d==='heavy-snow'?.65:1),dx=o.windy?-240:o.breeze?-110:-24;fall+=`<i class="s" style="left:${f(X0+R(1)*(X1-X0-dx)-4)}px;width:${z}px;height:${z}px;background:${o.up?'#ffffff':'#d5daf2'};opacity:${f(.6+R(8)*.35)};--x:${dx}px;--w:${f(4+R(9)*8)}px;animation-duration:${dur.toFixed(1)}s;animation-delay:${(-R(7)*dur).toFixed(1)}s"></i>`;}
 if(o.hail)for(let i=0;i<some(22);i++){const R=(k:number)=>rnd(i,k+300),dur=1.5+R(4)*.7,z=2.6+R(5)*1.8;fall+=`<i class="h" style="left:${f(X0+R(1)*(X1-X0))}px;width:${f(z)}px;height:${f(z)}px;--g:${f((bare?262:222)+R(2)*14)}px;--k:${f((R(6)-.5)*22)}px;animation-duration:${dur.toFixed(2)}s;animation-delay:${(-R(7)*dur).toFixed(2)}s"></i>`;}
 if(o.rain&&!o.drizzle&&!o.freezing&&!bare)for(let i=0;i<some(5);i++)fall+=`<i class="sp" style="left:${f(X0+40+rnd(i,61)*(X1-X0-78))}px;top:${f(222+rnd(i,62)*13)}px;animation-duration:${(1+rnd(i,63)*.7).toFixed(2)}s;animation-delay:${(-rnd(i,64)*1.6).toFixed(2)}s"></i>`;
 s+=o.showers?`<div class="burst">${fall}</div>`:fall;
 // the big strike lights the whole landscape for an instant
 if(o.bolts&&!bare&&!low)s+=`<i class="bright" style="left:${X0}px;width:${X1-X0}px"></i>`;
 if(o.fog){const L=o.d==='patches'?[[-80,140,400,72],[270,160,360,66],[500,128,340,70]]:o.d==='mist'?[[-60,112,460,34],[260,138,480,34],[40,166,440,34]]:[[-160,56,640,90],[240,84,680,96],[-120,128,680,100],[220,160,700,96]];
  if(X0<-60)L.push(...L.slice(0,2).map(([x,y,w,h])=>[x+X0,y+10,w,h]));if(X1>VW+60)L.push([X1-L[1][2]*.7,...L[1].slice(1)]);
  L.forEach(([x,y,w,h],i)=>s+=`<i class="fog" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--c:${q.fogc};opacity:${o.d==='mist'?.6:o.d==='dense'?.8:.66};animation-duration:${26+i*7}s;animation-delay:${-i*8}s"></i>`);}
 if(o.windy||o.breeze){const n=some(o.breeze?3:o.gale?6:5),T=['M2,12C40,2 70,20 110,10S170,6 198,12','M2,14C50,20 90,2 140,10C168,14 176,2 168,1C161,0 158,8 166,10','M2,10C60,16 120,4 198,10'];for(let i=0;i<n;i++)s+=`<svg class="gu" style="left:${f(X0+120+(i*137)%420*(X1-X0-348)/420)}px;top:${34+(i*47)%140}px;--o:${o.breeze?.45:.7};animation-duration:${(o.breeze?4.4:o.gale?1.7:2.6)+i%3*.4}s;animation-delay:${-i*1.1}s" width="200" height="24" viewBox="0 0 200 24"><path d="${T[i%3]}" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>`;}
 if(o.windy&&!o.snow&&!o.fog){const c=({spring:['#fbd3e2','#f7bcd2'],summer:['#fff7e0','#f3ecd0'],autumn:['#e9a648','#cf7338'],winter:['#8a7560','#a08a72']} as Record<string,string[]>)[p.season]||['#e9a648','#cf7338'];for(let i=0;i<some(o.gale?7:5);i++)s+=`<i class="lf" style="left:${X1+22}px;--go:${X0-X1-62}px;top:${f(60+rnd(i,91)*140)}px;width:${p.season==='autumn'?8:5}px;height:${p.season==='autumn'?6:4}px;background:${q.T(c[i%2])};animation-duration:${(((o.gale?2.2:3.4)+rnd(i,92)*2)*wide).toFixed(1)}s;animation-delay:${(-rnd(i,93)*5).toFixed(1)}s"></i>`;}
 if(!bare&&!o.up&&o.dusk<.7&&o.open&&!o.fog&&!o.lean&&!o.rain&&!o.snow&&o.sc<.3&&(p.season==='summer'||p.season==='spring'))for(let i=0;i<(p.season==='summer'?5:3);i++)s+=`<i class="fy" style="left:${[330,585,420,640,250][i]}px;top:${[206,214,222,196,216][i]}px;animation-duration:${8+i*1.7}s;animation-delay:${-i*2.3}s"></i>`;
 if(!bare&&(o.freezing||o.d==='freezing-fog'))for(let i=0;i<4;i++)s+=`<svg class="tw" style="left:${[290,410,590,660][i]}px;top:${[216,222,214,224][i]}px;animation-delay:${-i*.8}s" width="9" height="9" viewBox="-1 -1 2 2"><path d="M0,-1Q0,0 1,0Q0,0 0,1Q0,0 -1,0Q0,0 0,-1Z" fill="#ffffff"/></svg>`;
 return s;}
