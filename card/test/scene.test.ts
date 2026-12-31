import { describe, expect, it } from 'vitest';
import { span, tame } from '../src/ui/scene/draw';
import { palette, read, type SceneProps } from '../src/ui/scene/light';
import { closing, inks } from '../src/ui/scene/clouds';
import { cloudInk, clouding, moving, picture, twinkling } from '../src/ui/scene/sky';

// The paper's grain is a canvas image: the browser draws it, not this test.
const context = { createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {}, fillRect() {} };
(globalThis as { document?: unknown }).document = { createElement: () => ({ getContext: () => context, toDataURL: () => 'data:,' }) };

const base: SceneProps = { condition: 'sunny', detail: '', season: 'summer', place: 'countryside', lights: 'auto', wind: 5, gust: 10, hour: 13, sunrise: 6, sunset: 21,
  moonPhase: .4, moonrise: 17, moonset: 4, smoke: true, snowCover: false, skyOnly: false };
const draw = (p: Partial<SceneProps>, low = false) => {
  const s = { ...base, ...p }, o = read(s), q = palette(o), { sky, land } = picture(s, o, q, 'u', [180, 606, 46]);
  return { o, sky, land, clouds: clouding(o, 'u', low, 4, s.skyOnly), moving: moving(s, o, q, 'u', low), all: [sky, land, clouding(o, 'u', low, 4, s.skyOnly), moving(s, o, q, 'u', low), twinkling(o), ...Object.values(inks(o, q, cloudInk(o)))].join('') };
};
const count = (text: string, part: string) => text.split(part).length - 1;
const CONDITIONS = ['sunny', 'clear-night', 'partlycloudy', 'cloudy', 'fog', 'rainy', 'pouring', 'lightning', 'lightning-rainy', 'snowy', 'snowy-rainy', 'hail', 'windy', 'windy-variant', 'exceptional', 'unknown'];
const DETAILS = ['', 'veil', 'few', 'overcast', 'mist', 'patches', 'dense', 'freezing-fog', 'drizzle', 'showers', 'showers-light', 'snow-showers', 'sleet-showers', 'freezing-rain', 'flurries', 'heavy-snow', 'storm-hail', 'distant'];
const PLACES = ['countryside', 'village', 'city', 'apartment', 'mountain', 'seaside'];

describe('The sky and its places', () => {
  it('draws every weather in every place, at any hour and season, without a hole in the numbers', () => {
    for (const place of PLACES) for (const condition of CONDITIONS) for (const [hour, season] of [[3, 'winter'], [6.2, 'spring'], [13, 'summer'], [20.8, 'autumn'], [13, '']] as Array<[number, string]>)
      expect(draw({ place, condition, hour, season, wind: hour * 3, gust: hour * 5 }).all, `${place} ${condition} ${hour}`).not.toMatch(/NaN|undefined|Infinity|\[object/);
    for (const detail of DETAILS) for (const condition of ['partlycloudy', 'fog', 'rainy', 'snowy', 'lightning-rainy']) for (const skyOnly of [false, true])
      expect(draw({ detail, condition, skyOnly }).all, `${condition} ${detail}`).not.toMatch(/NaN|undefined|Infinity|\[object/);
  });
  it('widens the land on a wide card, with whole numbers and one id each', () => {
    try {
      for (const [left, right] of [[20, 0], [360, 100], [1000, 420]]) for (const place of PLACES) for (const condition of ['sunny', 'pouring', 'snowy', 'fog', 'windy', 'lightning']) for (const [hour, season] of [[3, 'winter'], [13, 'autumn']] as Array<[number, string]>) {
        span(left, right);
        const { sky, land, all } = draw({ place, condition, hour, season, wind: 60, gust: 80 }), name = `${place} ${condition} ${hour} ${left}`;
        expect(all, name).not.toMatch(/NaN|undefined|Infinity|\[object/);
        for (const layer of [sky, land].filter(Boolean)) expect(layer, name).toContain(`viewBox="${-left} 0 ${768 + left + right} 240"`);
        const ids = [...all.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
        expect(new Set(ids).size, name).toBe(ids.length);
      }
    } finally { span(); }
  });
  it('gives an id once in a drawing', () => {
    for (const place of PLACES) for (const condition of ['sunny', 'lightning-rainy', 'windy']) {
      const ids = [...draw({ place, condition, wind: 60, gust: 80 }).all.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
      expect(new Set(ids).size, `${place} ${condition}`).toBe(ids.length);
    }
  });
  it('keeps the land in front of the clouds, and draws none in the sky alone', () => {
    expect(draw({ condition: 'cloudy' }).land).not.toBe('');
    expect(draw({ condition: 'cloudy', skyOnly: true }).land).toBe('');
  });
  it('closes the sky under rain, snow and storms, nearly so under showers, and leaves it open in sunny spells', () => {
    const sky = (condition: string, detail = '') => closing(read({ ...base, condition, detail }));
    for (const [c, d] of [['cloudy', 'overcast'], ['rainy'], ['pouring'], ['lightning-rainy'], ['snowy'], ['hail']]) expect(sky(c, d), `${c} ${d}`).toBe(1);
    for (const [c, d] of [['cloudy'], ['rainy', 'showers'], ['snowy', 'snow-showers'], ['windy-variant']]) { expect(sky(c, d), `${c} ${d}`).toBeGreaterThan(.5); expect(sky(c, d), `${c} ${d}`).toBeLessThan(1); }
    for (const [c, d] of [['partlycloudy'], ['partlycloudy', 'few'], ['sunny'], ['fog']]) expect(sky(c, d), `${c} ${d}`).toBe(0);
    expect(count(draw({ condition: 'partlycloudy' }).clouds, 'class="lone"')).toBe(4);
    expect(draw({ condition: 'sunny' }).clouds).toBe('');
  });
  it('draws no two clouds alike, and moves only the row in front', () => {
    const { clouds } = draw({ condition: 'rainy' }), shapes = [...clouds.matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
    expect(shapes.length).toBeGreaterThan(30);
    expect(new Set(shapes).size).toBe(shapes.length);
    expect(count(clouds, 'class="band"')).toBe(3);
    expect(count(clouds, 'class="row"')).toBe(1);
    expect(count(draw({ condition: 'rainy' }, true).clouds, 'class="band"')).toBe(2);
  });
  it('shows the sun by day and the moon by night, whatever the times of the moon', () => {
    expect(read(base)).toMatchObject({ up: true, showSun: true });
    expect(read({ ...base, hour: 23 })).toMatchObject({ up: false, showSun: false, showMoon: true });
    expect(read({ ...base, hour: 23, moonrise: -1, moonset: -1 }).showMoon).toBe(true);
    expect(read({ ...base, hour: 23, condition: 'cloudy' }).showMoon).toBe(false);
  });
  it('lights the home alone when only its own lights are on, and leaves the neighbours to the hour', () => {
    const HOME = '#ffdf8c', NEIGHBOURS = /#ffd98a|#ffdc8a/;
    for (const place of PLACES) for (const season of ['winter', 'summer']) {
      const drawn = (lights: string, hour: number) => { const { sky, land } = draw({ place, season, lights, hour, sunrise: 7, sunset: 19 }); return sky + land; };
      expect(drawn('on', 13), place).toContain(HOME);
      expect(drawn('on', 13), place).not.toMatch(NEIGHBOURS);
      expect(drawn('auto', 13), place).not.toContain(HOME);
    }
    for (const hour of [3, 13, 18.8, 21, 23]) {
      const [on, off, auto] = ['on', 'off', 'auto'].map(lights => read({ ...base, hour, lights, sunrise: 7, sunset: 19 }));
      for (const o of [on, off]) expect([o.town, o.shops, o.street], `${hour}`).toEqual([auto.town, auto.shops, auto.street]);
      expect([on.lit, off.lit, off.lamp]).toEqual([true, false, false]);
    }
    expect(read({ ...base, hour: 21, sunset: 19, lights: 'off' })).toMatchObject({ town: true, street: true, lit: false });
  });
  it('makes every colour of a drawing quieter for the muted colours, and nothing else', () => {
    expect(tame('<g fill="#ff0000" stroke="#fff"/><use href="#hs1c0"/>', true)).toBe('<g fill="#9c0d0d" stroke="#cccccc"/><use href="#hs1c0"/>');
    const spread = (text: string) => [...text.matchAll(/#([0-9a-f]{6})\b/g)].reduce((sum, m) => { const c = [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)); return sum + Math.max(...c) - Math.min(...c); }, 0);
    for (const place of PLACES) for (const dark of [true, false]) {
      const { all } = draw({ place, season: 'autumn' }), quiet = tame(all, dark);
      expect(quiet.replace(/#[0-9a-f]{3,6}\b/g, '')).toBe(all.replace(/#[0-9a-f]{3,6}\b/g, ''));
      expect(spread(quiet), place).toBeLessThan(spread(all) * .8);
    }
  });
  it('is lighter in low quality', () => {
    for (const [condition, part] of [['pouring', 'class="d"'], ['snowy', 'class="s"']] as const)
      expect(count(draw({ condition }, true).moving, part)).toBeLessThan(count(draw({ condition }).moving, part) * .6);
    expect(count(draw({ condition: 'lightning' }, true).clouds, 'class="bolt"')).toBe(1);
    expect(count(draw({ condition: 'lightning' }).clouds, 'class="bolt"')).toBe(3);
  });
});
