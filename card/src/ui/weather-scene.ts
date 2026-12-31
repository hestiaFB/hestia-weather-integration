/**
 * Hestia Weather — the sky of the card: a pastel, slightly retro poster, with the house of Hestia in six places, or the sky alone.
 * The sun and the moon follow the hour, the light follows the weather and the season. Written to stay light on a phone:
 *  · the sky and the land are one still picture each, painted once at their real size, their colours computed (no filter, no blending mode);
 *  · what moves (clouds, rain, birds…) is a small element of its own, animated by `transform` and `opacity` only, never inside a drawing;
 *  · it is drawn when it comes on screen, and again only when what it shows changes;
 *  · everything pauses when the scene is off screen, the tab hidden, the animations off or reduced motion asked.
 * Layers, from back to front: `still` (the sky), `fx0` (stars that twinkle), `cl` (clouds, storm), `land` (the place, when clouds pass behind it), `fx` (the rest).
 */
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

import { define } from './define';
import { bright, clamp, f, GY, HX, span, tame, VH, VW } from './scene/draw';
import { inks } from './scene/clouds';
import { palette, read, type SceneProps } from './scene/light';
import { cloudInk, clouding, moving, picture, twinkling } from './scene/sky';

let scenes=0;
/** The land is widened by steps of this many units: a resize does not redraw it at every pixel. */
const STEP=20;
/** Another weather: how long the old sky takes to melt into the new one, in ms (the longest of the animations below). */
const MELT=8200;

@define('hestia-weather-scene')
export class HestiaWeatherScene extends LitElement implements SceneProps {
  @property() condition='unknown';
  /** Météo-France's nuance: veil, few, showers, mist, drizzle… */
  @property() detail='';
  @property({type:Number}) wind=0;
  @property({type:Number}) gust=0;
  /** The season of the integration: spring, summer, autumn, winter. */
  @property() season='';
  /** The hour of the day, 0 to 24; the sun's times, in the same unit. */
  @property({type:Number}) hour=13;
  @property({type:Number}) sunrise=7;
  @property({type:Number}) sunset=19;
  /** 0 and 1: new moon, .5: full. */
  @property({type:Number,attribute:'moon-phase'}) moonPhase=.5;
  /** Unknown (-1): the moon crosses the sky from sunset to sunrise. */
  @property({type:Number}) moonrise=-1;
  @property({type:Number}) moonset=-1;
  /** The stove or the heating is on: smoke rises from the chimney. */
  @property({type:Boolean}) smoke=false;
  /** Snow on the ground, whatever falls now. */
  @property({type:Boolean,attribute:'snow-cover'}) snowCover=false;
  /** auto: lit from dusk to bedtime. on, off: as the home's lights. */
  @property() lights='auto';
  /** countryside, village, city, apartment, mountain, seaside. */
  @property() place='countryside';
  /** Only the sky of the place: no land, no house. */
  @property({type:Boolean,attribute:'sky-only',reflect:true}) skyOnly=false;
  @property({type:Boolean}) animated=true;
  /** low: about half the drops, flakes and clouds. */
  @property() quality:'low'|'standard'='standard';

  /** « Couleurs tamisées »: the same picture, with less colour and light. */
  @property({type:Boolean}) tamed=false;

  private readonly uid=`hs${++scenes}`;
  private seen=typeof IntersectionObserver==='undefined';
  private stale=true;
  private frame=0;
  private movingKey='';
  private cloudKey='';
  /** The weather shown, and whether it changed out of sight: only a change that can be watched melts. */
  private weather='';
  private unseen=false;
  /** The scene's width for a height of one: the clouds are laid for a little more. */
  private ratio=0;
  private sheet=0;
  private melting=0;
  private arc=[0,0,0];
  private sides=[0,0];
  private darkTheme=false;
  private darkSky=false;
  private intersection?:IntersectionObserver;
  private resize?:ResizeObserver;

  connectedCallback() {
    super.connectedCallback();document.addEventListener('visibilitychange',this.play);
    if(typeof IntersectionObserver!=='undefined') {
      this.intersection=new IntersectionObserver(e=>{this.seen=e[e.length-1].isIntersecting;if(this.seen) {this.theme();if(this.stale) this.ask();}this.play();},{rootMargin:'60px'});
      this.intersection.observe(this);
    }
    if(typeof ResizeObserver!=='undefined') {this.resize=new ResizeObserver(()=>this.fit());this.resize.observe(this);}
  }
  disconnectedCallback() {
    super.disconnectedCallback();document.removeEventListener('visibilitychange',this.play);
    this.intersection?.disconnect();this.resize?.disconnect();this.settle();cancelAnimationFrame(this.frame);this.frame=0;
  }
  protected render() {return html`<i class="probe" @transitionend=${this.theme}></i><div class="still"></div><div class="fx0"></div><div class="cl"></div><div class="land"></div><div class="fx"></div>`;}
  protected firstUpdated() {this.theme();}
  protected updated() {this.play();this.ask();}

  private layer(name:string) {return this.renderRoot.querySelector<HTMLElement>(`.${name}`)!;}
  private play=()=>{
    if(!this.hasUpdated) return;
    const off=!this.animated||!this.seen||document.hidden;
    for(const k of ['fx0','cl','fx']) this.layer(k).classList.toggle('off',off);
  };
  /** `deep`: on a dark theme, or before a dark sky (night, rain, storm), the card writes over the sky in white, on a night-blue shade (hero.ts).
   *  A light text means a dark theme; the probe's colour changes with the theme. */
  private theme=()=>{
    if(!this.hasUpdated) return;
    const c=(getComputedStyle(this.layer('probe')).color.match(/[\d.]+/g)??[]).map(Number);
    const [r,g,b]=getComputedStyle(this.layer('probe')).color.startsWith('rgb')?c.map(v=>v/255):c;
    const was=this.darkTheme;this.darkTheme=.21*r+.72*g+.07*b>.5;if(this.tamed&&was!==this.darkTheme) this.ask();
    this.toggleAttribute('deep',this.darkTheme||this.darkSky);
  };
  /** Drawn once per frame at most, and only when it can be seen. */
  private ask() {
    this.stale=true;if(!this.seen||document.hidden) this.unseen=true;
    if(this.seen&&!this.frame) this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw();});
  }
  /** Where the picture lands: it covers the box, on its ground, the house at --nw-house-x of the width; the sun and the moon cross what is left in sight.
   *  A box wider than the picture gets more land on both sides (`sides`, by steps), never a bigger house. */
  private frameAt() {
    const w=this.clientWidth,h=this.clientHeight;if(!w||!h) return undefined;
    const st=getComputedStyle(this),part=(n:string,d:number)=>(parseFloat(st.getPropertyValue(n))||d)/100,house=w*part('--nw-house-x',46);
    const k=Math.max(Math.min(w/VW,1),h/VH),H=VH*k,wide=w>VW*k+1,x=Math.round(wide?house-HX*k:clamp(house-HX*k,w-VW*k,0)),y=Math.round(h-H);
    const sides=wide?[x/k,(w-x)/k-VW].map(v=>Math.max(0,Math.ceil(v/STEP)*STEP)):[0,0];
    return {k,H,x,y,sides,arc:[(w*part('--nw-orb-from',10)-x)/k,(w*part('--nw-orb-to',76)-x)/k,Math.max(44,-y/k+34)]};
  }
  private draw() {
    const at=this.frameAt();if(!at||!this.hasUpdated) return;
    this.stale=false;this.arc=at.arc;this.sides=at.sides;span(...at.sides);
    const o=read(this),q=palette(o),low=this.quality==='low',cl=this.layer('cl'),dim=this.tamed&&this.darkTheme,weather=`${o.c}|${o.d}`;
    // Another weather, before one's eyes: the old sky melts into the new one, each cloud forms or fades where it stands. Anything else (the hour, a resize) shows at once.
    const melt=!!this.weather&&weather!==this.weather&&!this.unseen&&this.animated&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(weather!==this.weather) this.sheet++;
    this.weather=weather;this.unseen=false;
    // Two skies may stand together for a moment: each weather has its own names for its gradients.
    const uid=`${this.uid}w${this.sheet}`,pic=picture(this,o,q,uid,at.arc,melt||!!this.melting),tone=(drawing:string)=>this.tamed?tame(drawing,this.darkTheme):drawing;this.toggleAttribute('dim',dim);
    this.lay('still',tone(pic.sky),melt);this.lay('land',tone(pic.land),melt);
    this.darkSky=bright(q.sky[1])<.52;this.toggleAttribute('deep',this.darkTheme||this.darkSky);
    // What moves is only rebuilt when more than the minute changes: the rain never starts again while the day goes by.
    const key=JSON.stringify([o.c,o.d,o.season,this.place,this.wind,this.gust,this.smoke,this.snowCover,this.skyOnly,low,at.sides,o.up,o.moonUp,Math.round(o.dusk*5),o.lit,this.tamed,dim]);
    if(key!==this.movingKey) {this.movingKey=key;this.layer('fx').innerHTML=tone(moving(this,o,q,uid,low));this.layer('fx0').innerHTML=tone(twinkling(o));}
    this.ratio=this.clouded(this.ratio)?this.ratio:Math.ceil(this.clientWidth/this.clientHeight+.5);
    const cloudKey=JSON.stringify([weather,o.windy,this.skyOnly,low,this.ratio,this.tamed,dim]);
    if(cloudKey!==this.cloudKey) {
      this.cloudKey=cloudKey;const drawn=clouding(o,uid,low,this.ratio,this.skyOnly);
      if(melt) for(const e of cl.children) e.className='going';else cl.replaceChildren();
      if(drawn) cl.insertAdjacentHTML('beforeend',`<div${melt?' class="coming"':''}>${tone(drawn)}</div>`);
    }
    const now=cl.querySelector<HTMLElement>(':scope>div:not(.going)');
    if(now) for(const [name,colour] of Object.entries(inks(o,q,cloudInk(o)))) now.style.setProperty(name,tone(colour));
    if(melt) {clearTimeout(this.melting);this.melting=window.setTimeout(this.settle,MELT);}
    this.fit(at);
  }
  /** A still picture takes the place of another: at once, or while the old one melts over it. */
  private lay(name:string,drawing:string,melt:boolean) {
    const box=this.layer(name),was=box.querySelector(':scope>svg:not(.melt)');
    if(melt) {box.querySelectorAll(':scope>.melt').forEach(e=>e.remove());was?.classList.add('melt');box.classList.toggle('rise',!was&&!!drawing);}
    else was?.remove();
    box.insertAdjacentHTML('afterbegin',drawing);
  }
  /** The change of weather is over: what is gone is removed, what came no longer moves on its own. */
  private settle=()=>{
    if(!this.melting) return;
    clearTimeout(this.melting);this.melting=0;this.ask();
    this.renderRoot.querySelectorAll('.melt,.going').forEach(e=>e.remove());this.layer('land').classList.remove('rise');
    this.layer('cl').firstElementChild?.removeAttribute('class');
  };
  /** The clouds drawn for this ratio still cover the scene, without too many of them out of sight. */
  private clouded(ratio:number) {const now=this.clientWidth/this.clientHeight;return ratio>=now&&ratio<now+3;}
  private fit(at=this.frameAt()) {
    if(!at||!this.hasUpdated) return;
    const {k,H,x,y}=at,[left,right]=this.sides,cl=this.layer('cl');
    for(const n of ['still','land']) {const g=this.layer(n).querySelector<SVGElement>(':scope>svg:not(.melt)');if(g) g.style.cssText=`left:${f(x-left*k)}px;top:${y}px;width:${Math.ceil((VW+left+right)*k)}px;height:${Math.ceil(H)}px`;}
    for(const n of ['fx0','fx']) this.layer(n).style.transform=`translate(${x}px,${y}px) scale(${k})`;
    cl.style.setProperty('--gh',`${this.skyOnly?0:f((VH-GY)*k)}px`);cl.classList.toggle('bare',this.skyOnly);
    // Another width shows another part of the sky: the sun moves with it, and the land may need another stretch.
    if(at.arc.some((v,i)=>Math.abs(v-this.arc[i])>6)||at.sides.some((v,i)=>v!==this.sides[i])||!this.clouded(this.ratio)) this.ask();
  }

  static styles=css`
    :host{display:block;position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict;background:#6b7a92}
    .probe{position:absolute;width:0;height:0;color:var(--nw-fg,#253047);transition:color .01s}
    .pic{position:absolute;left:0;top:0;display:block}.fx,.fx0{position:absolute;left:0;top:0;width:768px;height:240px;transform-origin:0 0}.fx>*,.fx0>*,.burst>*{position:absolute;display:block}.burst{inset:0;animation:burst 14s ease-in-out infinite}
    .off *{animation-play-state:paused!important}
    .flock{top:26px;width:110px;height:58px;animation:flock 58s linear -20s infinite}.flock>div{position:absolute;inset:0;animation:glide 7s ease-in-out infinite alternate}.bird{position:absolute;display:block;overflow:hidden}.bird svg{display:block;animation:flap 4s infinite}
    @keyframes flock{from{transform:translateX(calc(var(--fly)*-1))}84%,to{transform:translateX(var(--fly))}}@keyframes glide{from{transform:translateY(-5px)}to{transform:translateY(8px)}}
    @keyframes flap{0%{transform:none;animation-timing-function:steps(8,end)}13.99%{transform:translateX(-88.8889%);animation-timing-function:step-end}14%{transform:none;animation-timing-function:steps(8,end)}27.99%{transform:translateX(-88.8889%);animation-timing-function:step-end}28%{transform:none;animation-timing-function:steps(8,end)}41.99%{transform:translateX(-88.8889%);animation-timing-function:step-end}42%{transform:none;animation-timing-function:steps(8,end)}55.99%{transform:translateX(-88.8889%);animation-timing-function:step-end}56%,to{transform:translateX(-11.1111%)}}
    .tw{animation:tw 3.4s ease-in-out infinite alternate}@keyframes tw{from{opacity:1}to{opacity:.2}}
    .sway{transform-origin:50% 100%;animation:sway 2s ease-in-out infinite alternate}@keyframes sway{from{transform:rotate(var(--a))}to{transform:rotate(var(--b))}}
    .smk{width:14px;height:14px;border-radius:50%;opacity:0;animation:smk 6s ease-out infinite}@keyframes smk{0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:.5}100%{transform:translate(var(--x),var(--y)) scale(1.5);opacity:0}}
    .sail{animation:sail 160s linear infinite alternate}@keyframes sail{from{transform:translateX(-130px)}to{transform:translateX(70px)}}
    .d{top:-26px;border-radius:1px;animation:d .7s linear infinite}@keyframes d{from{transform:translate(0,0) rotate(var(--r))}to{transform:translate(var(--x),276px) rotate(var(--r))}}
    .s{top:-8px;border-radius:50%;animation:s 9s linear infinite}@keyframes s{0%{transform:translate(0,0)}25%{transform:translate(calc(var(--x)*.25 + var(--w)),63px)}50%{transform:translate(calc(var(--x)*.5),126px)}75%{transform:translate(calc(var(--x)*.75 + var(--w)),189px)}100%{transform:translate(var(--x),252px)}}
    .h{top:-6px;border-radius:50%;background:#f2f6ff;animation:h 1.8s linear infinite}@keyframes h{0%{transform:translate(0,0);animation-timing-function:cubic-bezier(.5,0,1,1)}45%{transform:translate(0,var(--g));animation-timing-function:cubic-bezier(0,0,.4,1)}62%{transform:translate(calc(var(--k)*.5),calc(var(--g) - 18px));animation-timing-function:cubic-bezier(.6,0,1,1)}80%{transform:translate(var(--k),var(--g));opacity:1}100%{transform:translate(var(--k),var(--g));opacity:0}}
    .sp{width:12px;height:3px;border-radius:50%;border:1px solid rgba(255,255,255,.7);opacity:0;animation:sp 1.2s ease-out infinite}@keyframes sp{0%{transform:scale(.2);opacity:.9}70%,100%{transform:scale(1.3);opacity:0}}
    @keyframes burst{0%,58%{opacity:1}68%,88%{opacity:.08}100%{opacity:1}}
    .cl{position:absolute;inset:0;container-type:size;overflow:hidden}.cl:empty{display:none}.cl>div{position:absolute;inset:0;--z0:var(--nw-zone,40%);--zn:var(--nw-zone-n,40);--hh:clamp(36px,22%,62px)}.cl>div>*{position:absolute;display:block}
    @container (max-width:650px){.cl>div{--z0:var(--nw-zone,0%);--zn:var(--nw-zone-n,0)}}
    .cl.bare>div{--hh:0px}
    /* The clouds: two still rows and one that drifts, or a few lone ones. coming, going: while the weather changes, each cloud takes its turn (--at). */
    .band{position:absolute;inset:0}.band>*,.cl>div>div>*{position:absolute;display:block;overflow:visible}
    .cl>div>.row{inset:0 -11cqh auto;height:70cqh;overflow:clip;animation:row 60s ease-in-out infinite alternate}.cl.bare>div>.row{height:100cqh}.row>.band{left:11cqh}@keyframes row{from{transform:translateX(-10cqh)}to{transform:translateX(10cqh)}}
    .lone{width:0;height:0;animation:drift 28s ease-in-out infinite alternate}
    .one{transform-origin:50% 85%}.coming .one{animation:form 4s var(--at) cubic-bezier(.3,0,.3,1) both}.going .one{animation:fade 4s var(--at) ease-in both}
    .going>:not(.row,.band,.lone){animation:melt 3s both}
    @keyframes form{from{transform:scale(.6);opacity:0}50%{opacity:1}to{transform:none;opacity:1}}@keyframes fade{from{transform:none;opacity:1}to{transform:scale(.82);opacity:0}}
    .melt{animation:melt 7s ease-in-out both}.rise{animation:rise 7s ease-in-out}@keyframes melt{to{opacity:0}}@keyframes rise{from{opacity:0}}
    .shred{left:0;overflow:visible;opacity:.7;animation:shred 40s linear infinite}@keyframes shred{from{transform:translateX(-70cqh)}to{transform:translateX(calc(100cqw + 10cqh))}}
    .bolt{bottom:calc(var(--gh) + var(--hh) * .45);aspect-ratio:120/220;transform:translateX(-50%);opacity:0;animation:none 12s linear infinite;overflow:visible}
    .bolt path{fill:none;stroke-linecap:round;stroke-linejoin:round}.bolt .aura{stroke:#9cc8ff;stroke-width:16;stroke-opacity:.18}.bolt .halo{stroke:#dcecff;stroke-width:6.5;stroke-opacity:.5}.bolt .core{stroke:#fff;stroke-width:2.6}
    .sky-lit {position:absolute;left:0;top:-14%;width:72%;height:84%;margin-left:-36%;opacity:0;animation:lit 12s linear infinite;
    background:radial-gradient(ellipse 50% 50% at 50% 40%,rgb(238 245 255 / .72),rgb(180 207 246 / .34) 40%,transparent 72%);}
    .hit {position:absolute;left:0;bottom:calc(var(--gh) + var(--hh) * .2);width:190px;height:52px;margin-left:-95px;border-radius:50%;opacity:0;animation:hit 12s linear infinite;
    background:radial-gradient(ellipse 50% 50% at 50% 60%,rgba(255,255,255,.9),rgba(170,205,255,.35) 40%,transparent 72%);}
    .bright {position:absolute;left:0;right:0;bottom:0;height:56%;background:linear-gradient(180deg,rgba(228,238,255,0),rgba(228,238,255,.2) 30%,rgba(228,238,255,.12) 80%,rgba(228,238,255,.06));opacity:0;animation:sC 12s linear infinite;}
    @keyframes sA {0%,2.9%{opacity:0;}3.2%{opacity:1;}4%{opacity:.25;}4.6%{opacity:1;}6.6%{opacity:0;}90.9%{opacity:0;}91.2%{opacity:.75;}92%{opacity:.2;}93.6%{opacity:0;}100%{opacity:0;}}
    @keyframes sB {0%,26.9%{opacity:0;}27.2%{opacity:1;}28%{opacity:.3;}28.7%{opacity:1;}31%{opacity:0;}100%{opacity:0;}}
    @keyframes sC {0%,61.9%{opacity:0;}62.2%{opacity:1;}63%{opacity:.3;}63.7%{opacity:1;}66.5%{opacity:0;}100%{opacity:0;}}
    @keyframes lit {0%,2.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}3.2%{opacity:.85;}4%{opacity:.21;}4.6%{opacity:.85;}6.6%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}
    26.5%,26.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.93) * 1cqw));opacity:0;}27.2%{opacity:.9;}28%{opacity:.27;}28.7%{opacity:.9;}31%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.93) * 1cqw));opacity:0;}
    45.5%,45.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.55) * 1cqw));opacity:0;}46.5%{opacity:.55;}47.4%{opacity:.16;}48.1%{opacity:.45;}50.5%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.55) * 1cqw));opacity:0;}
    61.5%,61.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.3) * 1cqw));opacity:0;}62.2%{opacity:1;}63%{opacity:.3;}63.7%{opacity:1;}66.5%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.3) * 1cqw));opacity:0;}
    82%,82.3%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.8) * 1cqw));opacity:0;}82.6%{opacity:.27;}83.4%{opacity:.07;}84%{opacity:.2;}86%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.8) * 1cqw));opacity:0;}
    90.5%,90.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}91.2%{opacity:.64;}92%{opacity:.17;}93.6%,100%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}}
    @keyframes hit {0%,2.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}3.2%{opacity:1;}4%{opacity:.25;}4.6%{opacity:1;}6.6%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}
    26.5%,26.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.93) * 1cqw));opacity:0;}27.2%{opacity:1;}28%{opacity:.3;}28.7%{opacity:1;}31%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.93) * 1cqw));opacity:0;}
    61.5%,61.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.3) * 1cqw));opacity:0;}62.2%{opacity:1;}63%{opacity:.3;}63.7%{opacity:1;}66.5%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.3) * 1cqw));opacity:0;}
    90.5%,90.9%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}91.2%{opacity:.75;}92%{opacity:.2;}93.6%,100%{transform:translateX(calc((var(--zn) + (100 - var(--zn)) * 0.12) * 1cqw));opacity:0;}}
    @keyframes drift {from{transform:translateX(-18px);}to{transform:translateX(22px);}}
    .fog{background:radial-gradient(closest-side,var(--c) 0 25%,transparent);animation:fog 30s ease-in-out infinite alternate}@keyframes fog{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
    .gu{opacity:0;animation:gu 3s ease-in-out infinite}@keyframes gu{0%{transform:translateX(120px);opacity:0}35%{opacity:var(--o)}65%{opacity:var(--o)}100%{transform:translateX(-160px);opacity:0}}
    .lf{border-radius:60% 0 60% 0;animation:lf 3s linear infinite}@keyframes lf{0%{transform:translate(0,0) rotate(0)}30%{transform:translate(calc(var(--go)*.3),-18px) rotate(-240deg)}60%{transform:translate(calc(var(--go)*.6),14px) rotate(-430deg)}100%{transform:translate(var(--go),-6px) rotate(-720deg)}}
    .fy{width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#faffcf 0 12%,rgba(230,255,138,.6) 20%,rgba(230,255,138,0) 68%);animation:fy 9s ease-in-out infinite}@keyframes fy{0%{transform:translate(0,0);opacity:.2}20%{opacity:1}35%{transform:translate(14px,-9px);opacity:.25}60%{transform:translate(-8px,-18px);opacity:1}80%{opacity:.3}100%{transform:translate(0,0);opacity:.2}}
    /* Paused, not removed: every animation starts part way through, so a still sky keeps its drops, its birds and its clouds. */
    /* « Couleurs tamisées » on a dark theme: what is coloured here rather than in the drawing (hail, splashes, lightning) loses the same light. */
    :host([dim]) .h{background:#c3c5ca}:host([dim]) .sp{border-color:rgba(204,204,204,.7)}
    :host([dim]) .bolt .aura{stroke:#869fbe}:host([dim]) .bolt .halo{stroke:#b3bcc7}:host([dim]) .bolt .core{stroke:#ccc}
    :host([dim]) .sky-lit{background:radial-gradient(ellipse 50% 50% at 50% 40%,rgb(192 196 201 / .72),rgb(150 165 187 / .34) 40%,transparent 72%)}
    :host([dim]) .hit{background:radial-gradient(ellipse 50% 50% at 50% 60%,rgba(204,204,204,.9),rgba(143,163,191,.35) 40%,transparent 72%)}
    :host([dim]) .bright{background:linear-gradient(180deg,rgba(185,190,200,0),rgba(185,190,200,.2) 30%,rgba(185,190,200,.12) 80%,rgba(185,190,200,.06))}
    @media (prefers-reduced-motion:reduce){:is(.fx0,.cl,.fx) *{animation-play-state:paused!important}}
  `;
}
