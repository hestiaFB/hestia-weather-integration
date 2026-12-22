// The banner of the full card, over the animated sky: the official vigilance, the day's bulletin, the weather now,
// then the timeline of the coming hours with the brief's points.
import { css, html, nothing, type TemplateResult } from 'lit';
import { fr, t } from '../i18n';
import type { WeatherView } from '../view';
import { alertPill, info, label, nf, tint, unbroken } from '../ui/parts';
import { nowBlock } from './tile';
import '../ui/clock';

const GROUPS = [
  { key: 'official', title: fr('Vigilance officielle') },
  { key: 'now', title: fr('Maintenant') },
  { key: 'future', title: fr('À venir') },
  { key: 'environment', title: fr('Air et pollens') },
] as const;

/** The « i » of the banner: what the brief is, then every point it weighed, by group, with a link to its source. */
function briefInfo(v: WeatherView, uid: string): TemplateResult {
  const brief = v.brief;
  const groups = brief ? GROUPS.map(g => ({ ...g, signals: brief.signals.filter(s => s.group === g.key && (s.severity > 0 || v.points.some(p => p.text === s.text))) }))
    .filter(g => g.signals.length) : [];
  return info(`${uid}-brief`, {
    title: t('Synthèse'),
    text: html`${t('La météo du jour en une phrase, avec ce qui compte maintenant et ce qui arrive.')}
      ${groups.map(g => html`<div class="brief-group">${label(t(g.title))}<ul>${g.signals.map(s => html`<li data-entity=${s.entity ?? nothing}>
        <ha-icon icon=${s.icon}></ha-icon><span>${s.text}</span></li>`)}</ul></div>`)}
      ${brief?.caveats.length ? html`<div class="brief-group">${label(t('À vérifier'))}<ul>${brief.caveats.map(c => html`<li><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${c}</span></li>`)}</ul></div>` : nothing}`,
    example: t('« Pluie ce soir, puis éclaircies demain matin. »'),
  });
}

import type { BannerBlock } from '../types';

/** The banner: the place, the vigilance and the weather now, then its blocks drawn by `draw`, in their order.
 *  `clock` puts the time under the title (left) or above the weather now (right). */
export function renderHero(v: WeatherView, sky: TemplateResult, uid: string, blocks: BannerBlock[], draw: (b: BannerBlock) => unknown,
  clock: 'none' | 'left' | 'right' = 'none', frame: 'opaque' | 'clear' | 'none' = 'opaque'): TemplateResult {
  // The charter's arrow and the change in plain grey (3 November): only when the temperature really moves, half a degree an hour or more.
  const trend = v.now.trend === undefined || Math.abs(v.now.trend) < .5 ? nothing : html`<span class="now-trend nw-say"
    title=${v.now.trend > 0 ? t('La température monte') : t('La température baisse')}><i class="nw-trend" data-way=${v.now.trend > 0 ? 'up' : 'down'}></i>${v.now.trend > 0 ? '+' : '−'}${nf(Math.abs(v.now.trend))} °C/h</span>`;
  const season = v.season.news ? html`<span class="nw-chip" style=${tint('calm')} title=${v.season.tip}><ha-icon icon=${v.season.info.icon}></ha-icon>${v.season.news}</span>` : nothing;
  const official = v.alerts.filter(a => a.official);
  // The bulletin sits next to the weather now when it comes first; the other blocks follow under them, in their order.
  // On a phone, the weather's words leave the frame for the line under « Bulletin du jour »: the frame keeps the figures only,
  // narrow enough for the sky to show (3 November, « Nuageux, sans pluie mesurée » crushed the title).
  const below = blocks[0] === 'bulletin' && !!v.bulletin;
  const cond = below ? html`<p class="hero-cond" data-entity=${v.now.conditionEntity ?? nothing} title=${v.now.source}><ha-icon icon=${v.now.icon}></ha-icon>${v.now.label}</p>` : nothing;
  const bulletin = bulletinBlock(v, cond);
  const rest = blocks[0] === 'bulletin' ? blocks.slice(1) : blocks;
  return html`<section class=${`nw-hero${below ? ' cond-below' : ''}`} aria-label=${t('Synthèse')}>
    <div class="sky" aria-hidden="true">${sky}</div><div class="veil" aria-hidden="true"></div>
    <header class="fm-head"><h2 class="nw-title">${t('Synthèse')}</h2>${briefInfo(v, uid)}<span>${[v.location, v.dateLabel].filter(Boolean).join(' · ')}</span>${season}</header>
    <div class="hero-main">
      ${clock === 'left' ? html`<hestia-clock class="hero-clock"></hestia-clock>` : nothing}
      ${official.length ? html`<div class="nw-alerts">${official.map(a => alertPill(a))}</div>` : nothing}
      ${blocks[0] === 'bulletin' ? bulletin : nothing}
    </div>
    ${nowBlock(v, true, trend, clock === 'right' ? html`<hestia-clock class="now-clock"></hestia-clock>` : nothing, frame)}
    ${rest.length ? html`<div class="hero-blocks">${rest.map(draw)}</div>` : nothing}
  </section>`;
}

/** « Bulletin du jour » and its text; `lead` goes between them (the weather's words, on a phone). */
export const bulletinBlock = (v: WeatherView, lead: unknown = nothing) => v.bulletin ? html`${label(t('Bulletin du jour'))}${lead}<p class="nw-bulletin">${unbroken(v.bulletin.summary)}</p>` : nothing;

export const heroStyles = css`
  .nw-hero { position:relative; isolation:isolate; overflow:hidden; padding:20px 24px 24px; display:grid; grid-template-columns:minmax(0,1fr) auto;
    grid-template-areas:"head now" "main now" "blocks blocks"; column-gap:24px; row-gap:12px; color:var(--nw-fg); }
  /* The scene fills the top of the banner (title, bulletin, « En ce moment ») and its ground lands just above the blocks,
     which sit on the card's background. Only a side veil keeps the text readable. The wider the card, the higher the sky. */
  .nw-hero { grid-template-rows:auto minmax(clamp(196px, 25cqi - 100px, 290px), auto) auto; --nw-house-x:70%; --nw-orb-from:47%; --nw-orb-to:82%; }
  .nw-hero > :is(.sky, .veil) { position:absolute; grid-row:1 / 3; grid-column:1 / -1; top:-20px; left:-24px; right:-24px; bottom:-12px; pointer-events:none; }
  .nw-hero > .sky { z-index:-2; }
  .nw-hero > .veil { z-index:-1; }
  .nw-hero > .veil { background:linear-gradient(90deg, var(--nw-bg) 0%, color-mix(in srgb, var(--nw-bg) 88%, transparent) min(24%, 412px),
    color-mix(in srgb, var(--nw-bg) 30%, transparent) min(44%, 756px), transparent min(56%, 962px)); }
  /* On a dark theme, the card's grey over a bright sky looked like fog, and on a light one dark letters were lost on a night or a storm: a clear night-blue shade instead, spread over the whole width with no edge,
     and the text in white with a soft shadow. Pastel skies are bright: the shadow of the letters does part of the work. */
  .nw-hero:has(> .sky > [deep]) > .veil { background:radial-gradient(ellipse 100% 175% at 0 25%,
      rgb(12 17 32 / 0.700) 0%, rgb(12 17 32 / 0.695) 6.25%, rgb(12 17 32 / 0.680) 12.5%, rgb(12 17 32 / 0.656) 18.75%,
      rgb(12 17 32 / 0.623) 25%, rgb(12 17 32 / 0.581) 31.25%, rgb(12 17 32 / 0.533) 37.5%, rgb(12 17 32 / 0.478) 43.75%,
      rgb(12 17 32 / 0.419) 50%, rgb(12 17 32 / 0.357) 56.25%, rgb(12 17 32 / 0.293) 62.5%, rgb(12 17 32 / 0.230) 68.75%,
      rgb(12 17 32 / 0.169) 75%, rgb(12 17 32 / 0.112) 81.25%, rgb(12 17 32 / 0.062) 87.5%, rgb(12 17 32 / 0.023) 93.75%,
      rgb(12 17 32 / 0.000) 100%) 0 0 / min(100%, 1150px) 100% no-repeat; }
  .nw-hero:has(> .sky > [deep]) > .fm-head > :is(.nw-title, span:not(.nw-chip)) { color:#fff; text-shadow:0 1px 2px rgb(8 12 24 / .5), 0 0 6px rgb(8 12 24 / .6), 0 0 16px rgb(8 12 24 / .6); }
  .nw-hero:has(> .sky > [deep]) > .fm-head > span:not(.nw-chip) { color:#dcdee4; }
  .nw-hero:has(> .sky > [deep]) > .fm-head > .nw-info { color:#fff; background:rgb(255 255 255 / .2); }
  @container (min-width:650.02px) {
    .nw-hero:has(> .sky > [deep]) > .hero-main > :is(.nw-label, .nw-bulletin, .hero-clock) { color:#fff; text-shadow:0 1px 2px rgb(8 12 24 / .5), 0 0 6px rgb(8 12 24 / .6), 0 0 16px rgb(8 12 24 / .6); }
    .nw-hero:has(> .sky > [deep]) > .hero-main > .nw-label { color:#dcdee4; }
  }
  /* The sky alone has no ground to rest on: its foot melts into the card. */
  .nw-hero:has(> .sky > [sky-only]) > .veil::after { content:''; position:absolute; inset:auto 0 0; height:36%; background:linear-gradient(0deg, var(--nw-bg),
    color-mix(in srgb, var(--nw-bg) 78%, transparent) 16%, color-mix(in srgb, var(--nw-bg) 44%, transparent) 38%, color-mix(in srgb, var(--nw-bg) 14%, transparent) 66%, transparent); }
  .nw-hero hestia-frise { --nw-glass-clear:var(--nw-surface); --nw-frost:none; --nw-frame-line:transparent; }
  .nw-hero > .fm-head { grid-area:head; cursor:default; flex-wrap:wrap; }
  .hero-main { grid-area:main; display:flex; flex-direction:column; align-items:flex-start; gap:10px; min-width:0; }
  .hero-cond { display:none; margin:-4px 0 0; align-items:center; gap:6px; font-size:var(--nw-fs-text); font-weight:650; }
  .hero-cond ha-icon { --mdc-icon-size:17px; }
  .nw-alerts { display:flex; flex-wrap:wrap; gap:8px; max-width:100%; }
  .now-trend { display:inline-flex; align-items:center; gap:5px; font-variant-numeric:tabular-nums; }
  /* « Sans cadre »: no frame behind the figures, only a fine, tight shadow around the letters and icons, almost an outline,
     in the theme's background (dark behind light text, light behind dark text; dark on a storm sky's white text). */
  .nw-hero > .nw-now:not(.nw-glass) { --halo:color-mix(in srgb, var(--nw-bg) 85%, transparent);
    text-shadow:0 0 1px var(--halo), 0 0 2px var(--halo), 0 1px 3px var(--halo); }
  .nw-hero:has(> .sky > [deep]) > .nw-now:not(.nw-glass) { --halo:rgb(8 12 24 / .75); --nw-fg:#fff; --nw-fg2:#e6e8ee; color:#fff; text-shadow:0 0 1px var(--halo), 0 1px 3px var(--halo), 0 0 12px var(--halo); }
  .nw-hero:has(> .sky > [deep]) > .nw-now.nw-glass:not(.nw-glass-solid) { --nw-fg2:var(--nw-fg); }
  .nw-hero > .nw-now:not(.nw-glass) :is(ha-icon, .nw-trend) { filter:drop-shadow(0 0 1px var(--halo)) drop-shadow(0 1px 2px var(--halo)); }
  .nw-hero .nw-bulletin { animation:nw-rise .7s var(--nw-ease) both; }
  @keyframes nw-rise { from { opacity:0; filter:blur(3px); } }
  .nw-hero > .nw-now { grid-area:now; align-self:start; gap:4px; }
  /* The glass frame hangs from the top of the card (3 November): it rises without lifting the bulletin, the sky shows more under it.
     The °C keeps only its own width beside the figures, so they sit in the middle of the frame. */
  .nw-hero > .nw-now.nw-glass { translate:0 -20px; padding:10px 12px 8px; border-top:0; border-top-left-radius:0; border-top-right-radius:0; }
  .nw-hero > .nw-now.nw-glass .nw-reading { padding-right:20px; }
  .nw-hero > .nw-now .temp small { font-size:var(--nw-fs-title); }
  .hero-clock { font-size:var(--nw-fs-temp); font-weight:300; letter-spacing:-1px; }
  .now-clock { font-size:var(--nw-fs-title); font-weight:650; color:var(--nw-fg2); margin-bottom:4px; }
  .hero-blocks { grid-area:blocks; display:flex; flex-direction:column; gap:14px; margin-top:20px; min-width:0; }
  .hero-blocks > .nw-events, .hero-blocks > .hero-bulletin, .hero-blocks > .block { display:flex; flex-direction:column; gap:6px; }
  .brief-group { margin-top:10px; }
  .brief-group ul { list-style:none; margin:4px 0 0; padding:0; display:grid; gap:4px; }
  .brief-group li { display:flex; align-items:flex-start; gap:7px; font-size:var(--nw-fs-small); }
  .brief-group li ha-icon { --mdc-icon-size:15px; color:var(--nw-fg2); margin-top:1px; }
  @media (prefers-reduced-motion:reduce) { .nw-hero .nw-bulletin { animation:none; } }
  @container (max-width:650px) {
    /* On a phone: the scene behind the title and « En ce moment » only; the bulletin and the blocks under it, on the card. */
    .nw-hero { grid-template-rows:minmax(200px, auto) auto auto; --nw-house-x:40%; --nw-orb-from:8%; --nw-orb-to:70%; }
    .nw-hero > :is(.sky, .veil) { grid-row:1 / 2; left:-14px; right:-14px; top:-16px; bottom:-8px; }
    .nw-hero:has(> .sky > [deep]) > .veil { background:linear-gradient(180deg, rgb(12 17 32 / .66), rgb(12 17 32 / .6) 46px, rgb(12 17 32 / .2) 74px, transparent 100px); }
    .nw-hero > .veil { background:radial-gradient(ellipse 84% 70% at 0 0, color-mix(in srgb, var(--nw-bg) 90%, transparent), color-mix(in srgb, var(--nw-bg) 72%, transparent) 34%, transparent 78%); }
    .nw-hero:has(> .sky > :not([deep])) > .fm-head > span:not(.nw-chip) { color:var(--nw-fg); text-shadow:0 0 3px var(--nw-bg), 0 0 8px var(--nw-bg); }
    /* On a phone, as the folded tile (3 November): the title on the left, « En ce moment » in a small glass frame on the right. */
    .nw-hero { grid-template-areas:"head now" "main main" "blocks blocks"; column-gap:12px; padding:16px 14px 18px; }
    .nw-hero > .fm-head { align-self:start; row-gap:2px; }
    .nw-hero > .fm-head > span:not(.nw-chevron):not(.nw-chip):not(.nw-sum) { flex:1 0 100%; }
    .nw-hero > .nw-now > .nw-label { display:none; }
    .nw-hero.cond-below .hero-cond { display:flex; }
    .nw-hero.cond-below > .nw-now .cond { display:none; }
    /* A long condition (« Nuageux, sans pluie mesurée ») wraps in the frame rather than crush the title: the frame keeps under half the card. */
    .nw-hero > .nw-now { max-width:min(46cqi, 180px); }
    .nw-hero > .nw-now.nw-glass { translate:0 -16px; }
    .nw-hero > .nw-now .cond { display:block; text-align:right; text-wrap:balance; }
    .nw-hero > .nw-now .cond ha-icon { display:inline-flex; vertical-align:-3px; margin-right:6px; }
    .nw-hero > .nw-now .nw-temp { font-size:var(--nw-fs-value); }
  }
`;
