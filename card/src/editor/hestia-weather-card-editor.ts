import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { define } from '../ui/define';
import { BLOCK_ORDERS, cardBlocks, cleanConfig, placeChecked, sections } from '../config';
import { ALERT_KINDS, type AlertKind, type HomeAssistant, type WeatherCardConfig } from '../types';
import { fr, setLanguage, t } from '../i18n';
import { findStations } from '../views/rivers';

/** The card's editor: which place, then how to show it. The sources are set in the integration. */
const defaults: Partial<WeatherCardConfig> = { format: 'full', show_synthesis: true, show_bulletin: true, show_today: true, show_predictions: true,
  collapse_today: false, collapse_predictions: false, smart_brief: true, weather_animations: true, weather_animation_quality: 'standard', couleurs: 'normales', decor: 'sky',
  show_atmo_details: true, show_atmo_tomorrow: true, glass_effect: true, tile_blocks: ['bulletin', 'events'], forecast_tab: 'hours', pressure_span: '6h', wind_span: '6h', rain_span: '7d', clock: 'none', now_frame: 'opaque',
  records_period: 'both', records_source: 'station', records_layout: 'list', mini_values: ['temperature'], mini_alerts: 'official', mini_temperature: 'right', mini_words: true, mini_alternate: true, hidden_alerts: [], temperature_span: '6h', river_span: '2d', show_title: true };
export const labels: Partial<Record<keyof WeatherCardConfig, string>> = {
  entry_id: fr('Lieu'), format: fr('Format'),
  weather_animations: fr('Ciel animé et halos'), weather_animation_quality: fr('Qualité des animations'), glass_effect: fr('Effet verre dépoli'), couleurs: fr('Couleurs'),
  tile_open: fr('Dépliée au chargement'), decor: fr('Décor'), decor_sky_only: fr('Masquer le décor'), decor_smoke_entity: fr('Poêle ou chauffage (fumée)'), decor_lights_entity: fr('Lumières de la maison (fenêtres)'),
  show_synthesis: fr('Bandeau (synthèse et météo du moment)'), show_bulletin: fr('Bulletin du jour'), smart_brief: fr('Alertes et événements'),
  show_today: fr('Section Aujourd’hui'), collapse_today: fr('Aujourd’hui replié au départ'),
  show_predictions: fr('Section Prévisions'), collapse_predictions: fr('Prévisions repliées au départ'),
  show_atmo_details: fr('Détail des polluants et des pollens'), show_atmo_tomorrow: fr('Air et pollens de demain'),
  weather_path: fr('Page à ouvrir'),
  tile_blocks: fr('Contenu de la tuile dépliée'), card_blocks: fr('Contenu de la carte'), hide_when_calm: fr('Seulement en cas d’orage'), forecast_tab: fr('Prévisions affichées au départ'), banner_blocks: fr('Contenu du bandeau'), today_blocks: fr('Contenu d’Aujourd’hui'), forecast_blocks: fr('Contenu des Prévisions'),
  hold_action: fr('Appui long'), tap_action: fr('Appui'), pressure_span: fr('Courbe de pression'), wind_span: fr('Courbe du vent'), rain_span: fr('Barres de pluie'), clock: fr('Heure dans le bandeau'), now_frame: fr('Cadre de « En ce moment »'),
  mini_values: fr('Valeurs de la ligne'), mini_alerts: fr('Alertes sur la ligne'), temperature_span: fr('Période des courbes'), show_title: fr('Titres'), records_period: fr('Période'), records_source: fr('Source'), records_layout: fr('Disposition'),
  rivers: fr('Stations suivies'), river_span: fr('Période des courbes'),
  mini_temperature: fr('Place de la température'), mini_words: fr('Le temps qu’il fait en mots'), mini_alternate: fr('Pendant une alerte, alterner avec les valeurs'), hidden_alerts: fr('Alertes à ne pas montrer'),
};
/** One line under the settings that need it. */
const helpers: Partial<Record<keyof WeatherCardConfig, string>> = {
  weather_animations: fr('Coupées, le ciel et les halos restent fixes.'),
  weather_animation_quality: fr('Allégée : moins de gouttes, de flocons et de nuages.'),
  tile_open: fr('La tuile s’ouvre dépliée ; un appui la replie comme d’habitude.'),
  decor: fr('Le ciel seul, ou posé dans un lieu : le soleil et la lune suivent l’heure, la pluie et la neige tombent sur les toits.'),
  decor_sky_only: fr('Le ciel seul, toujours à l’heure : le soleil, la lune et la météo, sans le paysage.'),
  decor_smoke_entity: fr('Allumé, de la fumée sort de la cheminée. Facultatif.'),
  decor_lights_entity: fr('Les fenêtres s’allument avec elles. Sans elles, du crépuscule au coucher.'),
  glass_effect: fr('Le flou demande beaucoup de ressources : à couper sur un appareil lent. Coupé, le verre devient plus opaque.'),
  couleurs: fr('Tamisées : des couleurs plus discrètes, dans la carte et dans le ciel. Les vigilances restent vives.'),
  smart_brief: fr('La vigilance, l’alerte mesurée chez vous et la frise des événements. Coupé, la frise ne montre que le ciel prévu.'),
  weather_path: fr('Le chemin de la page, par exemple /meteo ou /lovelace/meteo.'),
  tile_blocks: fr('Cochez ce qui s’affiche quand la tuile est dépliée, et faites glisser pour changer l’ordre.'),
  banner_blocks: fr('Le bandeau et son ciel animé restent toujours, avec le lieu, la vigilance et la météo du moment. Cochez ce qu’il montre en dessous, dans l’ordre.'),
  card_blocks: fr('Cochez ce que la carte montre.'),
  mini_values: fr('À droite du temps qu’il fait, dans cet ordre. Quand elles n’ont pas toutes la place, elles défilent : mettez en premier celles qui comptent. La température passe en grand, tout à droite.'),
  mini_alerts: fr('« Vigilances officielles » : celles de Météo-France (ou de votre pays) ; une restriction d’eau ou un pollen restent sur la carte complète.'),
  show_title: fr('Décoché, la carte ne montre que ses mesures, sans le titre de chaque partie.'),
  hide_when_calm: fr('Cachée tant qu’aucun orage n’est à moins de 30 km ; visible pendant la modification du tableau de bord.'),
  today_blocks: fr('Tout décocher retire la section.'),
  forecast_blocks: fr('Tout décocher retire la section.'),
  forecast_tab: fr('Un appui sur Heures ou Jours change l’affichage ; ce choix est gardé sur chaque appareil.'),
  pressure_span: fr('Sur plusieurs jours, on voit mieux arriver une dépression ou un anticyclone.'),
  rain_span: fr('24 heures et 30 jours demandent un pluviomètre dont Home Assistant garde les statistiques ; sinon, la carte montre 7 jours.'),
  clock: fr('L’heure de l’appareil, mise à jour chaque minute.'),
  now_frame: fr('Un cadre de verre derrière la température, pour la lire sur le ciel animé.'),
  records_source: fr('La station : ce que vos capteurs ont mesuré, avec l’heure. Le lieu : l’archive Open-Meteo depuis 1940, valeurs un peu adoucies.'),
  rivers: fr('Une station par entrée CrueVeille. Rien de coché : toutes, dans l’ordre de Home Assistant.'),
  mini_words: fr('Le lieu et le temps du moment, à côté du rond. Décoché, la ligne garde le rond et les valeurs ; une alerte garde ses mots.'),
  mini_alternate: fr('Sur un téléphone, l’alerte et les valeurs se montrent à tour de rôle, toutes les 5 secondes. Décoché, l’alerte prend toute la ligne.'),
  hidden_alerts: fr('Cochées, ces alertes ne s’affichent jamais sur cette carte, même sérieuses. Elles restent sur la carte complète.'),
};
/** The fire card's own words for the switch it shares with the lightning card. */
const FIRE_CALM = fr('Seulement en cas de feu');
const FIRE_CALM_HELP = fr('Cachée tant qu’aucun feu ne brûle dans le rayon surveillé ; visible pendant la modification du tableau de bord.');
const SETTINGS = '/config/integrations/integration/hestia_weather';
// The décor's entities, limited to what can say « on » (as the card reads them): a heater or a stove (its thermostat,
// switch or power), the lights of the house.
const SMOKE = [{ domain: ['climate', 'switch', 'input_boolean', 'binary_sensor', 'fan', 'water_heater'] }, { domain: 'sensor', device_class: 'power' }];
const LIGHTS = [{ domain: ['light', 'switch', 'input_boolean', 'binary_sensor'] }];
/** The kinds of alerts a card can leave out, in words (issue #22). */
const KIND_WORDS: Record<AlertKind, string> = { official: fr('Vigilances officielles'), storm: fr('Orages'), rain: fr('Pluie'), wind: fr('Vent'),
  temperature: fr('Chaleur, froid et gel'), fog: fr('Brouillard'), uv: fr('Indice UV'), air: fr('Air et pollens'), water: fr('Restrictions d’eau (Vigieau)'),
  fire: fr('Feux de forêt (PyroVeille)'), river: fr('Rivière (CrueVeille)'), pressure: fr('Pression') };

/** The formats in three kinds, chosen first: the list of formats then holds only that kind's. Each kind opens on its first format. */
type Kind = 'large' | 'piece' | 'small';
type Format = NonNullable<WeatherCardConfig['format']>;
const KINDS: Record<Kind, Format[]> = {
  large: ['full', 'tile', 'tile_window', 'tile_immersive'],
  piece: ['comfort', 'temperature', 'rain', 'wind', 'pressure', 'lightning', 'fire', 'water', 'river', 'air', 'forecast', 'events', 'sun', 'records'],
  small: ['mini', 'alert'],
};
/** Each format: its icon, its name and what it shows, as tiles under the kind (like Hestia Confort's editor). */
const FORMAT_INFO: Record<Format, [string, string, string]> = {
  full: ['mdi:page-layout-body', fr('Complète'), fr('la page météo : bandeau, aujourd’hui, prévisions, air')],
  intermediate: ['mdi:image-outline', fr('Tuile carte postale'), fr('le ciel en haut, l’événement dessous')],
  tile: ['mdi:image-outline', fr('Tuile carte postale'), fr('le ciel en haut, l’événement dessous')],
  tile_window: ['mdi:dock-right', fr('Tuile fenêtre'), fr('la météo à gauche, le ciel à droite')],
  tile_immersive: ['mdi:image-filter-hdr', fr('Tuile immersive'), fr('le ciel sur toute la tuile')],
  comfort: ['mdi:home-thermometer-outline', fr('Ressenti'), fr('la température perçue et ce qui la fait varier')],
  temperature: ['mdi:thermometer', fr('Température'), fr('et humidité : à venir, courbes et extrêmes')],
  rain: ['mdi:weather-pouring', fr('Pluie'), fr('à venir et tombée, en barres')],
  wind: ['mdi:weather-windy', fr('Vent'), fr('le vent du moment et sa courbe')],
  pressure: ['mdi:gauge', fr('Pression'), fr('la pression, sa tendance et sa courbe')],
  lightning: ['mdi:weather-lightning', fr('Éclairs'), fr('le radar des orages (Blitzortung)')],
  fire: ['mdi:fire', fr('Feux de forêt'), fr('le radar des feux signalés (PyroVeille)')],
  water: ['mdi:water-alert-outline', fr('Restrictions d’eau'), fr('le niveau et les usages restreints (Vigieau)')],
  river: ['mdi:waves', fr('Rivière'), fr('hauteur, débit et courbes (CrueVeille)')],
  air: ['mdi:flower-pollen-outline', fr('Air et pollens'), fr('aujourd’hui et demain')],
  forecast: ['mdi:calendar-week', fr('Prévisions'), fr('les heures et les jours')],
  events: ['mdi:timeline-clock-outline', fr('Événements'), fr('la frise des prochaines heures')],
  sun: ['mdi:weather-sunset', fr('Soleil et lune'), fr('lever, coucher et phase de la lune')],
  records: ['mdi:trophy-outline', fr('Records'), fr('chaleur, froid, rafale, pluie et jours comptés')],
  mini: ['mdi:minus', fr('Mini'), fr('une ligne : le temps et quelques valeurs')],
  alert: ['mdi:alert-outline', fr('Alerte'), fr('n’apparaît qu’en cas de vigilance ou d’alerte')],
};
/** One line under the tiles, for the kind. */
const KIND_NOTE: Record<Kind, string> = {
  large: fr('Un appui déplie une tuile ; un appui long ouvre la complète par-dessus la page.'),
  piece: fr('Chaque carte reprend une partie de la complète, à poser où vous voulez.'),
  small: fr('Une ligne discrète, ou une alerte qui ne se montre que si besoin.'),
};
const kindOf = (format: Format = 'full'): Kind => (Object.keys(KINDS) as Kind[]).find(k => KINDS[k].includes(format)) ?? 'large';

@define('hestia-weather-card-editor')
export class HestiaWeatherCardEditor extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private config?: WeatherCardConfig;
  /** The integration's places; null when the integration does not answer. */
  @state() private entries?: Array<{ entry_id: string; title: string }> | null;
  private asked = false;
  private readonly computeLabel = (item: { name: keyof WeatherCardConfig; title?: string }) =>
    item.title ?? (item.name === 'hold_action' && this.tapped ? t('Appui') : t(this.fireCalm(item.name) ? FIRE_CALM : labels[item.name] ?? item.name));
  private readonly computeHelper = (item: { name: keyof WeatherCardConfig }) =>
    t(this.fireCalm(item.name) ? FIRE_CALM_HELP : helpers[item.name] ?? '');
  /** The fire card's « only when it burns » switch: the lightning card's, with its own words. */
  private fireCalm(name: keyof WeatherCardConfig): boolean { return name === 'hide_when_calm' && this.config?.format === 'fire'; }
  private get small(): boolean { return !!this.config?.format && this.config.format !== 'full'; }
  /** Mini and alert open the full card on a simple tap. */
  private get tapped(): boolean { return this.config?.format === 'mini' || this.config?.format === 'alert'; }

  public setConfig(config: WeatherCardConfig): void {
    // The former « Tuile dépliée » is the postcard tile, unfolded when the dashboard loads.
    const next = cleanConfig(config.format === 'intermediate' ? { ...config, format: 'tile', tile_open: true } : config);
    if (this.config && JSON.stringify(next) === JSON.stringify(this.config)) return;
    this.config = next;
  }
  protected shouldUpdate(changed: Map<PropertyKey, unknown>): boolean {
    // Home Assistant pushes every state change to editors: nothing here depends on them.
    // Its words follow Home Assistant's language, like the card's.
    if (changed.has('hass') && this.hass && setLanguage(this.hass.language, this.hass.locale?.language)) return true;
    if (changed.has('hass') && !this.asked && this.hass) {
      this.asked = true;
      this.hass.callWS<Array<{ entry_id: string; title: string }>>({ type: 'hestia_weather/entries' })
        .then(entries => { this.entries = entries; }, () => { this.entries = null; });
    }
    return !(changed.size === 1 && changed.has('hass'));
  }
  private changed(event: CustomEvent<{ value: Partial<WeatherCardConfig> }>): void {
    event.stopPropagation();
    if (!this.config) return;
    const value = { ...event.detail.value } as Partial<WeatherCardConfig> & { kind?: Kind };
    // Another kind of card: its first format. The kind itself is not a setting of the card.
    if (value.kind && value.kind !== kindOf(this.config.format)) value.format = KINDS[value.kind][0];
    delete value.kind;
    // Another format has other parts: it starts with all of its own.
    if (value.format && value.format !== this.config.format) { delete value.card_blocks; delete this.config.card_blocks; }
    for (const [name, order] of Object.entries(BLOCK_ORDERS) as Array<[keyof WeatherCardConfig, string[]]>) {
      const next = value[name] as string[] | undefined, previous = (this.config[name] ?? []) as string[];
      if (Array.isArray(next)) (value as Record<string, unknown>)[name] = placeChecked(previous, next, order);
    }
    this.config = cleanConfig({ ...this.config, ...value });
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this.config }, bubbles: true, composed: true }));
  }
  /** The place and the format on top, then folding groups: the look and its cost first, then what the card shows. */
  private schema(): unknown[] {
    // Issues #22 and #33: the kinds of alerts this card leaves out, ticked; they stay on the full card.
    const hide = { name: 'hidden_alerts', selector: { select: { multiple: true, mode: 'list', options: ALERT_KINDS.map(k => ({ value: k, label: t(KIND_WORDS[k]) })) } } };
    const toggles = (...names: Array<keyof WeatherCardConfig>) => names.map(name => ({ name, selector: { boolean: {} } }));
    const group = (title: string, icon: string, schema: unknown[], expanded = false) => ({ type: 'expandable', name: '', title, icon, flatten: true, expanded, schema });
    const kinds = { name: 'kind', title: t('Type de carte'), required: true, selector: { select: { mode: 'list', options: [
      { value: 'large', label: t('Grandes cartes : la complète et les tuiles dépliables') },
      { value: 'piece', label: t('À la carte : ressenti, température, pluie, vent, pression, éclairs, feux, eau, rivière, air, prévisions, événements, soleil, records') },
      { value: 'small', label: t('Petites cartes : une ligne ou une alerte') }] } } };
    // The formats of the kind are tiles under this list (see formats()), as in Hestia Confort's editor.
    const format = [kinds];
    const blocks = { name: 'tile_blocks', selector: { select: { multiple: true, reorder: true, mode: 'list', options: [
      { value: 'bulletin', label: t('Bulletin du jour') }, { value: 'events', label: t('Événements (la frise)') },
      { value: 'moments', label: t('Les prochains moments (soir, nuit, matin…)') }, { value: 'forecast', label: t('Prévisions (heures ou jours)') }] } } };
    const tab = { name: 'forecast_tab', selector: { select: { mode: 'dropdown', options: [{ value: 'hours', label: t('Heures') }, { value: 'days', label: t('Jours') }] } } };
    // The tile's tap and long press (a tap on mini and alert, which do not fold): the popup, a page (then its path), fold or unfold, or nothing.
    const foldable = ['tile', 'intermediate', 'tile_window', 'tile_immersive'].includes(this.config?.format ?? '');
    // The cards on their own (issue #24): a tap and a long press elsewhere than on a value, nothing unless chosen.
    const piece = KINDS.piece.includes(this.config?.format ?? 'full');
    const hold = this.config?.hold_action ?? (piece ? 'none' : this.config?.weather_path ? 'page' : 'popup');
    const tap = foldable ? this.config?.tap_action ?? 'toggle' : piece ? this.config?.tap_action ?? 'none' : undefined;
    const press = (name: 'tap_action' | 'hold_action') => ({ name, required: true, selector: { select: { mode: 'dropdown', options: [
      ...(foldable ? [{ value: 'toggle', label: t('Déplier ou replier la tuile') }] : []),
      { value: 'popup', label: t('Ouvrir la météo complète en fenêtre') }, { value: 'page', label: t('Ouvrir une page') },
      { value: 'forecast', label: t('Ouvrir les prévisions de Home Assistant') }, { value: 'none', label: t('Rien') }] } } });
    const path = [...(foldable || piece ? [press('tap_action')] : []), press('hold_action'),
      ...(hold === 'page' || tap === 'page' ? [{ name: 'weather_path', selector: { text: {} } }] : [])];
    const presses = piece ? [group(t('Fonctionnalités'), 'mdi:tune-variant', path)] : [];
    const place = this.entries && this.entries.length > 1
      ? [{ name: 'entry_id', selector: { select: { options: this.entries.map(e => ({ value: e.entry_id, label: e.title })) } } }] : [];
    const colours = { name: 'couleurs', required: true, selector: { select: { mode: 'dropdown', options: [{ value: 'normales', label: t('Normales') }, { value: 'tamisees', label: t('Tamisées') }] } } };
    // The cards without a sky have this single choice of look.
    const display = group(t('Affichage'), 'mdi:palette-outline', [colours]);
    const look = group(t('Visuel et performance'), 'mdi:palette-outline', [...toggles('weather_animations'),
      { name: 'weather_animation_quality', required: true, selector: { select: { mode: 'dropdown', options: [{ value: 'standard', label: t('Standard') }, { value: 'low', label: t('Allégée') }] } } },
      ...toggles('glass_effect'), colours,
      { name: 'decor', required: true, selector: { select: { mode: 'dropdown', options: [['sky', t('Ciel seul')], ['countryside', t('Maison de campagne')], ['village', t('Village')],
        ['city', t('Ville')], ['apartment', t('Appartement')], ['mountain', t('Montagne')], ['seaside', t('Bord de mer')]].map(([value, label]) => ({ value, label })) } } },
      ...(this.config?.decor && this.config.decor !== 'sky' ? [{ name: 'decor_sky_only', selector: { boolean: {} } }, { name: 'decor_smoke_entity', selector: { entity: { filter: SMOKE } } }, { name: 'decor_lights_entity', selector: { entity: { filter: LIGHTS } } }] : [])], true);
    const spans: Array<[string, string]> = [['6h', t('6 dernières heures')], ['1d', t('24 dernières heures')], ['2d', t('2 derniers jours')], ['7d', t('7 derniers jours')]];
    const choice = (name: string, options: Array<[string, string]>) => ({ name, required: true, selector: { select: { mode: 'dropdown',
      options: options.map(([value, label]) => ({ value, label })) } } });
    // The tile unfolds on a tap and opens the full card on a long press: its own options.
    const kind = this.config?.format;
    if (kind === 'alert') return [...place, ...format, group(t('Contenu'), 'mdi:view-list-outline', [hide], true), display, group(t('Fonctionnalités'), 'mdi:tune-variant', path, true)];
    // The Mini: the values of its line, in their order, and which alerts it shows (issue #22).
    if (kind === 'mini') return [...place, ...format, group(t('Contenu'), 'mdi:view-list-outline', [
      { name: 'mini_values', selector: { select: { multiple: true, reorder: true, mode: 'list', options: ([['temperature', t('Température')], ['feel', t('Ressenti')],
        ['wind', t('Vent')], ['gust', t('Rafales')], ['rain', t('Pluie du jour')], ['humidity', t('Humidité')], ['pressure', t('Pression')], ['uv', t('Indice UV')], ['sunrise', t('Lever du soleil')], ['sunset', t('Coucher du soleil')], ['moon', t('Lune (part éclairée)')]] as Array<[string, string]>)
        .map(([value, label]) => ({ value, label })) } } },
      choice('mini_temperature', [['right', t('À droite, en fin de ligne')], ['left', t('À gauche, après le rond')]]), ...toggles('mini_words', 'mini_alternate'),
      choice('mini_alerts', [['official', t('Vigilances officielles')], ['all', t('Toutes les alertes')], ['none', t('Aucune')]]),
      ...(this.config?.mini_alerts === 'none' ? [] : [hide])], true), display,
      group(t('Fonctionnalités'), 'mdi:tune-variant', path)];
    // The cards on their own: what each shows, then its own settings.
    const parts = (options: Array<[string, string]>, reorder = false) => ({ name: 'card_blocks', selector: { select: { multiple: true, reorder, mode: 'list',
      options: options.map(([value, label]) => ({ value, label })) } } });
    const content = (list: unknown, ...more: unknown[]) => [...place, ...format, group(t('Contenu'), 'mdi:view-list-outline', [list, ...more, ...toggles('show_title')], true), display, ...presses];
    const shown = this.config ? cardBlocks(this.config) : [];
    if (kind === 'comfort') return content(parts([['feel', t('Le ressenti et son explication')], ['gauge', t('La jauge de −5 à 45 °C')],
      ['factors', t('Ce qui le fait varier (humidité, vent, soleil)')], ['extras', t('Pastilles (humidité, rosée, soleil…)')]]));
    if (kind === 'rain') return content(parts([['ahead', t('À venir : la prochaine heure et les 6 heures')], ['now', t('Tombée aujourd’hui, et en ce moment')],
      ['chart', t('Les barres de pluie')], ['stats', t('Les cumuls')]]),
      choice('rain_span', [['24h', t('24 dernières heures (une barre par heure)')], ['7d', t('7 derniers jours')], ['30d', t('30 derniers jours (une barre par jour)')]]));
    if (kind === 'sun') return content(parts([['path', t('La course du soleil et de la lune')], ['sun', t('Lever, coucher et durée du jour')], ['moon', t('La lune : phase, lever et coucher')]], true));
    if (kind === 'wind') return content(parts([['ahead', t('À venir : le vent le plus fort des 6 heures')], ['now', t('Le vent du moment et sa direction')], ['chart', t('La courbe')],
      ['stats', t('Rafales, direction et maximum du jour')]]), choice('wind_span', spans));
    if (kind === 'temperature') return content(parts([['ahead', t('À venir : le maximum et le minimum des 18 heures')], ['now', t('La température, le ressenti et la tendance')],
      ['chart', t('Les courbes')], ['stats', t('Les valeurs passées, le minimum et le maximum')], ['humidity', t('L’humidité, sa courbe et ses extrêmes')]]), choice('temperature_span', spans));
    if (kind === 'pressure') return content(parts([['ahead', t('À venir : la pression des 6 heures, si votre fournisseur la prévoit')], ['now', t('La pression et sa tendance')], ['chart', t('La courbe')],
      ['stats', t('Les valeurs passées, le minimum et le maximum')]]), choice('pressure_span', spans));
    if (kind === 'lightning') return content(parts([['ahead', t('À venir : un orage prévu dans les 6 heures')], ['now', t('L’éclair le plus proche et sa direction')], ['radar', t('Le radar et le niveau')],
      ['stats', t('Les comptes (heure, 10 minutes, mois)')]]), ...toggles('hide_when_calm'));
    if (kind === 'fire') return content(parts([['now', t('Le feu le plus proche et la fumée')], ['radar', t('Le radar des feux et le vent')], ['list', t('La liste des feux')]]),
      ...toggles('hide_when_calm'));
    if (kind === 'water') return content(parts([['now', t('Le niveau de restriction')], ['list', t('Les usages restreints, l’arrosage en premier')]]));
    if (kind === 'river') {
      // CrueVeille's stations found in Home Assistant: one per entry (issue #18).
      const stations = this.hass ? findStations(this.hass) : [];
      return content(parts([['now', t('La hauteur, la montée et le niveau')], ['chart', t('La courbe de la hauteur')], ['flow', t('Le débit et sa courbe')],
        ['stats', t('Les extrêmes et le plus haut connu')]]),
        ...(stations.length > 1 ? [{ name: 'rivers', selector: { select: { multiple: true, reorder: true, mode: 'list',
          options: stations.map(st => ({ value: st.alert, label: st.name })) } } }] : []),
        choice('river_span', spans));
    }
    if (kind === 'air') return content(parts([['air_today', t('Air extérieur aujourd’hui')], ['pollen_today', t('Pollens aujourd’hui')],
      ['air_tomorrow', t('Air extérieur demain')], ['pollen_tomorrow', t('Pollens demain')]], true), ...toggles('show_atmo_details'));
    if (kind === 'forecast') return content(parts([['hours', t('Les 18 prochaines heures')], ['days', t('Les 7 prochains jours')]]),
      ...(shown.includes('hours') && shown.includes('days') ? [tab] : []));
    // The timeline alone: nothing to choose, its sky and its points are the banner's.
    if (kind === 'events') return [...place, ...format, group(t('Contenu'), 'mdi:view-list-outline', [hide], true), display, ...presses];
    if (kind === 'records') return [...place, ...format, group(t('Contenu'), 'mdi:view-list-outline', [
      choice('records_period', [['month', t('Ce mois')], ['year', t('Cette année')], ['all', t('Depuis toujours')], ['both', t('Les deux')]]),
      choice('records_source', [['station', t('Votre station')], ['lieu', t('Le lieu (depuis 1940)')], ['both', t('Les deux')]]),
      choice('records_layout', [['list', t('Liste')], ['cases', t('Cases')]]), ...toggles('show_title')], true), display, ...presses];
    if (this.small) return [...place, ...format, look,
      group(t('Contenu'), 'mdi:view-list-outline', [{ name: 'tile_open', selector: { boolean: {} } }, hide, blocks, ...((this.config?.tile_blocks ?? []).includes('forecast') ? [tab] : [])], true),
      group(t('Fonctionnalités'), 'mdi:tune-variant', path)];
    // The full card's three sections, in their fixed order, each with its own blocks only.
    const list = (name: string, options: Array<[string, string]>) => ({ name, selector: { select: { multiple: true, reorder: true, mode: 'list',
      options: options.map(([value, label]) => ({ value, label })) } } });
    return [...place, ...format, look,
      group(t('Bandeau intelligent'), 'mdi:view-day-outline', [list('banner_blocks', [['bulletin', t('Bulletin du jour')], ['events', t('Événements (la frise)')],
        ['moments', t('Les prochains moments (soir, nuit, matin…)')], ['forecast', t('Prévisions en tuiles (heures ou jours)')]]),
        choice('clock', [['none', t('Masquée')], ['left', t('Sous le titre, en grand')], ['right', t('Au-dessus de « En ce moment »')]]),
        choice('now_frame', [['opaque', t('Opaque')], ['clear', t('Transparent')], ['none', t('Sans cadre')]])], true),
      group(t('Aujourd’hui'), 'mdi:calendar-today', [list('today_blocks', [['rain', t('Pluie')], ['wind', t('Vent')], ['pressure', t('Pression')], ['lightning', t('Éclairs (avec Blitzortung)')], ['comfort', t('Ressenti')],
        ['extras', t('Pastilles (humidité, rosée, soleil…)')], ['air', t('Air et pollens du jour')], ['sun', t('Soleil et lune')]]),
        choice('rain_span', [['24h', t('24 dernières heures (une barre par heure)')], ['7d', t('7 derniers jours')], ['30d', t('30 derniers jours (une barre par jour)')]]),
        choice('wind_span', spans), choice('pressure_span', spans),
        ...toggles('collapse_today')]),
      group(t('Prévisions'), 'mdi:calendar-week', [list('forecast_blocks', [['hours', t('Les 18 prochaines heures')], ['days', t('Les 7 prochains jours')],
        ['air', t('Air et pollens de demain')]]), ...toggles('collapse_predictions')]),
      group(t('Air et pollens'), 'mdi:flower-pollen-outline', toggles('show_atmo_details'))];
  }
  protected render() {
    if (!this.config || !this.hass) return nothing;
    // An older card shows what its switches allowed: the lists start from there.
    const s = sections(this.config);
    const blocks = { ...(this.config.show_bulletin === false ? { tile_blocks: ['events'] } : {}),
      banner_blocks: s.banner, today_blocks: s.today, forecast_blocks: s.forecasts, card_blocks: cardBlocks(this.config) };
    const presses = KINDS.piece.includes(this.config.format ?? 'full') ? { tap_action: 'none', hold_action: 'none' }
      : { tap_action: 'toggle', hold_action: this.config.weather_path ? 'page' : 'popup' };
    const data = Object.fromEntries(Object.entries({ ...defaults, ...presses, ...blocks, ...this.config, kind: kindOf(this.config.format) }).filter(([key]) => key !== 'type'));
    const one = this.entries?.length === 1 ? this.entries[0] : undefined;
    const schema = this.schema(), cut = schema.findIndex(x => (x as { name?: string }).name === 'kind') + 1;
    const form = (part: unknown[]) => html`<ha-form .hass=${this.hass} .data=${data} .schema=${part} .computeLabel=${this.computeLabel} .computeHelper=${this.computeHelper} @value-changed=${this.changed}></ha-form>`;
    return html`
      ${this.entries === null ? html`<p class="note warn">${t('L’intégration Hestia Weather ne répond pas : la carte en a besoin depuis la version 2.0.')}
          ${t('Déjà téléchargée ?')} <a href="/config/integrations/dashboard/add?domain=hestia_weather" @click=${this.follow}>${t('Ajoutez-la')}</a>.
          ${t('Sinon,')} <a href="https://github.com/hestiaFB/hestia-weather-integration#installation" target="_blank" rel="noopener noreferrer">${t('installez-la')}</a>.</p>`
        : this.entries?.length === 0 ? html`<p class="note warn">${t('Ajoutez l’intégration Hestia Weather : Paramètres → Appareils et services.')}</p>`
        : html`<p class="note">${one ? html`${t('Lieu :')} <b>${one.title}</b>. ` : nothing}${t('Les sources (prévisions, station, air et pollens) se règlent dans')}
          <a href=${SETTINGS} @click=${this.follow}>${t('l’intégration Hestia Weather')}</a>.</p>`}
      ${form(schema.slice(0, cut))}${this.formats()}${form(schema.slice(cut))}`;
  }
  /** The formats of the chosen kind as tiles: an icon, a name, what it shows (like Hestia Confort's editor). */
  private formats() {
    const f = this.config!.format ?? 'full', kind = kindOf(f);
    const pick = (value: Format) => { if (value !== f) this.changed(new CustomEvent('value-changed', { detail: { value: { format: value } } })); };
    return html`<div class="formats" role="radiogroup" aria-label=${t('Format')}>${KINDS[kind].map(k => {
      const [icon, name, text] = FORMAT_INFO[k];
      return html`<button type="button" role="radio" aria-checked=${k === f ? 'true' : 'false'} class=${k === f ? 'on' : ''} data-format=${k} @click=${() => pick(k)}><ha-icon icon=${icon}></ha-icon><b>${t(name)}</b><span>${t(text)}</span></button>`;
    })}</div><p class="note hint">${t(KIND_NOTE[kind])}</p>`;
  }
  /** A link inside Home Assistant opens there, without reloading the page. */
  private follow = (e: MouseEvent) => {
    e.preventDefault();
    history.pushState(null, '', (e.currentTarget as HTMLAnchorElement).getAttribute('href') ?? SETTINGS);
    window.dispatchEvent(new CustomEvent('location-changed', { bubbles: true, composed: true }));
  };
  static styles = css`
    .note { color:var(--secondary-text-color); font-size:var(--nw-fs-small,12px); line-height:1.6; margin:0 0 16px; }
    .note.warn { color:var(--primary-text-color); }
    a { color:var(--primary-color); }
    .formats { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:8px; margin:4px 0 6px; }
    .formats button { all:unset; box-sizing:border-box; display:flex; flex-direction:column; gap:4px; padding:10px 12px; border:1px solid var(--divider-color); border-radius:12px; cursor:pointer; color:var(--primary-text-color); font-size:var(--nw-fs-small,12px); line-height:1.45; }
    .formats button:hover { border-color:var(--secondary-text-color); }
    .formats button:focus-visible { outline:2px solid var(--primary-color); outline-offset:2px; }
    .formats button.on { border:2px solid var(--primary-color); padding:9px 11px; }
    .formats ha-icon { --mdc-icon-size:20px; color:var(--secondary-text-color); }
    .formats button.on ha-icon { color:var(--primary-color); }
    .formats b { font-size:var(--nw-fs-text,14px); font-weight:500; }
    .formats span { color:var(--secondary-text-color); }
    .note.hint { margin:0 0 16px; }
  `;
}
