## 4.10.1 — Les heures de la maison

### 🐛 Corrections
- Lever et coucher du soleil et de la lune à l’heure de la maison, même vus d’un autre fuseau (#86)
- Durée du jour : « 9 h 00 » au lieu de « 8 h 60 » (#86)
- Fenêtre « météo complète », bulles « i » et étiquette des courbes lisibles avec un thème aux cartes transparentes (#86)

## 4.10.0 — De nouveaux nuages, et moins de réglages

### 🚀 Nouveautés
- Ciel couvert, pluie, orage, neige et grêle : trois rangs de nuages serrés (#84)
- Huit formes de nuages : deux voisins ne se ressemblent plus (#84)
- Quand le temps change, les nuages se forment et s’effacent chacun à leur place (#84)
- Chaque réglage dit sous son nom à quoi il sert (#80)
- Ce que Hestia Weather calcule seul n’est plus demandé : point de rosée, rafale du jour, soleil… (#80)
- La pluie de l’épisode, qui ne servait à rien, n’est plus demandée (#80)
- « Où montrer les alertes » est aussi dans l’onglet Sources du lieu (#80)
- « Ma maison » dit à quoi sert chaque réponse (#79)

## 4.9.0 — Une page pour chaque extension

### 🚀 Nouveautés
- Une page par extension : ce qu’elle apporte, pour qui, ses limites et comment l’installer (#78)
- La valeur du moment de chaque source dans la liste des extensions (#78)
- Une source conseillée selon votre pays, celles d’autres pays repliées (#78)
- Open-Meteo : tout ce qui lui est demandé et ce qui sort de chez vous (#78)

## 4.8.0 — De nouvelles couleurs, et des couleurs tamisées

### 🚀 Nouveautés
- Nouvelles couleurs des mesures, palette « Crépuscule » (#73)
- Couleurs normales ou tamisées, au choix dans les réglages de la carte (#73)

## 4.7.0 — Un vrai ciel voilé

- **Le ciel voilé est redessiné** : les trois petits filets blancs, qui faisaient penser à de la brume, laissent la place à un grand voile presque transparent sur tout le ciel, avec un halo autour du soleil ou de la lune.
- **Pour le Veilleur malgré lui** : Hestia Weather lui donne les nuances du temps qu'elle dessine déjà (bruine, verglas, quelques flocons ou forte neige, brume, bancs de brouillard, brouillard givrant, ciel voilé…).

## 4.6.0 — Le bandeau partagé avec le Veilleur

- **Pour le Veilleur malgré lui** : Hestia Weather peut lui donner les infos du bandeau de la carte complète (le temps, la température, la mini et la maxi du jour, le bulletin, la nouvelle saison), en français, en anglais ou en allemand. Rien ne change sur vos cartes.

## 4.5.3 — Correction de bug

Correction de bug depuis la 4.5.0.

## 4.5.2 — Correction de bug

Correction de bug depuis la 4.5.0.

## 4.5.1 — Correction de bug

Correction de bug depuis la 4.5.0.

## 4.5.0 — Un nouveau ciel

- **Le ciel de la carte est redessiné**, comme une affiche un peu rétro aux couleurs pastel. Il remplace l'ancien partout : carte complète, les trois tuiles et la fenêtre « météo complète ».
- **La maison de Hestia dans tous les décors** : campagne, village, ville, appartement, montagne et bord de mer sont redessinés, avec la même maison bien en vue. Les nuages et les orages gardent leur dessin.
- **Sans décor aussi, le ciel suit l'heure** : le soleil et la lune passent à leur vraie place, avec l'aube, le crépuscule et les étoiles. Avant, il fallait choisir un décor.
- **Des oiseaux** traversent le ciel de jour, par beau temps.
- **Un texte plus facile à lire** : en thème sombre, le voile gris devient une ombre bleu nuit, douce et sans bord. En thème clair, le texte passe en blanc quand le ciel est sombre (nuit, pluie, orage). Sur les tuiles, il est toujours en blanc.
- **Tuile fenêtre** : pendant un orage, la température ne s'écrit plus en blanc sur fond blanc en thème clair.
- **Plus léger** : le ciel et le paysage sont une image fixe, seuls les nuages, la pluie et ce qui bouge sont animés.

Vos réglages ne changent pas : le décor choisi reste le même.

## 4.4.6 — La WS90 « Shelly » trouvée en entier

- **Station Ecowitt WS90 vendue par Shelly** (issue 102) : reliée en Bluetooth (BTHome), elle nomme ses capteurs d'après leur mesure seule (« Vitesse », « Vitesse 2 », « Direction », « Pression », « Éclairement »), sans dire « vent » : Hestia Weather pouvait ne trouver que la température et l'humidité. Une fois la station trouvée par son thermomètre, chaque mesure encore vide est prise sur la même station d'après son type et son unité : vent, rafales, direction, pression, lumière, UV. Le vent de type « vitesse » peut aussi se choisir à la main.
- **Un lieu supprimé ne laisse plus de fichiers** : ce qu'il avait appris de l'ombre et de la station s'efface avec lui.

## 4.4.5 — Un message qui s'efface tout seul

- **Modèles d'automatisation** (issue 19) : nouveau réglage « Effacer au bout de » dans « Le bulletin du matin » et « Notifier les alertes ». Le message disparaît tout seul du téléphone après le nombre d'heures choisi (Android seulement, l'application iPhone ne le permet pas). Pour les alertes, seul le message « c'est fini » s'efface : une alerte en cours reste toujours visible, pour ne pas la rater. Par défaut, rien ne change. Réimportez le modèle pour voir ce réglage.

## 4.4.4 — Choisir sa carte comme dans Hestia Confort

- **Choisir sa carte** : dans l'éditeur, après le type de carte, chaque carte du type est une case avec son icône, son nom et ce qu'elle montre, comme dans Hestia Confort (fini la liste déroulante « Format »). « Cartes à la pièce » devient « À la carte ».
- **Mini** : un appui sur le ressenti ouvre bien le capteur « Ressenti » de Hestia Weather, et plus le thermomètre (issue 56).
- **Test de stabilité terminé** : le relevé mémoire de la bêta 4.4.4b1 (une ligne par heure dans le journal, relevés dans les diagnostics) est retiré. Rien ne change pour ceux qui ne l'avaient pas installée.

## 4.4.4b1 — Version de test de stabilité (mémoire)

**À n'installer que si on vous l'a demandé.** Cette bêta sert à un test de stabilité : trouver pourquoi la mémoire d'une petite box (Home Assistant Green) monte au fil des jours avec Hestia Weather. Pour tous les autres, rien ne change : restez sur la 4.4.3.

### Ce que fait cette version

- Elle calcule exactement comme la 4.4.3 : mêmes capteurs, mêmes cartes, mêmes réglages.
- Une fois par heure, elle écrit dans le journal de Home Assistant une ligne « Mesure mémoire » : la mémoire de Home Assistant, et la taille de ce que Weather garde (historiques, mises de côté, abonnements des cartes, écouteurs, tâches).
- « Télécharger les diagnostics » ajoute les relevés de la semaine, et le compte de tous les objets en mémoire. Ce téléchargement peut prendre quelques secondes.

### Elle ne fausse pas le test

- Un relevé coûte moins d'un dixième de milliseconde, et une semaine de relevés pèse moins de 0,3 Mo.
- Le grand compte des objets ne se fait qu'au téléchargement des diagnostics.

### Comment participer

1. Dans HACS : Hestia Weather › ⋮ › Retélécharger › v4.4.4b1, puis redémarrer Home Assistant.
2. Laisser tourner 4 à 5 jours sans redémarrer.
3. Envoyer les diagnostics de Hestia Weather et le journal complet de Home Assistant.
4. Revenir ensuite à la 4.4.3 de la même façon.

Cette mesure sera retirée de la prochaine version.

## 4.4.3 — Une cuisine ouverte sur le salon

### Nouveautés

- « Ma maison », étape des pièces : « Relier deux pièces ouvertes ». Une cuisine ouverte sur le salon ne fait plus qu'un seul espace : sa surface se dit une fois, sur le salon, et la cuisine suit son chauffage. « Séparer » les remet à part.

### Corrections

- La question sur l'occupation de la maison ne dit plus qu'une brique la lit : aucune ne s'en sert encore.
- Les petites courbes de la carte ne s'effacent plus quand deux mesures tombent à la même heure (la valeur du moment et le dernier point de l'historique).

## 4.4.2 — Ma maison pose les bonnes questions

### Nouveautés

- « Ma maison » demande aussi, si vous la connaissez, la classe de votre DPE (de A à G), comment la maison est ventilée (rien, VMC simple flux ou double flux), si elle est occupée en journée, et si les travaux d'isolation ont moins ou plus de 10 ans.
- Le chauffage principal se précise : pompe à chaleur air-eau ou clim réversible, radiateurs électriques ou plancher chauffant. Une réponse déjà donnée reste telle quelle.

### Améliorations

- Chaque question dit enfin quelles briques s'en servent vraiment, et l'encadré « Ce que chaque brique en tire » aussi.

## 4.4.1 — Ma maison, une fiche pour toutes les briques

### Nouveautés

- « Ma maison », dans le menu Hestia-FB, sous « Accueil Hestia-FB » : la maison décrite une seule fois, lue par toutes les briques. Onze questions, une à la fois : le logement, son époque, l'isolation, le vitrage, les murs, le chauffage, l'eau chaude, les habitants, les pièces et la surface chauffée. Chaque question accepte « Je ne sais pas ».
- Les pièces sont les zones de Home Assistant, avec leur surface, leur hauteur sous plafond, les côtés de leurs fenêtres et une case « Chauffée ». « Ajouter une pièce » peut créer la zone dans Home Assistant. Hestia ne renomme et ne supprime jamais une zone.

### Améliorations

- Le passage de l'ancien nom au nom Hestia est le même dans toutes les briques.

## 4.4.0 — La petite carte garde ses valeurs, et chaque alerte à sa place

### Nouveautés

- Panneau Hestia-FB, onglet Alertes : « Où montrer les alertes ». Pour chaque sorte d’alerte (vigilances, orages, pluie, Vigieau, pression…), trois choix valables pour toutes les cartes : « Partout », « Frise seulement » ou « Jamais ». En « Frise seulement », l’alerte reste dans la frise mais ne prend plus la Mini ni la carte Alerte. En « Jamais », elle ne s’affiche sur aucune carte ; ses capteurs restent, pour vos automatisations.

### Améliorations

- Mini : pendant une alerte, sur un téléphone, l’alerte et vos valeurs se montrent à tour de rôle, toutes les 5 secondes, au lieu de faire disparaître les valeurs. Le rond garde la couleur de l’alerte. Un réglage de la carte permet de garder l’ancien comportement.
- Mini : un appui sur une valeur (température, ressenti, vent, pression…) ouvre son capteur et sa courbe. Un appui ailleurs sur la ligne ouvre toujours la carte complète.

## 4.3.3 — La vigilance dans la frise, la pression à masquer

### Améliorations

- Carte, alertes à ne pas montrer : la pression peut maintenant se cocher, comme les orages ou la pluie. Cochée, l'alerte de pression ne s'affiche plus sur cette carte (Mini, Alerte, Événements, tuile). Elle reste sur la carte complète.

### Corrections

- Carte « Événements » : pendant une vigilance, la phrase au-dessus de la frise la dit maintenant en premier, par exemple « Vigilance jaune · Vent violent ». Avant, seule la bande hachurée de la frise la montrait.

## 4.3.2 — Choisir un capteur avec la recherche

### Améliorations

- Panneau, réglages d’un lieu : les capteurs se choisissent comme dans Hestia Confort et Hestia Énergie, avec le sélecteur de Home Assistant et sa recherche, au lieu d’une longue liste. Il ne propose que les capteurs qui conviennent, sans les réglages ni les diagnostics des autres appareils, ni les entités masquées. Le capteur déjà choisi reste toujours proposé, et la croix le retire. Si le sélecteur ne se charge pas, la liste simple reste.
- Carte, décor : « Poêle ou chauffage (fumée) » ne propose plus que les thermostats, interrupteurs et mesures de puissance, et « Lumières de la maison » que les lumières et interrupteurs, au lieu de toutes les entités.

## 4.3.1 — La carte ne saute plus sur le téléphone

### Corrections

- Carte « Tuile » : sur un téléphone, avec une vigilance, le haut de la carte ne saute plus en boucle. La pastille « Vigilance jaune · Inondation » passait sans arrêt du texte entier au texte qui défile, et le temps du moment changeait de ligne à chaque fois. Le texte trop long défile maintenant sans changer la place qu'il prend.

## 4.3.0 — Hestia Weather ne touche plus à vos automatisations

### Avant de mettre à jour

- Seulement si Hestia Weather est encore installée sous son ancien nom technique (avant la 3.0) : au passage au nom « hestia_weather », vos automatisations, scripts, scènes, blueprints, tableaux de bord et les réglages des autres intégrations ne sont plus changés pour vous. Une réparation dans **Paramètres → Réparations** les liste, avec les lignes à changer. Les autres maisons n’ont rien à faire.

### Améliorations

- Passage au nom Hestia : Hestia Weather ne modifie plus rien de ce qui vous appartient. Ce qui utilise encore l’ancien nom est listé dans une réparation : fichiers avec leurs lignes, tableaux de bord avec leur adresse, réglages des autres intégrations avec leur nom. La liste se met à jour à chaque démarrage et disparaît une fois tout changé.
- Le cadre « Passage au nom Hestia » de l’accueil dit « À changer vous-même », avec la même liste.
- Nom des entités : seules les entités sont renommées. L’aperçu montre ce qui les utilise, à changer vous-même ensuite ; après le renommage, le cadre liste ce qui utilise encore l’ancien nom.
- Après le passage au nom Hestia, un simple message dit de retélécharger Hestia Weather une fois dans **Paramètres → Marketplace** pour garder les mises à jour. Hestia Weather ne télécharge plus rien lui-même, et ne lit plus le Marketplace. Le message part tout seul à la mise à jour suivante.
- Installation : le README commence par la recherche de Hestia Weather dans HACS ou le Marketplace. Le dépôt personnalisé reste possible, pour les anciennes versions.

### Corrections

- L’accueil du panneau Hestia-FB ne lit plus le disque à chaque ouverture : la présence de l’ancien dossier est vérifiée une fois, sans bloquer Home Assistant. Les autres lectures du disque au démarrage passent aussi hors de la boucle de Home Assistant.
- Extensions : une extension est dite « installée » quand Home Assistant l’a ajoutée, sans lire le Marketplace.

## 4.2.0 — Le ciel de maintenant, et le nouvel accueil

### Nouveautés

- Panneau Hestia-FB : une nouvelle page d’accueil, avec une porte pour chaque brique installée (Météo, Confort, Énergie). Chaque porte montre sa couleur, son chiffre clé, son état et sa version. Les réglages ne changent pas.

### Pour les autres briques

- Hestia Confort peut lire le ciel de maintenant (nuageux, ensoleillé…), celui que montre votre entité météo. Elle ne dit plus « Grand soleil » quand il fait gris, même si la prévision heure par heure annonce du soleil. Il faut Hestia Confort 3.1.0 pour en profiter. Ajout compatible : une Confort plus ancienne n’est pas gênée.

## 4.1.0 — Un guide pour tout régler

**En bref**

- **Un guide d’installation : tous les réglages d’un lieu, une question à la fois.**
- **Les modèles d’automatisation : une icône et une couleur sur les téléphones, l’image d’une caméra.**

### Nouveautés

- Panneau Météo : un guide d’installation, une question à la fois, avec la raison de chacune. Il passe par tous les réglages d’un lieu : le service météo, la station et ses capteurs, l’emplacement de la station, les alertes, l’air, les pollens, la liaison avec Hestia Confort et les entités. Rien n’est enregistré avant la dernière étape. On l’ouvre depuis la vue d’ensemble (« Suivre le guide »), depuis la page Lieux (« Ajouter avec le guide ») ou depuis un lieu (« Ouvrir le guide »). Les réglages par onglets restent là, inchangés.

### Améliorations

- Modèles d’automatisation (#19) : sur les téléphones, une icône selon le message (un éclair pour un orage, un flocon pour le gel…), à changer si vous voulez, et pour les alertes la couleur du niveau (Android). Chaque modèle peut aussi joindre l’image d’une caméra et ouvrir une page de votre choix quand on touche le message. Réimportez le modèle pour voir ces réglages ; vos automatisations actuelles ne changent pas.

## 4.0.2 — Heure locale lue sans attendre

### Corrections

- Hestia Weather prend le fuseau horaire déjà chargé par Home Assistant au lieu de le relire sur le disque : plus d'« appel bloquant » à son nom dans le journal.

## 4.0.1 — Tuiles et frise plus lisibles

### Corrections

- Tuiles dépliées : l'événement à venir n'est plus écrit deux fois. Il reste dans « Événements », la barre du haut ne garde que la flèche pour replier.
- Tuiles : le nom du lieu et la température se lisent sur un ciel clair (pluie en journée) : texte foncé sur ciel clair, blanc sur ciel sombre (orage, nuit, crépuscule).
- Frise des Événements : le rond qui montrait l'heure choisie cachait l'icône du temps ; une petite flèche au-dessus la remplace.
- Tuile immersive dépliée : un peu d'espace entre le décor et le bulletin du jour.

## 4.0.0 — La météo chez vous, le soleil et la lune

### Nouveautés

- Décor : le ciel animé peut se poser sur un paysage, au choix une maison à la campagne, un village, la ville, un immeuble, la montagne ou le bord de mer. Le soleil et la lune y sont à leur vraie place selon l'heure.
- Décor : la cheminée fume quand votre poêle ou votre chauffage est allumé, et les fenêtres suivent vos lumières (sinon elles s'allument du soir au coucher).
- Décor : « Masquer le décor » garde le ciel à l'heure, sans le paysage.
- Trois tuiles au choix : carte postale (le décor en haut), fenêtre (la météo à gauche, le ciel à droite) et immersive (le ciel sur toute la tuile).
- Carte à la pièce et bloc « Soleil et lune » (#34) : la course du soleil et de la lune sur la journée, lever et coucher, durée du jour et écart avec hier, aube et crépuscule, phase de la lune et prochaine pleine lune.
- Carte Mini : le lever et le coucher du soleil, et la lune, en valeurs au choix.
- Pirate Weather (#35), en bêta : un service météo pour les lieux hors de France, avec les prévisions, la pluie à venir et l'indice UV.

### Améliorations

- « Alertes à ne pas montrer » (#33) : le réglage de la Mini et de l'Alerte arrive sur les cartes Événements et les tuiles. Cochez les alertes qui ne vous servent pas (pluie, vent, air…) : elles quittent la frise, la bulle et la ligne ; la carte complète les garde.
- Tuiles : un chevron pour plier et déplier, et la case « Dépliée au chargement », qui remplace le format « Tuile dépliée » (vos cartes existantes continuent de marcher).
- Frise des Événements : au fond des panneaux, sous le décor, sans effet de verre.
- Frise : ce que mesure votre station garde sa couleur (pluie, vent…) ; les couleurs de vigilance restent celles de Météo-France.
- Animations plus légères : le décor se met en pause quand il sort de l'écran et repart sans se redessiner, le soleil et la lune ne sont calculés qu'une fois par minute pour toutes les cartes de la page, et le code a été nettoyé. Le rendu ne change pas, mais la carte sollicite moins le téléphone.

### Après la mise à jour

- Si vous avez choisi vous-même les blocs d'« Aujourd'hui », cochez « Soleil et lune » pour l'afficher.

## 3.9.0 — Feux, eau, rivière et une Mini à votre goût

**En bref**

- **Trois nouvelles cartes à la pièce : les feux de forêt, les restrictions d’eau et la rivière.**
- **La Mini : la température à gauche ou à droite, sans le temps en mots si vous voulez.**
- **Mini et Alerte : choisissez les alertes qu’elles ne montrent jamais, comme les restrictions d’eau.**

### Nouveautés

- Nouvelle carte à la pièce « Feux de forêt » (#23) : les feux signalés par PyroVeille sur un radar autour de chez vous, avec une flèche qui suit le vent, le feu le plus proche, la fumée possible vers la maison et la liste des feux. Elle peut rester cachée tant qu’aucun feu ne brûle.
- Nouvelle carte à la pièce « Restrictions d’eau » (#25) : le niveau Vigieau de votre commune, si l’arrosage est restreint, les usages restreints un par un (l’arrosage en premier) et le lien vers l’arrêté.
- Nouvelle carte à la pièce « Rivière » (#18) : toutes vos stations CrueVeille (une par entrée), leur hauteur, leur montée, leur débit, leurs courbes et le plus haut jour connu de Home Assistant.

### Améliorations

- Carte Mini (#22) : la température en grand à gauche, juste après le rond, ou à droite comme avant ; le lieu et le temps en mots peuvent se masquer.
- Cartes Mini et Alerte (#22) : des sortes d’alertes à ne jamais montrer, par exemple les restrictions d’eau ou les pollens. Quand l’alerte la plus sérieuse est écartée, la Mini montre la suivante.

### Corrections

- Carte Records : le réglage « Titres » manquait (#21). Décoché, la carte n’a plus de titre ; avec une seule source, le titre de sa partie disparaît aussi.
- Éclairs (Blitzortung) : entre deux orages, le capteur de distance vaut « inconnu », ce qui est normal. Les réglages de Hestia le signalaient à tort comme en panne ; ils affichent maintenant « aucun éclair récent » (#28).

## 3.8.1 — Un ressenti plus juste

### Corrections

- Ressenti trop chaud par temps doux et humide : il partait de l'humidex, une note de gêne, qui ajoutait jusqu'à +5 °C dès 20 °C (20,6 °C et 74 % donnaient 25,7 °C ressentis). Il part maintenant de l'indice de chaleur, une vraie température ressentie : l'humidité ne compte presque plus sous 26 °C et pèse toujours dans la chaleur lourde. Même correction pour le ressenti des prévisions. Le capteur Humidex ne change pas.
- La phrase du ressenti cite le soleil quand c'est lui qui réchauffe le plus, et plus l'humidité par défaut.

## 3.8.0 — Neige, verglas et réveil plus tôt

### Nouveautés

- Nouveau capteur « Risque de neige » (#27, famille Alertes) : la neige prévue dans les 24 h, avec son heure de début et de fin, et si elle peut tenir au sol.
- Nouveau capteur « Risque de verglas » (#27, famille Alertes) : dans les 18 h, la pluie verglaçante, le regel après la pluie, la neige sur route froide ou le brouillard givrant. Deux niveaux, « risque » et « risque fort » ; la vigilance neige-verglas de Météo-France passe en premier. C'est une estimation d'après les prévisions, pas une mesure de la route.
- Nouveau modèle « Réveil plus tôt si la route glisse » : la veille au soir, l'heure de réveil conseillée quand la route risque de glisser au départ ; le matin, le message est confirmé ou retiré.

### Améliorations

- Modèles d'automatisation (#19) : les téléphones et les enceintes se choisissent dans une liste, avec la voix des enceintes. Ce qui était tapé avant reste dans « Autres notifications ».
- « Notifier les alertes » transmet aussi la neige et le verglas, et les enceintes se taisent la nuit (de 21 h 30 à 8 h, à régler).

## 3.7.0 — Feux de forêt et rivière

**En bref**

- **Les feux de forêt signalés autour de chez vous, et la fumée quand le vent la pousse vers la maison (PyroVeille).**
- **La rivière à la station Vigicrues la plus proche : hauteur, montée et vos seuils (CrueVeille, en bêta).**

### Nouveautés

- PyroVeille (#23) : les feux de forêt signalés autour de chez vous. Nouveau capteur « Incendie proche » (famille Alertes), avec la distance, la direction et la commune du feu le plus proche. La synthèse le signale ; un feu actif à moins de 10 km, ou dont le vent pousse la fumée vers la maison, demande une attention renforcée.
- CrueVeille (#18), en bêta : la hauteur et la montée de la rivière à la station Vigicrues la plus proche. Nouveau capteur « Rivière » (famille Alertes) ; la synthèse en parle à partir du seuil de vigilance réglé dans CrueVeille.
- Extensions : un thème « Feux et crues », et un badge « Bêta » pour les extensions encore jeunes.

## 3.6.1 — La pluie annoncée, plus précise

### Améliorations

- « Pluie dans » donne deux nouvelles informations : la force de la pluie vue par le radar (1 faible, 2 modérée, 3 forte) et la probabilité de pluie de Météo-France en %. Exemple : « dans 2 min, pluie faible, 70 % ».
- Hestia Confort s'en sert pour savoir si la pluie annoncée est sûre.

## 3.6.0 — La carte Température, une Mini à votre goût et des cartes qui répondent au doigt

**En bref**

- **Nouvelle carte à la pièce Température : la température et l'humidité, à venir, courbes et extrêmes.**
- **La Mini montre les valeurs de votre choix, colorées selon le confort, et seulement les vigilances officielles.**
- **Les cartes à la pièce s'ouvrent d'un appui sur ce que vous voulez, dont les prévisions de Home Assistant.**

### Nouveautés

- Nouvelle carte à la pièce « Température » (#21) : la température à venir (le maximum et le minimum des 18 heures), celle du moment, son ressenti et sa tendance, sa courbe et ses extrêmes ; puis l'humidité, avec sa courbe et ses extrêmes. Sur 6 h, 24 h, 2 jours ou 7 jours.
- Sans capteur de température ou d'humidité, la carte Température prend les valeurs du service météo gardées par Home Assistant.
- Carte Mini, comme celle de Hestia Confort (#22) : les valeurs de votre choix, dans l'ordre voulu : température, ressenti, vent, rafales, pluie du jour, humidité, pression, indice UV. Chacune prend la couleur de son sens quand elle sort du confort.
- Cartes à la pièce : un appui et un appui long au choix (#24) : la météo complète par-dessus la page, une page, les prévisions de Home Assistant, ou rien (par défaut). Une valeur ouvre toujours son capteur.
- Carte Records : période « Ce mois », avec les records et les jours comptés du mois en cours (#17).

### Améliorations

- Carte Mini : un rond teinté avec le ciel, le lieu et le temps qu'il fait, puis la température en grand. Ce qui n'a pas la place défile au lieu d'être coupé, les valeurs comme le texte.
- Carte Mini : seulement les vigilances officielles par défaut ; une restriction d'eau ou un pollen restent sur la carte complète. Au choix : toutes les alertes, ou aucune.
- Cartes à la pièce : réglage « Titres » ; décoché, la carte ne montre que ses mesures (#21).
- Tuile, Mini et Alerte : « Ouvrir les prévisions de Home Assistant » parmi les choix d'appui.
- Carte Records : l'heure d'un record de la station tient sur la ligne de sa date (« 24 juin · vers 16 h ») ; sur une carte étroite, elle passe dessous.
- Carte Records : la carte prend toute la hauteur de sa rangée ; deux cartes côte à côte, station et lieu, finissent au même niveau, les jours comptés en bas (#17).

### Corrections

- Sur le téléphone et en une colonne, le nuage le plus bas n'est plus blanc vif derrière le texte : il est plus pâle.
- Tuile dépliée : le même voile léger que la carte complète sous le bulletin et la frise, le texte reste lisible quand un nuage passe derrière.
- Une température sous zéro n'est plus prise pour un trou dans une courbe.

## 3.5.1 — Des nuages en relief

### Corrections

- Les nuages ne sont plus coupés à plat en dessous : base arrondie, éclairés dessus et ombrés dessous.
- Sur le téléphone, les nuages ne sont plus écrasés en haut de la carte : ils s'étagent en hauteur, le plus lointain plus bas et plus pâle.
- Les nuages d'orage et de ciel couvert ne sont plus rognés par le bord du haut.

## 3.5.0 — Un ciel animé plus lisible

### Améliorations

- En mode clair, les nuages se voient : un nuage gris derrière, un nuage blanc devant avec une ombre douce.
- Sur les petites cartes et le téléphone, le décor est plus grand : nuages, feuilles, pétales et graines environ 40 % plus grands, lune un peu plus grande.

## 3.4.0 — La carte Records

### Nouveautés

- Nouvelle carte à la pièce « Records » (#17) : chaleur, froid, rafale et pluie en un jour, avec leur date, et les jours comptés. Au choix : cette année, depuis toujours ou les deux ; votre station, le lieu depuis 1940 ou les deux ; en liste ou en cases.
- Les records de votre station disent aussi l’heure : « 35,8 °C le 11 août, vers 16 h ».
- Une pastille « Nouveau » pendant 7 jours après un record battu.

### Améliorations

- La carte Records marche sans activer les entités Records : elle lit seule ce qu’elle montre.

## 3.3.0 — Les records, la frise seule et la canicule de Météo-France

### Nouveautés

- Hestia Énergie peut lire les degrés-jours de chauffage et de climatisation, passés et prévus.
- Nouvelle carte à la pièce « Événements » : la frise des prochaines heures, seule, pour les petits écrans (#15).
- Records en entités (#16) : chaleur, froid, rafale et pluie en un jour, avec l’année et le mois en attributs. Deux sources à part : votre station, et le lieu depuis 1940 (Open-Meteo).
- Jours de gel, jours chauds (30 °C et plus), nuits tropicales (20 °C et plus) et jours de vigilance canicule, cette année et ce mois.
- Les records sont à activer : panneau Hestia-FB → Météo → Réglages généraux, Modifier le lieu, étape Entités, famille « Records ».

### Améliorations

- Emplacement de la station : une seule rose pour la maison et le vent. Placer la maison suffit, son côté compte toujours comme gêné pour le vent.
- En France, l’entité Canicule suit la vigilance de Météo-France : orange = canicule, rouge = canicule extrême.

## 3.2.1 — Prête pour la liste officielle du Marketplace

### Améliorations

- Hestia Weather se range dans la catégorie « Météo et alertes » du Marketplace.
- Mise à jour refusée pour changement de nom (« changed its domain… ») : un guide pas à pas, lié depuis le README, explique quoi faire sans rien perdre.

### Corrections

- La réparation « Reprendre les mises à jour » respecte les règles de Home Assistant.

## 3.2.0 — Le nom Hestia, une nouvelle carte, une station mieux comprise, et bien plus léger

### Avant de mettre à jour

- Vous êtes en 2.9.x : installez d’abord la **2.9.9**. Elle fait passer toute votre maison au nom Hestia, sans rien perdre. Redémarrez quand Home Assistant le demande, puis installez cette version.
- Home Assistant 2026.11 : une réparation « Reprendre les mises à jour » apparaît après la 2.9.9. Appuyez sur Réparer.
- Le Marketplace affiche « changed its domain… uninstall it and install it again » ? Vous n’êtes pas passé par la 2.9.9 : ne désinstallez rien. Dans le Marketplace, ouvrez Hestia Weather, téléchargez la version **2.9.9**, redémarrez, puis suivez les étapes ci-dessus.
- Hestia Confort 1.7.30 reste relié à cette version. Hestia Confort 2 suivra.
- Si une réparation liste des lignes YAML écrites à la main, remplacez-y l’ancien nom.

### Nouveautés

- Le nom technique devient `hestia_weather`. Vos lieux, réglages, alertes, historiques et statistiques sont gardés, comme le nom, la pièce et l’icône de vos entités.
- Automatisations, scripts, scènes, tableaux de bord et blueprints faits dans l’interface suivent tout seuls.
- Hestia Weather parle allemand : carte, bulletin du jour, panneau et hub Hestia.
- Une nouvelle carte : la frise du temps prévu avec ses évènements, la vigilance dans le bandeau et sur la frise.
- Ressenti : la valeur, un mot, l’échelle de la saison et ce qui joue (vent, humidité, soleil, rosée).
- Air extérieur et pollens : aujourd’hui et demain.
- Un « i » à côté de chaque bloc dit d’où viennent ses données.
- Où est votre station ? Sept questions simples (côté de la maison, mur, hauteur, sol, soleil, pluviomètre, vent), ouvertes d’un appui depuis la Vue d’ensemble.
- Une station mal placée (contre un mur au soleil, sur un toit) ne fausse plus la carte : Hestia apprend chaque nuit son écart avec la prévision et corrige seulement la température.
- L’ombre sur votre station (une maison, un arbre) est apprise chaque nuit sur les trois derniers mois. Vous pouvez aussi la donner tout de suite : le matin ou l’après-midi.
- Nouvelle page État › Fiabilité de la station : ce que vaut chaque mesure.
- Les pollens, l’ombre et la fiabilité de la station sont partagés avec Hestia Confort 2.
- Les extensions trouvées chez vous se demandent en un clic.
- Le panneau a une page « À propos ».

### Améliorations

- Hestia Weather est bien plus léger : Home Assistant ne se fige plus pendant ses calculs, même sur un petit boîtier.
- Le tableau de bord travaille moins : une seule mise à jour pour toutes les cartes d’une page, et seulement ce qui a changé.
- La carte et le panneau se chargent plus vite, surtout sur l’appli mobile.
- Le panneau Hestia répond plus vite quand on ouvre un lieu ou change un réglage.
- Hestia Weather ne ralentit plus le démarrage de Home Assistant.
- Le hub s’appelle « Hestia-FB » dans le menu de Home Assistant.
- Sur téléphone, le bandeau ressemble à la tuile, et le ciel reste bien visible.
- Un texte trop long (vigilance, évènements, alertes de la station) défile au lieu d’être coupé.
- La carte prend la police, les pièces et les tailles de texte communes à toutes les briques Hestia.
- Les animations s’arrêtent quand la carte n’est pas à l’écran.
- L’onglet Station s’ouvre bien plus vite.

### Corrections

- Le panneau Hestia ne reste plus vide quand une brique garde un fichier d’une autre version (issue #48).
- Une bulle d’aide ne se referme plus toute seule pendant qu’on la lit.
- Thème sombre : bulletin, frise et échelle plus lisibles.
- La tuile ne dépasse plus de l’écran d’un téléphone.
- Deux cartes sur une même page ne mélangent plus leurs graphiques.

## 3.1.0 — Le nom Hestia, une nouvelle carte, et l’allemand

### Avant de mettre à jour

- Vous êtes en 2.9.x : installez d’abord la **2.9.9**. Elle fait passer toute votre maison au nom Hestia, sans rien perdre. Redémarrez quand Home Assistant le demande.
- Home Assistant 2026.11 : une réparation « Reprendre les mises à jour » apparaît ensuite. Appuyez sur Réparer.
- Le Marketplace affiche « changed its domain… uninstall it and install it again » ? Vous n’êtes pas passé par la 2.9.9 : ne désinstallez rien. Dans le Marketplace, ouvrez Hestia Weather, téléchargez la version **2.9.9**, redémarrez, puis suivez les étapes ci-dessus.
- Hestia Confort 1.7.30 reste relié à cette version. Hestia Confort 2 suivra.
- Si une réparation liste des lignes YAML écrites à la main, remplacez-y l’ancien nom.

### Nouveautés

- Le nom technique devient `hestia_weather`. Vos lieux, réglages, alertes, historiques et statistiques sont gardés, comme le nom, la pièce et l’icône de vos entités.
- Automatisations, scripts, scènes, tableaux de bord et blueprints faits dans l’interface suivent tout seuls.
- Hestia Weather parle allemand : carte, bulletin du jour, panneau et hub Hestia.
- Une nouvelle carte : la frise du temps prévu avec ses évènements, la vigilance dans le bandeau et sur la frise.
- Ressenti : la valeur, un mot, l’échelle de la saison et ce qui joue (vent, humidité, soleil, rosée).
- Air extérieur et pollens : aujourd’hui et demain.
- Un « i » à côté de chaque bloc dit d’où viennent ses données.
- Les pollens du jour sont partagés avec Hestia Confort 2.
- Les extensions trouvées chez vous se demandent en un clic.
- Le panneau a une page « À propos ».

### Améliorations

- Sur téléphone, le bandeau ressemble à la tuile, et le ciel reste bien visible.
- Un texte trop long (vigilance, évènements, alertes de la station) défile au lieu d’être coupé.
- La carte prend la police, les pièces et les tailles de texte communes à toutes les briques Hestia.
- Les animations s’arrêtent quand la carte n’est pas à l’écran.
- L’onglet Station s’ouvre bien plus vite.

### Corrections

- Le panneau Hestia ne reste plus vide quand une brique garde un fichier d’une autre version (issue #48).
- Thème sombre : bulletin, frise et échelle plus lisibles.
- La tuile ne dépasse plus de l’écran d’un téléphone.
- Deux cartes sur une même page ne mélangent plus leurs graphiques.

## 3.1.0b9 — Bêta : les textes longs défilent

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.

### Améliorations

- Vigilance : un message trop long défile lentement au lieu d’être coupé. La pastille prend toute la largeur.
- Événements et alertes de la station : une phrase trop longue défile, et reste affichée le temps d’être lue en entier.
- Hestia Confort 1.7, pas encore mis à jour, reste relié à Hestia Weather.

### Corrections

- Home Assistant 2026.11 : quand le Marketplace ne suit plus Hestia Weather après le passage au nom Hestia, une réparation « Reprendre les mises à jour » le règle en un appui.

## 3.1.0b8 — Bêta : le cadre du moment collé en haut

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.

### Améliorations

- Le cadre du temps du moment est collé en haut de la carte, sur téléphone comme sur tablette et ordinateur : il laisse plus de ciel visible sous lui.
- Les chiffres sont bien au centre de ce cadre.

### Corrections

- Thème sombre : l’heure de la frise et la bulle de l’échelle sont plus lisibles, leur fond est un peu plus foncé.

## 3.1.0b7 — Bêta : un ciel plus grand sur la tuile

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.

### Améliorations

- Tuile : l’animation du ciel est plus grande, en pleine largeur comme sur téléphone.

## 3.1.0b6 — Bêta : le ciel bien visible et des textes harmonisés

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.

### Améliorations

- Sur téléphone, le temps du moment passe sous « Bulletin du jour » : le cadre ne garde que les chiffres et laisse voir le ciel.
- Sur téléphone, le voile sous le bulletin est plus léger et sans bord : l’animation du ciel reste visible.
- Ressenti : un trait fin marque la température réelle sur l’échelle, pour voir d’un coup d’œil l’écart avec le ressenti.
- La carte et le panneau Hestia suivent l’échelle de textes commune aux briques Hestia : sept tailles, la même hiérarchie partout.

## 3.1.0b5 — Bêta : la carte sur téléphone

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.

### Améliorations

- Sur téléphone, le bandeau ressemble à la tuile : le titre à gauche, le temps du moment dans un petit cadre à droite, le soleil bien visible entre les deux.
- Le bulletin du jour reste lisible en thème sombre, quel que soit le ciel.

### Corrections

- La tuile ne dépasse plus de l’écran d’un téléphone quand le bandeau défilant a beaucoup de points.
- La pluie des 7 prochains jours se lit mieux en thème clair.
- Deux cartes sur une même page ne mélangent plus les dégradés de leurs graphiques et de leur ciel.

## 3.1.0b4 — Bêta : une nouvelle carte et la page « À propos »

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.
- La carte change d’allure : regardez-la après la mise à jour et dites-nous ce qui vous gêne.

### Nouveautés

- La frise : le temps prévu dans la piste, un tronçon par temps, les évènements en bulles au-dessus. Plusieurs évènements au même moment tiennent dans une seule bulle.
- Vigilance Météo-France : une pastille dans le bandeau et une bande de sa couleur sur la frise, jusqu’à sa fin.
- Ressenti : la valeur et un mot, l’échelle de la saison, et 4 cases qui disent ce qui joue (vent, humidité, soleil, rosée). Il remplace le bloc Conditions.
- Air extérieur et Pollens : un onglet Aujourd’hui et un onglet Demain.
- Un « i » à côté du titre de chaque bloc dit d’où viennent ses données.
- Le panneau a une page « À propos » : les versions, comment ajouter la carte, la page du projet, signaler un problème, les versions publiées.

### Améliorations

- La carte prend la police et les pièces communes à toutes les cartes Hestia.
- Les animations s’arrêtent quand la carte n’est pas à l’écran.
- Le menu n’a plus d’entrée « Réglages » : le renommage des entités est dans la Vue d’ensemble tant qu’il reste à faire, puis dans « À propos ».
- L’onglet Station d’un lieu s’ouvre bien plus vite quand Home Assistant a beaucoup d’entités.
- Le menu replie les autres briques ; sur téléphone, il s’ouvre et se ferme en glissant.

### Corrections

- Le panneau Hestia ne reste plus vide quand une brique garde un fichier d’une autre version (Hestia Confort, issue #48).

## 3.1.0b3 — Bêta : le vent, la pression et l’orage à venir

### Avant de mettre à jour

- Gardez Hestia Confort 2.1.0b8, si vous l’avez.
- Vous venez de la 2.9.x ? Le passage au nom Hestia se fait comme avec la 3.0.0b2 : voir ses notes. Vous retrouvez tout ce que la 2.9.8 a apporté.

### Nouveautés

- Dans la frise : « Vent fort dans environ 3 h : rafales à 65 km/h », dès 30 km/h de vent moyen ou 40 km/h en rafales prévus dans les 6 heures. Rien de plus si le vent fort souffle déjà.
- Dans la frise : « La pression va baisser : −7 hPa en 6 h », dès 4 hPa d’écart prévus.
- Carte Vent, bloc « À venir » : le vent et les rafales les plus forts des 6 heures, et l’heure où le vent fort commence.
- Carte Pression, bloc « À venir » : la pression des 6 heures et son écart.
- Carte Éclairs, bloc « À venir » : un orage prévu dans les 6 heures, ou « Pas d’orage prévu d’ici 6 h ».
- Open-Meteo, service météo gratuit et sans compte, donne la pression à venir quand votre service météo ne la prévoit pas. Il reçoit la position de la maison, arrondie à environ 100 m. Dans Extensions, rubrique Sources météo, un interrupteur le coupe pour chaque lieu ; le bloc Pression « À venir » reste alors caché.

### Améliorations

- La frise garde jusqu’à 8 évènements à venir au lieu de 5, les plus importants d’abord.
- Une carte dont vous aviez déjà choisi le contenu le garde : cochez « À venir » dans ses réglages pour l’ajouter.
- Ces nouveautés parlent aussi allemand et anglais.

## 3.1.0b2 — Bêta : les pollens pour Hestia Confort

**En bref**

- **Les pollens pour Hestia Confort** : Confort lit les pollens du jour de la source choisie dans Hestia Weather.
- **Demander une extension en un clic** : Vigicrues, Meteoalarm ou Pirate Weather trouvés chez vous se demandent avec un formulaire déjà rempli.

### Avant de mettre à jour

- Mettez à jour Hestia Confort en même temps (2.1.0b2), si vous l’avez.

### Nouveautés

- Les pollens du jour et de demain sont partagés avec Hestia Confort, quelle que soit leur source.
- Dans Extensions, les intégrations trouvées mais pas encore lues, avec un bouton pour les demander.

## 3.1.0b1 — Bêta : Hestia Weather en allemand

**En bref**

- **Hestia Weather parle allemand** : carte, bulletin du jour, panneau de réglages et fenêtres de configuration, quand Home Assistant est en allemand.
- **Le hub Hestia aussi** : le menu, l’accueil et les réglages communs.

### Avant de mettre à jour

- Vous venez de la 2.9.x ? Le passage au nom Hestia se fait comme avec la 3.0.0b2 : voir ses notes.
- Mettez à jour Hestia Confort en même temps (2.1.0b1), si vous l’avez.

### Nouveautés

- La carte, ses formats et son bulletin du jour en allemand.
- Les alertes, les évènements et les mesures en allemand.
- Le panneau de réglages, les fenêtres d’installation et le nom des entités en allemand.
- Le menu, l’accueil et les réglages du hub Hestia en allemand.
- Un guide explique comment ajouter une langue (docs/traductions.md).
- Une langue sans traduction s’affiche toujours en anglais.

## 3.0.0b2 — Bêta : le passage au nom Hestia, suivi pas à pas

**En bref**

- **Le passage au nom Hestia se suit dans le hub** : un encart dans Hestia → Accueil montre chaque étape, puis s’en va quand tout est fait.
- **La 3.0.0b1 ne démarrait pas après la mise à jour** : c’est corrigé.

### Avant de mettre à jour

- Mettez à jour Hestia Confort en même temps (2.0.0b2), si vous l’avez.
- Avec Hestia Weather 2.9.7 installée avant, tout démarre seul au redémarrage.
- Sinon, après le redémarrage : **Paramètres → Ajouter une intégration → Hestia Weather**. Votre installation est reprise, rien n’est créé en double.
- Si HACS affiche « No manifest.json file found », redémarrez Home Assistant puis relancez la mise à jour.

### Nouveautés

- L’encart « Passage au nom Hestia » dit ce qui a été repris : lieux, entités, tableaux de bord et automatisations.
- Il liste les lignes à changer à la main, s’il y en a.
- Il propose de redémarrer Home Assistant quand il le faut, en un bouton.
- Le nom des entités y est aussi : gardé ou renommé, et où le changer.
- Un clic sur « J’ai compris » le ferme pour de bon.

### Corrections

- « Ajouter une intégration » reprend maintenant l’installation existante au lieu d’en créer une nouvelle.
- Hestia Weather démarre Hestia Confort quand il le faut, et l’inverse : un seul geste suffit pour les deux.

## 3.0.0b1 — Bêta : le nom technique devient hestia_weather

**En bref**

- **Hestia Weather prend son nom technique Hestia : `hestia_weather`.** Au premier démarrage, votre installation passe seule au nouveau nom.
- **Rien n’est perdu** : vos lieux, réglages, alertes en cours, historiques et statistiques restent, comme le nom, la pièce et l’icône de vos entités.

### Avant de mettre à jour

- Mettez à jour Hestia Confort en même temps (2.0.0b1), si vous l’avez.
- Après le redémarrage, une réparation peut demander un second redémarrage : faites-le.
- Si une réparation « quelques lignes à changer à la main » apparaît, elle liste les fichiers YAML et les lignes où remplacer l’ancien nom.

### Améliorations

- Les automatisations, scripts, scènes, tableaux de bord et blueprints faits dans l’interface sont mis à jour tout seuls.
- L’action devient `hestia_weather.prevision`, la carte `custom:hestia-weather-card`, l’évènement d’alerte `hestia_weather_alerte`.
- L’évènement d’alerte est encore envoyé sous son nom d’origine, pour les automatisations écrites à la main.
- L’ancienne adresse du panneau mène toujours à `/hestia`.
- Les variables de thème s’appellent `hestia-…-color`.

## 2.9.6 — Préversion : renommer ses entités en hestia_weather

**En bref**

- **Vos entités peuvent prendre le nom Hestia**, si vous le voulez : une installation dont les entités portent encore le nom technique d’origine peut les renommer `hestia_weather_…` depuis le panneau, puis revenir en arrière.

### Nouveautés

- Dans les Réglages généraux, la carte « Nom des entités » montre d’abord ce qui change, sans rien modifier.
- Les automatisations, scripts, scènes, tableaux de bord et assistants qui les utilisent sont mis à jour tout seuls.
- Les fichiers YAML écrits à la main ne sont jamais modifiés : la carte indique le fichier et la ligne à corriger.
- L’historique et les statistiques sont conservés.
- « Revenir à l’ancien nom » remet les entités et ce qui les utilise comme avant.

## 2.9.5 — Préversion : correctif d’affichage sur petit écran

### Corrections

- Sur un téléphone étroit (320 px), une ligne « À régler » avec un raccourci n’était plus lisible : le raccourci passe maintenant sous le texte.

## 2.9.4 — Préversion : le panneau de Hestia Weather en anglais, plus rapide

**En bref**

- **Le panneau de réglages parle anglais** à son tour, comme la carte depuis la 2.9.0.
- **Le panneau Hestia est rangé comme celui de Hestia Confort** : Accueil, Réglages généraux, Extensions, puis les réglages de chaque lieu.
- **Noms Hestia pour les nouvelles installations** : les entités s’appellent `hestia_weather_…` et la carte `custom:hestia-weather-card`. Rien ne change pour les installations existantes.

### Nouveautés

- Une page « Extensions » à part dans le menu, rangée par thème : sources météo, qualité de l’air, pollens, eau et jardin, orages et éclairs.
- « Supprimer ce lieu » directement depuis le panneau.

### Améliorations

- Les noms Hestia existent à côté des anciens : la carte, l’évènement d’alerte `hestia_weather_alerte` et les variables de thème `hestia-…-color`. Les noms techniques d’origine continuent de marcher.
- Une installation dont les entités portent le nom technique d’origine les garde : vos automatisations et tableaux de bord ne bougent pas.
- Les modèles d’automatisation ne proposent plus d’entité par défaut, et écoutent le nouvel évènement.
- La documentation montre les noms Hestia, avec une section « Noms techniques ».
- Le panneau répond plus vite : Home Assistant n’est plus relu plusieurs fois pour un même affichage.
- La semaine de pluie et de vent est lue plus légèrement dans l’historique.
- Les diagnostics masquent le lieu, les zones et les éclairs.

### Corrections

- Le lien « En savoir plus » du ressenti mène à la bonne documentation.
- Les messages d’erreur disent de chercher « weather » dans les journaux.

### À savoir

- Home Assistant 2026.7 ou plus récent est maintenant demandé (2025.1 jusqu’ici) : c’est la plus ancienne version sur laquelle Hestia Weather est testé. Sur une version plus ancienne, HACS ne proposera pas cette mise à jour ; la version installée continue de fonctionner.

## 2.9.3 — Stable : le nouveau nom, Hestia Weather

**En bref**

- **Le projet prend le nom Hestia Weather.** Le nom change partout : carte, panneau, textes, traductions et documentation.
- **Rien à refaire de votre côté.** Mêmes entités, mêmes réglages, mêmes cartes, même adresse du panneau.

### Améliorations

- Nouveau logo du hub : un H à la place du N.
- Dans « Ajouter une carte », les cartes s’appellent maintenant « Hestia - Météo », « Hestia - À la pièce » et « Hestia - Petite carte ».
- Les noms techniques d’origine ne changent pas, pour ne rien casser chez vous.

## 2.9.1 — Stable : un bloc coché se range à sa place

### Corrections

- Dans les réglages de la carte, un bloc qu’on coche se range à sa place habituelle, et non plus tout en bas. Par exemple, les éclairs cochés se placent juste après la pression, à côté de la pluie et du vent.

## 2.9.0 — Stable : Hestia Weather en anglais, cartes à la pièce et radar des éclairs

**En bref**

- **Hestia Weather parle anglais** : la carte s’affiche en anglais quand Home Assistant n’est pas en français. Une première pour les utilisateurs hors de France.
- **Cartes à la pièce** : ressenti, pluie, vent, pression, éclairs, air et pollens, prévisions. Chacune se pose seule sur un tableau de bord.
- **Radar des éclairs** avec Blitzortung : les éclairs de la dernière heure autour de la maison.
- **Réglages → Extensions**, comme dans Hestia Confort : la liaison avec Hestia Confort et chaque intégration utilisée, au même endroit.

### Nouveautés

- **En anglais** : la carte, le bulletin du jour, les événements, les mesures et les prévisions.
- Chaque utilisateur voit la carte dans la langue de son profil Home Assistant : français pour l’un, anglais pour l’autre, sur le même tableau de bord.
- Les nombres et les heures s’écrivent à la manière de la langue : 8.5 et 14:00 en anglais.
- Les capteurs et les réglages restent en français pour l’instant.
- Cartes à la pièce : chacune montre les parties que vous cochez.
- Radar des éclairs : l’éclair le plus proche, le niveau (calme, secteur, proche, sur vous), le nombre d’éclairs de l’heure, des 10 dernières minutes et du mois.
- Dans la carte complète, les éclairs se rangent à côté de la pluie, du vent et de la pression. La carte seule peut se cacher quand il n’y a pas d’orage.
- Onglet Extensions : Hestia Confort se relie ou se coupe d’un interrupteur. Coupé d’un côté, il l’est aussi de l’autre.
- Onglet Extensions : chaque intégration (Météo-France, Atmo France, WAQI, Vigieau, Blitzortung, pollens) montre si elle est installée, à quoi elle sert pour ce lieu, et s’allume ou s’éteint d’un interrupteur.

### Améliorations

- Réglages de la carte en deux temps : le type de carte, puis le format.
- « Ajouter une carte » propose trois entrées : Hestia - Météo, Hestia - À la pièce, Hestia - Petite carte.
- Pendant son chargement, la carte se dessine en lignes grises balayées de lumière.

### Corrections

- Une baisse passagère du compteur de pluie de la station n’est plus comptée comme de la pluie (issue #9).

## 2.9.0b1 — Bêta : Hestia Weather en anglais

**La carte parle la langue de Home Assistant : français, ou anglais pour toutes les autres langues.**

### Nouveautés

- La carte, le bulletin du jour, les événements, les mesures et les prévisions s’affichent en anglais quand Home Assistant n’est pas en français.
- Chaque utilisateur voit la carte dans la langue de son profil Home Assistant.
- Les nombres et les heures s’écrivent à la manière de la langue choisie : 8.5 et 14:00 en anglais.
- Les capteurs et le panneau de réglages restent en français pour l’instant.

## 2.8.3 — Stable : barres de pluie sur 24 h et 30 jours

- Les barres de pluie sur 24 heures et 30 jours s’affichent même quand la station démarre après Hestia Weather : elles restaient sur 7 jours.
- Même correction pour les cumuls de la semaine, du mois et de l’année calculés depuis le compteur total, et pour les courbes du vent et de la pression sur plusieurs jours.

## 2.8.2 — Stable : UV avec une station Netatmo

- Avec une station Netatmo, la case « Indice UV » est de nouveau proposée dans Réglages → Station, rubrique Soleil : on peut y choisir le capteur UV d’un autre appareil, comme OpenUV.
- L’indice UV actuel d’OpenUV est reconnu automatiquement (ni son maximum du jour, ni son niveau en toutes lettres).
- Sans capteur UV, « UV forts » utilise l’indice UV du service météo au lieu de rester inconnu.

## 2.8.1 — Stable : l’heure, et pluie, vent et pression sur plusieurs jours

- Barres de pluie au choix : 24 dernières heures (une par heure), 7 jours ou 30 jours (une par jour), avec le total de la période.
- Courbes du vent et de la pression au choix : 6 heures, 24 heures, 2 jours ou 7 jours.
- L’heure peut s’afficher dans le bandeau, en grand sous le titre ou au-dessus de « En ce moment ».

Cette version stable reprend la bêta 2.8.1b1, avec en plus les périodes de la pluie et du vent.

## 2.8.1b1 — Bêta : l’heure et la pression sur plusieurs jours

- La courbe de pression peut montrer les 6 dernières heures, 24 heures, 2 jours ou 7 jours : réglage « Courbe de pression » dans la section Aujourd’hui de la carte.
- L’heure peut s’afficher dans le bandeau, en grand sous le titre ou au-dessus de « En ce moment » : réglage « Heure dans le bandeau ».

## 2.8.0 — Stable : accueil technique et réglages par sujet

- Nouvel accueil technique : état de Weather, problèmes à corriger, extensions installées/configurées, statistiques, versions et liens utiles.
- Réglages regroupés par sujet : Météo-France et Blitzortung dans Sources météo, air et pollens dans leurs onglets, Vigieau dans Eau et jardin.
- Menu à icônes conforme à Hestia Confort et cadres lisibles avec les thèmes Home Assistant, notamment Nordic.
- Choix conservés entre les onglets et anciens liens compatibles.

Cette version stable reprend la bêta 2.8.0b4 validée, sans changement fonctionnel supplémentaire.

## 2.8.0b4 — Bêta : réglages par sujet

- L’onglet Extensions est supprimé : les intégrations d’air et de pollens se règlent dans leurs onglets, Vigieau dans Eau et jardin, Blitzortung dans Sources météo.
- Météo-France est identifié dans Sources météo, avec son état d’installation et sa sélection enregistrée pour le lieu.
- Le menu de configuration reprend les deux rangées arrondies à icônes de Hestia Confort.
- Les anciens liens Extensions ouvrent Sources météo ; le brouillon reste conservé entre les onglets et le nouvel assistant passe par Eau et jardin.

## 2.8.0b3 — Bêta : tableau de bord technique et thèmes Home Assistant

- La vue d’ensemble Météo devient un accueil technique : état des sources, prévisions reçues, dernier calcul, capteurs de la station, historique, entités et liaisons avec les autres briques.
- Les indicateurs distinguent les capteurs qui répondent, les entités avec une valeur et les points à régler. Les données pas encore reçues restent inconnues.
- L’accueil affiche une synthèse des extensions par catégorie, avec leur état installé/configuré, les accès directs aux réglages, les versions et les liens utiles. La sélection des données et l’aide à l’installation restent dans les réglages.
- En suivant le thème Home Assistant, les cadres restent visibles même si le thème donne aux séparateurs la couleur du fond, comme Nordic Perso. Les couleurs et la typographie du thème sont conservées.

## 2.8.0b2 — Bêta : extensions rangées par usage

- Les extensions sont regroupées dans quatre catégories repliables : **Qualité de l’air**, **Pollens**, **Eau et jardin**, **Orages et éclairs**.
- L’accueil et les réglages présentent les mêmes catégories, avec le nombre d’extensions configurées visible sans les ouvrir.
- Atmo France apparaît dans Air et dans Pollens ; chaque entrée indique son propre état et ouvre le bon réglage.

## 2.8.0b1 — Bêta : les extensions météo à portée de main

- L’accueil Météo présente les extensions : installées, configurées pour le lieu, ou pas encore installées.
- Blitzortung et Vigieau sont visibles avec un accès à leur configuration et des indications d’installation.
- Le menu Météo rejoint la logique de Confort : **Vue d’ensemble** et **Réglages généraux**.
- Les rubriques Sources météo, Station météo · capteurs locaux, Qualité de l’air, Pollens et Entités sont regroupées dans les réglages, avec les Extensions.
- Les anciens liens de configuration restent utilisables. Les changements restent en brouillon jusqu’à l’enregistrement.

## 2.7.0 — Stable : les éclairs et les restrictions d’eau

**En bref**

- **L’orage vu, pas seulement prévu.** Avec l’intégration Blitzortung, Hestia Weather voit les éclairs autour de chez vous : à moins de 30 km, le capteur Orage s’allume et dit où est l’orage et s’il se rapproche.
- **Les restrictions d’eau de votre commune.** Avec l’intégration Vigieau, un nouveau capteur « Restrictions d’eau » (famille Jardin) donne le niveau de l’arrêté sécheresse.

### Nouveautés

- Éclairs à moins de 30 km : le capteur Orage s’allume, même sans orage prévu. « Orage à 12 km au sud-ouest, il se rapproche ». Distance, direction et tendance en attributs.
- Éclairs à moins de 10 km : le temps du moment et le ciel animé passent à « Orage ».
- Un orage plus lointain est signalé pour information, sans alerte.
- Capteur « Restrictions d’eau » : pas de restriction, vigilance, alerte, alerte renforcée ou crise ; usages restreints et lien de l’arrêté en attributs.
- Dès le niveau « Alerte », la carte et la synthèse le disent, en précisant si l’arrosage est restreint.
- Les autres briques Hestia reçoivent les éclairs et les restrictions d’eau.

### Améliorations

- Vigieau et Blitzortung se choisissent dans l’étape Sources météo ; Hestia les trouve seul quand il n’y a qu’un choix (pour Vigieau, la zone de l’eau du robinet).

## 2.6.3 — Stable : la couverture nuageuse partagée

**En bref**

- **La couverture nuageuse est partagée avec les autres briques Hestia.** Hestia Confort s’en sert pour estimer le soleil quand votre station est à l’ombre.

### Nouveautés

- La prévision heure par heure transmise aux autres briques donne aussi la couverture nuageuse (en %), quand le service météo la fournit.

## 2.6.2 — Stable : la saison partagée

**En bref**

- **La saison est partagée avec les autres briques Hestia.** Hestia Confort s’en sert pour adapter ses conseils à l’été, à l’hiver et aux entre-saisons.

### Nouveautés

- Les autres briques Hestia reçoivent la saison affichée par Hestia Weather : celle de votre capteur Saison s’il est choisi, sinon celle du calendrier, avec la durée du jour.

## 2.6.1 — Stable : la pluie à la minute

**En bref**
- **« Pluie dans » donne enfin le temps qui reste**, à la minute près grâce à la pluie dans l’heure de Météo-France.

### Améliorations
- Le capteur « Pluie dans » donnait le numéro du créneau horaire (0 voulait dire « quelque part dans ce créneau »). Il donne maintenant le temps qui reste, en heures avec une décimale ; ses attributs disent aussi les minutes et d’où vient l’information (radar ou prévision).
- Quand la pluie dans l’heure de Météo-France ne voit rien tomber, la pluie de la prévision horaire est repoussée après cette heure sèche.

### Nouveautés
- Les autres briques Hestia (Hestia Confort) reçoivent l’heure de la prochaine pluie.

## 2.6.0 — Stable : ciel animé plus vivant

- Nouveauté : le vent se voit enfin. Météo-France n’annonce jamais « venteux » : c’est maintenant la force du vent qui compte. Une brise (dès 25 km/h, ou rafales à 45 km/h) dessine quelques filets d’air, un vent fort (dès 40 km/h, ou rafales à 70 km/h) des filets rapides qui poussent la pluie et la neige de biais.
- Nouveauté : par vent fort, la saison s’envole : pétales au printemps, aigrettes de pissenlit en été, feuilles de platane en automne, feuilles sèches en hiver.
- Amélioration : une pluie plus naturelle, chaque goutte avec sa longueur, son épaisseur et sa vitesse.
- Amélioration : une neige plus douce, aux flocons de tailles variées, un peu flous de près.
- Amélioration : le brouillard se voit mieux sur un thème clair.
- Nouveauté : le ciel animé distingue ce que Météo-France distingue : bruine, averses avec éclaircies, pluie verglaçante, brume, bancs de brouillard, brouillard givrant, quelques flocons, neige forte, risque d’orages, orage avec grêle… Le plus fidèle avec le capteur « Condition d’origine » de Météo-France activé ; sans lui, une partie se déduit des chiffres.

## 2.5.9 — Stable : appui court au choix

- Nouveauté : sur la tuile, l’appui court se choisit comme l’appui long, dans Fonctionnalités : déplier ou replier, ouvrir la météo complète en fenêtre, ouvrir une page, ou rien.
- Par défaut, rien ne change : l’appui déplie la tuile, l’appui long ouvre la météo complète (ou la page choisie).

## 2.5.8 — Stable : mini et maxi du jour

- Nouveauté : sous la température actuelle, la tuile et la carte complète montrent le mini et le maxi prévus aujourd’hui (↓ 16° ↑ 25°), jusqu’à minuit.

## 2.5.6 — Stable : bordures des événements

- Correction : dans les Événements, l’icône de la phrase qui défile (pluie, qualité de l’air…) n’a plus son bord gauche coupé.
- Correction : le contour de la pastille active de la frise n’est plus mangé par son icône.

## 2.5.5 — Stable : WAQI, Bulletin du jour, brouillard sous la pluie

Reprend les préversions 2.5.5b1 à 2.5.5b3 ci-dessous : panne d’une source d’air ou de pollens signalée, WAQI comme deuxième source pour l’air, capteur Bulletin du jour, brouillard corrigé sous la pluie.

## 2.5.5b3 — Bulletin du jour et brouillard sous la pluie

- Nouveau capteur **Bulletin du jour** (`sensor.hestia_weather_bulletin_du_jour`) : le texte de la prévision, prêt à lire sur une enceinte ou à envoyer en notification. Le texte entier et chaque moment de la journée sont aussi en attributs.
- Correction : sans pluviomètre, une humidité de 99 % ne fait plus afficher « Brouillard » quand le bulletin annonce de la pluie ou de la neige. Un pluviomètre qui ne mesure rien garde le brouillard.

## 2.5.5b2 — WAQI, deuxième source pour l’air

- Nouvelle source de qualité de l’air au choix, à côté d’Atmo France : **WAQI** (intégration « World Air Quality Index » de Home Assistant, jeton gratuit sur aqicn.org).
- Aujourd’hui : la mesure de la station choisie, ramenée à l’indice de 1 à 6 d’Atmo.
- Demain : la prévision Open-Meteo (modèle européen Copernicus), sans clé. Elle n’est demandée qu’avec WAQI, à la position de la maison.
- La carte, le panneau Hestia et le capteur Qualité de l’air disent d’où vient l’air : « WAQI » ou « Open-Meteo ».
- Une station qui ne répond plus s’affiche « Indisponible » : aucun relais automatique.

## 2.5.2 — Formulaires harmonisés

- Les rubriques Weather reprennent les composants de Confort : réglages regroupés par sujet, mêmes titres et espacements, aides nommées en info-bulles.
- Les prévisions, alertes, mesures principales, sources d’air et de pollens et familles d’entités restent visibles. Les détails avancés gardent un repli.
- Les réglages généraux de Confort utilisent des lignes ouvertes à l’intérieur des groupes, sans cadre supplémentaire pour chaque capteur.

## 2.5.1 — Affichage du hub

- L’accueil et le menu occupent toute la hauteur disponible dans Home Assistant, y compris lorsque seule une brique est à jour.
- Le menu de configuration d’une pièce s’aligne sur toute la largeur du formulaire.
- Dans Accueil Hestia → Réglages, choix mémorisé entre les couleurs et la police du thème Home Assistant et la palette Hestia. Hestia conserve le suivi du mode clair ou sombre de Home Assistant.
- La section Affichage reste toujours visible, sans repli.

## 2.5.0 — Le nouveau hub Hestia

- Menu latéral regroupé par brique, avec accès direct aux sources météo, à la station, à la qualité de l’air, aux pollens et aux entités.
- Vue d’ensemble des lieux configurés et bouton Configurer pour chacun.
- Interface harmonisée en clair et sombre, adaptée au téléphone ; aides nommées en info-bulles, recommandations et erreurs visibles.
- Choix et brouillons conservés pendant la navigation. Weather reste utilisable seul ; les briques absentes ne créent pas de menus inutiles.
- Préférence pour masquer l’entrée Hestia dans le menu Home Assistant, en gardant l’accès aux réglages par l’intégration.

Les sources, paramètres, entités et données existantes sont conservés. Après mise à jour HACS, redémarrez Home Assistant.
