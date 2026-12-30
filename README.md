# Hestia Weather — intégration

[![release](https://img.shields.io/github/v/release/hestiaFB/hestia-weather-integration?cacheSeconds=86400)](https://github.com/hestiaFB/hestia-weather-integration/releases)
[![Validate](https://github.com/hestiaFB/hestia-weather-integration/actions/workflows/validate.yml/badge.svg)](https://github.com/hestiaFB/hestia-weather-integration/actions/workflows/validate.yml)
[![HACS](https://img.shields.io/badge/HACS-Default-41BDF5)](https://hacs.xyz)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/hestiaFB)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-frankblemont-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/frankblemont)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/frankblemont)

<img src="docs/images/icon.png" alt="" width="96" align="right">

**Le cerveau de la météo chez vous.** L’intégration lit vos prévisions, votre station et la qualité de l’air. Elle calcule ce qu’ils veulent dire : ressenti, alertes, bulletin du jour, pluie à venir, tendances, bilans.

Elle donne le résultat à **sa carte**, fournie avec elle, et à vos automatisations.

![Hestia Weather — la météo de chez vous, expliquée et anticipée : la tuile carte postale, sa maison au crépuscule et sa frise des événements, entre les cartes Pluie et Air et pollens](docs/carte/images/hestia-weather-banner.png)

## Pourquoi

Une station météo donne des chiffres ; Météo-France donne des prévisions pour la commune. Hestia Weather les met ensemble et les explique :

- **Maintenant** : ce que l’on ressent vraiment, et pourquoi (humidité, soleil, vent, pluie).
- **À venir** : la pluie, l’orage, le gel des prochaines heures, à leur heure.
- **Ce qui compte** : la vigilance officielle, l’alerte mesurée chez vous, l’air et les pollens.
- **Le bulletin du jour**, rédigé comme une prévision : « Ce soir et cette nuit, pluie jusqu’à 20 h (3 mm) ; 13 °C au petit matin. »

Tout est calculé une fois, dans Home Assistant : la carte affiche, vos automatisations utilisent les mêmes valeurs.

## Ce qu’il faut

- Home Assistant **2026.7** ou plus récent.
- Une entité météo `weather.*`. **Météo-France** est conseillée ; hors de France, **Pirate Weather** (bêta) donne aussi les prévisions heure par heure et la pluie à venir.
- En plus, si vous en avez : une station météo, les vigilances de Météo-France ou de MeteoSwiss, Atmo France (air et pollens), Polleninformation, IRM KMI, Swiss Pollen ou Kleenex / Scottex, Vigieau (restrictions d’eau), Blitzortung (éclairs), PyroVeille (feux de forêt), CrueVeille (rivière, bêta).

## Installation

1. Cherchez **Hestia Weather** dans HACS : le **Marketplace** depuis Home Assistant 2026.11 (Paramètres → Marketplace), **HACS** avant. Téléchargez-le, puis redémarrez Home Assistant.

   [![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=hestiaFB&repository=hestia-weather-integration&category=integration)
2. **Paramètres → Appareils et services → Ajouter une intégration → Hestia Weather.**
3. Sur un tableau de bord : **Ajouter une carte → Hestia Weather**. La carte est fournie par l’intégration (depuis la 2.3) : rien d’autre à installer.

**Hestia Weather n’apparaît pas dans la recherche, ou vous voulez une ancienne version ?** Ajoutez le dépôt personnalisé `https://github.com/hestiaFB/hestia-weather-integration`, catégorie **Intégration**, puis reprenez à l’étape 1 :
- Home Assistant 2026.11 ou plus récent : dans le **Marketplace**. Il demande d’abord de relier un compte GitHub.
- Avant 2026.11 : dans HACS, ⋮ → **Dépôts personnalisés**.

## Configuration

Tout se règle dans le panneau **Hestia-FB** de la barre latérale, onglet **Météo**. Pas de YAML. Chaque champ est déjà rempli avec ce que Home Assistant connaît : vous vérifiez, vous corrigez si besoin.

- **Accueil** : à lire seulement. L’état de chaque lieu, ce qui reste à régler, les extensions, les versions.
- **Réglages généraux** : vos lieux (**Modifier**, **Ajouter un lieu**) et les cartes.
- **Extensions** : les intégrations que Hestia Weather sait lire, rangées par thème, avec une page pour chacune (ce qu’elle apporte, ses limites, comment l’installer), et la liaison avec Hestia Confort.

Un lieu se règle en sept étapes : Sources météo, Station météo, Qualité de l’air, Pollens, Eau et jardin, Entités, puis le récapitulatif. Rien n’est enregistré avant **Enregistrer**. Un champ laissé vide est un choix : il n’est jamais rempli à votre place.

Le panneau s’adapte au téléphone. Dans **Accueil Hestia-FB → Réglages**, choisissez le thème de Home Assistant ou celui de Hestia-FB, et masquez l’entrée du menu si vous le voulez. [Détail des sources et des réglages](docs/sources.md).

## La carte

Vingt cartes, rangées en trois types dans **Ajouter une carte** : **Hestia-FB - Météo** (complète, et trois tuiles : carte postale, fenêtre, immersive), **Hestia-FB - À la pièce** (ressenti, température, pluie, vent, pression, éclairs, feux de forêt, restrictions d’eau, rivière, air et pollens, prévisions, événements, soleil et lune, records) et **Hestia-FB - Petite carte** (mini, alerte). Chacune montre les parties que vous cochez.

**Le décor** : le ciel animé peut se poser sur un paysage, au choix une maison à la campagne, un village, la ville, un appartement, la montagne ou le bord de mer. Le soleil et la lune y passent à leur vraie heure, les fenêtres s’allument le soir (ou suivent vos lumières) et la cheminée fume quand votre poêle chauffe. Toutes s’écrivent `type: custom:hestia-weather-card`, seul `format` change. [La carte en détail : formats, réglages, visuel](docs/carte/README.md).

![Hestia Weather — les trois tuiles : carte postale à la campagne en plein soleil, immersive au village de nuit, fenêtre au bord de mer dépliée au crépuscule](docs/carte/images/hestia-weather-formats.png)

Vous aviez installé la carte depuis HACS ? **Retirez-la de HACS**, puis rechargez la page : vos cartes restent en place. Tant qu’elle reste installée, l’accueil du panneau **Hestia-FB** l’indique en orange.

Dans l’application Home Assistant, une carte reste invisible juste après une mise à jour ? Réinitialisez son cache : **Paramètres → Application compagnon → Dépannage → Réinitialiser le cache du frontend**.

## Les capteurs et les automatisations

Hestia Weather dit ce que la météo implique ; vos automatisations décident quoi en faire. Les entités sont rangées en sept familles :

| Famille | Par exemple |
| --- | --- |
| **Maintenant** | Ressenti, point de rosée, temps observé, pluie en cours |
| **Alertes** | Vigilance officielle (Météo-France ou MétéoSuisse), orage, vent fort, pluie forte, gel, canicule |
| **Prochaines heures** | Pluie dans l’heure, sur 6 h et 24 h, minimale de la nuit, maximale de demain |
| **Jardin** | Pluie des 7 derniers jours |
| **Bâtiment** | Degrés-jours de chauffe et de climatisation |
| **Énergie** | Ensoleillement de demain |
| **Vie pratique** | Séchage du linge, givre sur le pare-brise, qualité de l’air, pollens |

Chaque entité dit **pourquoi** (attribut `raison`) et **d’où vient** sa valeur (`source`). En plus des capteurs :

- l’évènement **`hestia_weather_alerte`**, au début, au changement et à la fin de chaque alerte ;
- l’action **`hestia_weather.prevision`**, qui répond à « quel temps entre 16 h 15 et 17 h ? » ;
- l’entité **`weather.hestia_weather`** (à activer) : le temps vu par votre station, avec les prévisions du fournisseur ;
- des **modèles d’automatisation** à importer en un clic : notifier les alertes, protéger avant le gel, le bulletin du matin.

[Toutes les entités, leurs rôles et les modèles à importer](docs/capteurs.md). Un deuxième lieu ajoute son nom : `sensor.hestia_weather_marseille_ressenti`. Une valeur inconnue reste **inconnue** : rien n’est inventé.

## Langues

Hestia Weather parle **français**, **anglais** et **allemand**. La carte, le panneau et les noms des entités suivent la langue de Home Assistant ; toute autre langue s’affiche en anglais pour l’instant.

Les valeurs des capteurs (bulletin, raisons, alertes) restent en français, pour que vos automatisations ne changent pas avec la langue.

**D’autres langues arriveront, avec votre aide.** Hestia-FB est un projet d’entraide : vous parlez néerlandais, italien, espagnol… ? Une traduction vous semble maladroite ? [Proposez votre traduction](https://github.com/hestiaFB/hestia-weather-integration/issues/new?title=Traduction%20%3A%20) : une liste de phrases à traduire, sans rien connaître au code. Votre nom sera cité. Le guide : [Traductions](docs/traductions.md).

> **In English.** Hestia Weather speaks French, English and German. More languages will come through mutual help: if you speak another language, [offer a translation](https://github.com/hestiaFB/hestia-weather-integration/issues/new?title=Translation%3A%20). No coding needed.

## Documentation

| Page | Ce qu’elle explique |
| --- | --- |
| [La carte](docs/carte/README.md) | Les vingt cartes, le décor, le bandeau, les réglages, le visuel, les messages |
| [Les capteurs et les automatisations](docs/capteurs.md) | Les sept familles d’entités, l’évènement d’alerte, l’action, l’entité météo, les modèles à importer |
| [Le ressenti](docs/ressenti.md) | Indice de chaleur, effets du vent, du soleil, de la pluie et de la nuit, mots et nuances, alerte de la station |
| [La synthèse et les alertes](docs/synthese.md) | Les points retenus, leurs seuils, les niveaux, la vigilance officielle |
| [Le bulletin du jour](docs/bulletin.md) | Comment il est rédigé |
| [Sources et réglages](docs/sources.md) | Météo-France, Pirate Weather, station, soleil, Atmo France, Vigieau, Blitzortung, historique, toutes les clés |
| [Pluie, vent, pression](docs/mesures.md) | Cumuls, courbes, tendances, ce qui est calculé depuis l’historique |
| [Fonctionnement technique](docs/technique.md) | Moteur, coordinateur, capteurs, API, tests ; le code de la carte est dans `card/` |
| [Traductions](docs/traductions.md) | Corriger un texte ou ajouter une langue, sans connaître git |

## Limites

Le ressenti est une **estimation locale**, pas une mesure physiologique ni une vigilance officielle. Hestia Weather n’est pas un modèle de prévision : il lit et explique les prévisions de votre fournisseur. Il ne détecte pas la foudre lui-même : il lit Blitzortung, si vous l’avez. Ses alertes ne remplacent ni la vigilance Météo-France ni les consignes de sécurité.

## Noms techniques

Le nom technique de l’intégration est `hestia_weather` : l’action `hestia_weather.prevision`, la carte `custom:hestia-weather-card`, l’évènement `hestia_weather_alerte`, les variables de thème `hestia-rain-color`…

Installée sous son nom technique d’origine, l’intégration passe seule au nouveau au premier démarrage de la mise à jour :

- vos lieux, réglages, alertes en cours, historiques et statistiques sont gardés ;
- vos entités gardent leur nom : ce qui les utilise continue de marcher ;
- Hestia Weather ne modifie jamais vos automatisations, scripts, scènes, blueprints, tableaux de bord ni les réglages des autres intégrations. Ceux qui utilisent encore l’ancien nom (l’action, l’évènement, la carte) sont listés dans **Paramètres → Réparations**, avec les lignes à changer. La liste se met à jour à chaque démarrage et disparaît une fois tout changé ;
- installée avec le Marketplace, une réparation vous demande peut-être de **retélécharger Hestia Weather une fois** pour garder les mises à jour.

Hestia Weather 4.2.0 (ou plus récent) et Hestia Confort 3.1.0 vont ensemble : Confort y lit le ciel de maintenant et ne dit plus « Grand soleil » sous un ciel gris. Une Confort plus ancienne marche aussi, sans cette nouveauté. Mettez-les à jour ensemble.

**La mise à jour est refusée** (« changed its domain from niak_… to hestia_… ») ? Suivez [le guide du passage au nom Hestia](docs/PASSAGE-HESTIA.md) : un dossier à supprimer, deux redémarrages, rien n’est perdu.

**Entités** : une nouvelle installation crée des `sensor.hestia_weather_…`. Installée avant la 2.9.4, vos entités gardent leur nom d’origine. Pour leur donner le nom Hestia, **Réglages généraux → Nom des entités** : un aperçu d’abord, avec la liste de ce qui les utilise ; seules les entités sont renommées, vous changez vous-même les automatisations et tableaux de bord de la liste. Un retour en arrière reste possible.
