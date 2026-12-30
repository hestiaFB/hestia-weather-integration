// The « Météo » tab of the shared « Hestia-FB » panel: each place's settings, step by step, then saved at once.
// Hestia Weather computes everything (draft.py): this page shows the draft, sends each change and saves it.
import {LitElement,html,unsafeCSS,nothing,type TemplateResult,type PropertyValues} from 'lit';
import {customElement,property,state} from 'lit/decorators.js';
import {live} from 'lit/directives/live.js';
import styles from './styles.css';
import {frame,hubStyles,modernStyles,helpTip,pageHead,todoLists,listSection,listRow,moreRow,tabBar,saveBar,toggle,kpis,stepFooter,leaveNotice,detectedFrame,removeBlock,pageStyles,aboutPage,hassChanged,SOCLE,setLanguage,addDictionary,wordsReady,t,fr,type NkLine,type NkLevel} from './socle/ui';
import {placeSection,quizScreen,trustSection,questionBody,questions as placeQuestions,type PlaceTool} from './emplacement';
import {guideFrame,welcome,askOf,guideScreens,nextScreen,sensorsToCheck,toCheck,type GuideScreen} from './guide';
import {extensionList,extensionPage,type ExtContext} from './extensions';
import {NONE,stages,intros,extensionGroups,extensionSwitch,enabledKeys,provenance,sameSet,entityLine,grouped,capital,type Change,type Choice,type DraftReply,type Entity,type Field,type Hass,type Place,type Places,type Sources,type View,type Extension,type Official,type RenamePreview,type RenameReply,type RenameUse} from './model';

// Weather's words beside the hub's (socle 1.13): French in the code, English for any language without a dictionary.
// Loaded only for a Home Assistant in English or German (socle 1.23, PLAN-OPTIMISATION-HUB.md point 10).
addDictionary('en',()=>import('./i18n-en').then(m=>m.PANEL_EN));
addDictionary('de',()=>import('./i18n-de').then(m=>m.PANEL_DE));
const categories=['sources','station','air','pollens','entites','recapitulatif','eau-jardin','extensions','etat'];
// The extensions have their own page (socle 1.12): a place's steps no longer show them.
const order=[0,1,2,3,6,4,5];
// A place's tabs (socle 1.21, like a Confort room): its settings, then its state; a new place ends on « Récapitulatif ».
const sections=[{stage:0,label:fr('Sources')},{stage:1,label:fr('Station')},{stage:2,label:fr('Air')},{stage:3,label:fr('Pollens')},{stage:6,label:fr('Eau et jardin')},{stage:4,label:fr('Entités')},{stage:8,label:fr('État')}];
const createSections=order.map(stage=>sections.find(x=>x.stage===stage)??{stage,label:fr('Récapitulatif')});
const repository='https://github.com/hestiaFB/hestia-weather-integration';
const sectionStage=(section:string)=>categories.indexOf(section);
const hacsUrl=(url:string)=>{const [owner,repository]=url.replace('https://github.com/','').split('/');return `https://my.home-assistant.io/redirect/hacs_repository/?owner=${owner}&repository=${repository}&category=integration`;};

let pickerLoad:Promise<string|null>|undefined;
/** Home Assistant's own entity picker (filtered list with a search), as in Hestia Confort and Hestia Énergie. HA loads
    it lazily: a card editor makes it available to this page. Without it, the plain list remains. */
function loadPicker():Promise<string|null>{
 pickerLoad??=(async()=>{
  const tag=()=>customElements.get('ha-selector')?'ha-selector':customElements.get('ha-entity-picker')?'ha-entity-picker':null;
  if(tag())return tag();
  try{const helpers=await (window as unknown as {loadCardHelpers?:()=>Promise<{createCardElement:(c:object)=>Promise<HTMLElement>}>}).loadCardHelpers?.();
   if(helpers)for(const config of [{type:'tile',entity:'sun.sun'},{type:'entities',entities:['sun.sun']}]){const card=await helpers.createCardElement(config);await (card.constructor as unknown as {getConfigElement?:()=>Promise<unknown>}).getConfigElement?.();if(tag())break;}}
  catch{/* the plain list remains */}
  for(let i=0;i<30&&!tag();i++)await new Promise(r=>setTimeout(r,100));
  return tag();
 })();
 return pickerLoad;
}

@customElement('hestia-weather-setup')
export class WeatherSetup extends LitElement {
 static styles=[unsafeCSS(styles),hubStyles,modernStyles,pageStyles];
 @property({attribute:false}) hass?:Hass;
 @property({attribute:false}) route?:{prefix?:string;path:string};
 @property({type:Boolean}) narrow=false;
 @state() private places?:Places;
 @state() private entryId:string|null=null;
 @state() private editing=false;
 @state() private draft?:Sources;
 @state() private view?:View;
 @state() private stage=0;
 @state() private enabled:string[]=[];
 @state() private busy=false;
 @state() private pickerTag:string|null=null;
 @state() private error='';
 @state() private saved='';
 @state() private confirmLeave=false;
 @state() private placeTitle='';
 @state() private extensionId='';
 // The pages of every Hestia-FB brick (socle 1.21): its overview, its places, its settings, its extensions, and one place.
 @state() private page:'home'|'places'|'extensions'|'about'='home';
 // The Extensions page reads each place's draft: its switches change and save that place at once.
 @state() private extViews=new Map<string,{draft:Sources;view:View;enabled:string[]}>();
 @state() private confirmRemove=false;
 // The questionnaire of Station › Emplacement, one question a screen; null when not open.
 @state() private quizStep:number|null=null;
 // What a tap on the rose of the questionnaire places (the house or a hindered side); undefined: as the answers say.
 @state() private placeTool?:PlaceTool;
 // Where the questionnaire was opened: the overview (saved at its end, back to the overview) or the Station tab.
 private quizFrom:'home'|'station'='station';
 // The installation guide (guide.ts): the key of its screen, null when not open; where it was opened, to go back there.
 @state() private guideAt:string|null=null;
 private guideFrom:'home'|'place'='home';
 // Renaming the entities « hestia_weather » (Réglages généraux): read when the page opens, shown only to a home that has old ids.
 @state() private rename?:RenamePreview;
 @state() private renameShown=false;
 @state() private renameAsk=false;
 @state() private renameDone:string[]=[];
 private renameRead=false;
 private routeHandled:string|undefined;
 private routeGeneration=0;
 private drafts=new Map<string,{draft:Sources;view:View;stage:number;enabled:string[];error:string;initial:string;initialEnabled:string[];savedOptions?:Sources;touched:Set<string>;placeTitle:string}>();
 private initial='';
 private initialEnabled:string[]=[];
 private savedOptions?:Sources;
 private touched=new Set<string>();
 private generation=0;
 private beforeUnload=(e:BeforeUnloadEvent)=>{if(this.dirty()||[...this.drafts.values()].some(d=>JSON.stringify(d.draft)!==d.initial||!sameSet(d.enabled,d.initialEnabled))){e.preventDefault();e.returnValue='';}};
 // The words of a language arrive after the page (socle 1.23): drawn again with them.
 private words=()=>this.requestUpdate();
 connectedCallback(){super.connectedCallback();void loadPicker().then(tag=>{this.pickerTag=tag;});window.addEventListener('beforeunload',this.beforeUnload);window.addEventListener('hestia-words',this.words);}
 disconnectedCallback(){super.disconnectedCallback();this.routeGeneration++;if(this.busy)this.routeHandled=undefined;window.removeEventListener('beforeunload',this.beforeUnload);window.removeEventListener('hestia-words',this.words);}
 // Home Assistant hands a new `hass` at every change of state in the home: this tab shows none, it only redraws for its language,
 // its theme or a new connection (socle 1.23, PLAN-OPTIMISATION-HUB.md point 7).
 protected shouldUpdate(changed:PropertyValues){return !(changed.size===1&&changed.has('hass'))||hassChanged(changed.get('hass') as Hass|undefined,this.hass,[],this.hassSeen);}
 private hassSeen={};
 protected updated(changed:PropertyValues){
  // The hub's words (socle 1.13) follow Home Assistant's language.
  // Its places come back from Weather in the new language too: they are read again.
  if(setLanguage(this.hass?.language)){this.requestUpdate();if(this.places&&!this.busy)void this.load();}
  this.setAttribute('data-theme',this.hass?.themes?.darkMode===false?'light':'dark');
  if(this.hass&&!this.places&&!this.busy&&!this.error)void this.load();
  if(changed.has('route')&&this.places)void this.followRoute();
  // The entities' name is said on the overview while some keep the former one, and on « À propos » once renamed.
  if((this.page==='home'||this.page==='about')&&!this.editing&&this.hass&&!this.renameRead){this.renameRead=true;void this.readRename();}
 }
 /** A command of Weather, answered in the panel's language (engine/i18n.py). */
 private ws<T>(msg:Record<string,unknown>){return this.hass!.callWS<T>({...msg,language:this.hass!.language});}
 private message(e:unknown){return typeof e==='object'&&e&&'message' in e?String((e as {message:unknown}).message):t('Home Assistant ne répond pas. Réessayez.');}
 private async load(){
  this.busy=true;
  try{[this.places]=await Promise.all([this.ws<Places>({type:'hestia_weather/panel/places'}),wordsReady()]);this.error='';await this.followRoute();}
  catch(e){this.error=this.message(e);}
  finally{this.busy=false;}
  // A place restarting after a save: look again in a moment, a few times at most.
  if(this.places?.places.some(p=>!p.loaded&&!p.failed)&&this.retries<10){this.retries++;setTimeout(()=>{if(!this.editing)void this.load();},2000);}
  else this.retries=0;
 }
 private retries=0;
 private dirty(){return !!this.draft&&(JSON.stringify(this.draft)!==this.initial||!sameSet(this.enabled,this.initialEnabled));}
 /** How many settings differ from the saved place, for the save bar (socle 1.21). */
 private changeCount(){if(!this.draft||!this.initial)return 0;const before=JSON.parse(this.initial) as Record<string,unknown>,now=this.draft as unknown as Record<string,unknown>;
  return [...new Set([...Object.keys(before),...Object.keys(now)])].filter(k=>JSON.stringify(before[k])!==JSON.stringify(now[k])).length+(sameSet(this.enabled,this.initialEnabled)?0:1);}
 /** « Annuler »: the place as it is saved, read again. */
 private revert(){if(!this.entryId)return;this.drafts.delete(this.entryId);void this.open(this.entryId,this.stage,false);}
 private top(){this.scrollTop=0;this.renderRoot.querySelector('main')?.scrollIntoView?.({block:'start'});}

 private path(path:string){if(!this.isConnected)return;this.routeHandled=path?'/'+path:'';this.extensionId=path.startsWith('extensions/')?path.split('/')[1]:'';this.page=path==='lieux'?'places':path.split('/')[0]==='extensions'?'extensions':path==='a-propos'?'about':'home';history.pushState(null,'',(this.route?.prefix??'/hestia/meteo')+(path?'/'+path:''));window.dispatchEvent(new CustomEvent('location-changed'));}
 private remember(){if(this.draft&&this.view)this.drafts.set(this.entryId??'nouveau',{draft:this.draft,view:this.view,stage:this.stage,enabled:this.enabled,error:this.error,initial:this.initial,initialEnabled:this.initialEnabled,savedOptions:this.savedOptions,touched:this.touched,placeTitle:this.placeTitle});}
 private async followRoute(){
  const path=this.route?.path??'';if(path===this.routeHandled)return;this.routeHandled=path;this.routeGeneration++;
  // /reglages: the places to set; /<place>/<step>: one place, step by step (/nouveau/… for a new one).
  // Former addresses: /reglages/<step>/<place> and /<step> (the menu of 2.8) still lead to the same pages.
  const parts=path.split('/').filter(Boolean);this.remember();this.guideAt=null;
  const legacy=parts[0]==='reglages'&&parts.length>=3,id=legacy?parts[2]:parts[0]&&!['reglages','lieux','a-propos'].includes(parts[0])&&!categories.includes(parts[0])?parts[0]:undefined;
  const stage=id?sectionStage((legacy?parts[1]:parts[1])??'sources'):-1;
  this.page=parts[0]==='extensions'||parts[1]==='extensions'?'extensions':!id&&parts[0]==='lieux'?'places':'home';
  // « À propos », a page of every brick's menu (socle 1.22).
  if(parts[0]==='a-propos'&&!parts[1]){this.page='about';this.editing=false;this.draft=undefined;this.view=undefined;return;}
  if(this.page==='extensions'){this.extensionId=parts[0]==='extensions'?parts[1]??'':'';this.editing=false;this.draft=undefined;this.view=undefined;void this.loadExtensions();return;}
  const target=id;
  if(target&&parts[1]==='guide'&&(target==='nouveau'||this.places?.places.some(p=>p.entry_id===target))){this.guideFrom='home';await this.openGuide(target==='nouveau'?null:target,false);return;}
  if(target&&target!=='nouveau'&&parts[1]==='emplacement'&&this.places?.places.some(p=>p.entry_id===target)){await this.openQuiz(target,false);return;}
  if(stage>=0&&target){
   const cached=this.drafts.get(target);if(cached){Object.assign(this,cached);this.entryId=target==='nouveau'?null:target;this.stage=stage;this.editing=true;return;}
   if(target==='nouveau'||this.places?.places.some(p=>p.entry_id===target)){await this.open(target==='nouveau'?null:target,stage,false);return;}
  }
  this.editing=false;this.draft=undefined;this.view=undefined;this.confirmLeave=false;this.error='';
 }
 // ---- Opening, changing, saving ----
 private async open(entryId:string|null,stage=0,route=true){
  const cached=this.drafts.get(entryId??'nouveau');if(route&&cached){Object.assign(this,cached);this.entryId=entryId;this.stage=stage;this.editing=true;this.path((entryId??'nouveau')+'/'+categories[stage]);return;}
  const generation=this.routeGeneration;
  this.busy=true;this.error='';this.saved='';
  try{
   const reply=await this.ws<DraftReply&{saved:Sources|null}>({type:'hestia_weather/panel/open',...(entryId?{entry_id:entryId}:{})});
   if(generation!==this.routeGeneration)return;
   this.placeTitle=this.places?.places.find(p=>p.entry_id===entryId)?.title??'';
   this.entryId=entryId;this.draft=reply.draft;this.view=reply.view;this.stage=stage;this.editing=true;this.touched=new Set();
   // Leaving asks first once something changed since opening; a new place always does.
   this.initial=entryId?JSON.stringify(reply.draft):'';
   this.savedOptions=reply.saved??undefined;
   this.enabled=enabledKeys(reply.view);this.initialEnabled=[...this.enabled];
   if(route)this.path((entryId??'nouveau')+'/'+categories[stage]);
   await this.updateComplete;this.top();
  }catch(e){this.error=this.message(e);}
  finally{this.busy=false;}
 }
 private async change(change:Change){
  if(!this.draft||this.busy)return;
  const generation=++this.generation,owner=this.entryId??'nouveau';this.busy=true;this.error='';
  if(change.key)this.touched.add(change.key);
  try{
   const reply=await this.ws<DraftReply>({type:'hestia_weather/panel/change',draft:this.draft,change,...(this.entryId?{entry_id:this.entryId}:{})});
   if(!this.editing||(this.entryId??'nouveau')!==owner){const cached=this.drafts.get(owner);if(cached)this.drafts.set(owner,{...cached,draft:reply.draft,view:reply.view,error:reply.error});return;}
   if(generation!==this.generation)return;
   this.draft=reply.draft;this.view=reply.view;this.error=reply.error;
  }catch(e){this.error=this.message(e);}
  finally{if(generation===this.generation)this.busy=false;}
 }
 private set(key:string,value:unknown){void this.change({op:'set',key,value});}
 private async save(){
  if(!this.draft)return;
  const generation=this.routeGeneration;this.busy=true;this.error='';
  try{
   await this.ws({type:'hestia_weather/panel/save',draft:this.draft,...(this.entryId?{entry_id:this.entryId,enabled:this.enabled}:{})});
   if(generation!==this.routeGeneration){this.places=undefined;return;}
   const title=this.view?.title??'',created=!this.entryId;
   this.close(this.guideAt!==null||this.quizFrom==='home'&&this.quizStep!==null?'':'lieux');
   this.saved=created?t('{name} est créé : ses entités apparaissent dans quelques secondes.',{name:title})
    :t('{name} est enregistré : le lieu redémarre avec ses nouveaux réglages, la carte suit dans quelques secondes.',{name:title});
   this.places=undefined;
  }catch(e){this.error=this.message(e);}
  finally{this.busy=false;}
 }
 /** « Supprimer ce lieu »: the place and its entities go; the station's sensors stay in Home Assistant. */
 private async removePlace(){
  if(!this.entryId)return;const title=this.placeTitle||this.view?.title||'';
  this.busy=true;this.error='';
  try{await this.ws({type:'hestia_weather/panel/remove',entry_id:this.entryId});this.confirmRemove=false;this.close();this.saved=t('« {name} » est supprimé. Les capteurs de votre station n’ont pas été touchés.',{name:title});this.places=undefined;}
  catch(e){this.error=this.message(e);}finally{this.busy=false;}
 }
 private close(to='lieux'){this.confirmRemove=false;this.quizStep=null;this.guideAt=null;this.drafts.delete(this.entryId??'nouveau');this.path(to);this.editing=false;this.draft=undefined;this.view=undefined;this.confirmLeave=false;this.error='';void this.updateComplete.then(()=>{this.top();});}
 private leave(){if(this.dirty()&&!this.confirmLeave){this.confirmLeave=true;return;}this.close();}
 private go(stage:number){this.stage=stage;this.quizStep=null;this.guideAt=null;this.path((this.entryId??'nouveau')+'/'+categories[stage]);void this.updateComplete.then(()=>{this.top();});}

 // ---- Pieces: each setting is a row, as in Confort (socle 1.21) ----
 /** An entity's state in the user's words: Home Assistant's own translation when it has one, never « partlycloudy ». */
 private stateText(o:Entity){const h=this.hass as (Hass&{states?:Record<string,unknown>;formatEntityState?:(s:unknown)=>string})|undefined,st=h?.states?.[o.id];
  try{return st&&h?.formatEntityState?h.formatEntityState(st):o.state;}catch{return o.state;}}
 /** The choices of one source (station, air, pollens): one row each, a radio on the right; one not yet installed says how to get it. */
 private choiceRows(name:string,choices:Choice[],value:string,pick:(v:string)=>void,extensions:Extension[]=[]){
  return choices.map(c=>{const e=extensions.find(e=>e.id===c.value||e.id==='atmo-'+name&&c.value==='atmo'),on=c.value===value,off=c.available===false,id=`c-${name}-${c.value}`;
   const why=off?(e&&!e.installed?html`${t('Pas encore installée')}${e.url?html` · <a href=${e.url} target="_blank" rel="noreferrer">${t('Comment l’installer')}</a>`:nothing}`:t('Aucune donnée détectée pour cette source')):'';
   return listRow({name:c.label,label:html`<label for=${id}>${on?html`<strong>${c.label}</strong>`:c.label}</label>`,sub:c.hint||why?html`${c.hint??''}${c.hint&&why?' · ':''}${why}`:undefined,
    value:html`<input type="radio" class="nk-radio" id=${id} name=${name} .checked=${on} ?disabled=${off||this.busy} @change=${()=>pick(c.value)}>`});});
 }
 /** An integration the step needs: a row only when it is missing or gives nothing. */
 private integrationRow(e:Extension|undefined,available=true){
  if(!e||e.installed&&available)return [];
  return [listRow({label:e.name,sub:e.installed?t('Aucune donnée détectée pour cette source'):e.install,
   value:html`<a href=${e.installed?'/config/integrations':e.url} target="_blank" rel="noreferrer">${e.installed?t('Appareils et services'):t('Comment l’installer')}</a>`})];
 }
 private refreshSources(){return html`<button class="link" ?disabled=${this.busy} @click=${()=>void this.change({op:'redetect',value:'weather'})}>${t('Actualiser la détection')}</button>`;}
 /** One entity to choose: its name and state in the list, under the label what it is for and what to check; how to get it behind its ⓘ. */
 private field(f:Field):TemplateResult{
  const origin=provenance(f.key,f.value,this.savedOptions,this.touched);
  const opt=(o:Entity)=>{const st=this.stateText(o);return html`<option value=${o.id} ?selected=${o.id===f.value}>${o.name}${st?` · ${st}`:''}</option>`;};
  // Home Assistant's picker with its search, limited to the sensors that fit (never another device's settings or
  // diagnostics, nor a hidden entity); the one already chosen always stays; its cross clears it. Else the plain list.
  const reg=(this.hass as (Hass&{entities?:Record<string,{entity_category?:string|null;hidden?:boolean}>})|undefined)?.entities;
  const usable=(id:string)=>{const e=reg?.[id];return !e||(!e.entity_category&&!e.hidden);};
  const ids=[...new Set([...(f.value?[f.value]:[]),...f.options.map(o=>o.id).filter(usable)])];
  const changed=(e:CustomEvent)=>{const v=e.detail?.value;this.set(f.key,typeof v==='string'?v:'');};
  const empty=f.options.length?t('— Aucun —'):t('— Aucun capteur trouvé —');
  const select=this.pickerTag==='ha-selector'
   ?html`<ha-selector .hass=${this.hass} .selector=${{entity:{include_entities:ids}}} .value=${live(f.value??'')} .required=${false} .label=${''} .placeholder=${empty} .disabled=${this.busy} @value-changed=${changed}></ha-selector>`
   :this.pickerTag==='ha-entity-picker'
   ?html`<ha-entity-picker .hass=${this.hass} .includeEntities=${ids} .value=${live(f.value??'')} .required=${false} .label=${''} .placeholder=${empty} .disabled=${this.busy} @value-changed=${changed}></ha-entity-picker>`
   :html`<select aria-label=${f.label} ?disabled=${this.busy} @change=${(e:Event)=>this.set(f.key,(e.target as HTMLSelectElement).value)}>
   <option value="" ?selected=${!f.value}>${empty}</option>
   ${grouped(f).map(g=>g.label?html`<optgroup label=${g.label}>${g.options.map(opt)}</optgroup>`:g.options.map(opt))}</select>`;
  const missing=f.entity?.missing?t('{name} est introuvable.',{name:f.entity.name||f.entity.id}):'',warn=[missing,f.warning].filter(Boolean);
  const check=warn.length||origin||f.better,sub=f.use||check?html`${f.use}${f.use&&check?html`<br>`:nothing}${warn.map(x=>html`<span class="warn">${x}</span> `)}${origin?html`<span>${origin}</span> `:nothing}${f.better?html`<button class="link" ?disabled=${this.busy} @click=${()=>this.set(f.key,f.better!.id)}>${t('Choisir « {name} » à la place',{name:f.better.name})}</button>`:nothing}`:undefined;
  return listRow({name:f.label,label:html`${f.label}${f.help?helpTip(f.label,f.help,''):nothing}`,sub,level:warn.length?'todo':undefined,value:select});
 }
 /** A source with a sensor to choose or already chosen; without one, how to install it is said on its own line. */
 private offered(f:Field|undefined){return f&&(f.value||f.options.length)?[this.field(f)]:[];}
 private textRow(key:string,label:string,value:string,placeholder:string,use:string){
  return listRow({name:label,label,sub:use,value:html`<input aria-label=${label} .value=${value} placeholder=${placeholder} ?disabled=${this.busy} @change=${(e:Event)=>this.set(key,(e.target as HTMLInputElement).value.trim())}>`});
 }
 private zoneRow(label:string,areas:Choice[],value:string,pick:(v:string)=>void,hint?:string){
  return listRow({name:label,label,sub:hint,value:html`<select aria-label=${label} ?disabled=${this.busy} @change=${(e:Event)=>pick((e.target as HTMLSelectElement).value)}>${areas.map(x=>html`<option value=${x.value} ?selected=${x.value===value}>${x.label}</option>`)}</select>`});
 }
 // What the step is for, behind one ⓘ.
 private intro(){return html`<div class="nk-step-help">${helpTip(t('Comprendre cette étape'),html`<ul>${intros[this.stage].map(line=>html`<li>${t(line)}</li>`)}</ul>`,t('À quoi sert cette étape ?'))}</div>`;}
 // The common bottom of a step (socle 1.12): back, « Continuer », and « Enregistrer » for a place that exists.
 private bottom(){
  const at=order.indexOf(this.stage),saveDisabled=this.busy||!this.draft?.weather_entity;
  if(this.entryId)return saveBar({count:this.changeCount(),busy:saveDisabled,cancel:()=>this.revert(),save:()=>void this.save()});
  return stepFooter({previous:at>0?{label:t('Étape précédente'),onClick:()=>this.go(order[at-1]),disabled:this.busy}:undefined,
   next:this.stage!==5?{label:t('Continuer'),onClick:()=>this.go(order[Math.min(at+1,order.length-1)]),disabled:this.busy}:undefined,
   save:this.stage===5?{label:t('Créer ce lieu'),onClick:()=>void this.save(),disabled:saveDisabled}:undefined});
 }

 // ---- The steps ----
 /** « Prévisions du lieu »: the weather service, the only source required, and the place's name. */
 private forecastSection(v:View){const p=v.prevision;
  return listSection(t('Prévisions du lieu'),[...this.integrationRow(v.extensions?.find(e=>e.id==='meteo_france')),this.field(p.fields[0]),
   this.textRow('location',t('Nom du lieu'),p.location,p.location_placeholder,t('Affiché en tête de la carte. Vide : le nom vient du service météo.'))]);}
 /** The alerts of the Sources tab: vigilance and season, storms, fires and floods (the water has its own tab). */
 private alertSections(v:View){const p=v.prevision,lightning=p.fields.find(f=>f.key==='lightning_entity'),fire=p.fields.find(f=>f.key==='fire_entity'),river=p.fields.find(f=>f.key==='river_entity');
  const ext=(id:string)=>v.extensions?.find(e=>e.id===id);
  const risks=[...this.integrationRow(ext('pyroveille'),!!fire?.options.length),...this.offered(fire),
   ...this.integrationRow(ext('crueveille'),!!river?.options.length),...this.offered(river)];
  return html`${listSection(t('Alertes et saison'),p.fields.slice(1).filter(f=>!['water_restriction_entity','lightning_entity','fire_entity','river_entity'].includes(f.key)&&(f.key!=='season_entity'||this.offered(f).length)).map(f=>this.field(f)))}
   ${listSection(t('Orages et éclairs'),[...this.integrationRow(ext('blitzortung'),!!lightning?.options.length),...this.offered(lightning)])}
   ${risks.length?listSection(t('Feux et crues'),risks):nothing}`;}
 /** « Où montrer les alertes » (issue #22): for each kind, everywhere, on the timeline only, or on no card. The cards apply it. */
 private placesSection(v:View){const a=v.alert_places;if(!a)return nothing;
  return listSection(t('Où montrer les alertes'),this.placesRows(a),{help:this.placesHelp()});}
 private placesRows(a:NonNullable<View['alert_places']>){return a.kinds.map(k=>{const value=a.values[k.value]??'all';
   return listRow({name:k.label,label:k.label,value:html`<select aria-label=${k.label} ?disabled=${this.busy} @change=${(e:Event)=>void this.change({op:'alert_place',key:k.value,value:(e.target as HTMLSelectElement).value})}>${a.choices.map(c=>html`<option value=${c.value} ?selected=${c.value===value}>${c.label}</option>`)}</select>`});});}
 private placesHelp(){return html`<ul><li>${t('Partout : la frise, la Mini, la carte Alerte et la tuile.')}</li><li>${t('Frise seulement : l’alerte reste dans la frise, mais ne prend jamais la Mini ni la carte Alerte.')}</li><li>${t('Jamais : elle ne s’affiche sur aucune carte. Ses capteurs restent, pour vos automatisations.')}</li></ul>`;}
 /** The same in the Sources tab, folded: most homes leave every alert everywhere. */
 private placesFold(v:View){const a=v.alert_places;if(!a)return nothing;
  const n=a.kinds.filter(k=>(a.values[k.value]??'all')!=='all').length;
  return listSection('',moreRow(t('Où montrer les alertes'),n?n>1?t('{n} changées',{n}):t('{n} changée',{n}):t('Toutes partout'),html`<div class="nk-more-note">${this.placesHelp()}</div>${this.placesRows(a)}`));}
 private prevision(v:View){const p=v.prevision;
  return html`${this.forecastSection(v)}${this.alertSections(v)}${this.placesFold(v)}
   ${listSection('',moreRow(t('Réglages avancés'),'',html`${p.advanced.map(f=>this.field(f))}${this.textRow('forecast_source',t('Nom de la source des prévisions'),p.forecast_source,'',t('Écrit sur la carte à côté des prévisions. Vide : le nom du service, s’il est reconnu.'))}`))}
   ${this.refreshSources()}${this.bottom()}`;
 }
 /** « Votre station »: its model (or none) and, with one, its device. */
 private stationHead(v:View){const s=v.station;
  return listSection(t('Votre station'),[...this.choiceRows('model',s.models,s.model,m=>void this.change({op:'station',value:m})),
   ...(s.model!==NONE?[listRow({name:t('Appareil'),label:t('Appareil'),sub:html`${t('Limite les capteurs proposés à cet appareil.')} ${t('Reconnue : {name}',{name:s.profile})}`,
    value:html`<select aria-label=${t('Appareil')} ?disabled=${this.busy} @change=${(e:Event)=>void this.change({op:'device',value:(e.target as HTMLSelectElement).value})}>${s.devices.map(d=>html`<option value=${d.value} ?selected=${d.value===s.device}>${d.label}</option>`)}</select>`})]:[])]);}
 /** « Historique de la station »: whether the station's history is read. */
 private historySection(v:View){const s=v.station;
  return listSection(t('Historique de la station'),[listRow({name:t('Calculer depuis l’historique'),label:t('Calculer depuis l’historique'),sub:s.history_help,
   value:toggle(t('Calculer depuis l’historique'),s.history,on=>this.set('station_history',on),this.busy)})]);}
 /** A subject of the station: a row for each sensor to choose or chosen; those Home Assistant does not have, on one line. */
 private groupRows(g:{fields:Field[]}){
  const has=(f:Field)=>!!f.value||!!f.options.length||!!f.warning,none=g.fields.filter(f=>!has(f));
  return [...g.fields.filter(has).map(f=>this.field(f)),
   ...(none.length?[listRow({label:html`<span class="muted">${t('Aucun capteur trouvé pour : {list}',{list:none.map(f=>f.label).join(', ')})}</span>`})]:[])];}
 private station(v:View){const s=v.station;
  const place=s.place?{view:s.place,busy:this.busy,answer:(key:string,value:unknown)=>void this.change({op:'place',key,value})}:null;
  const head=this.stationHead(v);
  if(s.model===NONE)return html`${head}<p class="muted">${t('Sans station, Hestia Weather s’appuie sur le service météo seul : pas de pluie mesurée, pas d’alerte de la station.')}</p>${this.bottom()}`;
  const filled=(g:{fields:Field[]})=>t('{n} sur {total}',{n:g.fields.filter(f=>f.value).length,total:g.fields.length});
  // The first groups open; the others fold into « Autres mesures », unless one has something to check.
  const open=s.groups.filter((g,i)=>i<3||g.fields.some(f=>f.warning)),folded=s.groups.filter((g,i)=>i>=3&&!g.fields.some(f=>f.warning));
  return html`${head}${open.map(g=>listSection(g.title,this.groupRows(g),{more:filled(g)}))}
   ${folded.length?listSection(t('Autres mesures'),folded.map(g=>moreRow(g.title,filled(g),this.groupRows(g)))):nothing}
   ${this.historySection(v)}
   ${place?placeSection({...place,quiz:(step?:number)=>{this.quizFrom='station';this.placeTool=undefined;this.quizStep=step??this.firstQuestion();}}):nothing}
   <button class="link" ?disabled=${this.busy} @click=${()=>void this.change({op:'redetect',value:'station'})}>${t('Rechercher à nouveau les capteurs')}</button>${this.bottom()}`;
 }
 private airSection(v:View){const a=v.air;
  return listSection(t('Source de qualité de l’air'),[...this.choiceRows('air',a.sources,a.value,x=>void this.change({op:'air',value:x}),extensionGroups(v.extensions??[]).find(g=>g.key==='air')?.items),
   ...(a.value==='atmo'&&a.areas.length?[this.zoneRow(t('Zone Atmo France'),a.areas,a.area,x=>void this.change({op:'air',value:'atmo',area:x}),t('L’indice de l’air affiché est celui de cette zone.'))]:[]),
   ...(a.value==='waqi'&&a.stations.length?[this.zoneRow(t('Station WAQI'),a.stations,a.station,x=>void this.change({op:'air',value:'waqi',area:x}),t('L’indice de l’air affiché vient de cette station.'))]:[])]);
 }
 private air(v:View){return html`${this.airSection(v)}${this.refreshSources()}${this.bottom()}`;}
 private pollenSections(v:View){
  const p=v.pollen,chosen=p.species.filter(s=>s.chosen).map(s=>s.id);
  const flip=(id:string,on:boolean)=>void this.change({op:'pollens',value:on?[...chosen,id]:chosen.filter(x=>x!==id)});
  const source=[...this.choiceRows('pollen',p.sources,p.value,x=>void this.change({op:'pollen',value:x}),extensionGroups(v.extensions??[]).find(g=>g.key==='pollen')?.items),
   ...(p.value==='atmo'&&p.areas.length?[this.zoneRow(t('Zone Atmo France des pollens'),p.areas,p.area,x=>void this.change({op:'pollen',value:'atmo',area:x}),t('Les niveaux de pollens affichés sont ceux de cette zone.'))]:[]),
   ...(p.value==='swiss_pollen'&&p.stations.length?[this.zoneRow(t('Station Swiss Pollen'),p.station?p.stations:[{value:'',label:t('Choisir une station…')},...p.stations],p.station,x=>void this.change({op:'pollen_station',value:x}),t('Mesures actuelles, sans prévision pour demain. Les niveaux d’une station hors service restent indisponibles.'))]:[]),
   ...(p.value==='kleenex_pollenradar'&&p.stations.length?[this.zoneRow(t('Lieu Kleenex / Scottex'),p.station?p.stations:[{value:'',label:t('Choisir un lieu…')},...p.stations],p.station,x=>void this.change({op:'pollen_station',value:x}),t('Niveaux de faible à très élevé, aujourd’hui et demain. Les données trop anciennes restent indisponibles.'))]:[])];
  return html`${listSection(t('Source des pollens'),source)}
   ${p.species.length?listSection(p.value==='kleenex_pollenradar'?t('Espèces et groupes suivis'):t('Espèces suivies'),p.species.map(sp=>listRow({name:sp.label,label:sp.label,
     sub:sp.chosen&&!sp.available?html`<span class="warn">${t('Ne répond pas pour l’instant (hors saison ?).')}</span>`:this.stateText(sp)||t('indisponible'),value:toggle(sp.label,sp.chosen,on=>flip(sp.id,on),this.busy)})),
    {help:html`<p>${t('Tous les capteurs trouvés pour ce lieu sont proposés ; décochez ceux qui ne vous concernent pas.')}</p>`}):nothing}
   ${p.risk?listSection(p.risk.label,[this.field(p.risk)]):nothing}`;
 }
 private pollen(v:View){return html`${this.pollenSections(v)}${this.refreshSources()}${this.bottom()}`;}
 /** A new place: the families of entities to create. */
 private familiesSection(v:View){const e=v.entities,chosen=e.families.filter(f=>f.chosen).map(f=>f.key);
  return listSection(t('Familles d’entités'),e.families.map(f=>listRow({name:f.name,label:f.name,sub:f.hint||undefined,
    value:toggle(f.name,!!f.chosen,on=>void this.change({op:'families',value:on?[...chosen,f.key]:chosen.filter(x=>x!==f.key)}),this.busy)})),
   {help:html`<p>${t('Choisissez les familles à créer ; vous pourrez ensuite régler leurs entités une par une.')}</p>`});}
 private entities(v:View){
  const e=v.entities;
  if(e.new)return html`${this.familiesSection(v)}${this.bottom()}`;
  const flip=(key:string,on:boolean)=>{this.enabled=on?[...this.enabled,key]:this.enabled.filter(k=>k!==key);};
  return html`${e.families.map((f,n)=>{const items=f.entities??[],on=items.filter(i=>this.enabled.includes(i.key)).length;
    return listSection(f.name,items.map(i=>listRow({name:i.name,label:i.name,sub:i.hint||i.need?html`${i.hint}${i.hint&&i.need?' · ':''}${i.need?html`<span class=${i.optional?'':'warn'}>${i.need}</span>`:nothing}`:undefined,
     value:toggle(i.name,this.enabled.includes(i.key),x=>flip(i.key,x))})),{more:t('{n} sur {total}',{n:on,total:items.length}),help:n?undefined:html`<p>${t('Une entité décochée disparaît de Home Assistant.')}</p>`});})}
   ${this.bottom()}`;
 }
 private waterSection(v:View){const f=v.prevision.fields.find(x=>x.key==='water_restriction_entity');
  return listSection(t('Restrictions d’eau'),[...this.integrationRow(v.extensions?.find(e=>e.id==='vigieau'),!!f?.options.length),...this.offered(f)]);}
 private water(v:View){return html`${this.waterSection(v)}${this.refreshSources()}${this.bottom()}`;}
 // ---- The Extensions page: Hestia-FB's own bricks, then the integrations of Home Assistant, place by place ----
 private async loadExtensions(){
  const places=this.places?.places??[],views=new Map<string,{draft:Sources;view:View;enabled:string[]}>();
  this.busy=true;
  // Every place asked at once, not one after the other (PLAN-OPTIMISATION-HUB.md, point 5).
  try{const replies=await Promise.all(places.map(p=>this.ws<DraftReply>({type:'hestia_weather/panel/open',entry_id:p.entry_id})));
   places.forEach((p,i)=>{const reply=replies[i];views.set(p.entry_id,{draft:reply.draft,view:reply.view,enabled:enabledKeys(reply.view)});});
   this.extViews=views;this.error='';}
  catch(e){this.error=this.message(e);}finally{this.busy=false;}
 }
 /** A switch of a third-party integration, for one place: its changes, then that place saved at once. */
 private async usePlace(entryId:string,changes:Change[]){
  const current=this.extViews.get(entryId);if(!current)return;
  this.busy=true;this.error='';this.saved='';
  try{let draft=current.draft,view=current.view;
   for(const change of changes){const reply=await this.ws<DraftReply>({type:'hestia_weather/panel/change',draft,change,entry_id:entryId});if(reply.error)throw new Error(reply.error);draft=reply.draft;view=reply.view;}
   await this.ws({type:'hestia_weather/panel/save',draft,entry_id:entryId,enabled:current.enabled});
   this.extViews=new Map(this.extViews).set(entryId,{draft,view,enabled:current.enabled});
   this.saved=t('Enregistré : « {name} » redémarre avec ce changement.',{name:view.title});
   setTimeout(()=>void this.readPlaces(),1500);}
  catch(e){this.error=this.message(e);}finally{this.busy=false;}
 }
 /** What each source says, read again while a place restarts: every two seconds, a few times at most. */
 private async readPlaces(tries=10){
  try{this.places=await this.ws<Places>({type:'hestia_weather/panel/places'});}catch{return;}
  if(tries>0&&this.isConnected&&this.places.places.some(p=>!p.loaded&&!p.failed))setTimeout(()=>void this.readPlaces(tries-1),2000);
 }
 /** Links a place to a Hestia-FB brick or unlinks it: the brick saves it, then both pages read it back. */
 private async link(entryId:string,brick:string,enabled:boolean){
  this.busy=true;this.error='';
  try{const reply=await this.ws<{official:Official[]}>({type:'hestia_weather/panel/link',entry_id:entryId,brick,enabled});
   const p=this.places?.places.find(x=>x.entry_id===entryId);if(p)p.official=reply.official;
   if(this.view&&this.entryId===entryId)this.view={...this.view,official:reply.official};
   const v=this.extViews.get(entryId);if(v)this.extViews=new Map(this.extViews).set(entryId,{...v,view:{...v.view,official:reply.official}});}
  catch(e){this.error=this.message(e);}finally{this.busy=false;}
 }
 /** What the Extensions page needs (extensions.ts): the places with their saved settings, and what a switch or a link does. */
 private extContext():ExtContext{
  const places=(this.places?.places??[]).map(p=>({p,v:this.extViews.get(p.entry_id)?.view})).filter((x):x is {p:Place;v:View}=>!!x.v);
  return {places,country:this.hass?.config?.country,busy:this.busy,version:domain=>this.extVersion(domain),
   use:(entryId,changes)=>void this.usePlace(entryId,changes),settings:(entryId,stage)=>void this.open(entryId,stage),
   open:id=>{this.saved='';this.error='';this.path(id?'extensions/'+id:'extensions');void this.updateComplete.then(()=>this.top());}};
 }
 private versions:Record<string,string|null>={};
 /** An integration's version, asked once: Home Assistant knows it, Weather does not. */
 private extVersion(domain:string){
  if(domain&&!(domain in this.versions)){this.versions[domain]=null;
   void this.hass?.callWS<{version?:string}>({type:'manifest/get',integration:domain}).then(m=>{this.versions[domain]=m?.version??null;this.requestUpdate();}).catch(()=>{});}
  return this.versions[domain];
 }
 private extensionsPage(){
  const places=this.places?.places??[],c=this.extContext(),several=places.length>1;
  const notices=html`${this.saved?html`<p class="notice" role="status">${this.saved}</p>`:nothing}${this.error?html`<p class="notice error" role="alert">${this.error}</p>`:nothing}`;
  const busy=this.busy?html`<p class="busy" role="status">${t('Un instant…')}</p>`:nothing;
  if(this.extensionId&&c.places.length)return html`<main>${extensionPage(c,this.extensionId,notices)}</main>${busy}`;
  const officials=c.places.flatMap(({v})=>v.official??[]).filter((o,i,a)=>a.findIndex(x=>x.id===o.id)===i);
  // Hestia Confort keeps the link: one switch, or one per place.
  const brick=(o:Official)=>{
   const links=o.installed&&o.switchable?c.places.map(({p,v})=>({label:several?t('Donner à {name} le dehors de « {place} »',{name:o.name,place:p.title}):t('Donner à {name} le dehors de ce lieu',{name:o.name}),
    on:!!(v.official??[]).find(x=>x.id===o.id)?.linked,set:(on:boolean)=>void this.link(p.entry_id,o.id,on)})):[],one=links.length===1?links[0]:undefined;
   return [listRow({name:o.name,label:o.name,sub:o.installed&&!o.switchable?`${o.description} ${t('Mettez à jour Hestia Confort pour régler la liaison d’ici.')}`:o.description,
     value:one?toggle(one.label,one.on,one.set,this.busy):o.installed?undefined:html`<a href=${hacsUrl(o.url)} target="_blank" rel="noreferrer">${t('Installer avec HACS')}</a>`}),
    ...(links.length>1?links.map(l=>listRow({label:l.label,value:toggle(l.label,l.on,l.set,this.busy)})):[])];};
  return html`<main>${pageHead({title:t('Extensions'),subtitle:several||!places.length?t('Ce que Météo lit. Touchez une ligne pour savoir ce qu’elle apporte. Météo lit seulement : il n’envoie d’ordre à aucune.')
     :t('Ce que Météo lit pour « {place} ». Touchez une ligne pour savoir ce qu’elle apporte. Météo lit seulement : il n’envoie d’ordre à aucune.',{place:places[0].title})})}
   ${notices}
   ${!places.length?html`<p class="muted">${t('Ajoutez d’abord un lieu.')}</p>`:!c.places.length?html`<p class="muted" role="status">${t('Lecture des extensions…')}</p>`:html`
   ${extensionList(c)}
   ${officials.length?listSection(t('Briques Hestia-FB'),officials.flatMap(brick)):nothing}
   ${detectedFrame({brick:t('Météo'),repository,version:places[0]?.health.technical?.integration??'',rows:this.places?.others??[]})}
   <button class="link" ?disabled=${this.busy} @click=${()=>void this.loadExtensions()}>${t('Actualiser la détection')}</button>`}
  </main>${busy}`;
 }
 private recap(v:View){return html`${this.recapSections(v)}${this.bottom()}`;}
 /** What the place will be, in one list, then what to know: the last tab of a new place, and the last screen of the guide. */
 private recapSections(v:View){
  const added=this.enabled.filter(k=>!this.initialEnabled.includes(k)).length,removed=this.initialEnabled.filter(k=>!this.enabled.includes(k)).length;
  const change=[added?t('{n} de plus',{n:added}):'',removed?t('{n} de moins',{n:removed}):''].filter(Boolean).join(', ');
  const entities=v.entities.new?v.entities.families.filter(f=>f.chosen).map(f=>f.name).join(', ')||t('aucune famille')
   :t('{n} actives',{n:this.enabled.length})+(change?' '+t('({change} qu’avant)',{change}):'');
  const named=(key:string)=>{const f=v.prevision.fields.find(x=>x.key===key);return f?.entity?.name||f?.value||t('Non configuré');};
  const row=(label:string,value:string)=>listRow({label,value});
  return html`${listSection(t('Configuration du lieu'),[row(t('Sources météo'),`${v.summary.weather} · « ${v.title} »`),
    row(t('Station météo'),v.summary.station+(v.station.model!==NONE?' · '+(v.station.history?t('historique calculé'):t('sans historique')):'')),
    row(t('Qualité de l’air'),capital(v.summary.air)),row(t('Pollens'),capital(v.summary.pollen)),row(t('Eau et jardin'),named('water_restriction_entity')),
    row(t('Orages et éclairs'),named('lightning_entity')),row(t('Feux de forêt'),named('fire_entity')),row(t('Rivière'),named('river_entity')),
    row(t('Entités'),entities)])}
   ${v.needs.length?listSection(t('À savoir'),v.needs.map(n=>listRow({label:html`<span class="warn">${t('{need}. L’entité restera vide.',{need:n})}</span>`}))):nothing}
   <p class="notice">${this.entryId?t('En enregistrant, le lieu redémarre avec ses nouveaux réglages : la carte se met à jour quelques secondes plus tard.'):t('En enregistrant, Hestia Weather crée ce lieu et ses entités.')}</p>`;
 }

 // ---- Pages: the same three as every Hestia-FB brick (socle 1.12) ----
 private lines(kind:'todo'|'tips'):NkLine[]{
  const several=(this.places?.places.length??0)>1;
  return (this.places?.places??[]).flatMap(p=>p.health[kind].map(l=>({level:l.level,text:several?`${p.title} : ${l.text}`:l.text,why:l.why,
   go:l.quiz?{label:t('Répondre'),onClick:()=>void this.openQuiz(p.entry_id),disabled:this.busy}
    :l.stage!==null&&l.stage!==undefined?{label:t(stages[l.stage]),onClick:()=>void this.open(p.entry_id,l.stage!),disabled:this.busy}:null})));
 }
 /** What the place is made of, in a few words: its state is on its pill. */
 private placeDetail(p:Place){const station=p.health.technical?.station?.name;return station?t('Station {name}',{name:station}):t('Sans station, le service météo seul');}
 private placeLevel(p:Place):NkLevel{return p.failed?'bad':!p.loaded?'none':p.health.todo.length?'todo':'ok';}
 private placeState(p:Place){return p.failed?t('Démarrage en échec'):!p.loaded?t('Redémarrage en cours'):p.health.todo.length?(p.health.todo.length>1?t('{n} points à régler',{n:p.health.todo.length}):t('{n} point à régler',{n:p.health.todo.length})):t('Tout fonctionne');}
 /** The overview (socle 1.21, like Confort's): its state in a sentence, a few numbers, what to set, the places. */
 private home(){
  const p=this.places!,todo=this.lines('todo'),failed=p.places.some(x=>x.failed),starting=p.places.some(x=>!x.loaded&&!x.failed);
  const count=todo.length>1?t('{n} points à régler',{n:todo.length}):t('{n} point à régler',{n:todo.length});
  // While a place starts, nothing is wrong yet: the overview says so, in grey.
  const head=pageHead({title:t('Météo'),state:p.places.length?{level:failed?'bad':starting?'none':todo.length?'todo':'ok',text:failed?t('Un lieu ne démarre pas'):starting?t('Redémarrage en cours'):todo.length?count:t('Tout fonctionne'),detail:p.places.length>1?t('{n} lieux suivis',{n:p.places.length}):t('{n} lieu suivi',{n:p.places.length})}:undefined});
  if(!p.places.length)return html`<main>${head}${frame(t('Votre lieu météo'),html`<p class="muted">${t('Configurez votre lieu pour suivre ici les sources, les capteurs et les données disponibles.')}</p>
   ${p.can_add?html`<div class="actions"><button class="primary" ?disabled=${this.busy} @click=${()=>void this.openGuide(null)}>${t('Suivre le guide')}</button>
    <button ?disabled=${this.busy} @click=${()=>void this.open(null)}>${t('Réglages détaillés')}</button></div>`:html`<p class="warn">${t('Aucun service météo dans Home Assistant : installez Météo-France dans Appareils et services, puis revenez ici.')}</p>`}`)}</main>`;
  const sum=(f:(x:Place)=>number|undefined)=>p.places.reduce((n,x)=>n+(f(x)??0),0);
  const configured=sum(x=>x.health.technical?.station?.configured),responding=sum(x=>x.health.technical?.station?.responding);
  const active=sum(x=>x.health.technical?.entities?.active),valued=sum(x=>x.health.technical?.entities?.with_value);
  const days=Math.min(...p.places.map(x=>x.health.technical?.forecast.days??0));
  return html`<main>${head}${this.saved?html`<p class="notice" role="status">${this.saved}</p>`:nothing}
   ${starting?nothing:kpis([...(configured?[{value:`${responding} / ${configured}`,label:t('capteurs qui répondent'),level:responding===configured?'ok' as const:'todo' as const}]:[]),
    {value:`${valued} / ${active}`,label:t('entités avec une valeur'),level:valued===active?'ok':'todo'},
    {value:days>1?t('{n} jours',{n:days}):t('{n} jour',{n:days}),label:t('de prévisions')}])}
   ${todoLists(todo,this.lines('tips'))}
   ${this.rename?.entities.length||this.renameDone.length?this.renameFrame():nothing}
   ${this.placeList(t('Lieux'))}${this.guideRows()}</main>`;
 }
 /** The places, one line each: what it is made of, how it is; a tap opens the place. */
 private placeList(title:string){
  return listSection(title,this.places!.places.map(x=>{const level=this.placeLevel(x);
   return listRow({name:x.title,label:level==='todo'||level==='bad'?html`<strong>${x.title}</strong>`:x.title,level:level==='todo'||level==='bad'?'todo':undefined,sub:this.placeDetail(x),value:this.placeState(x),go:()=>this.open(x.entry_id,0)});}));
 }
 /** « Lieux »: every place, to open or to add. */
 private placesPage(){const p=this.places!;
  return html`<main>${pageHead({title:t('Lieux'),actions:p.can_add?[{label:t('Ajouter avec le guide'),onClick:()=>void this.openGuide(null),disabled:this.busy},{label:t('Ajouter un lieu'),onClick:()=>void this.open(null),disabled:this.busy}]:[]})}
   ${this.saved?html`<p class="notice" role="status">${this.saved}</p>`:nothing}
   ${p.places.length?this.placeList(''):html`<p class="muted">${p.can_add?t('Aucun lieu pour l’instant : ajoutez le vôtre.'):t('Aucun service météo dans Home Assistant : installez Météo-France dans Appareils et services, puis revenez ici.')}</p>`}</main>`;
 }
 /** A place's last tab, « État »: how it runs, its numbers, each sensor; then « Supprimer ce lieu ». */
 private stateTab(v:View){
  const p=this.places?.places.find(x=>x.entry_id===this.entryId);
  if(!p)return html`<p class="muted" role="status">${t('Chargement…')}</p>`;
  const h=p.health,tech=h.technical,station=tech?.station,entities=tech?.entities;
  const row=(label:string,value:string)=>listRow({label,value});
  return html`${listSection(t('État du lieu'),[row(t('Lieu'),p.loaded?t('Chargé'):p.failed?t('En échec'):t('En cours de chargement')),
    ...h.sources.filter(x=>['forecast','vigilance'].includes(x.key??'')).map(x=>row(x.label,x.text)),
    row(t('Dernier calcul'),tech?.computation??t('Non disponible')),row(t('Station'),station?.name||t('Non configurée')),
    row(t('Historique'),!station?.name?t('Sans station'):!station.history?t('Désactivé'):station.history_sources==null?t('Non disponible'):station.history_sources>1?t('{n} sources avec des données',{n:station.history_sources}):t('{n} source avec des données',{n:station.history_sources}))])}
   ${trustSection(p.trust)}
   ${listSection(t('Statistiques'),[row(t('Capteurs de station qui répondent'),station?.configured?`${station.responding} / ${station.configured}`:'—'),
    row(t('Entités activées'),entities?`${entities.active} / ${entities.total}`:'—'),row(t('Entités actives avec une valeur'),entities?`${entities.with_value} / ${entities.active}`:'—'),
    row(t('Créneaux horaires reçus'),String(tech?.forecast.hours??'—')),row(t('Prévisions quotidiennes reçues'),tech?.forecast.days==null?'—':(tech.forecast.days>1?t('{n} jours',{n:tech.forecast.days}):t('{n} jour',{n:tech.forecast.days})))])}
   ${h.sensors.length?html`<div class="nk-list">${moreRow(t('Détail des capteurs'),String(h.sensors.length),h.sensors.map(x=>listRow({label:html`<span title=${x.name}>${x.label}</span>`,value:x.text})))}</div>`:nothing}
   ${removeBlock({link:t('Supprimer ce lieu'),title:t('Supprimer « {name} » ?',{name:this.placeTitle||v.title}),lines:[t('Ce lieu ne sera plus suivi : ses entités et sa carte disparaissent. Les capteurs de votre station et le service météo restent dans Home Assistant.')],
    keep:t('Garder le lieu'),confirm:t('Supprimer le lieu'),asking:this.confirmRemove,busy:this.busy,onAsk:()=>{this.confirmRemove=true;},onCancel:()=>{this.confirmRemove=false;},onConfirm:()=>void this.removePlace()})}
   ${this.bottom()}`;
 }
 /** « À propos » (socle 1.22): Weather's versions, how to add a card, the project's links. */
 private about(){
  const tech=this.places?.places[0]?.health.technical,version=tech?.integration||this.places?.places[0]?.health.version||'';
  return html`<main>${aboutPage({name:'Hestia Weather',repository,card:t('Tableau de bord → Ajouter une carte → Hestia Weather, puis le lieu et la taille dans ses réglages.'),
   versions:[[t('Hestia Weather'),version||'—'],...(tech?[['API',`hestia_weather_api v${tech.interface_version}`] as [string,string]]:[]),
    [t('Socle commun'),SOCLE.join('.')],[t('Liaisons'),tech?.links.length?tech.links.join(' · '):t('Aucune brique reliée')]]})}
   ${this.rename&&!this.rename.entities.length&&!this.renameDone.length?this.renameFrame():nothing}</main>`;
 }
 // ---- Renaming the entities « hestia_weather » (migration.py): a preview first, nothing changes before « Renommer » ----
 private async readRename(){
  try{this.rename=await this.ws<RenamePreview>({type:'hestia_weather/rename/preview'});}
  catch{this.rename=undefined;}  // An older Hestia Weather, or Home Assistant busy: the frame does not show.
 }
 private async runRename(type:'hestia_weather/rename/apply'|'hestia_weather/rename/undo'){
  if(this.busy)return;
  this.busy=true;this.error='';this.renameDone=[];
  try{
   const reply=await this.ws<RenameReply>({type}),d=reply.done;
   this.rename=reply.preview;this.renameShown=false;this.renameAsk=false;
   // Only the entities are renamed: what uses them is the user's to change (listed in the frame, `stale`).
   this.renameDone=type==='hestia_weather/rename/undo'?[t('Vos entités ont repris l’ancien nom « {old} ».',{old:reply.preview.old})]:[
    d.entities>1?t('{n} entités renommées.',{n:d.entities}):t('{n} entité renommée.',{n:d.entities}),
    ...(reply.preview.stale?.length?[t('Changez maintenant ce qui les utilise : la liste est ci-dessous.')]:[])];
  }catch(e){this.error=this.message(e);}
  finally{this.busy=false;}
 }
 private renameUse(u:RenameUse){
  const kind={automation:t('Automatisation'),script:t('Script'),scene:t('Scène'),dashboard:t('Tableau de bord'),helper:t('Assistant'),file:t('Fichier')}[u.kind];
  const lines=u.lines?.length?(u.lines.length>1?t('lignes {list}',{list:u.lines.join(', ')}):t('ligne {n}',{n:u.lines[0]})):'';
  return html`<li><strong>${u.name}</strong><span class="hint inline"> · ${kind}${lines?` · ${lines}`:''}</span></li>`;
 }
 private renameFrame(){
  const r=this.rename;if(!r||(!r.entities.length&&!r.undo))return nothing;
  const done=this.renameDone.length?html`<div class="notice" role="status">${this.renameDone.map(l=>html`<p>${l}</p>`)}</div>`:nothing;
  if(!r.entities.length){
   const when=r.renamed_at?new Date(r.renamed_at).toLocaleDateString(this.hass?.language):'';
   const stale=r.stale??[];
   return frame(t('Nom des entités'),html`${done}<p>${t('Vos entités portent le nom « hestia_weather ».')}</p>${when?html`<p class="hint">${t('Renommées le {date}.',{date:when})}</p>`:nothing}
    ${stale.length?html`<h3>${t('Encore à changer vous-même')}</h3><p class="hint">${t('Ils utilisent encore l’ancien nom « {old} ». Hestia-FB ne les modifie pas.',{old:r.old})}</p><ul>${stale.map(u=>this.renameUse(u))}</ul>`:nothing}
    ${this.renameAsk?html`<div class="notice" role="alertdialog"><p>${t('Revenir à l’ancien nom « {old} » ?',{old:r.old})}</p><p class="hint">${t('Ce que vous avez changé vers « hestia_weather » sera à remettre vous-même.')}</p>
     <div class="actions"><button @click=${()=>{this.renameAsk=false;}}>${t('Garder « hestia_weather »')}</button><button class="primary" ?disabled=${this.busy} @click=${()=>void this.runRename('hestia_weather/rename/undo')}>${t('Revenir à l’ancien nom')}</button></div></div>`
    :html`<button class="link" ?disabled=${this.busy} @click=${()=>{this.renameAsk=true;}}>${t('Revenir à l’ancien nom')}</button>`}`);
  }
  const n=r.entities.length;
  const intro=html`${done}<p>${t('Vos entités portent encore l’ancien nom « {old} ».',{old:r.old})}</p><p>${t('Vous pouvez les renommer en « hestia_weather ».')}</p><p class="hint">${t('Rien ne change tant que vous ne validez pas.')}</p>`;
  if(!this.renameShown)return frame(t('Nom des entités'),html`${intro}<button ?disabled=${this.busy} @click=${()=>{this.renameShown=true;}}>${t('Voir ce qui change')}</button>`);
  return frame(t('Nom des entités'),html`${intro}
   <h3>${n>1?t('{n} entités renommées',{n}):t('{n} entité renommée',{n})}</h3>
   <ul class="hint">${r.entities.map(e=>html`<li>${e.from} → <strong>${e.to}</strong></li>`)}</ul>
   <h3>${t('À changer vous-même ensuite')}</h3>
   ${r.manual.length?html`<p class="hint">${t('Hestia-FB ne modifie ni vos automatisations ni vos tableaux de bord : après le renommage, remplacez-y les anciens noms.')}</p><ul>${r.manual.map(u=>this.renameUse(u))}</ul>`
    :html`<p class="hint">${t('Aucune automatisation, aucun script ni tableau de bord ne les utilise.')}</p>`}
   ${r.taken.length?html`<h3>${t('Gardés tels quels')}</h3><p class="hint">${t('Leur nouveau nom est déjà pris.')}</p><ul class="hint">${r.taken.map(id=>html`<li>${id}</li>`)}</ul>`:nothing}
   <p>${t('L’historique et les statistiques sont conservés.')}</p>
   <p class="hint">${t('Hors de Home Assistant (Node-RED, applications…), changez les noms vous-même.')}</p>
   <p class="warn">${t('Faites une sauvegarde de Home Assistant avant.')}</p>
   <div class="actions"><button @click=${()=>{this.renameShown=false;}}>${t('Annuler')}</button>
    <button class="primary" ?disabled=${this.busy} @click=${()=>void this.runRename('hestia_weather/rename/apply')}>${t('Renommer')}</button></div>`);
 }
 private editor(){
  if(this.guideAt!==null&&this.view&&this.draft)return this.guidePage();
  if(this.quizStep!==null&&this.view?.station.place)return this.quizPage();
  const v=this.view!,creating=!this.entryId;
  const body=[this.prevision,this.station,this.air,this.pollen,this.entities,this.recap,this.water,this.recap,this.stateTab][this.stage].call(this,v);
  const tabs=creating?createSections:sections,at=order.indexOf(this.stage);
  // A place opens like a Confort room (socle 1.21): back to the places, its name and state, its tabs, the save bar.
  return html`<main>${pageHead({back:{label:t('Lieux'),onClick:()=>this.leave()},title:creating?t('Nouveau lieu'):this.placeTitle||v.title,
    actions:creating?[]:[{label:t('Ouvrir le guide'),onClick:()=>this.startGuide(),disabled:this.busy}],
    state:creating?undefined:(()=>{const p=this.places?.places.find(x=>x.entry_id===this.entryId);return p?{level:this.placeLevel(p),text:this.placeState(p)}:undefined;})()})}
   ${creating?html`<p class="muted">${t('Nouveau lieu · étape {n} sur {total}',{n:at+1,total:order.length})}</p>`:nothing}
   ${this.confirmLeave?leaveNotice({onStay:()=>{this.confirmLeave=false;},onLeave:()=>this.close()}):nothing}
   ${tabBar(t('Réglages du lieu'),tabs.map(x=>({label:t(x.label),current:x.stage===this.stage,onClick:()=>this.go(x.stage)})),this.busy)}
   ${this.error?html`<p class="notice error" role="alert">${this.error}</p>`:nothing}
   ${intros[this.stage]?this.intro():nothing}${body}</main>${this.busy?html`<p class="busy" role="status">${t('Un instant…')}</p>`:nothing}`;
 }

 // ---- The installation guide (guide.ts): the same draft as the tabs, one question a screen, saved at the end ----
 /** The overview's way in: one line per place. */
 private guideRows(){const places=this.places?.places??[];if(!places.length)return nothing;
  return listSection(t('Guide d’installation'),places.map(x=>{const label=places.length>1?t('Le guide de « {name} »',{name:x.title}):t('Suivre le guide');return listRow({name:label,label,
   sub:t('Tous les réglages du lieu, une question à la fois, avec la raison de chacune.'),go:()=>{this.guideFrom='home';void this.openGuide(x.entry_id);}});}));}
 /** Opens the guide of a place (null: a new one): the draft being changed if it is this place's, else the saved place. */
 private async openGuide(entryId:string|null,route=true){
  const key=entryId??'nouveau',cached=this.drafts.get(key);
  if(this.editing&&this.draft&&(this.entryId??'nouveau')===key){/* the draft at hand */}
  else if(cached){Object.assign(this,cached);this.entryId=entryId;this.editing=true;}
  else{await this.open(entryId,0,false);if(!this.editing||this.entryId!==entryId)return;}
  this.quizStep=null;this.placeTool=undefined;this.confirmLeave=false;this.guideAt='welcome';
  if(route)this.path(key+'/guide');
  await this.updateComplete;this.top();
 }
 /** From a place's tabs: the guide on the same draft; leaving it comes back to the tabs, the changes kept. */
 private startGuide(){this.guideFrom='place';this.quizStep=null;this.placeTool=undefined;this.guideAt='welcome';this.path((this.entryId??'nouveau')+'/guide');void this.updateComplete.then(()=>{this.top();});}
 private guideGo(key:string){this.guideAt=key;this.placeTool=undefined;this.confirmLeave=false;void this.updateComplete.then(()=>{this.top();});}
 /** « Passer », or « Je ne sais pas » for the station's place: the answer first, then the next screen as it now stands. */
 private async guideSkip(screen:GuideScreen){
  if(screen.question)await this.change({op:'place',key:screen.question,value:''});
  if(this.view)this.guideGo(nextScreen(this.view,screen.key,1));
 }
 private leaveGuide(){
  if(this.guideFrom==='place'){this.go(this.stage);return;}
  if(this.dirty()&&!this.confirmLeave){this.confirmLeave=true;return;}
  this.close('');
 }
 private guideHead(title:string,why:string){return html`<h2 class="pl-title">${title}</h2><p class="muted">${why}</p>`;}
 private guideBody(v:View,screen:GuideScreen):TemplateResult|typeof nothing{
  const [title,why]=askOf(screen.topic),head=this.guideHead(title,why);
  switch(screen.topic){
   case 'welcome':return welcome({view:v,draft:this.draft!,creating:!this.entryId,title:this.placeTitle||v.title,busy:this.busy,go:k=>this.guideGo(k)});
   case 'place':return html`${head}${this.forecastSection(v)}${this.refreshSources()}`;
   case 'station':return html`${head}${this.stationHead(v)}${v.station.model!==NONE?this.historySection(v)
    :html`<p class="muted">${t('Sans station, Hestia Weather s’appuie sur le service météo seul : pas de pluie mesurée, pas d’alerte de la station.')}</p>`}`;
   case 'sensors':{const check=sensorsToCheck(v),chosen=v.station.groups.flatMap(g=>g.fields).filter(f=>!toCheck(f)&&!!f.value);
    return html`${head}${check.length?listSection(t('À vérifier'),check.map(f=>this.field(f))):html`<p class="notice">${t('Rien à vérifier : les capteurs reconnus sont choisis.')}</p>`}
     ${chosen.length?listSection('',moreRow(t('Capteurs déjà choisis'),String(chosen.length),chosen.map(f=>this.field(f)))):nothing}
     <button class="link" ?disabled=${this.busy} @click=${()=>void this.change({op:'redetect',value:'station'})}>${t('Rechercher à nouveau les capteurs')}</button>`;}
   case 'emplacement':{const place=v.station.place,q=place?placeQuestions(place).find(x=>x.key===screen.question):undefined;
    if(!place||!q)return nothing;
    return html`${this.guideHead(q.title,q.why)}${questionBody({view:place,busy:this.busy,answer:(key:string,value:unknown)=>void this.change({op:'place',key,value}),tool:this.placeTool,setTool:x=>{this.placeTool=x;}},q)}`;}
   case 'alerts':return html`${head}${this.alertSections(v)}${this.waterSection(v)}${this.placesSection(v)}${this.refreshSources()}`;
   case 'air':return html`${head}${this.airSection(v)}${this.refreshSources()}`;
   case 'pollens':return html`${head}${this.pollenSections(v)}${this.refreshSources()}`;
   case 'bricks':return html`${head}${this.bricksSection(v)}`;
   case 'entities':return v.entities.new?html`${head}${this.familiesSection(v)}`
    :html`${this.guideHead(t('Les entités du lieu'),why)}${listSection('',[listRow({label:t('Entités actives'),value:String(this.enabled.length)})])}
     <p class="muted">${t('Elles se règlent une par une dans l’onglet Entités du lieu.')}</p>`;
   case 'recap':return html`${this.guideHead(t('Tout est prêt'),t('Rien n’est enregistré avant le bouton ci-dessous. Tout se change ensuite dans les réglages du lieu, ou en relançant ce guide.'))}${this.recapSections(v)}`;
  }
 }
 /** The other Hestia-FB bricks (Confort's link is saved at once, on its side) and Open-Meteo, asked for the pressure to come. */
 private bricksSection(v:View){
  const rows=(v.official??[]).map(o=>listRow({name:o.name,label:o.name,
   sub:!o.installed?o.description:!this.entryId?t('Se relie une fois le lieu créé, dans Extensions.'):!o.switchable?t('Mettez à jour Hestia Confort pour régler la liaison d’ici.'):html`${o.description}<br>${t('S’applique tout de suite, sans attendre la fin du guide.')}`,
   value:!o.installed?html`<a href=${o.url} target="_blank" rel="noreferrer">${t('Comment l’installer')}</a>`
    :this.entryId&&o.switchable?toggle(t('Donner à {name} le dehors de ce lieu',{name:o.name}),o.linked,on=>void this.link(this.entryId!,o.id,on),this.busy):nothing}));
  const meteo=(v.in_draft??v.extensions??[]).find(e=>e.id==='open_meteo'),sw=meteo?extensionSwitch(meteo,v):undefined;
  return html`${listSection(t('Briques Hestia-FB'),rows)}
   ${meteo&&sw?listSection(t('Services en ligne'),[listRow({name:meteo.name,label:meteo.name,sub:meteo.detail||meteo.description,
    value:toggle(t('Utiliser {name} pour ce lieu',{name:meteo.name}),sw.checked,on=>void (async()=>{for(const c of on?sw.on:sw.off)await this.change(c);})(),this.busy)})]):nothing}`;
 }
 private guidePage(){
  const v=this.view!,creating=!this.entryId,list=guideScreens(v),screen=list.find(s=>s.key===this.guideAt)??list[0];
  return html`<main>${pageHead({back:{label:this.guideFrom==='place'?t('Réglages du lieu'):t('Quitter le guide'),onClick:()=>this.leaveGuide()},
    title:creating?t('Nouveau lieu'):this.placeTitle||v.title,subtitle:t('Guide d’installation')})}
   ${this.confirmLeave?leaveNotice({onStay:()=>{this.confirmLeave=false;},onLeave:()=>this.close('')}):nothing}
   ${this.error?html`<p class="notice error" role="alert">${this.error}</p>`:nothing}
   ${guideFrame({view:v,draft:this.draft!,at:screen.key,busy:this.busy,creating,title:this.placeTitle||v.title,body:this.guideBody(v,screen),
    go:k=>this.guideGo(k),save:()=>void this.save(),skip:()=>void this.guideSkip(screen)})}</main>
   ${this.busy?html`<p class="busy" role="status">${t('Un instant…')}</p>`:nothing}`;
 }
 // ---- « Où est votre station ? » (docs/STATION-EMPLACEMENT.md § 6) ----
 private firstQuestion(){const place=this.view?.station.place;if(!place)return 0;const i=placeQuestions(place).findIndex(q=>!(q.key in place.values));return i<0?0:i;}
 /** From the overview: the place's draft, straight to its first question not answered; saved at its end. */
 private async openQuiz(entryId:string,route=true){
  await this.open(entryId,1,false);
  if(!this.view?.station.place||this.entryId!==entryId)return;
  this.quizFrom='home';this.placeTool=undefined;this.quizStep=this.firstQuestion();
  if(route)this.path(entryId+'/emplacement');
 }
 /** Leaving the questionnaire: opened from the overview, what was answered is saved and the overview comes back. */
 private exitQuiz(){
  if(this.quizFrom!=='home'){this.quizStep=null;return;}
  if(this.entryId&&this.changeCount()>0){void this.save();return;}
  this.close('');
 }
 private quizPage(){const place=this.view!.station.place!,home=this.quizFrom==='home';
  return html`<main>${pageHead({back:{label:home?t('Vue d’ensemble'):t('Station'),onClick:()=>this.exitQuiz()},title:t('Votre station'),subtitle:this.placeTitle||this.view!.title})}
   ${this.error?html`<p class="notice error" role="alert">${this.error}</p>`:nothing}
   ${quizScreen({view:place,busy:this.busy,answer:(key:string,value:unknown)=>void this.change({op:'place',key,value}),step:this.quizStep!,go:n=>{this.quizStep=n;this.placeTool=undefined;},tool:this.placeTool,setTool:x=>{this.placeTool=x;},
    close:home?undefined:()=>{this.quizStep=null;},saves:!!this.entryId,finish:()=>{if(this.entryId)void this.save();else this.quizStep=null;}})}</main>
   ${this.busy?html`<p class="busy" role="status">${t('Un instant…')}</p>`:nothing}`;
 }
 protected render(){
  if(this.editing&&this.view)return this.editor();
  if(this.error&&!this.places)return html`<main><p class="notice error" role="alert">${this.error}</p><button @click=${()=>{this.error='';void this.load();}}>${t('Réessayer')}</button></main>`;
  if(!this.places)return html`<main><p class="muted" role="status">${t('Chargement…')}</p></main>`;
  if(this.page==='extensions')return this.extensionsPage();
  return html`${this.error?html`<main><p class="notice error" role="alert">${this.error}</p></main>`:nothing}${this.page==='about'?this.about():this.page==='places'?this.placesPage():this.home()}`;
 }
}
