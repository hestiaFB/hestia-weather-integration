// « Ma maison » (socle 1.25, more questions in 1.26, rooms open to another in 1.27, « Aucun », eight window sides in 1.28, what each brick does with an answer in 1.30, window sides asked with the rooms in 1.31): the description of the home that every brick reads, and its questions.
// Loaded by the hub only when the page opens (a piece of its own, socle 1.23). Copied unchanged into each brick.
// The questions are asked one at a time, as « Votre station » in Hestia Weather; every answer is saved at once.
import {LitElement,html,css,nothing,type TemplateResult} from 'lit';
import {hubStyles,modernStyles,pageStyles,pageHead,listSection,listRow,kpis,noteBox,toggle} from './ui';
import {t,fr,currentLocale} from './i18n';

interface Hass {callWS<T>(msg:Record<string,unknown>):Promise<T>;themes?:{darkMode?:boolean};language?:string}
export interface HomeRoom {id:string;area_id:string|null;name:string;floor_id:string|null;floor:string|null;surface:number|null;height:number|null;sides:string[];heated:boolean;from:string|null;
 // Socle 1.27: the room it is open to, and its space (an older socle gives neither).
 open_to?:string|null;space?:string;
 // Socle 1.28: the windows' sides on eight points, with their bearing in degrees when known.
 facades?:Facade[]}
type Facade={side:string;azimuth?:number};
export interface Home {version:1;house:Record<string,string|string[]|number>;asked:string[];rooms:HomeRoom[];aside:{area_id:string;name:string}[];
 surface:number|null;surface_source:'manual'|'rooms'|null;rooms_surface:number|null;volume:number|null;floors:{floor_id:string;name:string}[]}
type Brick='C'|'H'|'E';
// What each brick does with the answer (socle 1.30, Frank, 30 December: « si un réglage est utilisé, l'indiquer »): only
// what its code really reads today. Empty: no brick uses it yet.
type Reads=Partial<Record<Brick,string>>;
interface Question {key:string;title:string;why:string;reads:Reads;options?:[string,string,string?][];multi?:boolean;
 // Socle 1.28: the « Aucun » of a question with several answers (an empty list), which takes out the others.
 none?:[string,string];number?:[number,number,number,string];rooms?:boolean;
 // Asked only when this says so (socle 1.26: the age of the insulation work, when some was done).
 when?:(house:Home['house'])=>boolean}

const BRICKS:Record<Brick,string>={C:fr('Confort'),H:fr('Chauffage'),E:fr('Énergie')};
// The window sides, as socle.py keeps them (French letters), shown in the user's language: a compass rose (1.28),
// north on top, with the bearing in degrees in its middle.
const ROSE=[fr('NO'),fr('N'),fr('NE'),fr('O'),'',fr('E'),fr('SO'),fr('S'),fr('SE')];
const SOURCES:Record<string,string>={hestia_comfort:fr('Confort'),hestia_heating:fr('Chauffage'),hestia_energy:fr('Énergie'),hestia_weather:fr('Météo')};
// The questions, in the order they are asked. Their values are the ones socle.py checks (HOUSE_CHOICES, HOUSE_MULTI).
export const QUESTIONS:Question[]=[
 {key:'type',title:fr('Votre logement est…'),why:fr('La forme de la maison change ses pertes : une maison a plus de murs vers dehors qu’un appartement.'),reads:{H:fr('le repère des pertes de chaleur'),E:fr('l’étiquette de la maison')},
  options:[['maison',fr('Une maison individuelle')],['mitoyenne',fr('Une maison mitoyenne'),fr('Un ou deux murs partagés avec les voisins')],['appartement',fr('Un appartement')]]},
 {key:'annee',title:fr('Elle a été construite…'),why:fr('L’époque dit comment on isolait : presque rien avant 1975, la RT 2012 ensuite.'),reads:{H:fr('le repère des pertes de chaleur'),E:fr('l’étiquette de la maison')},
  options:[['avant_1948',fr('Avant 1948')],['1948_1974',fr('De 1948 à 1974')],['1975_2000',fr('De 1975 à 2000')],['2001_2012',fr('De 2001 à 2012')],['apres_2012',fr('Après 2012')]]},
 {key:'dpe',title:fr('Son DPE, si vous le connaissez'),why:fr('Si vous avez un diagnostic de performance énergétique (DPE), sa classe, de A à G. Les briques la comparent à ce qu’elles mesurent.'),reads:{H:fr('comparé à la note du bilan'),E:fr('comparé à l’étiquette mesurée')},
  options:[['A',fr('Classe A')],['B',fr('Classe B')],['C',fr('Classe C')],['D',fr('Classe D')],['E',fr('Classe E')],['F',fr('Classe F')],['G',fr('Classe G')]]},
 {key:'travaux',title:fr('Quels travaux d’isolation ont été faits ?'),why:fr('Plusieurs réponses possibles. Ils comptent à la place de l’époque.'),reads:{H:fr('le repère des pertes et le conseil des combles')},multi:true,none:[fr('Aucun'),fr('La maison est restée comme à sa construction')],
  options:[['combles',fr('Les combles ou le toit')],['murs',fr('Les murs')],['fenetres',fr('Les fenêtres')],['plancher',fr('Le plancher bas')]]},
 {key:'travaux_age',title:fr('Ces travaux datent de…'),why:fr('Des combles isolés il y a trente ans ne valent pas ceux d’aujourd’hui. Pour les plus importants, s’ils ont des âges différents.'),reads:{H:fr('le repère des pertes de chaleur')},
  when:house=>Array.isArray(house.travaux)&&house.travaux.length>0,
  options:[['moins_10',fr('Moins de 10 ans')],['plus_10',fr('Plus de 10 ans')]]},
 {key:'vitrage',title:fr('Les fenêtres sont surtout en…'),why:fr('Pour les pertes de chaleur par les fenêtres.'),reads:{H:fr('le repère des pertes de chaleur')},
  options:[['simple',fr('Simple vitrage')],['double',fr('Double vitrage')],['triple',fr('Triple vitrage')]]},
 {key:'murs',title:fr('Les murs sont plutôt…'),why:fr('Des murs lourds gardent la chaleur longtemps ; une maison en bois chauffe et refroidit vite.'),reads:{H:fr('l’inertie de la maison')},
  options:[['lourds',fr('Lourds'),fr('Pierre, brique, parpaing, béton')],['legers',fr('Légers'),fr('Ossature bois')]]},
 {key:'ventilation',title:fr('La maison est ventilée par…'),why:fr('Après les murs, l’air renouvelé emporte le plus de chaleur. Une double flux en reprend une grande partie.'),reads:{H:fr('le repère des pertes de chaleur')},
  options:[['aucune',fr('Rien de mécanique'),fr('Les grilles des fenêtres, on aère à la main')],['simple_flux',fr('Une VMC simple flux'),fr('Des bouches dans la cuisine et la salle de bain')],['double_flux',fr('Une VMC double flux'),fr('L’air qui sort réchauffe celui qui entre')]]},
 {key:'chauffage',title:fr('Ce qui chauffe surtout la maison'),why:fr('Le chauffage principal. L’appoint vient à la question suivante.'),reads:{H:fr('ce qui chauffe sans être mesuré'),E:fr('ce que brûle le poêle et l’étiquette')},
  options:[['poele_granules',fr('Un poêle à granulés')],['radiateurs',fr('Des radiateurs électriques')],['plancher',fr('Un plancher chauffant électrique'),fr('Il chauffe lentement et garde la chaleur')],
   ['pac',fr('Une pompe à chaleur air-eau'),fr('Elle chauffe l’eau des radiateurs ou du plancher')],
   ['pac_geo',fr('Une pompe à chaleur eau-eau ou géothermique'),fr('Ses capteurs puisent la chaleur dans le sol ou une nappe d’eau')],['clim',fr('Une clim réversible'),fr('Pompe à chaleur air-air, l’air chaud sort des splits')],
   ['gaz',fr('Une chaudière gaz')],['fioul',fr('Une chaudière fioul')],['bois',fr('Un poêle ou un insert à bois')]]},
 {key:'appoint',title:fr('Et en appoint ?'),why:fr('Plusieurs réponses possibles.'),reads:{H:fr('ce qui chauffe sans être mesuré'),E:fr('ce que brûle le poêle et l’étiquette')},multi:true,none:[fr('Aucun'),fr('Seulement le chauffage principal')],
  options:[['radiateurs',fr('Des radiateurs électriques')],['clim',fr('Une clim réversible')],['poele',fr('Un poêle à granulés')],['bois',fr('Un poêle ou un insert à bois')]]},
 {key:'eau',title:fr('L’eau chaude vient…'),why:fr('Pour séparer l’eau chaude du chauffage dans la facture.'),reads:{E:fr('proposer ou non de suivre un chauffe-eau')},
  options:[['ballon',fr('D’un ballon électrique')],['thermodynamique',fr('D’un ballon thermodynamique')],['chaudiere',fr('De la chaudière')],['solaire',fr('D’un chauffe-eau solaire')]]},
 {key:'habitants',title:fr('Combien de personnes vivent ici ?'),why:fr('Pour comparer la consommation à celle de foyers de même taille.'),reads:{E:fr('la consommation par personne et l’eau chaude')},number:[1,20,1,fr('personnes')]},
 {key:'occupation',title:fr('En semaine, la maison est…'),why:fr('Une maison vide l’après-midi n’a pas besoin d’être chaude, ni d’être prévenue.'),reads:{C:fr('ne prévenir personne quand la maison est vide')},
  options:[['vide_journee',fr('Vide en journée'),fr('Tout le monde part le matin et rentre le soir')],['teletravail',fr('Occupée certains jours'),fr('Télétravail, temps partiel')],['toujours',fr('Presque toujours occupée'),fr('Quelqu’un est là la plupart du temps')]]},
 {key:'pieces',title:fr('Vos pièces'),why:fr('Les zones de Home Assistant. Pour chacune : chauffée ou non, sa surface au sol, et de quel côté sont ses fenêtres. Une cuisine ouverte sur le salon : « Relier deux pièces ouvertes », et la surface des deux sur le salon.'),reads:{C:fr('les pièces chauffées, ouvertes et le côté des fenêtres'),H:fr('les pièces ouvertes')},rooms:true},
 {key:'surface',title:fr('La surface chauffée de la maison'),why:fr('La somme de vos pièces chauffées. Corrigez-la si des pièces manquent, comme un couloir ou un escalier.'),reads:{H:fr('le coût par m²'),E:fr('la consommation par m²')},number:[10,2000,1,'m²']},
];
// The house questions a brick may ask about (all but the rooms and the surface, which have their own place).
const ANSWERS=QUESTIONS.filter(q=>!q.rooms&&q.key!=='surface');
const num=(n:number,digits=1)=>n.toLocaleString(currentLocale(),{maximumFractionDigits:digits});

export class HestiaMaison extends LitElement {
 static properties={home:{state:true},step:{state:true},busy:{state:true},error:{state:true},adding:{state:true},draft:{state:true},linking:{state:true},bearing:{state:true}};
 declare home?:Home;declare step:number|null;declare busy:boolean;declare error:string;declare adding:boolean;declare draft:Record<string,unknown>;declare linking:{room?:string;to?:string}|null;declare bearing:string|null;
 private currentHass?:Hass;
 constructor(){super();this.step=null;this.busy=false;this.error='';this.adding=false;this.draft={};this.linking=null;this.bearing=null;}
 get hass(){return this.currentHass;}
 set hass(value:Hass|undefined){const first=!this.currentHass;this.currentHass=value;if(first&&value)void this.load();}
 private async call(msg:Record<string,unknown>){
  this.busy=true;this.error='';
  try{const home=await this.hass!.callWS<Home&{room_id?:string}>(msg);this.home=home;return home;}
  catch(e){this.error=typeof e==='object'&&e&&'message' in e?String(e.message):t('Le réglage n’a pas été enregistré.');return undefined;}
  finally{this.busy=false;}
 }
 private load(){return this.call({type:'hestia/home'});}
 private answer(key:string,value:unknown){return this.call({type:'hestia/home/house',values:{[key]:value}});}
 private room(id:string,values:Record<string,unknown>){return this.call({type:'hestia/home/room',room_id:id,values});}
 private ask(step:number){this.step=step;this.draft={};this.toTop();}
 // A question asked only in some homes (socle 1.26), and the next or previous one to ask.
 private shown(q:Question){return !q.when||q.when(this.home?.house??{});}
 private nextStep(step:number){let i=step+1;while(i<QUESTIONS.length&&!this.shown(QUESTIONS[i]))i++;return i;}
 private prevStep(step:number){let i=step-1;while(i>0&&!this.shown(QUESTIONS[i]))i--;return i;}
 private toTop(){void this.updateComplete.then(()=>{this.renderRoot.querySelector<HTMLElement>('h1,h2')?.focus({preventScroll:true});(this.closest('.content')??this.parentElement)?.scrollTo?.({top:0});});}

 private label(q:Question):string|null{
  const v=this.home?.house[q.key];
  if(v===undefined)return this.home?.asked.includes(q.key)?t('Je ne sais pas'):null;
  if(q.number)return `${num(v as number)} ${t(q.number[3])}`;
  const name=(x:string)=>t(q.options?.find(o=>o[0]===x)?.[1]??x);
  return Array.isArray(v)?(v.length?v.map(name).join(', '):t('Aucun')):name(String(v));
 }
 private reads(r:Reads){const by=Object.keys(r) as Brick[];return html`<span class="hm-reads">${by.length?by.map(b=>html`<span title=${t(r[b]!)}>${t(BRICKS[b])}</span>`):html`<span class="hm-unused">${t('Ne sert pas encore')}</span>`}</span>`;}
 private row(q:Question,sub:string){const v=this.label(q),i=QUESTIONS.indexOf(q);
  return listRow({name:t(q.title),label:t(q.title),sub,value:html`${this.reads(q.reads)}<span class=${v?'':'hm-todo'}>${v??t('À dire')}</span>`,level:v?'none':'todo',go:()=>this.ask(i)});
 }

 protected render(){
  if(!this.home)return html`<main>${this.error?html`<p class="notice" role="alert">${this.error}</p><button @click=${()=>void this.load()}>${t('Réessayer')}</button>`:html`<p class="muted" role="status">${t('Chargement…')}</p>`}</main>`;
  return html`<main>${this.step===null?this.sheet():this.quiz()}</main>`;
 }

 // The sheet: everything said, each line opening its question; the rooms in a table.
 private sheet():TemplateResult{
  const h=this.home!,answers=ANSWERS.filter(x=>this.shown(x)),said=answers.filter(x=>this.label(x)).length,all=said===answers.length,q=(k:string)=>QUESTIONS.find(x=>x.key===k)!;
  const heated=h.rooms.filter(r=>r.heated),left=h.rooms.filter(r=>this.unfinished(r)).length,from=h.rooms.filter(r=>r.from).length,people=h.house.habitants as number|undefined;
  return html`${pageHead({title:t('Ma maison'),subtitle:t('Dite une fois, lue par toutes les briques Hestia.'),
    state:{level:all&&!left?'ok':'todo',text:left?t('{n} réponses sur {total} · {rooms} pièces à compléter',{n:said,total:answers.length,rooms:left}):t('{n} réponses sur {total}',{n:said,total:answers.length})},
    actions:[{label:h.asked.length?t('Reprendre les questions'):t('Commencer'),primary:!all||!!left,onClick:()=>this.ask(0)}]})}
   ${!h.asked.length?noteBox(t('Décrivez votre maison une fois, pour toutes les briques.'),from?t('Une quinzaine de questions, trois minutes. {n} pièces sont déjà mesurées, reprises de vos briques.',{n:from}):t('Une quinzaine de questions, trois minutes. Chaque question accepte « Je ne sais pas ».')):nothing}
   ${this.error?html`<p class="notice" role="alert">${this.error}</p>`:nothing}
   ${kpis([{value:h.surface?`${num(h.surface)} m²`:'—',label:h.surface_source==='manual'?t('chauffés, saisis à la main'):t('chauffés, somme des pièces'),level:h.surface?undefined:'todo',go:()=>this.ask(QUESTIONS.indexOf(q('surface')))},
    {value:h.volume?`${num(h.volume,0)} m³`:'—',label:t('d’air chauffé')},
    {value:`${heated.length} / ${h.rooms.length}`,label:t('pièces chauffées')},
    {value:people?String(people):'—',label:people&&h.surface?t('habitants, {n} m² chacun',{n:num(h.surface/people,0)}):t('habitants'),level:people?undefined:'todo',go:()=>this.ask(QUESTIONS.indexOf(q('habitants')))}])}
   ${listSection(t('Le logement'),html`${this.row(q('type'),t('Maison, mitoyenne ou appartement'))}${this.row(q('annee'),t('Par grande époque'))}${this.row(q('dpe'),t('Le diagnostic, de A à G'))}${this.row(q('travaux'),t('Ce qui a été refait depuis'))}${this.shown(q('travaux_age'))?this.row(q('travaux_age'),t('Il y a moins de 10 ans, ou plus')):nothing}${this.row(q('vitrage'),t('La plupart des fenêtres'))}${this.row(q('murs'),t('Lourds ou légers'))}${this.row(q('ventilation'),t('Grilles, simple ou double flux'))}`)}
   ${listSection(t('Chauffage et eau chaude'),html`${this.row(q('chauffage'),t('Ce qui chauffe surtout'))}${this.row(q('appoint'),t('En plus, quand il fait très froid'))}${this.row(q('eau'),t('D’où elle vient'))}`)}
   ${listSection(t('Le foyer'),html`${this.row(q('habitants'),t('Personnes qui vivent ici'))}${this.row(q('occupation'),t('Qui est là en journée'))}`)}
   ${listSection(t('Les pièces'),this.roomsTable(),{more:t('Zones de Home Assistant')})}
   <section class="hm-who" aria-label=${t('Ce que chaque brique en tire')}>
    <div><h3>${t('Confort')}</h3><p class="muted">${t('Pièces chauffées, pièces ouvertes, côté des fenêtres et qui est là en journée : quelles pièces juger, l’air qu’elles partagent, la pluie poussée par le vent, et ne prévenir personne quand la maison est vide.')}</p></div>
    <div><h3>${t('Chauffage')}</h3><p class="muted">${t('Surface chauffée, logement, époque, DPE, travaux, vitrage, murs, ventilation, chauffage et pièces ouvertes : la note du bilan, le coût par m², les pertes et l’inertie.')}</p></div>
    <div><h3>${t('Énergie')}</h3><p class="muted">${t('Surface, habitants, chauffage, eau chaude, logement, époque et DPE : la consommation par m² et par personne, la part de l’eau chaude, l’étiquette de la maison.')}</p></div>
   </section>`;
 }

 private facades(r:HomeRoom):Facade[]{return r.facades??r.sides.map(side=>({side}));}
 private sideButtons(r:HomeRoom){
  const list=this.facades(r),set=(f:Facade[])=>void this.room(r.id,{facades:f}),degrees=list.filter(f=>f.azimuth!=null);
  return html`<span class="hm-rose" role="group" aria-label=${t('Fenêtres de {room}',{room:r.name})}>${ROSE.map(s=>s?html`<button type="button" aria-pressed=${String(list.some(f=>f.side===s))} ?disabled=${this.busy}
   @click=${()=>set(list.some(f=>f.side===s)?list.filter(f=>f.side!==s):[...list,{side:s}])}>${t(s)}</button>`
   :html`<button type="button" class="hm-deg" aria-label=${t('En degrés, pour {room}',{room:r.name})} aria-expanded=${String(this.bearing===r.id)} ?disabled=${this.busy} @click=${()=>{this.bearing=this.bearing===r.id?null:r.id;}}>°</button>`)}</span>
   ${degrees.length?html`<small class="hm-az">${degrees.map(f=>`${f.azimuth}°`).join(', ')}</small>`:nothing}`;
 }
 // Socle 1.28: the windows' bearing in degrees, for a home that does not face the four points.
 private bearingForm(r:HomeRoom){
  const list=this.facades(r),degrees=list.filter(f=>f.azimuth!=null);
  return html`<form class="hm-addform" @submit=${(e:Event)=>{e.preventDefault();const el=(e.target as HTMLFormElement).querySelector('input')!;
    if(el.value===''||!el.checkValidity()){el.reportValidity();return;}void this.room(r.id,{facades:[...list,{azimuth:Number(el.value)}]}).then(done=>{if(done)el.value='';});}}>
   <p class="muted">${t('Si vous connaissez l’orientation de chaque façade en degrés : 0 au nord, 90 à l’est, 180 au sud, 270 à l’ouest. Le côté le plus proche s’allume sur la rose.')}</p>
   <div class="hm-fields"><label>${t('Fenêtres de {room}',{room:r.name})}<span class="hm-num"><input type="number" min="0" max="359" step="1" required><span class="nk-unit">°</span></span></label>
    ${degrees.map(f=>html`<button type="button" class="hm-chip" aria-label=${t('Retirer {n}°',{n:f.azimuth!})} ?disabled=${this.busy} @click=${()=>void this.room(r.id,{facades:list.filter(x=>x!==f)})}>${f.azimuth}° ${t(f.side)} ×</button>`)}</div>
   <div class="hm-actions"><button type="button" class="link" @click=${()=>{this.bearing=null;}}>${t('Annuler')}</button><button type="submit" class="primary" ?disabled=${this.busy}>${t('Ajouter')}</button></div></form>`;
 }
 private numberInput(r:HomeRoom,key:'surface'|'height',compact=false){
  const [min,max,step,unit,what]=key==='surface'?[1,500,0.5,'m²',t('Surface de {room}',{room:r.name})]:[1.8,8,0.1,'m',t('Hauteur sous plafond de {room}',{room:r.name})];
  return html`<span class="hm-num">${compact?html`<span class="hm-lab" aria-hidden="true">${key==='surface'?t('Surface'):t('Hauteur')}</span>`:nothing}<input type="number" min=${min} max=${max} step=${step} aria-label=${what} placeholder=${key==='height'&&!compact?'2,5':''} .value=${r[key]==null?'':String(r[key])}
   @change=${(e:Event)=>{const el=e.target as HTMLInputElement,raw=el.value;if(raw!==''&&!el.checkValidity()){el.reportValidity();return;}void this.room(r.id,{[key]:raw===''?null:Number(raw)});}}><span class="nk-unit">${unit}</span></span>`;
 }
 // Socle 1.27: « Ouverte sur » another room, one space whose surface is said once.
 /** A heated room still lacking what a brick reads (socle 1.31): its surface (unless counted with another) or its window sides. */
 private unfinished(r:HomeRoom){return r.heated&&((!this.rootOf(r)&&r.surface==null)||!this.facades(r).length);}
 private rootOf(r:HomeRoom){return r.open_to?this.home!.rooms.find(x=>x.id===r.open_to):undefined;}
 private openForm(){
  const rooms=this.home!.rooms,d=this.linking!;
  const pick=(k:'room'|'to',label:string,list:HomeRoom[])=>html`<label>${label}<select @change=${(e:Event)=>{this.linking={...d,[k]:(e.target as HTMLSelectElement).value};}}>
   <option value="" ?selected=${!d[k]}>${t('Choisir')}</option>${list.map(x=>html`<option value=${x.id} ?selected=${d[k]===x.id}>${x.name}</option>`)}</select></label>`;
  return html`<form class="hm-addform" @submit=${(e:Event)=>{e.preventDefault();if(d.room&&d.to)void this.room(d.room,{open_to:d.to}).then(done=>{if(done)this.linking=null;});}}>
   <p class="muted">${t('Une cuisine ouverte sur le salon, une mezzanine sur le séjour : un seul espace. Sa surface se dit une fois, sur la pièce où l’on ouvre.')}</p>
   <div class="hm-fields">${pick('room',t('Pièce'),rooms.filter(x=>!x.open_to))}${pick('to',t('est ouverte sur'),rooms.filter(x=>x.id!==d.room&&!x.open_to))}</div>
   <div class="hm-actions"><button type="button" class="link" @click=${()=>{this.linking=null;}}>${t('Annuler')}</button><button type="submit" class="primary" ?disabled=${this.busy||!d.room||!d.to}>${t('Relier')}</button></div></form>`;
 }
 private parted(r:HomeRoom,root:HomeRoom){return html`<span class="muted">${t('Comptée avec {room}',{room:root.name})}</span> <button type="button" class="link" ?disabled=${this.busy} @click=${()=>void this.room(r.id,{open_to:null})}>${t('Séparer')}</button>`;}
 private joined(r:HomeRoom){const members=this.home!.rooms.filter(x=>x.open_to===r.id);return members.length?html`<span class="hm-with">${t('avec {rooms}',{rooms:members.map(x=>x.name).join(', ')})}</span>`:nothing;}
 private source(r:HomeRoom){return r.from?html`<span class="hm-from">${t('de {brick}',{brick:t(SOURCES[r.from]??r.from)})}</span>`:r.area_id?nothing:html`<span class="hm-from own">${t('seulement dans Hestia')}</span>`;}
 private roomsTable(){
  const h=this.home!;
  return html`<div class="hm-table"><table><thead><tr><th>${t('Pièce')}</th><th>${t('Surface')}</th><th>${t('Hauteur sous plafond')}</th><th>${t('Fenêtres côté')}</th><th>${t('Chauffée')}</th><th><span class="sr-only">${t('Actions')}</span></th></tr></thead>
   <tbody>${h.rooms.map(r=>{const root=this.rootOf(r);return html`<tr class=${r.heated?'':'off'}><td class="hm-name"><b>${r.name}</b>${this.unfinished(r)?html` <span class="hm-todo">${t('À compléter')}</span>`:nothing}<small>${r.floor??t('Sans étage')} ${this.source(r)} ${this.joined(r)}</small></td>
    ${root?html`<td colspan="2">${this.parted(r,root)}</td>`:html`<td>${this.numberInput(r,'surface')}</td><td>${this.numberInput(r,'height')}</td>`}<td>${this.sideButtons(r)}</td>
    <td>${root?html`<span class="muted">${r.heated?t('Comme {room}',{room:root.name}):t('Non, comme {room}',{room:root.name})}</span>`:toggle(t('{room} chauffée',{room:r.name}),r.heated,on=>void this.room(r.id,{heated:on}),this.busy)}</td>
    <td>${r.area_id?html`<button type="button" class="link" ?disabled=${this.busy} @click=${()=>void this.call({type:'hestia/home/aside',area_id:r.area_id,aside:true})}>${t('Hors maison')}</button>`
     :html`<button type="button" class="link" ?disabled=${this.busy} @click=${()=>void this.call({type:'hestia/home/remove_room',room_id:r.id})}>${t('Retirer')}</button>`}</td></tr>
    ${this.bearing===r.id?html`<tr class="hm-bearing"><td colspan="6">${this.bearingForm(r)}</td></tr>`:nothing}`;})}</tbody>
   <tfoot><tr><td>${t('Total chauffé')}</td><td colspan="5">${h.rooms_surface?`${num(h.rooms_surface)} m² · ${num(h.volume??0,0)} m³`:t('Aucune surface dite')}</td></tr></tfoot></table></div>
   ${this.addBlock()}`;
 }
 private addBlock(){
  const h=this.home!,d=this.draft;
  if(this.linking)return this.openForm();
  if(!this.adding)return html`<div class="hm-addbar">${h.rooms.length>1?html`<button type="button" class="hm-add" @click=${()=>{this.linking={};}}>${t('Relier deux pièces ouvertes')}</button>`:nothing}<button type="button" class="hm-add" @click=${()=>{this.adding=true;this.draft={create_area:true,height:2.5};void this.updateComplete.then(()=>this.renderRoot.querySelector<HTMLInputElement>('#hm-add-name')?.focus());}}>+ ${t('Ajouter une pièce')}</button>
   ${h.aside.length?html`<span class="muted">${t('Hors maison :')} ${h.aside.map((a,i)=>html`${i?', ':''}${a.name} <button type="button" class="link" ?disabled=${this.busy} @click=${()=>void this.call({type:'hestia/home/aside',area_id:a.area_id,aside:false})}>${t('Reprendre')}</button>`)}</span>`:nothing}</div>`;
  const set=(k:string)=>(e:Event)=>{const el=e.target as HTMLInputElement;this.draft={...this.draft,[k]:el.type==='checkbox'?el.checked:el.type==='number'?(el.value===''?undefined:Number(el.value)):el.value};};
  return html`<form class="hm-addform" @submit=${(e:Event)=>{e.preventDefault();void this.addRoom();}}>
   <div class="hm-fields"><label>${t('Nom')}<input id="hm-add-name" required maxlength="60" .value=${String(d.name??'')} @input=${set('name')}></label>
    <label>${t('Étage')}<select .value=${String(d.floor_id??'')} @change=${set('floor_id')}><option value="">${t('Sans étage')}</option>${h.floors.map(f=>html`<option value=${f.floor_id}>${f.name}</option>`)}</select></label>
    <label>${t('Surface')}<span class="hm-num"><input type="number" min="1" max="500" step="0.5" .value=${d.surface==null?'':String(d.surface)} @input=${set('surface')}><span class="nk-unit">m²</span></span></label>
    <label>${t('Hauteur sous plafond')}<span class="hm-num"><input type="number" min="1.8" max="8" step="0.1" .value=${d.height==null?'':String(d.height)} @input=${set('height')}><span class="nk-unit">m</span></span></label></div>
   <label class="hm-check"><input type="checkbox" .checked=${d.create_area!==false} @change=${set('create_area')}><span>${t('Créer aussi la zone dans Home Assistant')}<small class="muted">${t('Elle apparaît dans Paramètres › Zones, où vous pouvez y ranger des appareils. Sans zone, la pièce n’existe que dans Hestia : un couloir, un escalier.')}</small></span></label>
   <div class="hm-actions"><button type="button" class="link" @click=${()=>{this.adding=false;}}>${t('Annuler')}</button><button type="submit" class="primary" ?disabled=${this.busy}>${t('Ajouter')}</button></div></form>`;
 }
 private async addRoom(){
  const d=this.draft,values:Record<string,unknown>={};
  for(const k of ['surface','height'])if(typeof d[k]==='number')values[k]=d[k];
  const done=await this.call({type:'hestia/home/add_room',name:String(d.name??'').trim(),floor_id:d.floor_id||null,values,create_area:d.create_area!==false});
  if(done){this.adding=false;this.draft={};}
 }

 // The questions, one at a time.
 private quiz():TemplateResult{
  const step=this.step!,asked=QUESTIONS.filter(x=>this.shown(x)),total=asked.length;
  if(step>=QUESTIONS.length){const s=this.home!.surface;
   return html`<div class="hm-quiz hm-done"><span class="hm-mark" aria-hidden="true">✓</span><h2 tabindex="-1">${t('C’est noté.')}</h2>
    <p class="muted">${s?t('Votre maison a {n} m² chauffés. Vos briques s’en servent dès maintenant ; tout se change ensuite sur la fiche.',{n:num(s)}):t('Vos briques s’en servent dès maintenant ; tout se change ensuite sur la fiche.')}</p>
    <button class="primary" @click=${()=>{this.step=null;this.toTop();}}>${t('Voir la fiche')}</button></div>`;}
  const q=QUESTIONS[step],at=asked.indexOf(q),next=()=>{this.step=this.nextStep(step);this.draft={};this.toTop();};
  const stored=this.home!.house[q.key],value=q.key in this.draft?this.draft[q.key]:stored;
  let body:TemplateResult;
  if(q.rooms)body=html`<div class="hm-mini">${this.home!.rooms.map(r=>{const root=this.rootOf(r);return html`<div class="hm-mini-row">${root?html`<span class="hm-toggle-gap" aria-hidden="true"></span>`:toggle(t('{room} chauffée',{room:r.name}),r.heated,on=>void this.room(r.id,{heated:on}),this.busy)}<b>${r.name}${this.joined(r)}</b>${this.source(r)}
    ${root?html`<span>${this.parted(r,root)}</span>`:html`<span class="hm-mini-nums">${this.numberInput(r,'surface',true)}</span>`}${this.sideButtons(r)}</div>
    ${this.bearing===r.id?html`<div class="hm-mini-bearing">${this.bearingForm(r)}</div>`:nothing}`;})}${this.addBlock()}</div>`;
  else if(q.number)body=html`<div class="hm-numq"><input type="number" id="hm-q" aria-label=${t(q.title)} min=${q.number[0]} max=${q.number[1]} step=${q.number[2]}
    .value=${value==null?(q.key==='surface'&&this.home!.rooms_surface?String(this.home!.rooms_surface):''):String(value)} @input=${(e:Event)=>{const raw=(e.target as HTMLInputElement).value;this.draft={[q.key]:raw===''?undefined:Number(raw)};}}>
    <span class="nk-unit">${t(q.number[3])}</span>${q.key==='surface'&&this.home!.rooms_surface?html`<button type="button" class="link" @click=${()=>{this.draft={surface:null};}}>${t('Somme des pièces : {n} m²',{n:num(this.home!.rooms_surface)})}</button>`:nothing}</div>`;
  else{const picked=(o:string)=>q.multi?((value as string[]|undefined)??[]).includes(o):value===o;
   body=html`<div class=${'hm-choices'+(q.multi?' multi':'')} role="group" aria-label=${t(q.title)}>${q.options!.map(([o,l,s])=>html`<button type="button" class="hm-choice" aria-pressed=${String(picked(o))}
    @click=${()=>{const list=(value as string[]|undefined)??[];this.draft={[q.key]:q.multi?(list.includes(o)?list.filter(x=>x!==o):[...list,o]):o};}}><span class="hm-tick"></span><span><b>${t(l)}</b>${s?html`<small>${t(s)}</small>`:nothing}</span></button>`)}
    ${q.none?html`<button type="button" class="hm-choice hm-none" aria-pressed=${String(Array.isArray(value)&&!value.length)} @click=${()=>{this.draft={[q.key]:[]};}}><span class="hm-tick"></span><span><b>${t(q.none[0])}</b><small>${t(q.none[1])}</small></span></button>`:nothing}</div>`;}
  const changed=q.key in this.draft,ready=q.rooms||changed||stored!==undefined||(q.key==='surface'&&!!this.home!.rooms_surface);
  const save=async()=>{
   if(q.rooms){next();return;}
   let v=changed?this.draft[q.key]:stored;
   // The surface: the sum of the rooms unless the user typed another figure.
   if(q.key==='surface'&&(v==null||v===this.home!.rooms_surface))v=null;
   else if(q.number&&(typeof v!=='number'||v<q.number[0]||v>q.number[1])){this.error=t('Entre {min} et {max}.',{min:q.number[0],max:q.number[1]});return;}
   if(changed||q.key==='surface'||!this.home!.asked.includes(q.key)){if(!await this.answer(q.key,v===undefined?null:v))return;}
   next();};
  return html`<div class="hm-quiz"><p class="hm-step">${t('Votre maison · {n} sur {total}',{n:at+1,total})}</p>
   <div class="hm-progress" role="progressbar" aria-valuemin="0" aria-valuemax=${total} aria-valuenow=${at}><i style=${`width:${at/total*100}%`}></i></div>
   <h2 tabindex="-1">${t(q.title)}</h2><p class="muted">${t(q.why)}</p>${body}
   ${this.error?html`<p class="notice" role="alert">${this.error}</p>`:nothing}
   ${(Object.keys(q.reads) as Brick[]).length?html`<ul class="hm-read">${(Object.keys(q.reads) as Brick[]).map(b=>html`<li><b>${t(BRICKS[b])}</b> · ${t(q.reads[b]!)}</li>`)}</ul>`:html`<p class="hm-read">${t('Pas encore lue par une brique.')}</p>`}
   <div class="hm-foot">${step?html`<button type="button" class="link" @click=${()=>this.ask(this.prevStep(step))}>‹ ${t('Précédent')}</button>`:html`<button type="button" class="link" @click=${()=>{this.step=null;this.toTop();}}>‹ ${t('Ma maison')}</button>`}<span class="hm-sp"></span>
    ${q.rooms?nothing:html`<button type="button" class="link" ?disabled=${this.busy} @click=${async()=>{if(await this.answer(q.key,null))next();}}>${t('Je ne sais pas')}</button>`}
    <button type="button" class="primary" ?disabled=${this.busy||!ready} @click=${save}>${this.nextStep(step)>=QUESTIONS.length?t('Terminer'):t('Suivant')}</button></div></div>`;
 }

 static styles=[hubStyles,modernStyles,pageStyles,css`
  :host{display:block}
  main{max-width:880px;margin:0 auto}
  .link{border:0;background:none;padding:0;min-height:0;color:var(--nk-accent);font:inherit;cursor:pointer}
  .notice{padding:12px 14px;border:1px solid var(--nk-todo);border-radius:12px}
  .hm-unused{opacity:.7;font-weight:500!important;border-style:dashed!important}.hm-reads{display:inline-flex;flex-wrap:wrap;gap:4px}.hm-reads span{font-size:var(--nw-fs-label,11px);font-weight:600;border:1px solid var(--nk-border);border-radius:999px;padding:1px 8px}
  .hm-todo{color:var(--nk-todo);font-weight:600}.hm-mini-bearing{padding:4px 0 8px}
  .hm-table{overflow-x:auto}
  table{width:100%;border-collapse:collapse;min-width:680px;font-variant-numeric:tabular-nums}
  th{font-size:var(--nw-fs-label,11px);font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--nk-muted);text-align:left;padding:12px;border-bottom:1px solid var(--nk-border)}
  td{padding:8px 12px;border-top:1px solid var(--nk-border);vertical-align:middle}tbody tr:first-child td{border-top:0}
  tr.off td{color:var(--nk-muted)}tfoot td{font-weight:650;border-top:1px solid var(--nk-border)}
  .hm-name b{display:block;font-weight:600}.hm-name small{color:var(--nk-muted);font-size:var(--nw-fs-small,12px)}
  .hm-from{font-size:var(--nw-fs-label,11px);font-weight:600;color:var(--nk-accent);white-space:nowrap}.hm-from.own{color:var(--nk-muted)}
  .hm-num{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
  .hm-num input{width:76px;min-height:36px;margin:0;padding:5px 8px;text-align:right}
  .hm-rose{display:inline-grid;grid-template-columns:repeat(3,30px);gap:3px;vertical-align:middle}
  .hm-rose button{min-height:26px;height:26px;width:30px;padding:0;justify-content:center;border-radius:8px;font-size:var(--nw-fs-label,11px);margin:0}
  .hm-rose .hm-deg{border-style:dashed;color:var(--nk-muted)}.hm-az{display:block;margin-top:3px;font-size:var(--nw-fs-label,11px);color:var(--nk-accent)}
  .hm-chip{min-height:32px;border-radius:999px;padding:4px 12px;margin:0;align-self:flex-end}.hm-bearing td:last-child{padding:0;border-top:0;white-space:normal}.hm-none{border-style:dashed}
  .hm-rose button[aria-pressed=true]{border-color:var(--nk-accent);color:var(--nk-accent);font-weight:700;background:color-mix(in srgb,var(--nk-accent) 12%,transparent)}
  .hm-addbar{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;padding:12px 16px;border-top:1px solid var(--nk-border)}
  .hm-add{border:1px dashed var(--nk-accent);color:var(--nk-accent);background:none;border-radius:999px;min-height:36px;padding:6px 14px;font-weight:600;margin:0}
  .hm-addform{display:grid;gap:12px;padding:14px 16px;border-top:1px solid var(--nk-border);background:color-mix(in srgb,var(--nk-accent) 6%,transparent)}
  .hm-fields{display:flex;flex-wrap:wrap;gap:10px 16px}
  .hm-addform label{display:flex;flex-direction:column;gap:3px;font-size:var(--nw-fs-small,12px);color:var(--nk-muted)}
  .hm-addform input:not([type=checkbox]),.hm-addform select{min-height:38px;margin:0;padding:6px 10px}
  .hm-addform label.hm-check{flex-direction:row;align-items:flex-start;gap:10px;color:inherit;font-size:var(--nw-fs-text,14px)}.hm-check small{display:block}
  .hm-actions{display:flex;justify-content:flex-end;align-items:center;gap:16px}
  .hm-who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:8px 0 0}
  .hm-who div{border:1px solid var(--nk-border);border-radius:14px;padding:12px 14px;background:var(--nk-surface);min-width:0}
  .hm-who h3{font-size:var(--nw-fs-text,14px);margin:0 0 4px}.hm-who p{margin:0;font-size:var(--nw-fs-small,12px)}
  .hm-quiz{max-width:580px;margin:8px auto 0}
  .hm-step{font-size:var(--nw-fs-small,12px);font-weight:600;color:var(--nk-accent);margin:0 0 8px}
  .hm-progress{height:4px;border-radius:4px;background:var(--nk-border);overflow:hidden;margin-bottom:26px}.hm-progress i{display:block;height:100%;background:var(--nk-accent);transition:width var(--h-base,220ms) var(--h-ease-out,ease)}
  .hm-quiz h2{font-size:var(--nw-fs-case,21px);margin:0 0 6px;outline:none}
  .hm-choices{display:grid;gap:8px;margin-top:16px}
  .hm-choice{display:flex;gap:12px;align-items:center;text-align:left;width:100%;border-radius:14px;padding:12px 14px;margin:0;min-height:54px}
  .hm-choice[aria-pressed=true]{border-color:var(--nk-accent);background:color-mix(in srgb,var(--nk-accent) 10%,var(--nk-surface))}
  .hm-tick{width:18px;height:18px;border-radius:50%;border:1.5px solid var(--nk-muted);flex:0 0 auto}.hm-choice[aria-pressed=true] .hm-tick{border:5px solid var(--nk-accent)}
  .multi .hm-tick{border-radius:5px}.multi .hm-choice[aria-pressed=true] .hm-tick{border:0;background:var(--nk-accent)}
  .hm-choice b{display:block;font-weight:600}.hm-choice small{display:block;color:var(--nk-muted);font-size:var(--nw-fs-small,12px)}
  .hm-numq{display:flex;flex-wrap:wrap;align-items:center;gap:12px;border:1px solid var(--nk-border);border-radius:14px;padding:14px;margin-top:16px;background:var(--nk-surface)}
  .hm-numq input{width:120px;font-size:var(--nw-fs-case,21px);font-weight:650;text-align:right;margin:0}
  .hm-mini{display:grid;gap:6px;margin-top:16px}
  .hm-mini-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;border:1px solid var(--nk-border);border-radius:12px;padding:8px 12px;background:var(--nk-surface)}
  .hm-mini-row b{flex:1 1 120px}.hm-mini-row b .hm-with{display:block;font-weight:400}
  .hm-with{font-size:var(--nw-fs-small,12px);color:var(--nk-accent)}.hm-toggle-gap{display:inline-block;width:44px}.hm-mini-nums{display:flex;flex-wrap:wrap;gap:8px 14px}.hm-lab{font-size:var(--nw-fs-small,12px);color:var(--nk-muted);margin-right:2px}
  td:last-child{white-space:nowrap}.nk-kpis{margin-top:16px}
  .hm-mini .hm-addbar,.hm-mini .hm-addform{border:1px dashed var(--nk-border);border-radius:12px}
  .hm-read{font-size:var(--nw-fs-small,12px);color:var(--nk-muted);margin:14px 0 0}
  .hm-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:24px}.hm-sp{flex:1}
  .hm-done{text-align:center;padding:40px 0}.hm-mark{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:color-mix(in srgb,var(--nk-accent) 14%,transparent);color:var(--nk-accent);font-size:24px;font-weight:700;margin-bottom:12px}
  @media(max-width:760px){.hm-who{grid-template-columns:1fr}}
  @media(prefers-reduced-motion:reduce){.hm-progress i{transition:none}}
 `];
}
