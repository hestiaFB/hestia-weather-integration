// Hestia-FB shared panel (socle v1.30): header, tabs and the home page listing every Hestia-FB brick.
// Copied unchanged into each brick from hestia-ecosysteme/socle/ (see ECOSYSTEME.md § 8).
import {LitElement,html,css,nothing,type PropertyValues} from 'lit';
import {frame,hubStyles,modernStyles,hubIcon,line,motion,type NkLine} from './ui';
import {t,fr,setLanguage,wordsReady} from './i18n';

export const ELEMENT='hestia-socle-1-30';
// « Ma maison » (socle 1.25), its own piece loaded when the page opens, under a name of this copy's version.
export const HOME_ELEMENT=ELEMENT.replace('socle','maison');
// The words of the bricks' own menus (socle 1.20), known before any brick's page is loaded.
export const MENU_WORDS=[fr('Pièces'),fr('Lieux'),fr('Apprentissage'),fr('Bilan'),fr('À propos')];
// The panel's address (socle 1.12): /hestia; the former address leads there, keeping the rest of the address.
export const BASE='/hestia';
// The Hestia-FB logo (logo-github): its gradient reads on a light or a dark menu alike.
// One gradient id per copy: the hidden mobile bar's copy must not be the one the menu's refers to.
const logo=(id:string)=>html`<svg class="nk-logo" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id=${id} gradientUnits="userSpaceOnUse" x1="30" y1="30" x2="170" y2="170"><stop offset="0" stop-color="#F3A683"/><stop offset="0.5" stop-color="#B49BE0"/><stop offset="1" stop-color="#5E9BD8"/></linearGradient></defs><path d="M92.04 59.78L93.73 50.39L106.27 50.39L107.96 59.78A41 41 0 0 1 119.75 64.07L119.75 64.07L127.09 57.97L136.69 66.03L131.95 74.31A41 41 0 0 1 138.23 85.17L138.23 85.17L147.76 85.21L149.94 97.56L140.99 100.86A41 41 0 0 1 138.81 113.21L138.81 113.21L146.09 119.38L139.83 130.23L130.85 127.01A41 41 0 0 1 121.24 135.07L121.24 135.07L122.85 144.47L111.08 148.76L106.27 140.52A41 41 0 0 1 93.73 140.52L93.73 140.52L88.92 148.76L77.15 144.47L78.76 135.07A41 41 0 0 1 69.15 127.01L69.15 127.01L60.17 130.23L53.91 119.38L61.19 113.21A41 41 0 0 1 59.01 100.86L59.01 100.86L50.06 97.56L52.24 85.21L61.77 85.17A41 41 0 0 1 68.05 74.31L68.05 74.31L63.31 66.03L72.91 57.97L80.25 64.07A41 41 0 0 1 92.04 59.78Z" fill="none" stroke="url(#${id})" stroke-width="6" stroke-linejoin="round"/><path d="M82 114.5 V84 M118 116 V85.5 M82 100 H118" fill="none" stroke="url(#${id})" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="82" cy="121" r="5" fill="none" stroke="url(#${id})" stroke-width="4.5"/><circle cx="118" cy="79" r="5" fill="none" stroke="url(#${id})" stroke-width="4.5"/><path d="M100 43 V30" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="24" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M141 59 L150 50 H158" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="164" cy="50" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M157 100 H170" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="176" cy="100" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M141 141 L150 150 V158" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="164" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M100 157 V170" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="176" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M59 141 L50 150 H42" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="150" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M43 100 H30" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="100" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/><path d="M59 59 L50 50 V42" stroke="url(#${id})" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="36" r="5.5" fill="none" stroke="url(#${id})" stroke-width="4"/></svg>`;
type Level='ok'|'action'|'unknown';
export interface BrickStatus {level:Level;summary:string;details:string[];links:string[]}
export interface Brick {domain:string;name:string;slug:string;version:string;icon:string;module_url:string;element:string;status:BrickStatus;tab?:string|null;navigation?:number|null;menu?:string[][]|null;complement_of?:string|null}
export interface Other {domain:string;name:string;pitch:string;url:string;installed:boolean;settings_path:string}
// What one brick says about its move to the Hestia name (socle 1.16, domain_migration.async_status and the brick's own lines).
export interface Migration {domain:string;state:'done'|'running'|'failed';entries:number;entities:number;devices:number;stores:number;
 updated:{files:number;dashboards:number;helpers:number;blueprints:number};dashboards?:string[];manual:{name:string;lines:number[]}[];restart:boolean;
 summary?:{places?:number;rooms?:number;learning?:number};names?:{left:number;old:string;renamed_at:string|null}}
// How much of « Ma maison » is said (socle 1.25); null when the description could not be read.
export interface HomeSummary {asked:number;total:number;rooms:number;measured:number;heated:number;surface:number|null}
export interface Overview {version:1;socle:number[];bricks:Brick[];others:Other[];sidebar?:boolean;theme?:'ha'|'hestia';migration?:Migration[];home?:HomeSummary|null}
interface Hass {callWS<T>(msg:Record<string,unknown>):Promise<T>;themes?:{darkMode?:boolean};language?:string}
type Tab=HTMLElement&{hass?:unknown;narrow?:boolean;route?:unknown};

export const levelText:Record<Level,string>={ok:fr('Tout est suivi'),action:fr('À faire'),unknown:fr('État inconnu')};
// "/confort/abc" → ["confort","/abc"]; the home page has no slug.
export function splitPath(path:string|undefined):[string,string]{
 const parts=(path??'').split('/').filter(Boolean);
 return [parts[0]??'',parts.length>1?'/'+parts.slice(1).join('/'):''];
}
export function shortName(name:string){return name.replace(/^Hestia /,'');}
// The tab's name: its own (since socle 1.1, « Météo » for Hestia Weather), else the brick's without « Hestia-FB ».
export function tabName(b:{name:string;tab?:string|null;navigation?:number|null}){return t(b.tab||shortName(b.name));}
// The bricks and what only adds to one of them (socle 1.29, `complement_of`): Weather first, as everywhere.
export function sortBricks<T extends {domain:string;slug:string;complement_of?:string|null}>(all:T[]):{bricks:T[];complements:T[];of:(b:T)=>T[];alone:T[]}{
 const bricks=all.filter(b=>!b.complement_of).sort((a,b)=>(a.slug==='meteo'?-1:b.slug==='meteo'?1:0)),complements=all.filter(b=>b.complement_of);
 return {bricks,complements,of:b=>complements.filter(c=>c.complement_of===b.domain),alone:complements.filter(c=>!bricks.some(b=>b.domain===c.complement_of))};
}
// The door's icon (socle 1.24): one per known brick, the house for any other.
const doorIcon:Record<string,string>={meteo:'weather',confort:'temperature',energie:'energy'};
// « 8 pièces suivies » → ["8","pièces suivies"]; « 75 € depuis le 1er novembre » → ["75 €","depuis le 1er novembre"].
// A summary that does not open with a number stays a sentence.
export function keyFigure(summary:string):[string,string]{
 const m=/^(\d[\d\s\u00a0\u202f.,]*(?:\s?[€%])?)\s+(\S.*)$/u.exec(summary??'');
 return m?[m[1].trim(),m[2]]:['',summary??''];
}
function navigate(path:string,replace=false){
 history[replace?'replaceState':'pushState'](null,'',path);
 window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace}}));
}

export class HestiaShell extends LitElement {
 static properties={hass:{attribute:false,noAccessor:true},narrow:{type:Boolean},route:{attribute:false},panel:{attribute:false},overview:{state:true},error:{state:true},saving:{state:true},menuOpen:{state:true},restartAsk:{state:true},unfolded:{state:true}};
 // Declared, not initialised as fields: whatever the brick's compiler options, Lit keeps its accessors.
 declare narrow:boolean;declare route?:{prefix:string;path:string};declare panel?:{config?:{redirect?:string}};
 declare menuOpen:boolean;declare overview?:Overview;declare error:string;declare saving:boolean;declare restartAsk:boolean;
 // The menu groups of the other bricks that the user unfolded (socle 1.21): the open brick's group is always unfolded.
 declare unfolded:Set<string>;
 private migrationTimer=0;
 constructor(){super();this.narrow=false;this.error='';this.saving=false;this.menuOpen=false;this.restartAsk=false;this.unfolded=new Set();this.fonts();}
 // woff2 first (socle 1.23: 4 × 16 kB instead of 4 × 95 kB), the TTF only for a copy of the brick that would lack it.
 private fonts(){if(document.getElementById('hestia-hub-fonts'))return;const style=document.createElement('style');style.id='hestia-hub-fonts';const font=(w:number,ext:string)=>new URL('./manrope-'+w+'.'+ext,import.meta.url).href;style.textContent=[400,500,600,700].map(w=>`@font-face{font-family:Manrope;src:url('${font(w,'woff2')}') format('woff2'),url('${font(w,'ttf')}') format('truetype');font-weight:${w};font-display:swap}`).join('');document.head.append(style);}
 // Home Assistant hands a new `hass` at every change of state in the home (8 a second on the lab): the hub only redraws for
 // its language and theme, the last ones drawn (an older `hass` changed in place cannot hide a new theme), and the open tab
 // gets it directly, deciding itself what to redraw (socle 1.23).
 private currentHass?:Hass;
 private drawnWith?:string;
 get hass():Hass|undefined{return this.currentHass;}
 set hass(value:Hass|undefined){const old=this.currentHass;this.currentHass=value;const slug=splitPath(this.route?.path)[0],open=slug==='maison'?this.homeSheet:this.tabs?.get(slug);if(open)open.hass=value;
  const key=value?`${value.language}|${value.themes?.darkMode}`:undefined;if(!old||key!==this.drawnWith){this.drawnWith=key;this.requestUpdate('hass',old);}}
 private tabs=new Map<string,Tab>();
 private homeSheet?:Tab;
 private homeLoading=false;
 private loading=false;
 private shown:string|undefined;
 private viewportObserver?:ResizeObserver;
 private viewportFrame=0;
 private resizeViewport=()=>{cancelAnimationFrame(this.viewportFrame);this.viewportFrame=requestAnimationFrame(()=>{if(!this.isConnected)return;const top=Math.max(0,this.getBoundingClientRect().top),bottom=parseFloat(getComputedStyle(this).getPropertyValue('--safe-area-inset-bottom'))||0;const height=Math.max(0,(window.visualViewport?.height??window.innerHeight)-top-bottom)+'px';if(this.style.getPropertyValue('--nk-viewport-height')!==height)this.style.setProperty('--nk-viewport-height',height);});};
 // The words of a language arrive after the page (socle 1.23): the hub draws again with them.
 private words=()=>this.requestUpdate();
 connectedCallback(){super.connectedCallback();window.addEventListener('hestia-words',this.words);window.addEventListener('resize',this.resizeViewport);window.visualViewport?.addEventListener('resize',this.resizeViewport);this.viewportObserver=new ResizeObserver(this.resizeViewport);this.viewportObserver.observe(this.parentElement??this);this.resizeViewport();}
 disconnectedCallback(){super.disconnectedCallback();window.removeEventListener('hestia-words',this.words);window.removeEventListener('resize',this.resizeViewport);window.visualViewport?.removeEventListener('resize',this.resizeViewport);this.viewportObserver?.disconnect();cancelAnimationFrame(this.viewportFrame);}

 protected updated(changed:PropertyValues){
  // The words follow Home Assistant's language: a change redraws the hub.
  if(setLanguage(this.hass?.language))this.requestUpdate();
  this.setAttribute('data-theme',this.hass?.themes?.darkMode===false?'light':'dark');
  this.setAttribute('data-appearance',this.overview?.theme??'hestia');
  for(const el of this.tabs.values())el.setAttribute('data-appearance',this.overview?.theme??'hestia');
  // A brick's former address (/hestia-confort/…) leads to its tab, keeping the rest of the path.
  const redirect=this.panel?.config?.redirect;
  if(redirect){if(changed.has('route')||changed.has('panel'))navigate(redirect+(this.route?.path??''),true);return;}
  const [slug]=splitPath(this.route?.path);
  // Fresh states on every return to the home page.
  if(this.hass&&!this.loading&&(!this.overview&&!this.error||slug===''&&this.shown!==undefined&&this.shown!==''))void this.load();
  this.shown=slug;
  const brick=this.overview?.bricks.find(b=>b.slug===slug);
  if(brick)void this.tab(brick);
 }
 private async load(){
  this.loading=true;
  // Its words come with it: the home page never shows in French first for a hub in another language.
  try{const [overview]=await Promise.all([this.hass!.callWS<Overview>({type:'hestia/overview',language:this.hass!.language}),wordsReady()]);this.overview=overview;this.error='';}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Connexion indisponible.');}
  finally{this.loading=false;}
 }
 // Each brick's tab is its own element, loaded once and kept: a draft survives a trip to the home page.
 private async tab(brick:Brick){
  let el=this.tabs.get(brick.slug);
  if(!el){
   try{if(!customElements.get(brick.element))await import(/* @vite-ignore */ brick.module_url);}
   catch{this.error=t('L’onglet {tab} ne s’est pas chargé. Rechargez la page.',{tab:tabName(brick)});return;}
   if(splitPath(this.route?.path)[0]!==brick.slug)return;
   if(this.tabs.has(brick.slug))return;
   el=document.createElement(brick.element) as Tab;el.setAttribute('embedded','');this.tabs.set(brick.slug,el);this.requestUpdate();
  }
  const [,rest]=splitPath(this.route?.path);
  el.setAttribute('data-appearance',this.overview?.theme??'hestia');
  el.hass=this.hass;el.narrow=this.narrow;
  // A new address object only when the address changes: the tab reads it again at each new one (socle 1.23).
  const prefix=`${BASE}/${brick.slug}`,known=el.route as {prefix?:string;path?:string}|undefined;
  if(known?.prefix!==prefix||known?.path!==rest)el.route={prefix,path:rest};
 }
 // « Ma maison » (socle 1.25): its page is loaded the first time it opens, then kept like a brick's tab.
 private homePage(){
  const el=this.homeSheet;
  if(el){el.hass=this.hass;el.setAttribute('data-appearance',this.overview?.theme??'hestia');el.setAttribute('data-theme',this.hass?.themes?.darkMode===false?'light':'dark');return el;}
  if(!this.homeLoading){this.homeLoading=true;
   import('./maison').then(m=>{if(!customElements.get(HOME_ELEMENT))customElements.define(HOME_ELEMENT,m.HestiaMaison);
    const sheet=document.createElement(HOME_ELEMENT) as Tab;this.homeSheet=sheet;sheet.hass=this.hass;this.requestUpdate();})
    .catch(()=>{this.error=t('La page Ma maison ne s’est pas chargée. Rechargez la page.');}).finally(()=>{this.homeLoading=false;});}
  return html`<main><p class="muted" role="status">${t('Chargement…')}</p></main>`;
 }
 // On the home page, while « Ma maison » is not fully said.
 private homeInvite(){const h=this.overview?.home;if(!h||h.asked>=h.total&&h.measured>=h.heated)return nothing;
  const started=h.asked>0||h.measured>0;
  return frame(t('Ma maison'),html`<section class="other"><div><p class="muted">${started?t('{n} réponses sur {total}, {m} pièces mesurées sur {rooms}. Vos briques s’en servent pour la surface, l’isolation et le chauffage.',{n:h.asked,total:h.total,m:h.measured,rooms:h.heated})
   :t('Décrivez votre maison une fois, pour toutes les briques : sa surface, ses pièces, son isolation, son chauffage.')}</p></div>
   <button class="primary" @click=${()=>this.go('maison')}>${started?t('Compléter'):t('Décrire ma maison')}</button></section>`);}
 // The sidebar entry (socle 1.6): shown only when this copy of the socle answers with the setting.
 private async setSidebar(visible:boolean){
  this.saving=true;
  try{const r=await this.hass!.callWS<{sidebar:boolean}>({type:'hestia/set_sidebar',visible});if(this.overview)this.overview={...this.overview,sidebar:r.sidebar};}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Le réglage n’a pas été enregistré.');}
  finally{this.saving=false;}
 }
 private async setTheme(theme:'ha'|'hestia'){
  this.saving=true;
  try{const r=await this.hass!.callWS<{theme:'ha'|'hestia'}>({type:'hestia/set_theme',theme});if(this.overview)this.overview={...this.overview,theme:r.theme};}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Le thème n’a pas été enregistré.');}
  finally{this.saving=false;}
 }
 private appearance(){return frame(t('Thème du hub'),html`<label class="theme-label" for="hub-theme">${t('Apparence')}</label><select id="hub-theme" .value=${this.overview?.theme??'hestia'} ?disabled=${this.saving} @change=${(e:Event)=>void this.setTheme((e.target as HTMLSelectElement).value as 'ha'|'hestia')}><option value="ha">${t('Suivre le thème Home Assistant')}</option><option value="hestia">${t('Utiliser le thème Hestia-FB')}</option></select><p class="muted">${t('Home Assistant reprend les couleurs et la police de votre thème. Hestia-FB utilise sa propre palette, en suivant le mode clair ou sombre de Home Assistant.')}</p>`);}
 private display(){const on=this.overview?.sidebar;
  if(on===undefined)return nothing;
  return html`${frame(t('Affichage'),html`<section class="other"><div><h3 id="sidebar-label">${t('Hestia-FB dans le menu Home Assistant')}</h3>
   <p class="muted">${on?t('Hestia-FB est dans le menu de gauche.'):t('Hestia-FB n’est pas dans le menu de gauche.')}</p>
   <p class="muted">${t('Masqué, il reste ouvert par la roue de chaque intégration, dans Paramètres.')}</p></div>
   <button role="switch" aria-checked=${on?'true':'false'} aria-labelledby="sidebar-label" ?disabled=${this.saving} @click=${()=>this.setSidebar(!on)}><span class="track"><span class="thumb"></span></span>${on?t('Affiché'):t('Masqué')}</button></section>`)} `;}
 private menu(){this.dispatchEvent(new CustomEvent('hass-toggle-menu',{bubbles:true,composed:true}));}
 private go(slug:string){this.setMenu(false);navigate(BASE+(slug?'/'+slug:''));}
 // The Hestia-FB menu on a phone (socle 1.21): a drawer that slides in from the left and leaves the same way.
 // Opened, it takes the focus on the current page; closed by Escape, it gives it back to the bar's title.
 private setMenu(open:boolean,focusBack=false){if(this.menuOpen===open)return;this.menuOpen=open;
  void this.updateComplete.then(()=>{const root=this.renderRoot;
   if(open)(root.querySelector<HTMLElement>('aside a[aria-current=page]')??root.querySelector<HTMLElement>('aside a'))?.focus({preventScroll:true});
   else if(focusBack)root.querySelector<HTMLElement>('.nk-where')?.focus();});}
 // Pushed back to the left with a finger: it follows the finger 1:1, then closes past 40 % of its width or on a quick
 // flick, else springs back. A pull to the right resists. A drag never opens the link it started on.
 private drag?:{id:number;x:number;y:number;on:boolean;width:number;dx:number;trail:{x:number;t:number}[]};
 private dragStart=(e:PointerEvent)=>{if(!this.menuOpen||e.pointerType==='mouse'||!matchMedia('(max-width:760px)').matches)return;
  this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,on:false,width:(e.currentTarget as HTMLElement).offsetWidth||290,dx:0,trail:[{x:e.clientX,t:e.timeStamp}]};};
 private dragMove=(e:PointerEvent)=>{const d=this.drag;if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.on){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){this.drag=undefined;return;}if(dx>-10)return;
   d.on=true;try{(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);}catch{/* a pointer already gone */}(e.currentTarget as HTMLElement).classList.add('dragging');}
  d.dx=dx;d.trail.push({x:e.clientX,t:e.timeStamp});if(d.trail.length>6)d.trail.shift();
  const x=dx<0?dx:dx*d.width*.55/(d.width+.55*dx);
  (e.currentTarget as HTMLElement).style.transform=`translateX(${x}px)`;
  const back=this.renderRoot.querySelector<HTMLElement>('.backdrop');if(back)back.style.opacity=String(Math.max(0,1+Math.min(0,dx)/d.width));};
 private dragEnd=(e:PointerEvent)=>{const d=this.drag;if(!d||e.pointerId!==d.id)return;this.drag=undefined;if(!d.on)return;
  const aside=e.currentTarget as HTMLElement,back=this.renderRoot.querySelector<HTMLElement>('.backdrop');
  const first=d.trail[0],last=d.trail[d.trail.length-1],speed=(last.x-first.x)/Math.max(1,last.t-first.t);
  aside.classList.remove('dragging');aside.style.transform='';if(back)back.style.opacity='';
  const swallow=(ev:Event)=>{ev.preventDefault();ev.stopPropagation();};
  aside.addEventListener('click',swallow,{capture:true,once:true});setTimeout(()=>aside.removeEventListener('click',swallow,{capture:true}),400);
  if(e.type==='pointerup'&&(d.dx<-d.width*.4||speed<-.11))this.setMenu(false);};
 // « Passage au nom Hestia » (socle 1.16): each step of the move from the former technical name, until the user closes it.
 private migration(){const all=this.overview?.migration??[];if(!all.length)return nothing;
  const count=(n:number,one:string,many:string)=>n>1?many:one;
  const running=all.some(m=>m.state==='running'),failed=all.some(m=>m.state==='failed');
  const sum=(f:(m:Migration)=>number|undefined)=>all.reduce((n,m)=>n+(f(m)??0),0);
  const lines:NkLine[]=[];
  if(failed)lines.push({level:'todo',text:t('Le passage n’est pas terminé'),why:t('Rien n’est perdu : il reprendra au prochain redémarrage de Home Assistant.')});
  else if(running)lines.push({level:'todo',text:t('Passage en cours…'),why:t('Vos réglages passent au nom Hestia. Cette page se met à jour toute seule.')});
  lines.push({level:'ok',text:t('Nouvelle version installée'),why:this.overview!.bricks.filter(b=>all.some(m=>m.domain===b.domain)).map(b=>`${t(b.name)} ${b.version}`).join(' · ')});
  const places=sum(m=>m.summary?.places),rooms=sum(m=>m.summary?.rooms),learning=sum(m=>m.summary?.learning);
  const kept=[places?count(places,t('{n} lieu',{n:places}),t('{n} lieux',{n:places})):'',rooms?count(rooms,t('{n} pièce',{n:rooms}),t('{n} pièces',{n:rooms})):'',learning?t('apprentissages'):''].filter(Boolean);
  lines.push({level:'ok',text:t('Vos réglages sont repris'),why:kept.join(' · ')||null});
  const entities=sum(m=>m.entities);
  lines.push({level:'ok',text:t('Entités, historiques et statistiques gardés'),why:entities?count(entities,t('{n} entité',{n:entities}),t('{n} entités',{n:entities})):null});
  // The same dashboard updated by two bricks counts once.
  const dashboards=new Set(all.flatMap(m=>m.dashboards??[])).size||sum(m=>m.updated.dashboards),files=sum(m=>m.updated.files+m.updated.helpers+m.updated.blueprints);
  const updated=[dashboards?count(dashboards,t('{n} tableau de bord',{n:dashboards}),t('{n} tableaux de bord',{n:dashboards})):'',files?count(files,t('{n} automatisation, script ou modèle',{n:files}),t('{n} automatisations, scripts ou modèles',{n:files})):''].filter(Boolean);
  lines.push({level:'ok',text:t('Tableaux de bord et automatisations mis à jour'),why:updated.join(' · ')||t('Rien à mettre à jour')});
  const manual=all.flatMap(m=>m.manual);
  lines.push(manual.length?{level:'todo',text:t('Quelques lignes à changer à la main'),why:t('Remplacez l’ancien nom par le nouveau dans : {files}',{files:manual.map(m=>m.lines.length?`${m.name} (${m.lines.join(', ')})`:m.name).join(' ; ')})}
   :{level:'ok',text:t('Rien à changer à la main')});
  if(all.some(m=>m.restart))lines.push({level:'todo',text:t('Redémarrer Home Assistant pour terminer'),why:t('L’ancienne version est encore en mémoire jusqu’au redémarrage.'),
   go:{label:this.restartAsk?t('Confirmer le redémarrage'):t('Redémarrer maintenant'),disabled:this.saving,onClick:()=>{if(this.restartAsk)void this.restart();else this.restartAsk=true;}}});
  else if(!running&&!failed)lines.push({level:'ok',text:t('Home Assistant a redémarré')});
  const names=all.find(m=>m.names)?.names;
  if(names)lines.push(names.left?{level:'ok',text:t('Nom des entités : l’ancien nom est gardé'),why:t('Facultatif : vos entités peuvent prendre le nom « hestia_weather ».'),go:{label:t('Choisir'),onClick:()=>this.go('meteo/reglages')}}
   :{level:'ok',text:t('Nom des entités : « hestia_weather »'),why:names.renamed_at?t('Renommées le {date}.',{date:new Date(names.renamed_at).toLocaleDateString(this.hass?.language)}):null,go:{label:t('Voir'),onClick:()=>this.go('meteo/reglages')}});
  const done=!lines.some(l=>l.level==='todo');
  return frame(done?t('Tout est passé au nom Hestia'):t('Passage au nom Hestia'),html`<ul class="nk-lines">${lines.map(line)}</ul>
   ${done?html`<p class="muted">${t('Ce cadre ne reviendra plus une fois fermé.')}</p><button class="primary" ?disabled=${this.saving} @click=${()=>void this.closeMigration()}>${t('J’ai compris')}</button>`:nothing}`,{className:done?'':'todo'});
 }
 private async restart(){
  this.saving=true;
  try{await this.hass!.callWS({type:'call_service',domain:'homeassistant',service:'restart'});}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Le redémarrage n’a pas été lancé.');}
  finally{this.saving=false;this.restartAsk=false;}
 }
 private async closeMigration(){
  this.saving=true;
  try{await this.hass!.callWS({type:'hestia/close_migration'});if(this.overview)this.overview={...this.overview,migration:[]};}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Le réglage n’a pas été enregistré.');}
  finally{this.saving=false;}
 }
 private home(){const o=this.overview!;
  // While the move runs, the page reads it again every 5 seconds.
  if(o.migration?.some(m=>m.state==='running')&&!this.migrationTimer)this.migrationTimer=window.setTimeout(()=>{this.migrationTimer=0;void this.load();},5000);
  // Socle 1.24: each brick is a door (« Trois portes », chosen by Frank on 20 November): its colour, its icon, its key figure.
  const {bricks,complements}=sortBricks(o.bricks);const allOk=bricks.every(b=>b.status.level==='ok');
  const linked=bricks.length>1&&bricks.some(b=>b.status.links.length);
  return html`<main><div class="nk-home-head nk-doors-head"><div><h1>${t('Votre logement, connecté')}</h1><p>${allOk?t('Tout est suivi, rien à régler.'):t('Vos briques Hestia-FB et les points à compléter, au même endroit.')}</p></div>
   ${linked?html`<p class="nk-net" aria-label=${t('Vos briques sont reliées entre elles')}>${bricks.map((b,i)=>html`${i?html`<span class="nk-net-line"></span>`:nothing}<span class="nk-net-node" data-slug=${b.slug}>${tabName(b)}</span>`)}</p>`:nothing}</div>${this.migration()}${this.homeInvite()}<div class="nk-doors">
   ${bricks.map(b=>{const [figure,rest]=keyFigure(b.status.summary);return html`<section class=${'nk-door '+b.status.level} data-slug=${b.slug}>
    <span class="nk-door-icon">${hubIcon(doorIcon[b.slug]??'home')}</span><h2>${tabName(b)}</h2>
    ${figure?html`<p class="nk-door-figure"><strong>${figure}</strong> <span>${rest}</span></p>`:b.status.summary?html`<p class="nk-door-summary">${b.status.summary}</p>`:nothing}
    ${b.status.details.length?html`<ul>${b.status.details.map(d=>html`<li>${d}</li>`)}</ul>`:nothing}
    <p class="nk-door-state"><span class="nk-door-pill">${t(levelText[b.status.level])}</span><span class="nk-door-version">${t('Version {version}',{version:b.version})}</span></p>
    <button class="nk-door-open" @click=${()=>this.go(b.slug)}>${t('Ouvrir {tab}',{tab:tabName(b)})}${hubIcon('next')}</button></section>`;})}
   </div>${complements.length?frame(t('Compléments'),html`${complements.map(c=>{const parent=bricks.find(b=>b.domain===c.complement_of);return html`<section class="other" data-slug=${c.slug}><div><h3>${t(c.name)}</h3>
    <p class="muted">${parent?t('Un complément de {tab}.',{tab:tabName(parent)})+' ':nothing}${c.status.summary}</p>${c.status.details.map(d=>html`<p class="muted">${d}</p>`)}</div>
    <button @click=${()=>this.go(c.slug)}>${t('Ouvrir')}</button></section>`;})}`):nothing}${o.others.length?html`${frame(t('À découvrir'),html`${o.others.map(x=>html`<section class="other"><div><h3>${t(x.name)}</h3><p class="muted">${x.installed?t('Installée. Ses réglages restent dans Paramètres, en attendant qu’elle rejoigne ce panneau.'):t(x.pitch)}</p></div>
    ${x.installed?html`<a class="button" href=${x.settings_path}>${t('Ouvrir ses réglages')}</a>`:html`<a class="button" href=${x.url} target="_blank" rel="noreferrer">${t('Voir')}</a>`}</section>`)}`)}`:nothing}
   </main>`;}
 // A group folds to its title (socle 1.21) when it is not the open brick's: the menu shows the current path first.
 private navGroup(label:string,items:string[][],fold?:string){label=t(label);const current=(this.route?.path??'').replace(/^\/|\/$/g,'');
  const open=!fold||this.unfolded.has(fold);
  const head=fold?html`<button type="button" class="nav-label nav-fold" aria-expanded=${String(open)} @click=${()=>{const next=new Set(this.unfolded);if(open)next.delete(fold);else next.add(fold);this.unfolded=next;}}>${label}${hubIcon('down')}</button>`:html`<p class="nav-label">${label}</p>`;
  return html`<nav aria-label=${label}>${head}${open?items.map(([path,title,icon])=>html`<a href=${BASE+(path?'/'+path:'')} aria-current=${current===path||path.includes('/')&&current.startsWith(path+'/')?'page':nothing} @click=${(e:MouseEvent)=>{if(e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();this.go(path);}}}>${hubIcon(icon)}<span>${t(title)}</span></a>`):nothing}</nav>`;}
 protected render(){
  if(this.panel?.config?.redirect)return nothing;
  const [slug]=splitPath(this.route?.path);const o=this.overview;
  const active=o?.bricks.some(b=>b.slug===slug)?slug:'';const settings=slug==='reglages';
  // The phone bar (socle 1.21): ☰ opens Home Assistant's menu, as on every other panel; the title says where you are
  // and opens the Hestia-FB menu.
  const here=o?.bricks.find(b=>b.slug===active);
  // A complement (socle 1.29) is one link in its brick's group; without that brick, in a group of its own.
  const sorted=sortBricks(o?.bricks??[]),link=(c:Brick)=>[c.slug,c.name,'picture'];
  return html`<div class="mobile-bar"><button class="icon" aria-label=${t('Ouvrir le menu Home Assistant')} @click=${()=>this.menu()}>${hubIcon('menu')}</button>
    <button class="nk-where" aria-label=${t('Ouvrir la navigation Hestia-FB')} aria-expanded=${String(this.menuOpen)} @click=${()=>this.setMenu(!this.menuOpen)}>${logo('nk-logo-bar')}<strong>${here?tabName(here):'Hestia-FB'}</strong>${hubIcon('down')}</button></div>
   <button class=${'backdrop'+(this.menuOpen?' open':'')} tabindex="-1" aria-hidden="true" @click=${()=>this.setMenu(false)}></button>
   <aside class=${this.menuOpen?'open':''} aria-label=${t('Navigation Hestia-FB')} @pointerdown=${this.dragStart} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}
    @keydown=${(e:KeyboardEvent)=>{if(e.key==='Escape')this.setMenu(false,true);}}><div class="brand">${logo('nk-logo-menu')}<strong>Hestia-FB</strong><button class="icon" aria-label=${t('Ouvrir le menu Home Assistant')} @click=${()=>this.menu()}>${hubIcon('menu')}</button></div>
    ${this.navGroup(fr('Accueil Hestia-FB'),[['',fr('Vue d’ensemble'),'home'],['maison',fr('Ma maison'),'home'],['reglages',fr('Réglages'),'settings']])}
    ${sorted.bricks.map(b=>this.navGroup(tabName(b),[...(b.menu?.length?b.menu.map(([path,label,icon])=>[b.slug+(path?'/'+path:''),label,icon]):((b.navigation??0)>=1&&b.slug==='confort'||(b.navigation??0)>=2&&b.slug==='meteo')?[[b.slug,fr('Accueil'),'home'],...(b.slug==='confort'&&(b.navigation??0)>=2?[[b.slug+'/bilan',fr('Bilan du logement'),'review']]:[]),[b.slug+'/reglages',fr('Réglages généraux'),'settings'],...((b.navigation??0)>=3?[[b.slug+'/extensions',fr('Extensions'),'extensions']]:[])]:b.navigation===1&&b.slug==='meteo'?[[b.slug,fr('Accueil'),'home'],[b.slug+'/sources',fr('Sources météo'),'weather'],[b.slug+'/station',fr('Station météo · capteurs locaux'),'temperature'],[b.slug+'/air',fr('Qualité de l’air'),'air'],[b.slug+'/pollens',fr('Pollens'),'pollen'],[b.slug+'/entites',fr('Entités'),'entities']]:[[b.slug,fr('Accueil'),'home']]),...sorted.of(b).map(link)],b.slug===active||sorted.of(b).some(c=>c.slug===active)?undefined:b.slug))}
    ${sorted.alone.length?this.navGroup(fr('Compléments'),sorted.alone.map(link)):nothing}
   </aside>
   <div class="content" ?inert=${this.menuOpen}>${this.error?html`<main><p class="notice" role="alert">${this.error}</p><button @click=${()=>{this.error='';void this.load();}}>${t('Réessayer')}</button></main>`
    :!o?html`<main><p class="muted" role="status">${t('Chargement…')}</p></main>`
    :active?this.tabs.get(active)??html`<main><p class="muted" role="status">${t('Chargement…')}</p></main>`:slug==='maison'?this.homePage():settings?html`<main><h1>${t('Réglages Hestia-FB')}</h1><p class="muted">${t('Les préférences communes à votre hub.')}</p>${this.appearance()}${this.display()}</main>`:slug?html`<main><h1>${t('Cette page est indisponible')}</h1><p>${t('La brique correspondante n’est pas installée ou cette adresse est inconnue.')}</p><button @click=${()=>this.go('')}>${t('Retour à l’accueil')}</button></main>`:this.home()}</div>`;
 }
 static styles=[css`
  /* Les sept tailles de texte de la charte (hestia-ecosysteme/charte, échelle C) : le hub les reprend telles quelles. */
  :host{--nw-fs-label:11px;--nw-fs-small:12px;--nw-fs-text:14px;--nw-fs-title:17px;--nw-fs-case:21px;--nw-fs-value:34px;--nw-fs-temp:58px;display:flex;flex-direction:column;height:100%;color:var(--primary-text-color,#edf1f7);background:var(--primary-background-color,#151c25);font:var(--nw-fs-text,14px)/1.65 var(--paper-font-body1_-_font-family,Roboto,system-ui,sans-serif);--nk-accent:#a1c9e8;--nk-action-bg:#285f87;--nk-ok:#a1c9e8;--nk-todo:#f2a65a;--nk-border:var(--divider-color,#657386);--nk-muted:var(--secondary-text-color,#bdc5d1);--nk-surface:var(--card-background-color,#222932)}
  :host([data-theme=light]){--nk-accent:#285f87;--nk-ok:#285f87;--nk-todo:#b25a00}
  *{box-sizing:border-box}
  header{background:var(--nk-surface);border-bottom:1px solid var(--nk-border);padding:0 24px;flex-shrink:0}
  .bar{display:flex;gap:12px;align-items:center;padding:8px 0 0}.bar strong{font-size:var(--nw-fs-title,17px)}
  .menu-icon{font-size:0;width:22px;height:20px;display:block;border-top:2px solid currentColor;border-bottom:2px solid currentColor;position:relative}.menu-icon:after{content:'';height:2px;background:currentColor;position:absolute;top:7px;left:0;right:0}
  nav{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
  nav a{border:1px solid transparent;border-radius:8px;margin:8px 0;background:transparent;color:var(--nk-muted);padding:10px 14px;min-height:44px;font:inherit;font-weight:500;cursor:pointer;white-space:nowrap;text-decoration:none;display:inline-flex;align-items:center}
  nav a[aria-current=page]{color:var(--primary-text-color);background:color-mix(in srgb,var(--nk-help-accent) 12%,var(--nk-surface));border-color:color-mix(in srgb,var(--nk-help-accent) 35%,var(--nk-border))}
  .content{flex:1;min-height:0;overflow:auto}
  .content>*:not(main){display:block;height:100%}
  main{max-width:940px;margin:0 auto;padding:32px 28px 64px}
  h1{font-size:var(--nw-fs-case,21px);line-height:1.25;margin:0 0 8px}h2{font-size:var(--nw-fs-case,21px);margin:0}h3{font-size:var(--nw-fs-title,17px);margin:0 0 4px}
  p{margin:8px 0}.muted{color:var(--nk-muted)}
  button,.button{font:inherit;color:inherit;min-height:44px;border:1px solid var(--nk-border);border-radius:8px;background:var(--nk-surface);padding:10px 14px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;flex-shrink:0}
  button.icon{padding:8px;min-width:44px;justify-content:center}
  .primary{background:var(--nk-action-bg);color:#fff;border-color:var(--nk-action-bg);font-weight:600}
  :focus-visible{outline:3px solid var(--nk-accent);outline-offset:3px}
  .brick{border:1px solid var(--nk-border);border-radius:12px;padding:18px 20px;margin:20px 0;background:var(--nk-surface);--nk-level:var(--nk-muted)}
  .brick.ok{--nk-level:var(--nk-ok)}.brick.action{--nk-level:var(--nk-todo)}.brick.action{border-color:color-mix(in srgb,var(--nk-todo) 50%,var(--nk-border))}
  .top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}.version{font-size:var(--nw-fs-text,14px);color:var(--nk-muted)}
  .level{font-weight:600;color:var(--nk-level);display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}.level .summary{color:var(--primary-text-color);font-weight:400}
  .dot{width:10px;height:10px;border-radius:50%;background:var(--nk-level);flex-shrink:0;align-self:center}
  ul{margin:8px 0 12px;padding-left:22px}li{margin:4px 0}
  .links{display:flex;gap:8px;flex-wrap:wrap}.links span{font-size:var(--nw-fs-text,14px);border:1px solid var(--nk-border);border-radius:999px;padding:4px 12px;color:var(--nk-muted)}
  .brick .primary{margin-top:8px}
  .others-title{margin:36px 0 4px}
  .other{display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:1px solid var(--nk-border);padding:16px 0}
  button[role=switch]{gap:10px}.track{width:38px;height:22px;border-radius:11px;background:var(--nk-border);position:relative;flex-shrink:0}.thumb{position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
  button[role=switch][aria-checked=true] .track{background:var(--nk-action-bg)}button[role=switch][aria-checked=true] .thumb{left:19px}button[disabled]{opacity:.6;cursor:default}
  @media(prefers-reduced-motion:reduce){.thumb{transition:none}}
  .notice{padding:14px 16px;border:1px solid var(--nk-border);border-radius:8px}
  @media(max-width:600px){header{padding:0 12px}main{padding:24px 16px 48px}h1{font-size:var(--nw-fs-case,21px)}.brick{padding:16px}.other{flex-direction:column;align-items:flex-start;gap:8px}}
 `,hubStyles,css`
  .nk-body>.brick{border:0;border-radius:0;padding:0;margin:0;background:transparent}
  @media(min-width:760px){header{display:grid;grid-template-columns:auto 1fr;gap:32px;align-items:center;padding:8px 28px}.bar{padding:0}nav a{margin:0}}
  .other{border-top:0;padding:0}.other+.other{margin-top:20px;padding-top:20px;border-top:1px solid var(--nk-border)}
 `,modernStyles,css`
  .nk-lines{list-style:none;margin:0;padding:0}.nk-line{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px;padding:12px 0;border-top:1px solid var(--nk-border)}.nk-line:first-child{border-top:0;padding-top:0}
  .nk-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0;background:var(--nk-muted);margin-top:8px}.ok>.nk-dot{background:var(--nk-ok)}.todo>.nk-dot{background:var(--nk-todo)}
  .nk-line>div{flex:1 1 180px;min-width:0;display:flex;flex-direction:column}.nk-why{font-size:var(--nw-fs-small,12px);color:var(--nk-muted)}.nk-go{white-space:normal;flex-shrink:0;max-width:100%;margin-left:auto}
 :host{position:relative;display:grid;grid-template-columns:264px minmax(0,1fr);height:var(--nk-viewport-height,100dvh);min-height:0;grid-template-rows:minmax(0,1fr)}aside{padding:28px 18px 20px;border-right:1px solid var(--nk-border);overflow:auto;background:var(--nk-surface)}.brand{display:flex;align-items:center;gap:8px;padding:0 4px 26px}.brand strong{font-size:var(--nw-fs-case,21px);letter-spacing:-.04em}.brand button{border:0;padding:8px;min-width:44px}.brand svg{width:25px;height:25px}.brand .nk-logo{width:40px;height:40px;margin:-6px 0 -6px -4px;flex-shrink:0}.brand button{margin-left:auto}.mobile-bar .nk-logo{width:30px;height:30px;flex-shrink:0;margin-right:-4px}nav{display:block;overflow:visible;margin:0 0 20px}nav+nav{border-top:1px solid var(--nk-border);padding-top:18px}.nav-label{margin:0 12px 9px;font-size:var(--nw-fs-label,11px);font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--nk-muted)}nav a{display:flex;gap:12px;align-items:center;border:0;border-radius:24px;margin:3px 0;min-height:44px;padding:9px 13px;font-size:var(--nw-fs-text,14px);white-space:normal}nav a svg{width:19px;height:19px;flex-shrink:0}nav a[aria-current=page]{background:var(--nk-selected);border:0;color:var(--primary-text-color);font-weight:600}@media(hover:hover) and (pointer:fine){nav a:hover{background:var(--nk-selected)}}nav a:active{background:var(--nk-selected)}.content{min-width:0;overflow:auto;height:100%;grid-column:2}.content>*:not(main){height:100%}.mobile-bar,.backdrop{display:none}.theme-label{display:block;margin-bottom:6px}select{width:100%;max-width:460px;min-height:44px;padding:10px 14px;border:1px solid var(--nk-border);border-radius:15px;background:var(--nk-surface);color:inherit;font:inherit}.other{padding:0}.other+ .other{margin-top:20px;padding-top:20px}.nk-home-head{margin-top:0}
 @media(max-width:760px){:host{display:flex;flex-direction:column}.mobile-bar{display:flex;align-items:center;gap:4px;border-bottom:1px solid var(--nk-border);padding:6px 10px;flex-shrink:0}.mobile-bar button{border:0;background:transparent;padding:8px;min-width:44px}.mobile-bar strong{font-size:var(--nw-fs-title,17px)}
  .nk-where{gap:8px;padding:6px 12px 6px 8px!important;border-radius:999px!important;transition:background-color var(--h-fast) var(--h-ease-out)}.nk-where svg{width:18px;height:18px;color:var(--nk-muted);transition:transform var(--h-base) var(--h-ease-out)}.nk-where[aria-expanded=true] svg{transform:rotate(180deg)}.nk-where:active{background:var(--nk-selected)}
  /* Socle 1.23: the drawer opens in 220 ms instead of 280: it is crossed at every change of page on a phone. */
  aside{display:block;position:absolute;inset:0 auto 0 0;width:min(290px,86vw);z-index:21;border-radius:0 24px 24px 0;box-shadow:0 12px 40px #0003;touch-action:pan-y;transform:translateX(-104%);visibility:hidden;transition:transform var(--h-exit) var(--h-ease-sheet),visibility 0s linear var(--h-exit)}
  aside.open{transform:none;visibility:visible;transition:transform var(--h-base) var(--h-ease-sheet),visibility 0s}aside.dragging{transition:none}
  .backdrop{display:block;position:absolute;inset:0;border:0;border-radius:0;background:#0006;z-index:20;width:100%;height:100%;padding:0;min-height:0;opacity:0;visibility:hidden;transition:opacity var(--h-exit) var(--h-ease-out),visibility 0s linear var(--h-exit)}
  .backdrop.open{opacity:1;visibility:visible;transition:opacity var(--h-base) var(--h-ease-out),visibility 0s}
  .content{flex:1;height:auto}.other{gap:12px}.brand{padding-bottom:20px}}
 @media(max-width:760px) and (prefers-reduced-motion:reduce){aside,aside.open{transform:none;transition-property:opacity,visibility}aside{opacity:0}aside.open{opacity:1}}
 .nav-fold{display:flex;align-items:center;justify-content:space-between;width:calc(100% - 12px);min-height:44px;margin:0 0 0 12px;padding:0;border:0;border-radius:0;background:none;font:inherit;font-size:var(--nw-fs-label,11px);font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--nk-muted);cursor:pointer}
 .nav-fold svg{width:16px;height:16px;transition:transform var(--h-base) var(--h-ease-out)}.nav-fold[aria-expanded=false] svg{transform:rotate(-90deg)}nav:has(.nav-fold[aria-expanded=false]){margin-bottom:8px}
 @media(hover:hover) and (pointer:fine){.nav-fold:hover{background:none;color:var(--primary-text-color)}}
 :host{-webkit-tap-highlight-color:transparent}@media(pointer:coarse){select{font-size:16px}}
 `,css`
 /* Socle 1.24: the home's doors. One soft halo per brick, in its own colour; the whole door opens the brick. */
 :host{--nk-door-meteo:oklch(.8 .07 225);--nk-door-confort:oklch(.83 .085 42);--nk-door-energie:oklch(.83 .075 150)}
 :host([data-theme=light]){--nk-door-meteo:oklch(.55 .09 235);--nk-door-confort:oklch(.6 .13 42);--nk-door-energie:oklch(.55 .11 150)}
 .nk-doors-head{flex-wrap:wrap}.nk-net{display:flex;align-items:center;margin:0;font-size:var(--nw-fs-small,12px);font-weight:600;color:var(--nk-muted)}
 .nk-net-node{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid var(--nk-border);border-radius:999px;background:var(--nk-surface)}
 .nk-net-node:before{content:'';width:7px;height:7px;border-radius:50%;background:var(--nk-door,var(--nk-accent))}.nk-net-line{width:18px;height:1px;background:var(--nk-border)}
 [data-slug=meteo]{--nk-door:var(--nk-door-meteo)}[data-slug=confort]{--nk-door:var(--nk-door-confort)}[data-slug=energie]{--nk-door:var(--nk-door-energie)}
 .nk-doors{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-bottom:28px}
 .nk-door{--nk-c:var(--nk-door,var(--nk-accent));position:relative;display:flex;flex-direction:column;gap:10px;min-width:0;padding:22px;border-radius:22px;border:1px solid color-mix(in srgb,var(--nk-c) 22%,var(--nk-border));
  background:radial-gradient(70% 55% at 100% 0%,color-mix(in srgb,var(--nk-c) 14%,transparent),transparent 70%),var(--nk-surface);transition:transform var(--h-base,.2s) var(--h-ease-out,ease),box-shadow var(--h-base,.2s) var(--h-ease-out,ease)}
 .nk-door.action{border-color:color-mix(in srgb,var(--nk-todo) 55%,var(--nk-border))}
 .nk-door-icon{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;color:var(--nk-c);border:1px solid color-mix(in srgb,var(--nk-c) 35%,transparent);background:color-mix(in srgb,var(--nk-c) 8%,var(--nk-surface))}
 .nk-door-icon svg{width:28px;height:28px}
 .nk-door h2{font-size:var(--nw-fs-case,21px);letter-spacing:-.01em;margin:6px 0 0}
 .nk-door-figure{margin:0;line-height:1.3}.nk-door-figure strong{font-size:var(--nw-fs-value,34px);font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.nk-door-figure span,.nk-door-summary{color:var(--nk-muted)}
 .nk-door-summary{margin:0}.nk-door ul{margin:0;padding-left:20px;color:var(--nk-muted)}
 .nk-door-state{margin:auto 0 0;padding-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 .nk-door-pill{display:inline-flex;align-items:center;gap:7px;font-size:var(--nw-fs-small,12px);font-weight:700;padding:3px 10px;border-radius:999px;--nk-l:var(--nk-muted);background:color-mix(in srgb,var(--nk-l) 18%,transparent)}
 .nk-door-pill:before{content:'';width:7px;height:7px;border-radius:50%;background:var(--nk-l)}.ok .nk-door-pill{--nk-l:var(--nk-ok)}.action .nk-door-pill{--nk-l:var(--nk-todo)}
 .nk-door-version{font-size:var(--nw-fs-small,12px);color:var(--nk-muted);font-variant-numeric:tabular-nums}
 .nk-door-open{align-self:flex-start;border:0;background:none;padding:6px 0;min-height:44px;font-weight:700;gap:6px}.nk-door-open svg{width:18px;height:18px}
 .nk-door-open:after{content:'';position:absolute;inset:0;border-radius:inherit}
 @media(hover:hover) and (pointer:fine){.nk-door:hover{transform:translateY(-2px);box-shadow:0 12px 28px -16px color-mix(in srgb,var(--nk-c) 60%,transparent)}.nk-door-open:hover{background:none}}
 @media(prefers-reduced-motion:reduce){.nk-door{transition:none}.nk-door:hover{transform:none}}
 `,motion];
}
if(!customElements.get(ELEMENT))customElements.define(ELEMENT,HestiaShell);
