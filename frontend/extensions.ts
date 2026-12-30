/** The Extensions page: what Météo reads, one line each, then one page per extension (mock-up validated by Frank, 30 Dec. 2026).
 *  The texts are in extensions-info.ts; the switches and links come from panel.ts, which saves each change at once. */
import {html,nothing,type TemplateResult} from 'lit';
import {unsafeHTML} from 'lit/directives/unsafe-html.js';
import {pageHead,listSection,listRow,moreRow,toggle,t as words} from './socle/ui';
import {abroad,advised,extensionGroups,extensionSwitch,type Change,type Extension,type Now,type Place,type View} from './model';
import {EXT_INFO,type ExtInfo,type Pair} from './extensions-info';

/** The text in the language of the reader; French punctuation never starts or ends a line alone. */
const t:typeof words=(text,values)=>words(text,values).replace(/ (?=[:;?!»])/g,'\u00a0').replace(/« /g,'«\u00a0');

/** One place with its settings as they are saved. */
export interface ExtPlace {p:Place;v:View}
export interface ExtContext {
 places:ExtPlace[];
 country?:string|null;
 busy:boolean;
 /** The version of the integration of this domain, once Home Assistant has said it. */
 version:(domain:string)=>string|null|undefined;
 /** Turns a source on or off for one place: saved at once. */
 use:(entryId:string,changes:Change[])=>void;
 /** A place's settings, at one of its steps. */
 settings:(entryId:string,stage:number)=>void;
 /** The page of an extension; the list without an id. */
 open:(id?:string)=>void;
}

/** Atmo France is two lines of the list (air, pollens) and one page. */
export const pageOf=(id:string)=>id.startsWith('atmo-')?'atmo':id;
const hacsLink=(depot:string)=>{const [owner,repository]=depot.split('/');return `https://my.home-assistant.io/redirect/hacs_repository/?owner=${owner}&repository=${repository}&category=integration`;};
const installLink=(e:Extension,info:ExtInfo)=>info.depot?html`<a class="ext-btn main" href=${hacsLink(info.depot)} target="_blank" rel="noreferrer">${t('Installer avec HACS')}</a>`
 :html`<a class="ext-btn main" href=${'https://my.home-assistant.io/redirect/config_flow_start/?domain='+e.integration} target="_blank" rel="noreferrer">${t('Ajouter dans Home Assistant')}</a>`;
const itemsOf=(v:View)=>extensionGroups(v.in_draft??v.extensions??[]);
/** The same extension as each place reads it. */
const here=(c:ExtContext,id:string)=>c.places.map(x=>({...x,e:itemsOf(x.v).flatMap(g=>g.items).find(e=>e.id===id)})).filter((x):x is ExtPlace&{e:Extension}=>!!x.e);
const nowOf=(p:Place,id:string):Now|undefined=>p.now?.[id];

// ---- The list ----
function row(c:ExtContext,e:Extension):TemplateResult{
 const info=EXT_INFO[pageOf(e.id)],mine=here(c,e.id),several=mine.length>1,used=mine.filter(x=>x.e.online||x.e.configured);
 const lines=used.map(x=>({now:nowOf(x.p,e.id),title:x.p.title})).filter(x=>x.now?.line);
 const sw=mine.length===1?extensionSwitch(mine[0].e,mine[0].v):undefined,shown=!!sw?.shown&&!e.online;
 const pill=e.beta?html` <span class="nk-pill todo">${t('Bêta')}</span>`:advised(e.id,c.country)?html` <span class="nk-pill ok">${t('Conseillée')}</span>`:nothing;
 return listRow({name:e.name,control:shown,go:()=>c.open(pageOf(e.id)),label:html`${e.name}${pill}`,
  sub:html`${info?t(info.use):e.description}${lines.map(x=>html`<br><span class=${x.now!.ok?'ext-now':'ext-quiet'}>${several?`${x.title} : ${x.now!.line}`:x.now!.line}</span>`)}${e.installed&&!used.length?html`<br>${t('Installée, pas utilisée')}`:nothing}`,
  value:shown?toggle(t('Utiliser {name} pour ce lieu',{name:e.name}),sw!.checked,on=>c.use(mine[0].p.entry_id,on?sw!.on:sw!.off),c.busy||!sw!.checked&&!sw!.available)
   :e.installed?undefined:t('Pas installée')});
}
/** The groups of the list; what is for other countries and not installed is folded under its group. */
export function extensionList(c:ExtContext):TemplateResult[]{
 const all=c.places.flatMap(x=>x.v.in_draft??x.v.extensions??[]).filter((e,i,a)=>a.findIndex(x=>x.id===e.id)===i);
 return extensionGroups(all).map(g=>{
  const away=g.items.filter(e=>!e.installed&&!e.configured&&abroad(EXT_INFO[pageOf(e.id)],c.country)),near=g.items.filter(e=>!away.includes(e));
  const guide=g.key==='air'?(c.country==='FR'?t('Une seule source à la fois. En France, prenez Atmo France. WAQI est utile si une station de mesure est tout près de chez vous.'):near.length>1?t('Une seule source à la fois : en allumer une éteint l’autre.'):'')
   :g.key==='pollen'?(c.country==='FR'?t('Une seule source à la fois. En France, prenez Atmo France : aujourd’hui et demain, six espèces.'):near.length>1?t('Une seule source à la fois : en allumer une éteint l’autre.'):''):'';
  return html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>${g.label}</h2></div>${guide?html`<p class="ext-guide">${guide}</p>`:nothing}
   <div class="nk-list">${near.map(e=>row(c,e))}${away.length?moreRow(t('Pour d’autres pays'),String(away.length),away.map(e=>row(c,e))):nothing}</div></section>`;});
}

// ---- One extension's page ----
const pairs=(title:string,rows:Pair[])=>rows.length?listSection(title,rows.map(([a,b])=>listRow({label:html`<b>${t(a)}</b>`,sub:t(b)}))):nothing;
// Fixed texts of extensions-info.ts, never data: their <b> may be drawn as such.
const text=(title:string,paras:string[])=>html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>${title}</h2></div><div class="nk-list ext-box">${paras.map(p=>html`<p class="ext-p">${unsafeHTML(t(p))}</p>`)}</div></section>`;
const value=(v:unknown)=>html`<span class="ext-val">${v}</span>`;
const outside=(href:string,label:string)=>html`<a class="ext-btn" href=${href} target="_blank" rel="noreferrer">${label}</a>`;

/** The switches: one per theme (Atmo France: the air, the pollens), and per place when there are several. */
function switches(c:ExtContext,ids:string[]):TemplateResult[]{
 const several=c.places.length>1;
 return ids.flatMap(id=>here(c,id).flatMap(x=>{
  const sw=extensionSwitch(x.e,x.v);
  const theme=id==='atmo-air'?t('Qualité de l’air'):id==='atmo-pollen'?t('Pollens'):'';
  const label=theme?(several?t('{theme}, pour « {place} »',{theme,place:x.p.title}):theme):several?t('Pour « {place} »',{place:x.p.title}):t('Utiliser pour ce lieu');
  if(x.e.weather_service)return [listRow({name:several?label:t('Choisir le service météo'),label:several?label:t('Choisir le service météo'),
   sub:x.e.configured?t('Les prévisions de ce lieu viennent d’elle.'):t('Les prévisions de ce lieu viennent d’ailleurs.'),go:()=>c.settings(x.p.entry_id,0)})];
  if(!sw.shown)return [];
  return [listRow({label,sub:sw.checked?undefined:!sw.available?t('Aucun capteur trouvé : vérifiez qu’elle est ajoutée et réglée dans Home Assistant.'):t('Météo l’ignore, sans rien désinstaller.'),
    value:toggle(label,sw.checked,on=>c.use(x.p.entry_id,on?sw.on:sw.off),c.busy||!sw.checked&&!sw.available)}),
   ...(sw.checked&&!several?[listRow({label:theme?`${t('Régler ses capteurs')} · ${theme}`:t('Régler ses capteurs'),go:()=>c.settings(x.p.entry_id,x.e.stage)})]:[])];}));
}
/** « Chez vous, en ce moment »: what it says for each place that uses it, then its version. */
function atHome(c:ExtContext,ids:string[],e:Extension):TemplateResult{
 const several=c.places.length>1,used=ids.flatMap(id=>here(c,id).filter(x=>x.e.configured).map(x=>({...x,id})));
 const rows=used.flatMap(x=>{
  const now=nowOf(x.p,x.id),theme=x.id==='atmo-air'?t('Air'):x.id==='atmo-pollen'?t('Pollens'):'',before=[several?x.p.title:'',theme].filter(Boolean).join(' · ');
  const name=(label:string)=>html`<b>${before?`${before} · ${label}`:label}</b>`;
  if(!now)return x.p.loaded?[]:[listRow({label:before||x.p.title,sub:t('Le lieu redémarre : ses valeurs reviennent dans un instant.')})];
  if(!now.rows.length)return [listRow({label:html`<b>${before||e.name}</b>`,sub:html`<span class="ext-quiet">${now.line}</span>`})];
  return now.rows.map(([label,detail,v])=>listRow({label:name(label),sub:detail||undefined,value:v?value(v):undefined}));});
 const version=c.version(e.integration);
 return listSection(t('Chez vous, en ce moment'),[...rows,listRow({label:version?t('Installée, version {v}',{v:version}):t('Installée'),value:used.length?html`<span class="ext-ok">${t('✓ lue par Météo')}</span>`:t('Installée, pas utilisée')})]);
}
function links(e:Extension,info:ExtInfo):TemplateResult{
 const domain='/config/integrations/integration/'+e.integration;
 return html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>${t('Liens')}</h2></div><div class="nk-list"><div class="ext-links">
  ${e.installed&&!e.online?html`<a class="ext-btn main" href=${domain} @click=${(ev:Event)=>{ev.preventDefault();history.pushState(null,'',domain);window.dispatchEvent(new CustomEvent('location-changed'));}}>${t('Ouvrir dans Home Assistant')}</a>`:nothing}
  ${info.depot?html`${outside('https://github.com/'+info.depot,t('Le projet sur GitHub'))}${outside(`https://github.com/${info.depot}/issues`,t('Signaler un problème'))}`
   :info.site?outside(info.site,e.online?t('Le site d’Open-Meteo'):t('La page de l’intégration')):nothing}</div></div></section>`;
}
export function extensionPage(c:ExtContext,id:string,notices:unknown):TemplateResult{
 const back={label:t('Extensions'),onClick:()=>c.open()},ids=id==='atmo'?['atmo-air','atmo-pollen']:[id],e=here(c,ids[0])[0]?.e,info=EXT_INFO[id];
 if(!e||!info)return html`${pageHead({back,title:t('Extensions')})}<p class="muted">${t('Cette extension est inconnue.')}</p>`;
 const summary=info.auteur?t('{summary} Par {author}.',{summary:t(info.resume),author:info.auteur}):t(info.resume);
 const head=html`${pageHead({back,title:e.name,subtitle:summary})}${notices}`;
 if(e.online)return html`${head}${online(c,info)}${links(e,info)}`;
 return html`${head}
  ${e.installed?listSection('',switches(c,ids)):listSection('',[listRow({label:t('Pas installée dans Home Assistant'),sub:t('Météo la trouvera seul ensuite.'),value:installLink(e,info)})])}
  ${e.installed?atHome(c,ids,e):nothing}
  ${pairs(t('Pour qui'),info.pour)}
  ${e.installed?nothing:html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>${t('Comment l’installer')}</h2></div><div class="nk-list"><ol class="ext-steps">${info.etapes.map(s=>html`<li>${t(s)}</li>`)}</ol></div></section>`}
  ${text(t('L’extension'),info.extension)}${pairs(t('Ce que Météo y lit'),info.lit)}${pairs(t('Où vous le voyez'),info.ou)}${pairs(t('Ses limites'),info.limites)}
  ${links(e,info)}`;
}
/** Open-Meteo, asked by Météo itself: what it is asked for here, and what leaves the home. */
function online(c:ExtContext,info:ExtInfo):TemplateResult{
 const mine=here(c,'open_meteo'),several=mine.length>1,asked=(k:'pressure'|'air'|'records'|'station')=>mine.some(x=>nowOf(x.p,'open_meteo')?.asked?.[k]);
 const state=(on:boolean)=>on?value(t('Demandé')):t('Pas demandé'),compared=mine.map(x=>nowOf(x.p,'open_meteo')?.compared).find(Boolean);
 const pressure=mine.map(x=>{const sw=extensionSwitch(x.e,x.v),now=nowOf(x.p,'open_meteo')?.asked,label=t('La pression à venir');
  return listRow({label:html`<b>${several?t('{theme}, pour « {place} »',{theme:label,place:x.p.title}):label}</b>`,
   sub:!sw.checked?t('Coupée : la carte montre la pression du moment, sans la suite.'):now&&!now.pressure?t('Votre service météo la donne déjà : rien n’est demandé.'):t('Demandée chaque heure : votre service météo ne la prévoit pas.'),
   value:toggle(several?t('Utiliser {name} pour « {place} »',{name:'Open-Meteo',place:x.p.title}):t('Utiliser {name} pour ce lieu',{name:'Open-Meteo'}),sw.checked,on=>c.use(x.p.entry_id,on?sw.on:sw.off),c.busy)});});
 return html`${text(t('Le service'),info.extension)}
  ${listSection(t('Ce que Météo lui demande'),[...pressure,
   listRow({label:html`<b>${t('L’air de demain')}</b>`,sub:asked('air')?t('Demandé chaque heure : WAQI ne donne que le moment présent.'):t('Seulement quand WAQI donne l’air.'),value:state(asked('air'))}),
   listRow({label:html`<b>${t('Les records depuis 1940')}</b>`,sub:asked('records')?t('Toute l’histoire une fois, puis les deux derniers mois toutes les six heures.'):t('Seulement si vous activez une entité de records « du lieu » ou la carte Records.'),value:state(asked('records'))}),
   listRow({label:html`<b>${t('La comparaison avec votre station')}</b>`,sub:asked('station')?t('Chaque nuit, pour savoir si un mur ou une ombre fausse ses mesures.'):t('Seulement avec une station météo.'),value:asked('station')&&compared?value(compared):state(asked('station'))})])}
  ${pairs(t('Ce qui sort de chez vous'),[[t('La position de la maison, arrondie'),t('À environ 100 m. À environ 10 km pour la comparaison avec la station.')],
   [t('Rien d’autre'),t('Ni votre nom, ni vos mesures, ni vos autres appareils. Comme tout site, il voit l’adresse internet de la maison.')]])}
  ${pairs(t('Ses limites'),info.limites)}`;
}
