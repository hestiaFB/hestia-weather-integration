// Généré par hestia-ecosysteme/charte/copier.sh depuis hestia-charte.css : ne pas modifier ici.
export default String.raw`/* CHARTE COMMUNE HESTIA — jetons et pièces partagés par toutes les cartes Hestia.
   Valeurs reprises de la carte Hestia Weather (card/src/ui/charter.ts), qui fait référence.
   Modifier ICI, puis recopier avec charte/copier.sh dans chaque carte : jamais directement dans une brique. */
:host {
  /* Couleurs du thème Home Assistant, avec replis. */
  --nw-fg: var(--primary-text-color, #212121);
  --nw-fg2: var(--secondary-text-color, #727272);
  --nw-bg: var(--ha-card-background, var(--card-background-color, #fff));
  --nw-accent: var(--primary-color, #03a9f4);
  /* Contours et arrondis : un seul arrondi pour toutes les boîtes, un pour les pastilles. */
  --nw-line: color-mix(in srgb, var(--nw-fg) 13%, transparent);
  --nw-line-soft: color-mix(in srgb, var(--nw-fg) 8%, transparent);
  --nw-radius-card: var(--ha-card-border-radius, 12px);
  --nw-radius: 14px;
  --nw-radius-pill: 999px;
  --nw-glass-strong: color-mix(in srgb, var(--nw-bg) 84%, transparent);
  --nw-blur: blur(6px) saturate(1.2);
  /* Verre dépoli posé sur le fond coloré (frise de Weather, échelle de Confort) : plus clair, plus flou. */
  --nw-glass-clear: color-mix(in srgb, var(--nw-bg) 45%, transparent);
  --nw-frost: blur(14px) saturate(1.6);
  --nw-frame-line: color-mix(in srgb, var(--nw-fg) 16%, transparent);
  --nw-pad-panel: 18px 20px;
  /* Sept tailles de texte, rien d'autre (échelle C, 3 novembre) : étiquette 11 · secondaire 12 · texte et titre de case 14 ·
     titre de carte et de section 17 · valeur de case 21 · conseil et valeur vedette 34 · température 58. */
  --nw-fs-label: 11px; --nw-fs-small: 12px; --nw-fs-text: 14px; --nw-fs-title: 17px; --nw-fs-case: 21px; --nw-fs-value: 34px; --nw-fs-temp: 58px;
  --nw-label-spacing: .6px;
  /* Couleurs de sens, palette « Crépuscule » (OKLCH ; choisie par Frank le 27 décembre, elle remplace « Aube »). Un thème peut les remplacer. */
  --nw-rain: var(--hestia-rain-color, oklch(.8 .08 205));
  --nw-wind: var(--hestia-wind-color, oklch(.78 .085 290));
  --nw-heat: var(--hestia-heat-color, oklch(.8 .11 50));
  --nw-cold: var(--hestia-cold-color, oklch(.8 .085 248));
  --nw-calm: var(--hestia-calm-color, oklch(.84 .095 165));
  --nw-pressure: var(--hestia-pressure-color, oklch(.77 .085 325));
  /* La vigilance de Météo-France, et rien d'autre : ces trois teintes ne suivent ni la palette ni les couleurs tamisées. */
  --nw-level1: var(--hestia-level1-color, oklch(.88 .1 96));
  --nw-level2: var(--hestia-level2-color, oklch(.81 .105 64));
  --nw-level3: var(--hestia-level3-color, oklch(.74 .115 18));
  /* Couleurs d'état, communes à toutes les cartes : elles disent s'il y a quelque chose à FAIRE, pas où tombe une mesure.
     Bleu tout va bien · vert bénéfice à saisir ou en cours · orange geste utile maintenant · rouge urgent ·
     ambre mesure hors de votre plage, sans geste demandé · doré ça chauffe, rien à faire · gris (texte secondaire) à vérifier.
     La vigilance météo garde sa propre échelle jaune / orange / rouge (--nw-level1 à 3). */
  --nw-ok: var(--hestia-ok-color, var(--nw-cold));
  --nw-benefit: var(--hestia-benefit-color, var(--nw-calm));
  --nw-act: var(--hestia-act-color, oklch(.8 .12 52));
  --nw-alert: var(--hestia-alert-color, oklch(.71 .15 14));
  --nw-watch: var(--hestia-watch-color, oklch(.89 .1 92));
  --nw-fire: var(--hestia-fire-color, oklch(.86 .1 82));
  /* Le rond foncé des anneaux, des horloges et des roues, le même en clair et en sombre, et son texte. */
  --nw-dial: oklch(.21 .03 272);
  --nw-dial-fg: #fff;
  /* Part de couleur dans un texte coloré : 34 % reste lisible (contraste 4,5:1). Part de couleur dans le fond d'une pastille. */
  --nw-ink: 34%;
  --nw-chip-tint: 24%;
  --nw-ease: cubic-bezier(.2, .8, .2, 1);
  --nw-expand: .45s;
}
/* Le thème sombre : plus de couleur dans les fonds et les textes teintés, la palette inchangée. Sur un fond sombre, le bleu
   et le vert pastel se fondaient en gris (Frank, 16 novembre : « les couleurs bleu et vert en mode sombre ne se
   distinguaient pas assez » ; 2 % d'écart mesuré entre les deux pastilles). */
:host([theme="dark"]) { --nw-ink: 62%; --nw-chip-tint: 48%; }
/* Couleurs tamisées (Frank, 27 décembre) : une option de l'affichage de chaque carte, les couleurs normales par défaut. La carte pose
   couleurs="tamisees" sur son élément. Les mêmes sens avec deux tiers de la couleur ; le rouge en garde plus, pour qu'une urgence se voie.
   La vigilance (--nw-level1 à 3) ne change pas. */
:host([couleurs="tamisees"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.71 .05 205)); --nw-wind: var(--hestia-wind-color, oklch(.7 .055 290)); --nw-heat: var(--hestia-heat-color, oklch(.71 .07 50));
  --nw-cold: var(--hestia-cold-color, oklch(.71 .056 250)); --nw-calm: var(--hestia-calm-color, oklch(.74 .062 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.69 .055 325));
  --nw-act: var(--hestia-act-color, oklch(.72 .085 52)); --nw-alert: var(--hestia-alert-color, oklch(.66 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.79 .065 92));
  --nw-fire: var(--hestia-fire-color, oklch(.76 .066 82)); --nw-dial: oklch(.225 .018 272); --nw-dial-fg: oklch(.93 .008 270);
}
:host([couleurs="tamisees"][theme="light"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.78 .058 205)); --nw-wind: var(--hestia-wind-color, oklch(.77 .06 290)); --nw-heat: var(--hestia-heat-color, oklch(.79 .08 50));
  --nw-cold: var(--hestia-cold-color, oklch(.78 .064 250)); --nw-calm: var(--hestia-calm-color, oklch(.8 .07 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.76 .06 325));
  --nw-act: var(--hestia-act-color, oklch(.79 .092 54)); --nw-alert: var(--hestia-alert-color, oklch(.72 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.86 .075 92));
  --nw-fire: var(--hestia-fire-color, oklch(.84 .078 82)); --nw-dial: oklch(.33 .035 270);
}
button { font:inherit; color:inherit; }
button:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
/* Étiquette en petites capitales, une seule taille partout (style Trait, 3 novembre). */
.nw-label { font-size:var(--nw-fs-label); line-height:14px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg2); white-space:nowrap; }
/* Texte coloré toujours lisible : la couleur de sens mélangée au texte. */
.nw-ink { font-size:var(--nw-fs-small); font-weight:600; color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
/* Pastille de source : une seule règle. */
.nw-badge { display:inline-flex; align-items:center; font-size:var(--nw-fs-small); line-height:18px; font-weight:500; white-space:nowrap; padding:3px 10px;
  border-radius:var(--nw-radius-pill); border:1px solid var(--nw-line); background:color-mix(in srgb, var(--nw-bg) 70%, transparent); color:var(--nw-fg);
  max-width:100%; overflow:hidden; text-overflow:ellipsis; box-sizing:border-box; }
/* Pastille d'info teintée. */
.nw-chip { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-small); line-height:18px; font-weight:600;
  white-space:nowrap; border:1px solid transparent; background:color-mix(in oklab, var(--c) var(--nw-chip-tint), transparent); color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
.nw-chips { display:flex; flex-wrap:wrap; gap:8px; }
/* ---------- Structure commune des cartes (style Trait, 3 novembre) : la même dans Weather, Confort et les prochaines briques. ---------- */
/* La carte : Manrope, angles de 22 px ; la surface teintée des panneaux. */
ha-card { font-family:Manrope, var(--ha-font-family-body, Roboto), system-ui, sans-serif; line-height:1.5; border-radius:22px;
  --nw-surface:color-mix(in srgb, var(--nw-fg) 3.5%, var(--nw-bg)); }
/* Le titre de la carte (« Synthèse », le nom de la pièce) et la grande température fine. */
.nw-title { margin:0; font-size:var(--nw-fs-title); line-height:1.25; font-weight:700; letter-spacing:-.02em; }
/* La lecture (3 novembre) : la grande température, son unité en exposant hors du bloc des chiffres, le mini–maxi aligné à droite
   sur la fin des chiffres (après la virgule, avant « °C »). La même dans Weather et Confort (hestia-lecture.ts). */
.nw-reading { display:inline-grid; justify-items:end; padding-right:26px; }
.nw-reading .nw-temp { position:relative; }
.nw-reading .nw-temp sup { position:absolute; left:100%; top:.3em; margin-left:3px; font-size:var(--nw-fs-text); line-height:1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.nw-reading-tap { all:unset; cursor:pointer; border-radius:8px; }
.nw-reading-tap:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.nw-reading-more { margin-top:4px; font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; }
.nw-range { margin-top:4px; font-size:var(--nw-fs-small); font-weight:500; color:var(--nw-fg2); font-variant-numeric:tabular-nums; white-space:nowrap; }
/* 58 px au plus, plus petite dans une carte étroite (15 % de sa largeur) : le titre et son « i » gardent leur ligne. */
.nw-temp { font-size:min(var(--nw-fs-temp), 15cqi); font-weight:300; letter-spacing:-.05em; line-height:1; font-variant-numeric:tabular-nums; }
/* Le titre d'une section (« Aujourd'hui », « Maintenant ») : en clair, son résumé à côté, le chevron rond à droite s'il se replie. */
.nw-section-head { display:flex; align-items:center; gap:10px; min-width:0; }
.nw-section-head h2 { margin:0; font-size:var(--nw-fs-title); line-height:1.3; font-weight:700; letter-spacing:-.2px; }
.nw-section-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-text); color:var(--nw-fg2); }
/* Le panneau : une surface teintée, sans contour, arrondie dans l'arrondi de la carte. */
.nw-panel { min-width:0; box-sizing:border-box; padding:14px 16px; border:0; border-radius:16px; background:var(--nw-surface); }
/* Son en-tête : un pictogramme au trait, le titre et son « i », un mot ou des onglets à droite. */
.nw-panel-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0; }
.nw-panel-icon { display:grid; place-items:center; flex:none; color:var(--nw-fg2); }
.nw-panel-icon ha-icon { --mdc-icon-size:18px; display:flex; } .nw-panel-icon svg { width:18px; height:18px; }
.nw-panel-head h3 { display:flex; align-items:center; gap:8px; margin:0; min-width:0; font-size:var(--nw-fs-text); line-height:1.3; font-weight:650; letter-spacing:0; white-space:nowrap; }
.nw-panel-head h3 > span { overflow:hidden; text-overflow:ellipsis; }
.nw-panel-head .aside { margin-left:auto; font-size:var(--nw-fs-small); line-height:1.4; font-weight:500; color:var(--nw-fg2); }
.nw-panel-head .seg { margin-left:auto; }
/* La grande valeur fine et son unité ; la phrase grise qui la suit. */
.nw-value { display:flex; align-items:baseline; gap:5px; }
.nw-value b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; font-variant-numeric:tabular-nums; }
.nw-value > span, .nw-value b small { font-size:var(--nw-fs-text); line-height:1.1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
/* Dans une grille de petites cases (.nw-cases), la valeur passe à 21 demi-gras : la grande valeur fine reste à la case pleine largeur. */
.nw-cases .nw-value b { font-size:var(--nw-fs-case); font-weight:600; letter-spacing:-.015em; line-height:1.2; }
.nw-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
/* Les chiffres sous un panneau : leur nom en petits mots simples, jamais coupés, la valeur en gras. */
.nw-stats { display:grid; grid-template-columns:repeat(var(--n, 3), minmax(0,1fr)); gap:8px; margin-top:auto; padding-top:10px; border-top:1px solid color-mix(in srgb, var(--nw-fg) 6%, transparent); }
.nw-stats > * { display:flex; flex-direction:column; gap:2px; min-width:0; }
.nw-stats > * > :first-child { font-size:var(--nw-fs-label); line-height:1.35; font-weight:500; letter-spacing:0; text-transform:none; color:var(--nw-fg2); white-space:normal; }
.nw-stats b { font-size:var(--nw-fs-text); line-height:1.35; font-weight:650; font-variant-numeric:tabular-nums; }
/* Légende : toujours centrée sous son graphique. */
.nw-legend { display:flex; justify-content:center; flex-wrap:wrap; gap:6px 16px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-legend span { display:inline-flex; align-items:center; gap:6px; }
/* Une valeur posée sur un graphique. */
.nw-pill { position:absolute; transform:translate(-50%, -130%); font-size:var(--nw-fs-small); font-weight:700; padding:2px 8px; border-radius:var(--nw-radius-pill);
  background:var(--nw-bg); border:1px solid var(--nw-line); box-shadow:0 2px 6px #0001; white-space:nowrap; }
/* Bouton « i » (3 novembre) : un petit disque gris, sans contour ; la lettre est dessinée ici, la même dans toutes les cartes.
   Le bouton reste vide (son aria-label dit ce qu'il explique). */
.nw-info { display:inline-grid; place-items:center; width:18px; height:18px; min-height:0; margin:0; padding:0; flex:none; border-radius:50%; border:0;
  background:color-mix(in srgb, var(--nw-fg) 6%, transparent); color:var(--nw-fg2); cursor:pointer; font:700 var(--nw-fs-label)/1 Manrope, system-ui, sans-serif; }
.nw-info::before { content:'i'; }
.nw-info > * { display:none; }
.nw-info:hover { color:var(--nw-fg); background:color-mix(in srgb, var(--nw-fg) 10%, transparent); }
/* Section repliable : étiquette, résumé, chevron rond (vers le bas replié, vers le haut ouvert). */
.nw-fold-head { display:flex; align-items:center; gap:10px; width:100%; border:0; background:none; padding:0; cursor:pointer; text-align:left; }
.nw-fold-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-chevron { display:grid; place-items:center; width:30px; height:30px; flex:none; border-radius:50%; border:1px solid var(--nw-line); transition:transform var(--nw-expand) var(--nw-ease); }
.nw-fold-head[aria-expanded="true"] .nw-chevron { transform:rotate(180deg); }
/* Survol d'une section : pas de bandeau gris, c'est le chevron qui s'allume et le titre qui se renforce. */
.nw-fold-head:hover { background:none; }
.nw-chevron { transition:transform var(--nw-expand) var(--nw-ease), background .2s, border-color .2s; }
.nw-fold-head:hover .nw-chevron { background:color-mix(in srgb, var(--nw-fg) 8%, transparent); border-color:color-mix(in srgb, var(--nw-fg) 32%, transparent); }
.nw-fold-head:hover .nw-label { color:var(--nw-fg); }
@media (prefers-reduced-motion:reduce) { .nw-chevron { transition:none; } }
/* Cadre de verre dépoli (le fil de Weather, le bandeau de Confort) : verre clair, liseré net, angles de 16 px, jamais d'ombre.
   Le réglage « Effet de verre » décoché (:host([flat])) le rend opaque et sans flou. */
.nw-glass { background:var(--nw-glass-clear); backdrop-filter:var(--nw-frost); -webkit-backdrop-filter:var(--nw-frost);
  border:1px solid var(--nw-frame-line, color-mix(in srgb, var(--nw-fg) 16%, transparent)); border-radius:16px; box-shadow:none; }
/* Le même cadre, plus opaque, quand il porte les chiffres clés sur un ciel clair (« En ce moment ») : ils restent lisibles. */
.nw-glass.nw-glass-solid { background:color-mix(in srgb, var(--nw-bg) 68%, transparent); }
:host([flat]) { --nw-blur:none; --nw-frost:none; --nw-glass-clear:var(--nw-bg); --nw-glass-strong:var(--nw-bg); }

/* ---------- Le bandeau (5 novembre, carte « Mon logement ») : le geste du moment, le même dans toutes les cartes. ----------
   Le cadre (.nw-band, posé avec .nw-glass) prend la couleur de son état par data-level ; dedans, une rangée (.nw-band-row) :
   la scène ou le pictogramme à gauche (.nw-band-pic), puis le texte (.nw-band-text) : au-dessus, la pièce ou le moment
   (.nw-band-kicker) ; le geste en 34 (.nw-band-title), coloré quand il y a un geste à faire ; pourquoi (.nw-band-line) ;
   une note grise (.nw-band-note : « Puis refermez », la preuve). Plusieurs conseils : des barres en bas du cadre (.nw-band-bars). */
.nw-band { --c:var(--nw-ok); position:relative; box-sizing:border-box; min-width:0; padding:16px; }
.nw-band[data-level="benefit"] { --c:var(--nw-benefit); } .nw-band[data-level="action"] { --c:var(--nw-act); } .nw-band[data-level="urgent"] { --c:var(--nw-alert); }
.nw-band[data-level="neutral"] { --c:color-mix(in srgb, var(--nw-fg) 25%, transparent); }
.nw-band:has(.nw-band-bars) { padding-bottom:26px; }
.nw-band-row { display:flex; align-items:center; gap:16px; min-width:0; }
.nw-band-pic { display:grid; place-items:center; flex:none; order:-1; }
/* Sans scène (mesures en chargement, capteurs muets) : le pictogramme dans un carré teinté. */
.nw-band-pic.box { width:60px; height:72px; border-radius:10px; background:color-mix(in srgb, var(--c) 34%, transparent); color:var(--nw-fg); }
.nw-band-pic.box svg, .nw-band-pic.box ha-icon { width:34px; height:34px; --mdc-icon-size:34px; }
.nw-band-text { flex:1; min-width:0; }
.nw-band-text p { margin:0; }
.nw-band-kicker { display:flex; align-items:center; flex-wrap:wrap; gap:4px 8px; margin-bottom:4px; font-size:var(--nw-fs-label); line-height:14px; font-weight:650;
  letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg); }
.nw-band-kicker i { font-style:normal; font-weight:600; letter-spacing:0; text-transform:none; color:var(--nw-fg2); }
.nw-band-title { font-size:var(--nw-fs-value); font-weight:650; letter-spacing:-.03em; line-height:1.1; text-wrap:balance; }
/* Coloré pour un geste seulement : un « Rien à faire » qui garde quelque chose « à saisir » ne s'écrit jamais en vert (5 novembre). */
.nw-band:is([data-level="action"], [data-level="urgent"]) .nw-band-title { color:color-mix(in oklab, var(--c) 45%, var(--nw-fg)); }
.nw-band-line { margin-top:6px !important; font-size:var(--nw-fs-text); line-height:1.5; color:var(--nw-fg2); }
.nw-band-line b { color:var(--nw-fg); font-weight:650; }
.nw-band-note { display:flex; align-items:center; gap:6px; margin-top:6px !important; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-band-note svg, .nw-band-note ha-icon { width:13px; height:13px; flex:none; --mdc-icon-size:13px; }
.nw-band-bars { position:absolute; left:16px; right:16px; bottom:6px; display:flex; gap:6px; }
.nw-band-bars button { flex:1; min-height:0; margin:0; padding:6px 0; border:0; background:none; cursor:pointer; }
.nw-band-bars span { display:block; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.nw-band-bars button[aria-current="true"] span { background:color-mix(in oklab, var(--c) 70%, var(--nw-fg)); }

/* ---------- Le haut de carte en couleur et son anneau (27 décembre) : l'information principale de la carte. ----------
   <div class="nw-band crest" data-c="…"> : la couleur du conseil part du coin haut droit et se fond dans un bleu nuit ou un prune.
   data-c : calm rien à faire · benefit bénéfice · action geste · urgent · fire ça chauffe, rien à faire · neutral à vérifier.
   Dedans, .nw-band-row, .nw-band-text (.nw-band-kicker, .nw-band-title, « long » pour une phrase, .nw-band-line, .nw-band-note)
   et l'anneau .cadran, avec la mesure en cause, ou plein avec une coche quand tout va bien. « fondu » : le bas se fond dans la carte.
   La carte doit poser theme="light" ou "dark" sur son élément : sans lui, ce sont les valeurs du thème sombre. */
[data-c] { --glow:oklch(.45 .015 270); --deep:oklch(.3 .015 272); --vif:oklch(.75 .015 270); }
[data-c="calm"] { --glow:oklch(.49 .09 256); --deep:oklch(.3 .045 272); --vif:var(--nw-ok); }
[data-c="benefit"] { --glow:oklch(.49 .085 164); --deep:oklch(.3 .042 235); --vif:var(--nw-benefit); }
[data-c="action"] { --glow:oklch(.56 .1 42); --deep:oklch(.32 .055 318); --vif:var(--nw-act); }
[data-c="urgent"] { --glow:oklch(.5 .13 12); --deep:oklch(.3 .058 325); --vif:var(--nw-alert); }
[data-c="fire"] { --glow:oklch(.55 .095 74); --deep:oklch(.3 .045 290); --vif:var(--nw-fire); }
:host([theme="light"]) [data-c] { --glow:oklch(.89 .01 270); --deep:oklch(.95 .006 270); }
:host([theme="light"]) [data-c="calm"] { --glow:oklch(.87 .055 250); --deep:oklch(.95 .02 272); }
:host([theme="light"]) [data-c="benefit"] { --glow:oklch(.89 .06 172); --deep:oklch(.95 .02 262); }
:host([theme="light"]) [data-c="action"] { --glow:oklch(.88 .075 52); --deep:oklch(.95 .025 330); }
:host([theme="light"]) [data-c="urgent"] { --glow:oklch(.85 .085 12); --deep:oklch(.945 .028 330); }
:host([theme="light"]) [data-c="fire"] { --glow:oklch(.9 .085 84); --deep:oklch(.95 .022 310); }
:host([couleurs="tamisees"]) [data-c] { --glow:oklch(.36 .01 270); --deep:oklch(.265 .012 272); --vif:oklch(.66 .012 270); }
:host([couleurs="tamisees"]) [data-c="calm"] { --glow:oklch(.38 .058 256); --deep:oklch(.265 .028 272); --vif:var(--nw-ok); }
:host([couleurs="tamisees"]) [data-c="benefit"] { --glow:oklch(.385 .064 162); --deep:oklch(.265 .026 235); --vif:var(--nw-benefit); }
:host([couleurs="tamisees"]) [data-c="action"] { --glow:oklch(.43 .066 44); --deep:oklch(.275 .034 318); --vif:var(--nw-act); }
:host([couleurs="tamisees"]) [data-c="urgent"] { --glow:oklch(.42 .1 14); --deep:oklch(.275 .045 330); --vif:var(--nw-alert); }
:host([couleurs="tamisees"]) [data-c="fire"] { --glow:oklch(.42 .06 76); --deep:oklch(.265 .028 290); --vif:var(--nw-fire); }
:host([couleurs="tamisees"][theme="light"]) [data-c] { --glow:oklch(.915 .006 270); --deep:oklch(.955 .004 270); }
:host([couleurs="tamisees"][theme="light"]) [data-c="calm"] { --glow:oklch(.9 .032 252); --deep:oklch(.955 .011 272); }
:host([couleurs="tamisees"][theme="light"]) [data-c="benefit"] { --glow:oklch(.91 .035 170); --deep:oklch(.955 .011 262); }
:host([couleurs="tamisees"][theme="light"]) [data-c="action"] { --glow:oklch(.9 .045 54); --deep:oklch(.955 .013 330); }
:host([couleurs="tamisees"][theme="light"]) [data-c="urgent"] { --glow:oklch(.88 .06 14); --deep:oklch(.95 .018 335); }
:host([couleurs="tamisees"][theme="light"]) [data-c="fire"] { --glow:oklch(.915 .048 84); --deep:oklch(.955 .012 310); }
.crest { --nw-fg:#fff; --nw-fg2:rgba(255,255,255,.85); position:relative; isolation:isolate; padding:16px 20px 18px; color:var(--nw-fg); }
:host([theme="light"]) .crest { --nw-fg:oklch(.24 .035 265); --nw-fg2:oklch(.36 .035 265); }
:host([couleurs="tamisees"]) .crest { --nw-fg:oklch(.93 .008 270); --nw-fg2:oklch(.85 .01 270); }
:host([couleurs="tamisees"][theme="light"]) .crest { --nw-fg:oklch(.33 .03 265); --nw-fg2:oklch(.43 .03 265); }
.crest::before { content:''; position:absolute; z-index:-1; inset:0; border-radius:inherit; background:radial-gradient(135% 130% at 100% 0 in oklab, var(--glow), var(--deep) 66%); }
.crest.fondu::before { -webkit-mask-image:linear-gradient(#000 50%, transparent 99%); mask-image:linear-gradient(#000 50%, transparent 99%); }
.crest .nw-band-row { align-items:center; gap:12px; }
.crest .nw-band-kicker { color:var(--nw-fg); opacity:.82; } .crest .nw-band-kicker i { color:inherit; }
.crest .nw-band-title { font-size:min(43px, 11.2cqi); font-weight:750; line-height:1.04; letter-spacing:-.035em; color:var(--nw-fg); overflow-wrap:break-word; }
.crest .nw-band-title.long { font-size:min(34px, 9cqi); line-height:1.08; }
.crest .nw-band-line { margin-top:9px !important; font-size:15px; line-height:1.4; color:var(--nw-fg); }
.crest .nw-band-note { font-size:13px; color:var(--nw-fg); opacity:.82; }
/* L'anneau, sur son rond foncé : un <svg viewBox="0 0 120 120"> (.tour plein ; ou .fond et .arc ; ou .part et .fait en tronçons), puis <span> :
   le nombre dans <b>, son unité ou un mot dans <small>, ou une coche (.coche au trait, .icon). Il ne bat que pour un geste ou une urgence. */
.cadran { --rond:var(--nw-dial); --nw-fg:var(--nw-dial-fg); display:grid; place-items:center; flex:none; order:2; position:relative; width:132px; height:132px; margin-right:-6px; border-radius:50%; background:var(--rond); color:var(--nw-dial-fg); }
.cadran > svg { grid-area:1/1; display:block; width:116px; height:116px; } .cadran > svg path { fill:none; stroke:var(--t, #fff); stroke-width:13; }
.cadran .part { opacity:.3; } .cadran .fait { stroke-linecap:round; } .cadran .bout { fill:var(--rond); }
.cadran .fond { fill:none; stroke:color-mix(in srgb, var(--vif) 26%, transparent); stroke-width:13; } .cadran .arc { fill:none; stroke:var(--vif); stroke-width:13; }
.cadran .tour { fill:none; stroke:var(--vif); stroke-width:13; animation:cadran 1.8s ease-in-out infinite; } @keyframes cadran { 50% { opacity:.68; } }
:is([data-c="calm"], [data-c="neutral"], [data-c="fire"]) .tour { animation:none; }
.cadran > span { grid-area:1/1; display:grid; justify-items:center; } .cadran > span b { font-size:25px; line-height:1; font-weight:750; letter-spacing:-.03em; font-variant-numeric:tabular-nums; }
.cadran > span small { margin-top:3px; font-size:12px; line-height:1.3; } .cadran > span .icon { width:52px; height:52px; }
.cadran .coche { width:44px; height:44px; fill:none; stroke:var(--nw-dial-fg); stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
@container (max-width:330px) { .cadran { zoom:.76; } .crest .nw-band-title { font-size:32px; } .crest .nw-band-title.long { font-size:26px; } .crest .nw-band-line { font-size:14px; } }
@media (prefers-reduced-motion:reduce) { .cadran .tour { animation:none; } }

/* ---------- Le petit rond de valeur (3 novembre) : la valeur sur une piste (échelles) et la bulle affichée du fil. ---------- */
.nw-dot { position:absolute; z-index:3; width:8px; height:8px; margin-left:-4px; border-radius:50%; background:var(--nw-fg); box-shadow:0 0 0 1.5px var(--nw-bg); }
.nw-dot::after { content:''; position:absolute; inset:-2px; border-radius:50%; border:1.5px solid var(--nw-fg);
  animation:nw-ripple 2.4s var(--nw-ease) infinite; animation-play-state:var(--nw-motion, running); }
@keyframes nw-ripple { from { transform:scale(.6); opacity:.9; } to { transform:scale(2.2); opacity:0; } }

/* ---------- L'échelle façon fil (3 novembre, maquettes/planche-echelles.html) : Ressenti de Weather, température de Confort. ----------
   Une piste en relief découpée en tronçons nommés ; la valeur dans une bulle teintée de son tronçon (--tone), un trait fin jusqu'à la piste,
   le petit rond sur la piste ; les repères dessous (ligne basse) ou dessus (ligne haute) ; le min–max en fin trait ; un repère creux (dehors). */
.nw-scale { position:relative; height:84px; margin:0 6px; }
.nw-scale-lane { position:absolute; left:0; right:0; top:44px; height:18px; display:flex; gap:3px; }
.nw-scale-part { display:grid; place-items:center; min-width:0; overflow:hidden; border-radius:6px; font-style:normal; transform-origin:left; container-type:inline-size;
  background:linear-gradient(180deg, color-mix(in oklab, var(--tone) 85%, #fff), color-mix(in oklab, var(--tone) 78%, transparent));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / .35), inset 0 -1px 0 rgb(0 0 0 / .08); animation:nw-grow .52s var(--nw-ease) both; animation-delay:calc(var(--n, 0) * 90ms); }
.nw-scale-part:first-child { border-radius:9px 6px 6px 9px; } .nw-scale-part:last-child { border-radius:6px 9px 9px 6px; } .nw-scale-part:only-child { border-radius:9px; }
.nw-scale-part span { font-size:var(--nw-fs-label); line-height:1; font-weight:700; letter-spacing:.02em; color:rgb(20 26 45 / .72); white-space:nowrap; }
@container (max-width:62px) { .nw-scale-part span { display:none; } }
.nw-scale-part.wl { place-items:center start; padding-left:10px; } .nw-scale-part.wr { place-items:center end; padding-right:10px; }
@keyframes nw-grow { from { transform:scaleX(0); } }
/* La bulle peut être un bouton (un appui ouvre le détail) : la règle passe devant celles des boutons d'une brique.
   Son fond prend 40 % de la teinte au plus : le texte garde un contraste de 4,5 en thème sombre, quelle que soit la teinte. */
.nw-scale .nw-scale-pin { --tx:-50%; position:absolute; min-height:0; margin:0; font-family:inherit; top:8px; z-index:2; display:inline-flex; align-items:center; padding:3px 9px; border:0; border-radius:var(--nw-radius-pill);
  white-space:nowrap; font-size:var(--nw-fs-small); font-weight:700; line-height:18px; font-variant-numeric:tabular-nums; color:var(--nw-fg); transform:translateX(var(--tx)) translateY(-2px) scale(1.04);
  background:color-mix(in oklab, var(--tone) 40%, var(--nw-bg)); box-shadow:0 0 0 1px var(--nw-line), 0 4px 10px -4px rgb(0 0 0 / .35); animation:nw-pop .3s var(--nw-ease) .2s both; }
.nw-scale .nw-scale-pin.edge-l { --tx:-14px; } .nw-scale .nw-scale-pin.edge-r { --tx:calc(-100% + 14px); }
@keyframes nw-pop { from { opacity:0; transform:translateX(var(--tx)) translateY(6px) scale(.92); } }
.nw-scale-stem { position:absolute; top:31px; z-index:1; width:1.5px; height:13px; margin-left:-.75px; background:color-mix(in oklab, var(--tone) 70%, var(--nw-fg)); }
.nw-scale .nw-dot { top:49px; }
.nw-scale-span { position:absolute; top:37px; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 45%, transparent); }
.nw-scale-span::before, .nw-scale-span::after { content:''; position:absolute; top:-2px; width:1.5px; height:7px; border-radius:1px; background:inherit; }
.nw-scale-span::before { left:0; } .nw-scale-span::after { right:0; }
/* La température réelle à côté du ressenti (Weather) ou dehors (Confort) : un trait fin en travers de l'échelle (3 novembre, « partout sur le trait »). */
.nw-scale .nw-scale-mk { position:absolute; top:40px; z-index:2; width:2px; height:26px; min-height:0; margin:0 0 0 -1px; padding:0; box-sizing:border-box; border:0; border-radius:1px;
  background:color-mix(in srgb, var(--nw-fg) 85%, transparent); box-shadow:0 0 0 1px color-mix(in srgb, var(--nw-bg) 60%, transparent); }
/* Le doigt le trouve : la zone d'appui est plus large que le trait. */
button.nw-scale-mk::before { content:''; position:absolute; inset:-6px -10px; }
.nw-scale-lb { position:absolute; top:66px; translate:-50% 0; font-size:var(--nw-fs-label); line-height:16px; color:var(--nw-fg2); white-space:nowrap; font-variant-numeric:tabular-nums; }
.nw-scale-lb.up { top:22px; } .nw-scale-lb.first { translate:0 0; } .nw-scale-lb.last { translate:-100% 0; } .nw-scale-lb b { color:var(--nw-fg); font-weight:650; }
@media (prefers-reduced-motion:reduce) { .nw-scale-part, .nw-scale-pin, .nw-dot::after { animation:none; } }
/* La frise compacte (4 novembre, maquettes/planche-ressenti-condense.html, variante D) : la même piste et ses mots, une bulle plus petite,
   sans ligne de repères ; la plage et le dehors se disent ailleurs. Le Ressenti de la carte complète de Confort. */
.nw-scale.compact { height:46px; margin:0 2px; }
.nw-scale.compact .nw-scale-lane { top:26px; height:16px; }
.nw-scale.compact .nw-scale-pin { top:0; padding:0 7px; font-size:var(--nw-fs-label); line-height:16px; transform:translateX(var(--tx)); box-shadow:0 0 0 1px var(--nw-line); }
.nw-scale.compact .nw-scale-stem { top:16px; height:10px; }
.nw-scale.compact .nw-dot { top:30px; }

/* ---------- Flèches et chevrons (3 novembre, maquettes/planche-fleches.html) : un seul dessin au trait, posé par la charte. ----------
   La tendance (.nw-trend) ne s'affiche que si la mesure monte ou baisse vraiment ; « stable » garde sa place sans rien montrer.
   Sa couleur : vert, elle revient vers votre plage ; orange, elle s'en éloigne ; gris sinon. Elle glisse d'un cran en apparaissant, jamais en boucle.
   Le vent prend la même flèche, tournée vers où il va (--r). Le chevron (.nw-chev) ouvre et replie ; il tourne d'un quart en s'ouvrant. */
.nw-trend, .nw-chev { display:inline-block; flex:none; background:currentColor; vertical-align:-1px; transform:rotate(var(--r, 0deg));
  -webkit-mask:var(--nw-glyph) center / contain no-repeat; mask:var(--nw-glyph) center / contain no-repeat; }
.nw-trend { width:12px; height:12px; color:var(--nw-fg2);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 10.5V1.8M2.4 5.2 6 1.6l3.6 3.6'/%3E%3C/svg%3E");
  animation:nw-nudge .5s var(--nw-ease) both; }
.nw-trend[data-way="down"] { --r:180deg; }
.nw-trend[data-way="stable"] { visibility:hidden; animation:none; }
/* Après une grande valeur, « stable » ne laisse pas même de place ; dans une liste, il la garde pour l'alignement. */
.nw-value .nw-trend[data-way="stable"] { display:none; }
.nw-trend[data-tone="better"] { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.nw-trend[data-tone="worse"] { color:color-mix(in oklab, var(--nw-act) 80%, var(--nw-fg)); }
@keyframes nw-nudge { from { opacity:0; translate:0 3px; } }
.nw-trend[data-way="down"] { animation-name:nw-nudge-down; } @keyframes nw-nudge-down { from { opacity:0; translate:0 -3px; } }
.nw-chev { width:14px; height:14px; color:var(--nw-fg2); transition:transform .22s var(--nw-ease);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 6l6 6-6 6'/%3E%3C/svg%3E"); }
.nw-chev.open, [aria-expanded="true"] > .nw-chev, details[open] > summary .nw-chev { --r:90deg; }
/* Le vent : la même flèche, tournée vers où il va, à sa couleur, sans entrée animée. */
.nw-trend.wind { width:10px; height:10px; color:color-mix(in oklab, var(--nw-wind) 70%, var(--nw-fg)); animation:none; }
/* Une flèche suivie de mots ou d'un chiffre gris (« +4,4 °C/h », « s'approchent ») : sur une ligne, un petit écart. */
.nw-say:has(> .nw-trend) { display:inline-flex; align-items:center; gap:5px; }
/* Dans le bouton rond d'une section, le chevron pointe vers le bas ; c'est le bouton qui tourne en s'ouvrant. */
.nw-chevron .nw-chev { --r:90deg; }
@media (prefers-reduced-motion:reduce) { .nw-trend { animation:none; } .nw-chev { transition:none; } }


/* ---------- Le Ressenti (3 novembre, maquettes/maquette-ressenti-piece.html) : celui de Weather dehors, celui d'une pièce de Confort. ----------
   La valeur et son mot, l'échelle, puis ce qui joue en cases délimitées : leur titre, leur effet en un mot teinté, la valeur, une note.
   Quatre cases par ligne dans une carte large, ou --nw-ff-cols. */
.nw-feel-row { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 12px; }
.nw-feel-word { font-size:var(--nw-fs-text); font-weight:650; }
.nw-feel-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-ends { display:flex; justify-content:space-between; margin:2px 6px 0; font-size:var(--nw-fs-label); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.nw-feel-factors { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
@container (min-width:600px) { .nw-feel-factors { grid-template-columns:repeat(var(--nw-ff-cols, 4), minmax(0,1fr)); } }
.nw-feel-factors > * { container-type:inline-size; display:grid; gap:2px; align-content:start; padding:10px 12px; border-radius:12px; min-width:0;
  background:var(--nw-bg); border:1px solid color-mix(in srgb, var(--nw-fg) 14%, transparent); }
.nw-ff-head { display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); min-width:0; }
.nw-ff-t { display:flex; align-items:center; gap:6px; min-width:0; line-height:1.3; }
.nw-ff-t ha-icon, .nw-ff-t svg { flex:none; } .nw-ff-head ha-icon { --mdc-icon-size:15px; } .nw-ff-t svg { width:15px; height:15px; }
/* Une case étroite : l'effet sous le titre, dans toutes les cases pareil. */
@container (max-width:150px) { .nw-ff-head { flex-direction:column; align-items:flex-start; gap:4px; } }
.nw-ff-eff { flex:none; padding:0 6px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-label); font-weight:700; white-space:nowrap;
  background:color-mix(in oklab, var(--c) 28%, transparent); color:color-mix(in oklab, var(--c) 40%, var(--nw-fg)); }
.nw-feel-factors b { font-size:var(--nw-fs-title); font-weight:500; letter-spacing:-.02em; font-variant-numeric:tabular-nums; }
.nw-feel-factors small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-why { padding:10px 12px; border-radius:12px; background:var(--nw-bg); border:1px solid var(--nw-line); font-size:var(--nw-fs-text); }
.nw-feel-why p { margin:4px 0; } .nw-feel-why .ex { color:var(--nw-fg2); }
`;
