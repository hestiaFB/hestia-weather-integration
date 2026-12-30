/** The page of each extension Météo reads, on the model of Hestia Chauffage's and Confort's: who it is for, what it is,
 *  what Météo reads there, where it shows, its limits, and how to install it (Frank, 30 Dec. 2026).
 *  Texts only, in fr() for the dictionaries: what is found at home comes from Weather (extensions.py `now_here`).
 *  `<b>` is allowed in `extension`: fixed text, never data. */
import {fr} from './socle/ui';

export type Pair=[string,string];
export interface ExtInfo {
 /** Who makes it, as its project says; none for an integration of Home Assistant itself. */
 auteur?:string;
 /** One line under the title. */
 resume:string;
 /** One line in the list. */
 use:string;
 /** Its GitHub repository (owner/name): the project, its issues and HACS. */
 depot?:string;
 /** Its page, for an integration of Home Assistant itself or an online service. */
 site?:string;
 /** The countries it covers (ISO codes), when it does not cover the whole world. */
 pays?:string[];
 /** The countries where another source is better. */
 sauf?:string[];
 pour:Pair[];
 extension:string[];
 lit:Pair[];
 ou:Pair[];
 limites:Pair[];
 etapes:string[];
}

export const EXT_INFO:Record<string,ExtInfo>={
 meteo_france:{
  site:'https://www.home-assistant.io/integrations/meteo_france/',pays:['FR'],
  resume:fr('Les prévisions de votre commune et la vigilance officielle.'),
  use:fr('Les prévisions et la vigilance de ce lieu'),
  pour:[
   [fr('En France'),fr('Une commune à la fois, choisie dans l’intégration.')],
   [fr('Ni compte ni clé'),fr('Elle est déjà dans Home Assistant : rien à télécharger.')],
   [fr('Relues tous les quarts d’heure'),fr('Météo reprend les prévisions que l’intégration a reçues.')]],
  extension:[
   fr('L’intégration de Home Assistant pour le service météo national. Elle donne les prévisions heure par heure et jour par jour, la pluie dans l’heure par radar, et la <b>carte de vigilance</b> de votre département.')],
  lit:[
   [fr('Les prévisions'),fr('Les prochaines heures et les prochains jours : ciel, températures, pluie, vent.')],
   [fr('La vigilance'),fr('Sa couleur et ses phénomènes : vent, orages, canicule, crues…')],
   [fr('La pluie dans l’heure'),fr('Par radar, pour dire quand la prochaine pluie commence.')],
   [fr('La condition d’origine'),fr('Un capteur éteint au départ. Allumez-le pour un ciel plus fidèle : bruine, verglas, brume.')]],
  ou:[
   [fr('Sur la carte'),fr('Le ciel animé, les prochaines heures et les prochains jours.')],
   [fr('Dans la synthèse'),fr('Une vigilance jaune, orange ou rouge passe devant tout le reste.')],
   [fr('Dans les autres briques'),fr('Hestia Confort et Hestia Chauffage lisent ce que Météo en tire.')]],
  limites:[
   [fr('Pas de pression à venir'),fr('Météo la demande à Open-Meteo.')],
   [fr('La commune, pas votre jardin'),fr('Si vous avez une station, sa mesure passe devant le bulletin.')]],
  etapes:[
   fr('Touchez « Ajouter dans Home Assistant » plus haut et cherchez votre commune.'),
   fr('Revenez ici, puis choisissez-la dans les réglages du lieu, onglet Sources.')],
 },
 pirateweather:{
  auteur:'alexander0042',depot:'Pirate-Weather/pirate-weather-ha',sauf:['FR'],
  resume:fr('Des prévisions partout dans le monde, hors de France surtout.'),
  use:fr('Prévisions partout dans le monde · clé gratuite'),
  pour:[
   [fr('Partout dans le monde'),fr('En France, préférez Météo-France : lui seul donne aussi la vigilance.')],
   [fr('Une clé gratuite'),fr('À demander sur pirateweather.net. Elle reste dans l’extension, Météo ne la voit pas.')]],
  extension:[
   fr('Pirate Weather est un service ouvert qui remet en forme les <b>modèles de la météo américaine (NOAA)</b>. Il a pris la suite de Dark Sky, avec les mêmes données.')],
  lit:[
   [fr('Les prévisions'),fr('Les prochaines heures et les prochains jours : ciel, températures, pluie, vent.')],
   [fr('La probabilité de pluie'),fr('Heure par heure, pour dire la pluie à venir.')],
   [fr('L’indice UV'),fr('Heure par heure.')]],
  ou:[
   [fr('Sur la carte'),fr('Le ciel animé, les prochaines heures et les prochains jours.')]],
  limites:[
   [fr('Aucune vigilance officielle'),fr('En Suisse, celle de MeteoSwiss se choisit à part. Ailleurs, laissez le champ vide.')],
   [fr('Lecture en bêta'),fr('Ses capteurs peuvent encore changer. Un écart ? Signalez-le.')]],
  etapes:[
   fr('Demandez une clé gratuite sur pirateweather.net.'),
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Pirate Weather » dans Appareils et services, avec votre clé et l’entité météo.'),
   fr('Revenez ici, puis choisissez-la dans les réglages du lieu, onglet Sources.')],
 },
 atmo:{
  auteur:'sebcaps',depot:'sebcaps/atmofrance',pays:['FR'],
  resume:fr('L’air et les pollens de votre commune, par le réseau officiel.'),
  use:fr('L’indice officiel de votre commune, avec demain'),
  pour:[
   [fr('En France'),fr('Une commune à la fois, choisie dans l’extension.')],
   [fr('Un compte à demander'),fr('Sur le site d’Atmo France. Le mot de passe reste dans l’extension, Météo ne le voit pas.')],
   [fr('Une fois par jour'),fr('Un indice de la journée, pas une mesure de l’heure.')]],
  extension:[
   fr('Atmo France réunit les associations agréées qui surveillent l’air dans chaque région. L’extension rapporte leur <b>indice du jour</b> pour votre commune : l’air, polluant par polluant, et six pollens.')],
  lit:[
   [fr('L’indice de l’air et cinq polluants'),fr('PM2.5, PM10, dioxyde d’azote, ozone, dioxyde de soufre. Pour aujourd’hui et demain.')],
   [fr('L’indice pollens et six espèces'),fr('Graminées, ambroisie, armoise, aulne, bouleau, olivier. Pour aujourd’hui et demain.')]],
  ou:[
   [fr('Sur la carte'),fr('Les cadres « Air » et « Pollens ».')],
   [fr('Dans la synthèse'),fr('À partir de l’indice 3 sur 6 pour l’air, 4 sur 6 pour les pollens.')],
   [fr('Dans Hestia Confort'),fr('Il peut vous dire d’attendre avant d’aérer.')]],
  limites:[
   [fr('La commune, pas votre jardin'),fr('Une route passante ou un bouleau devant chez vous n’y paraissent pas.')],
   [fr('Six pollens seulement'),fr('Pas de cyprès ni de chêne, par exemple.')],
   [fr('Vieux de plus de 48 h, il est écarté'),fr('La carte le dit, au lieu de montrer un vieil indice.')]],
  etapes:[
   fr('Demandez un compte sur le site d’Atmo France.'),
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Atmo France » dans Appareils et services, avec votre commune. Cochez la pollution, les pollens et leurs prévisions.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 waqi:{
  site:'https://www.home-assistant.io/integrations/waqi/',
  resume:fr('L’air mesuré par une station près de chez vous, partout dans le monde.'),
  use:fr('La mesure d’une station proche · clé gratuite'),
  pour:[
   [fr('Partout dans le monde'),fr('Utile surtout quand une station est tout près de chez vous.')],
   [fr('Une clé gratuite'),fr('À demander sur aqicn.org. Elle reste dans l’intégration, Météo ne la voit pas.')],
   [fr('La mesure du moment'),fr('Pas un indice de la journée, contrairement à Atmo France.')]],
  extension:[
   fr('Le World Air Quality Index rassemble les <b>stations de mesure officielles</b> de plus de cent pays. L’intégration, déjà dans Home Assistant, suit celle que vous choisissez.')],
  lit:[
   [fr('Les polluants de la station'),fr('PM2.5, PM10, dioxyde d’azote, ozone, dioxyde de soufre, selon ce qu’elle mesure.')],
   [fr('Son indice'),fr('Seulement si la station ne donne aucun de ces polluants.')]],
  ou:[
   [fr('Sur la carte'),fr('Le cadre « Air », avec le nom de la station.')],
   [fr('Dans la synthèse'),fr('À partir de l’indice 3 sur 6.')],
   [fr('Dans Hestia Confort'),fr('Il peut vous dire d’attendre avant d’aérer.')]],
  limites:[
   [fr('Une échelle convertie'),fr('WAQI compte à l’américaine, de 0 à 500. Météo le ramène de 1 à 6, comme Atmo France : c’est une approximation.')],
   [fr('Pas de prévision'),fr('L’air de demain vient alors d’Open-Meteo.')],
   [fr('Pas de pollens'),fr('Ils se choisissent à part.')]],
  etapes:[
   fr('Demandez une clé gratuite sur aqicn.org.'),
   fr('Touchez « Ajouter dans Home Assistant » plus haut, collez la clé et choisissez la station la plus proche.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 kleenex_pollenradar:{
  auteur:'MarcoGos',depot:'MarcoGos/kleenex_pollenradar',pays:['FR','IT','NL','GB','IE','US'],
  resume:fr('Arbres, graminées et herbacées, avec demain.'),
  use:fr('Arbres, graminées et herbacées, avec demain'),
  pour:[
   [fr('Six pays'),fr('France, Italie, Pays-Bas, Royaume-Uni, Irlande, États-Unis.')],
   [fr('Ni compte ni clé'),fr('Il suffit d’indiquer votre ville.')],
   [fr('Plusieurs fois par jour'),fr('Le site met ses chiffres à jour toutes les trois heures environ.')]],
  extension:[
   fr('L’extension rapporte les pollens affichés par le site de <b>Kleenex, ou Scottex</b> selon le pays. Elle n’a pas de lien avec la marque.')],
  lit:[
   [fr('Trois familles'),fr('Arbres, graminées, herbacées. Un niveau de 1 à 4, aujourd’hui et demain.')],
   [fr('Le détail par espèce'),fr('Si vous avez activé ces capteurs dans l’extension.')],
   [fr('La date des données'),fr('Les capteurs « Date » et « Last Updated (Pollen) » doivent rester activés.')]],
  ou:[
   [fr('Sur la carte'),fr('Le cadre « Pollens », espèce par espèce.')],
   [fr('Dans la synthèse'),fr('À partir du niveau « élevé », 3 sur 4.')],
   [fr('Dans Hestia Confort'),fr('Il connaît le niveau du jour pour ses conseils.')]],
  limites:[
   [fr('Un site commercial'),fr('Il peut changer sans prévenir, et l’extension s’arrêter un temps.')],
   [fr('Une zone, pas votre jardin'),fr('Un bouleau devant chez vous n’y paraît pas.')],
   [fr('Vieux de plus de 48 h, il est écarté'),fr('Le niveau devient « indisponible ».')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Kleenex » dans Appareils et services, avec votre pays et votre ville.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 polleninformation:{
  auteur:'krissen',depot:'krissen/polleninformation',pays:['AT','FI','FR','DE','GB','HU','IT','LV','LT','PL','PT','SK','ES','SE','CH','TR','UA'],
  resume:fr('Les pollens par espèce et le risque d’allergie, dans 17 pays d’Europe.'),
  use:fr('Par espèce, avec le risque d’allergie · clé gratuite'),
  pour:[
   [fr('Dans 17 pays d’Europe'),fr('Dont la France, l’Allemagne, l’Autriche, l’Italie, l’Espagne, la Suisse et le Royaume-Uni.')],
   [fr('Une clé gratuite'),fr('À demander sur polleninformation.at. Elle reste dans l’extension, Météo ne la voit pas.')],
   [fr('Une fois par jour'),fr('L’extension vérifie toutes les huit heures.')]],
  extension:[
   fr('L’extension interroge le <b>service autrichien d’information sur les pollens</b>, qui publie des prévisions pour une bonne partie de l’Europe.')],
  lit:[
   [fr('Chaque espèce suivie'),fr('Son niveau, de 0 (aucun) à 4 (très élevé), aujourd’hui et demain.')],
   [fr('Le risque d’allergie'),fr('Il donne le niveau du jour. Sans lui, l’espèce la plus élevée compte.')]],
  ou:[
   [fr('Sur la carte'),fr('Le cadre « Pollens », espèce par espèce.')],
   [fr('Dans la synthèse'),fr('À partir du niveau « élevé », 3 sur 4.')],
   [fr('Dans Hestia Confort'),fr('Il connaît le niveau du jour pour ses conseils.')]],
  limites:[
   [fr('Des trous selon les pays'),fr('Le service ne publie pas toujours pour tous. Le niveau est alors inconnu.')],
   [fr('Une zone, pas votre jardin'),fr('Un bouleau devant chez vous n’y paraît pas.')]],
  etapes:[
   fr('Demandez une clé gratuite sur polleninformation.at.'),
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Polleninformation EU » dans Appareils et services : pays, lieu et clé.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 irm_kmi:{
  auteur:'jdejaegh',depot:'jdejaegh/irm-kmi-ha',pays:['BE','LU'],
  resume:fr('Les pollens du jour en Belgique, par l’institut météo.'),
  use:fr('Les pollens du jour en Belgique'),
  pour:[
   [fr('En Belgique et au Luxembourg'),fr('L’institut ne couvre pas d’autre pays.')],
   [fr('Ni compte ni clé'),fr('Il suffit d’indiquer votre lieu.')],
   [fr('La version de HACS'),fr('Celle livrée avec Home Assistant ne donne pas encore les pollens.')]],
  extension:[
   fr('L’extension lit les données de l’application de l’<b>Institut royal météorologique</b> : la météo, le radar de pluie, les avertissements et les pollens.')],
  lit:[
   [fr('Sept espèces'),fr('Aulne, frêne, bouleau, graminées, noisetier, armoise, chêne.')],
   [fr('Leur couleur'),fr('Du vert au violet, lue de 0 à 4. Le niveau du jour est celui de l’espèce la plus élevée.')]],
  ou:[
   [fr('Sur la carte'),fr('Le cadre « Pollens », espèce par espèce.')],
   [fr('Dans la synthèse'),fr('À partir du niveau « élevé », 3 sur 4.')],
   [fr('Dans Hestia Confort'),fr('Il connaît le niveau du jour pour ses conseils.')]],
  limites:[
   [fr('Aujourd’hui seulement'),fr('Rien pour demain.')],
   [fr('Sa météo se choisit à part'),fr('Elle peut aussi donner les prévisions du lieu, dans l’onglet Sources.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « IRM KMI » dans Appareils et services, avec votre lieu.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 swiss_pollen:{
  auteur:'frimtec',depot:'frimtec/hass-swiss-pollen',pays:['CH'],
  resume:fr('Les pollens mesurés par les stations suisses.'),
  use:fr('Les pollens mesurés en Suisse'),
  pour:[
   [fr('En Suisse'),fr('Par les stations de MeteoSwiss. Vous choisissez la plus proche.')],
   [fr('Ni compte ni clé'),fr('Il suffit de choisir une plante et une station.')],
   [fr('La mesure du moment'),fr('Comptée par les appareils de la station, pas calculée.')]],
  extension:[
   fr('L’extension rapporte les mesures du <b>réseau de pollens de MeteoSwiss</b>. Un service s’ajoute par plante, avec une ou plusieurs stations.')],
  lit:[
   [fr('Le niveau de chaque espèce'),fr('De 0 (aucun) à 4 (très élevé), à la station choisie.')],
   [fr('L’état de la station'),fr('Ce capteur doit rester activé : une station en panne ne passe pas pour « aucun pollen ».')]],
  ou:[
   [fr('Sur la carte'),fr('Le cadre « Pollens », espèce par espèce.')],
   [fr('Dans la synthèse'),fr('À partir du niveau « élevé », 3 sur 4.')],
   [fr('Dans Hestia Confort'),fr('Il connaît le niveau du jour pour ses conseils.')]],
  limites:[
   [fr('Pas de prévision'),fr('Rien pour demain.')],
   [fr('Une seule station par lieu'),fr('Toutes les espèces suivies viennent de la même.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Swiss Pollen » dans Appareils et services : une plante, puis votre station. Recommencez pour chaque plante.'),
   fr('Revenez ici, puis choisissez la station dans les réglages du lieu, onglet Pollens.')],
 },
 blitzortung:{
  auteur:'mrk-its',depot:'mrk-its/homeassistant-blitzortung',
  resume:fr('Les éclairs qui tombent autour de chez vous, en direct.'),
  use:fr('Les éclairs, en direct'),
  pour:[
   [fr('Partout dans le monde'),fr('Plus il y a de détecteurs dans votre région, plus il est précis.')],
   [fr('Ni compte ni clé'),fr('Il suffit d’indiquer votre maison.')],
   [fr('En direct'),fr('Chaque éclair arrive en quelques secondes.')]],
  extension:[
   fr('Blitzortung est un <b>réseau de passionnés</b> : leurs petits récepteurs captent l’onde radio de chaque éclair et calculent où il est tombé. L’extension donne la distance et la direction du dernier.')],
  lit:[
   [fr('La distance de chaque éclair'),fr('Météo garde ceux de la dernière heure, l’extension ne garde que le dernier.')],
   [fr('Sa position'),fr('Pour dire de quel côté est l’orage, et s’il se rapproche ou s’éloigne.')]],
  ou:[
   [fr('À moins de 10 km'),fr('Le temps du moment devient « Orage », même si le bulletin dit autre chose.')],
   [fr('À moins de 30 km'),fr('Le capteur « Orage proche » s’allume : c’est lui qui peut vous prévenir.')],
   [fr('Plus loin'),fr('La synthèse le signale, sans alerte.')],
   [fr('Sur la carte'),fr('Le radar des éclairs, à 10, 30 et 50 km.')]],
  limites:[
   [fr('Il constate, il ne prévoit pas'),fr('L’orage à venir reste l’affaire de votre service météo.')],
   [fr('Pas un service officiel'),fr('Il n’annule jamais une vigilance ni un orage prévu.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut. Son nom y est « Blitzortung.org Lightning Detector ». Puis redémarrez Home Assistant.'),
   fr('Ajoutez « Blitzortung » dans Appareils et services et choisissez votre maison.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 pyroveille:{
  auteur:'vico34',depot:'vico34/pyroveille',pays:['FR'],
  resume:fr('Les feux de forêt signalés autour de chez vous.'),
  use:fr('Les feux de forêt signalés, et leur fumée'),
  pour:[
   [fr('En France'),fr('Autour de votre adresse, dans le rayon que vous choisissez.')],
   [fr('Ni compte ni clé'),fr('Il suffit d’indiquer votre adresse.')]],
  extension:[
   fr('L’extension lit la <b>carte participative de feuxdeforet.fr</b> : des passionnés y signalent les feux et suivent leur état. Elle peut aussi montrer les avions et une zone vue par satellite.')],
  lit:[
   [fr('Les feux du rayon'),fr('Leur commune, leur distance, et s’ils sont signalés, actifs ou éteints.')],
   [fr('Le vent, qui vient de Météo'),fr('Pour dire si la fumée vient vers la maison : votre girouette, sinon le bulletin.')]],
  ou:[
   [fr('Dans la synthèse'),fr('Un feu signalé ou actif est à surveiller. Actif à moins de 10 km, ou fumée vers la maison : attention renforcée.')],
   [fr('Le capteur « Incendie proche »'),fr('Pour vos automatisations, avec la distance et la direction.')],
   [fr('Sur la carte'),fr('La carte « Feux de forêt » les montre sur un radar.')]],
  limites:[
   [fr('Pas une alerte officielle'),fr('Des signalements, parfois en retard ou approximatifs. En cas de danger : 112 et la préfecture.')],
   [fr('La fumée est une supposition'),fr('Météo regarde seulement d’où vient le vent.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « PyroVeille » dans Appareils et services, avec votre adresse et un rayon.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 crueveille:{
  auteur:'vico34',depot:'vico34/crueveille',pays:['FR'],
  resume:fr('La hauteur de la rivière à la station la plus proche.'),
  use:fr('La hauteur de la rivière proche'),
  pour:[
   [fr('En France, près d’une rivière suivie'),fr('La station la plus proche est cherchée seule, ou choisie par son code.')],
   [fr('Ni compte ni clé'),fr('Il suffit d’indiquer votre position ou une station.')],
   [fr('Vos propres seuils'),fr('La hauteur qui inquiète change d’une rivière à l’autre : c’est vous qui la réglez.')]],
  extension:[
   fr('L’extension lit les <b>mesures de Hub’Eau</b>, celles qui servent à Vigicrues : la hauteur, le débit et la vitesse de montée de la rivière.')],
  lit:[
   [fr('La hauteur et la montée'),fr('En mètres, et en centimètres par heure.')],
   [fr('Le niveau de risque'),fr('Celui que l’extension calcule avec vos seuils. Météo ne le recalcule pas.')]],
  ou:[
   [fr('Dans la synthèse'),fr('À partir de votre seuil de vigilance.')],
   [fr('Le capteur « Rivière »'),fr('Pour vos automatisations, avec la hauteur et la montée.')],
   [fr('Sur la carte'),fr('La carte « Rivière » : hauteur, débit et courbe.')]],
  limites:[
   [fr('Pas la vigilance officielle'),fr('Celle des crues arrive avec Météo-France. En cas de danger : Vigicrues et la préfecture.')],
   [fr('Lecture en bêta'),fr('Ses capteurs peuvent encore changer. Un écart ? Signalez-le.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Vigicrues Alert » dans Appareils et services, avec votre position et vos seuils.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 vigieau:{
  auteur:'kamaradclimber',depot:'kamaradclimber/vigieau',pays:['FR'],
  resume:fr('Les restrictions d’eau de votre commune.'),
  use:fr('Les restrictions d’eau de votre commune'),
  pour:[
   [fr('En France'),fr('Votre commune est trouvée d’après la position de la maison.')],
   [fr('Ni compte ni clé'),fr('Les données sont publiques.')]],
  extension:[
   fr('VigiEau est le <b>service de l’État</b> qui publie les arrêtés sécheresse des préfectures. L’extension dit le niveau de votre zone et les usages interdits : arrosage, piscine, lavage de voiture…')],
  lit:[
   [fr('Le niveau d’alerte'),fr('De « pas de restriction » à « crise », pour l’eau du robinet au départ.')],
   [fr('Les usages restreints'),fr('Leur liste, et si l’arrosage en fait partie.')]],
  ou:[
   [fr('Dans la synthèse'),fr('À partir de l’alerte. La simple vigilance n’interdit rien, Météo n’en parle pas.')],
   [fr('Le capteur « Restrictions d’eau »'),fr('Pour vos automatisations d’arrosage.')],
   [fr('Sur la carte'),fr('La carte « Restrictions d’eau » : le niveau et les usages.')]],
  limites:[
   [fr('Un puits, une rivière ?'),fr('Leurs règles diffèrent de celles du robinet. Changez de capteur dans l’onglet Eau et jardin.')],
   [fr('L’arrêté fait foi'),fr('Les horaires et les exceptions sont dans son texte.')]],
  etapes:[
   fr('Touchez « Installer avec HACS » plus haut, puis redémarrez Home Assistant.'),
   fr('Ajoutez « Vigieau » dans Appareils et services, avec la position de la maison.'),
   fr('Revenez ici : Météo la trouve seul. Il reste à allumer son interrupteur.')],
 },
 open_meteo:{
  site:'https://open-meteo.com',
  resume:fr('Un service météo en ligne, gratuit et sans compte. Rien à installer.'),
  use:fr('Complète ce que vos autres sources ne donnent pas'),
  pour:[],
  extension:[
   fr('Ce n’est pas une extension de Home Assistant : Météo interroge Open-Meteo lui-même, seulement pour ce que vos autres sources ne donnent pas.')],
  lit:[],
  ou:[],
  limites:[
   [fr('Un calcul, pas une mesure'),fr('Ses valeurs couvrent une zone de plusieurs kilomètres. Un record de chaleur y est souvent 1 à 2 °C sous celui d’une station.')]],
  etapes:[],
 },
};
