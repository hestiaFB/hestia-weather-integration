/** The light of the scene: what the weather, the hour, the season and the moon make of every colour. Colours are computed, never filtered. */
import { blend, clamp, desat, mix, mul, recolour, resample } from './draw';

/** What the card tells the scene. */
export interface SceneProps { condition:string; detail:string; season:string; place:string; lights:string; wind:number; gust:number; hour:number; sunrise:number; sunset:number;
  moonPhase:number; moonrise:number; moonset:number; smoke:boolean; snowCover:boolean; skyOnly:boolean }
/** The weather, read once.
 *  c, d: condition and nuance · up: daylight · p, m: how far the sun and the moon are on their course (0 → 1) · dusk: 1 at sunrise and sunset · alt: the sun's height
 *  cover: how much the grey sky replaces the clear one · dark: how heavy it is · closed: no gap in the clouds · open: the sun and the moon can show
 *  lit, downstairs, lamp: the home's windows and its porch, which may follow the home's own lights · town, shops, street: the neighbours, who only follow the hour ·
 *  lean: how much the trees bend · sc: snow on the ground · fogK: how much the distance fades · moon, moonLit: phase and lit share · flip: the light comes from the right. */
export interface Sky { c:string; d:string; season:string; up:boolean; p:number; m:number; dusk:number; evening:boolean; alt:number; moonUp:boolean; moon:number; moonLit:number; flip:boolean;
  freezing:boolean; stormHail:boolean; distant:boolean; drizzle:boolean; showers:boolean; hail:boolean; heavy:boolean; rain:boolean; snow:boolean; storm:boolean; bolts:boolean; fog:boolean;
  cover:number; dark:number; closed:boolean; open:boolean; clouded:boolean; grey:boolean; windy:boolean; breeze:boolean; gale:boolean; lean:number; sc:number; fogK:number;
  lit:boolean; downstairs:boolean; lamp:boolean; town:boolean; shops:boolean; street:boolean; late:boolean; showSun:boolean; showMoon:boolean; pale:boolean }
type House=Record<'wall'|'wall2'|'roof'|'roof2'|'chim'|'door'|'shut'|'frame'|'pane'|'step'|'path'|'edge'|'smoke',string>;
/** Sky from top to horizon, three ranges of mountains (shade, light), foreground, knoll, sun, glow, clouds, ring, and the house. */
interface Tones { sky:string[]; m:string[]; ml:string[]; fg:string; knoll:string; orb:string[]; glowc:string; cl:string[]; ring:string; H:House }
interface Land { g:string; g2:string; far:string; leaf:string|null; leaf2:string|null; row:string; row2:string }
/** T: a daylight colour in this light · F: a colour faded by the fog, k for its distance. */
export interface Palette extends Tones { T:(c:string)=>string; F:(c:string,k:number)=>string; fogc:string; snow:string; snow2:string; L:Land }

export const TONES:Record<'day'|'sunset'|'night'|'rain',Tones>={
  day:{sky:['#678fbd','#81aed3','#b6d6e1','#f1f3da','#fff3cf'],m:['#aab7d0','#92a0bf','#7c89a8'],ml:['#d9dee5','#b8c2d7','#9ca7c2'],fg:'#38474c',knoll:'#667e74',orb:['#ffffef','#ffedad'],glowc:'#fff4c5',cl:['#fffae6','#e9ecea'],ring:'#fffff6',H:{wall:'#fef3de',wall2:'#e7d9be',roof:'#e1987a',roof2:'#bd7d69',chim:'#d5967c',door:'#7498a5',shut:'#7fa7b5',frame:'#fffcec',pane:'#adcada',step:'#dfd2b9',path:'#7d9885',edge:'#fffff6',smoke:'#fffff6'}},
  sunset:{sky:['#62536f','#855f86','#b86c88','#e38277','#f8ad76','#ffd98e'],m:['#c47685','#996687','#78597a'],ml:['#ea957b','#bd788e','#91668d'],fg:'#362b3c',knoll:'#6d5469',orb:['#fff4ac','#f7914e'],glowc:'#f99b6b',cl:['#845f86','#fec88f'],ring:'#ffdba5',H:{wall:'#ffd1a6',wall2:'#c88e97',roof:'#d07272',roof2:'#9b5d72',chim:'#ba6c70',door:'#795f80',shut:'#86658c',frame:'#ffeac4',pane:'#b98aa0',step:'#a77783',path:'#90667d',edge:'#ffebbf',smoke:'#fec5a3'}},
  night:{sky:['#2d2e48','#383b62','#4a4c80','#626297'],m:['#575a8e','#474a77','#3b3d63'],ml:['#7175ac','#5b5e92','#4a4d7b'],fg:'#1a1a25',knoll:'#353757',orb:['#fffcf0','#ede4c8'],glowc:'#a7aef1',cl:['#3e4169','#7175ac'],ring:'#bbbef3',H:{wall:'#747ab0',wall2:'#585c90',roof:'#4b4e81',roof2:'#3e3f69',chim:'#525589',door:'#393a60',shut:'#424571',frame:'#989ece',pane:'#4a5698',step:'#4a4d7b',path:'#444874',edge:'#bfc3f3',smoke:'#7f83b4'}},
  rain:{sky:['#585969','#6f7283','#90909e','#adadb5'],m:['#7d7e8e','#6b6d7d','#5c5d6c'],ml:['#90919f','#7d7e8e','#6a6c7b'],fg:'#282a30',knoll:'#4e5057',orb:['#ffffef','#ffedad'],glowc:'#fefcf9',cl:['#616474','#7b7d8d'],ring:'#fefcf9',H:{wall:'#c2c2ca',wall2:'#a1a1ac',roof:'#947b7f',roof2:'#77666e',chim:'#867277',door:'#5d6070',shut:'#6a6f82',frame:'#dcdbe0',pane:'#8fa0b2',step:'#898995',path:'#61636d',edge:'#eae9ed',smoke:'#aeaeb7'}}};
for(const k in TONES) {const t=TONES[k as keyof typeof TONES];t.sky=resample(t.sky,6);}
const DAWN:Tones={...blend(TONES.sunset,TONES.day,.3),sky:['#6a70a8','#9a8fc0','#cfa6bd','#efc0ae','#f9d8b2','#fdebc8']};
const GREY:Tones={...blend(TONES.day,TONES.rain,.45),sky:['#8a9ab0','#a0adbd','#b6bfca','#cacfd2','#d9d9d5','#e2dfd8'],cl:['#eceae6','#aab4c0']};
const STORM:Tones={...TONES.rain,sky:['#4d5166','#626678','#797c8b','#92949f','#a9a9ae','#b9b7b8'],cl:['#5d6176','#8b8f9f']};
const GREY_NIGHT=recolour(blend(TONES.night,TONES.rain,.45),c=>mul(c,[.72,.74,.86]));GREY_NIGHT.H=blend(TONES.night.H,TONES.rain.H,.25);GREY_NIGHT.cl=['#3b3f5c','#585d7e'];
// cover (how much the grey sky replaces the clear one), dark (how heavy the clouds are)
const WX:Record<string,[number,number]>={sunny:[0,0],'clear-night':[0,0],partlycloudy:[.12,0],few:[.04,0],veil:[.32,0],cloudy:[.78,.1],overcast:[1,.4],fog:[.8,0],mist:[.22,0],patches:[.14,0],dense:[1,0],'freezing-fog':[.85,0],rainy:[1,.62],drizzle:[.92,.4],showers:[.62,.4],'showers-light':[.45,.25],
 pouring:[1,.95],lightning:[1,1],'lightning-rainy':[1,1],'storm-risk':[.78,.65],'storm-hail':[1,1],'storm-showers':[.82,.8],snowy:[.95,.12],flurries:[.8,.08],'heavy-snow':[1,.3],'snow-showers':[.6,.12],'snowy-rainy':[1,.42],'freezing-rain':[1,.36],'sleet-showers':[.7,.35],hail:[1,.85],windy:[.08,0],'windy-variant':[.78,.15],exceptional:[.5,.3]};
/** What the land wears, season by season. */
const LAND:Record<string,Land>={spring:{g:'#8fc07e',g2:'#b5d69a',far:'#9cc6a8',leaf:'#a9d38e',leaf2:'#82b873',row:'#7fb46a',row2:'#a3cd86'},summer:{g:'#8fb06c',g2:'#bccb86',far:'#a3bf9b',leaf:'#6fa862',leaf2:'#4f8a50',row:'#9a86cc',row2:'#b9a8e0'},
 autumn:{g:'#b09a5e',g2:'#d3bb7c',far:'#b7ae90',leaf:'#e9a648',leaf2:'#cf7338',row:'#c2703c',row2:'#dd9a52'},winter:{g:'#8f9a86',g2:'#b3bba6',far:'#a7b3b4',leaf:null,leaf2:null,row:'#7f7a68',row2:'#9a957f'}};
/** Everything the drawing needs to know, worked out once. */
export function read(p:SceneProps):Sky {const c=p.condition,d=p.detail||'',o={c,d,season:p.season,flip:false} as Sky;const h=((p.hour%24)+24)%24,r=p.sunrise,s=p.sunset,day=Math.max(.5,s-r);
 const away=(a:number)=>{const g=Math.abs(h-a);return Math.min(g,24-g);},gap=Math.min(away(r),away(s)),e=Math.max(0,1-gap/1.4);
 o.up=h>=r&&h<=s;o.p=(h-r)/day;o.dusk=e*e*(3-2*e);o.evening=away(s)<away(r);o.alt=o.up?Math.sin(Math.PI*o.p):0;
 // unknown moon hours: it crosses the sky from sunset to sunrise
 const known=p.moonrise>=0&&p.moonset>=0,moonrise=known?p.moonrise:s,moonset=known?p.moonset:r;const span=((moonset-moonrise+24)%24)||24;o.m=((h-moonrise+24)%24)/span;o.moonUp=o.m<=1;
 o.freezing=d==='freezing-rain';o.stormHail=d==='storm-hail';o.distant=d==='storm-risk';o.drizzle=d==='drizzle';o.showers=['showers','showers-light','snow-showers','sleet-showers','storm-showers'].includes(d);
 o.hail=c==='hail'||o.stormHail;o.heavy=c==='pouring';o.rain=['rainy','pouring','lightning-rainy','snowy-rainy','hail'].includes(c)||o.stormHail;o.snow=['snowy','snowy-rainy'].includes(c)&&!o.freezing;
 o.storm=['lightning','lightning-rainy'].includes(c);o.bolts=o.storm&&!o.distant;o.fog=c==='fog';
 [o.cover,o.dark]=WX[d]||WX[c]||[0,0];o.closed=o.heavy||(o.bolts&&d!=='storm-showers')||o.hail||d==='overcast';
 o.open=['sunny','clear-night','partlycloudy','windy','unknown'].includes(c)||o.showers||o.distant||d==='mist'||d==='patches';
 o.windy=['windy','windy-variant'].includes(c)||p.wind>=40||p.gust>=70;o.breeze=!o.windy&&(p.wind>=25||p.gust>=45);o.gale=Math.max(p.gust,p.wind*1.6)>=100;o.lean=o.windy?(o.gale?.16:.1):o.breeze?.035:0;
 o.clouded=!o.fog&&d!=='veil'&&!['sunny','clear-night','unknown','exceptional'].includes(c);
 o.grey=o.closed||o.rain||o.snow||(o.clouded&&c!=='partlycloudy'&&c!=='windy');
 o.sc=p.snowCover?1:c==='snowy'&&d!=='flurries'?(d==='heavy-snow'?.95:.8):d==='freezing-fog'?.4:0;
 o.fogK=o.fog?({mist:.22,patches:.12,dense:.95,'freezing-fog':.68} as Record<string,number>)[d]??.62:c==='snowy'?(d==='heavy-snow'?.4:.16):o.heavy?.22:0;
 const f1=((p.moonPhase%1)+1)%1;o.moon=f1;o.moonLit=(1-Math.cos(2*Math.PI*f1))/2;
 const dim=!o.up||o.dusk>.35||(o.cover*o.dark>.55),asleep=h>.5&&h<5.5,late=h>=22.5||h<=.5;
 o.lit=p.lights==='on'||(p.lights==='auto'&&dim&&!asleep);o.downstairs=o.lit&&(p.lights==='on'||!late||o.up);o.street=!o.up||o.dusk>.5;o.lamp=p.lights!=='off'&&o.street;o.town=dim&&!asleep;o.shops=o.town&&(!late||o.up);o.late=late;
 o.showSun=o.up&&(o.open||d==='veil'||(o.fog&&d!=='dense'));o.pale=o.fog&&!['mist','patches'].includes(d)||d==='veil';o.showMoon=o.moonUp&&o.open&&!o.fog&&o.moonLit>.02;return o;}

/** The colours of this weather at this hour. */
export function palette(o:Sky):Palette {const dk=o.evening?TONES.sunset:DAWN,clear=blend(o.up?TONES.day:TONES.night,dk,o.dusk);
 const g=o.up?blend(GREY,STORM,o.dark):recolour(GREY_NIGHT,c=>mul(c,[1-.25*o.dark,1-.25*o.dark,1-.18*o.dark]));const mid=blend(blend(GREY,STORM,o.dark),GREY_NIGHT,.5),grey=blend(g,mid,o.dusk);
 const q=blend(clear,grey,o.cover) as Palette;if(o.snow&&!o.rain)q.sky=q.sky.map(c=>mix(c,o.up?'#8fa2bd':'#4a5478',.5));if(o.d==='freezing-fog')q.sky=q.sky.map(c=>mix(c,'#cfe0f0',o.up?.4:.08));
 // tone: any daylight colour → this light
 const N=(c:string)=>mix(mul(c,[.4,.43,.64]),'#34387a',.46),D=(c:string)=>mix(mul(c,[.9,.72,.74]),o.evening?'#8a4468':'#a07898',.3),G=(c:string)=>mix(mul(desat(c,.35),[.86,.87,.92]),'#5d6176',.12+.3*o.dark),GN=(c:string)=>mix(mul(desat(c,.4),[.36,.38,.5]),'#2b2e48',.3);
 const cache=new Map<string,string>();q.T=(c:string)=>{let v=cache.get(c);if(!v){const a=mix(o.up?c:N(c),D(c),o.dusk*.9);const b=mix(o.up?G(c):GN(c),mix(G(c),GN(c),.5),o.dusk);cache.set(c,v=mix(a,b,o.cover));}return v;};
 q.fogc=o.up?mix(mix(q.sky[4],'#eef0ee',.45),dk.sky[4],o.dusk*.4):mix(q.sky[4],'#6a7092',.4);q.F=(c:string,k:number)=>mix(c,q.fogc,clamp(o.fogK*k));
 q.snow=q.T('#f6f9fd');q.snow2=q.T('#cfdcec');q.L=LAND[o.season]||LAND.summer;return q;}
