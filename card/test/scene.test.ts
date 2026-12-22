import { describe, expect, it } from 'vitest';
import { span } from '../src/ui/scene/draw';
import { palette, read, type SceneProps } from '../src/ui/scene/light';
import { cloudInk, clouding, moving, picture, twinkling } from '../src/ui/scene/sky';

// The paper's grain is a canvas image: the browser draws it, not this test.
const context = { createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {}, fillRect() {} };
(globalThis as { document?: unknown }).document = { createElement: () => ({ getContext: () => context, toDataURL: () => 'data:,' }) };

const base: SceneProps = { condition: 'sunny', detail: '', season: 'summer', place: 'countryside', lights: 'auto', wind: 5, gust: 10, hour: 13, sunrise: 6, sunset: 21,
  moonPhase: .4, moonrise: 17, moonset: 4, smoke: true, snowCover: false, skyOnly: false };
const draw = (p: Partial<SceneProps>, low = false) => {
  const s = { ...base, ...p }, o = read(s), q = palette(o), { sky, land } = picture(s, o, q, 'u', [180, 606, 46]);
  return { o, sky, land, clouds: clouding(o, 'u', low), moving: moving(s, o, q, 'u', low), all: [sky, land, clouding(o, 'u', low), moving(s, o, q, 'u', low), twinkling(o), ...cloudInk(o)].join('') };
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
  it('shows the sun by day and the moon by night, whatever the times of the moon', () => {
    expect(read(base)).toMatchObject({ up: true, showSun: true });
    expect(read({ ...base, hour: 23 })).toMatchObject({ up: false, showSun: false, showMoon: true });
    expect(read({ ...base, hour: 23, moonrise: -1, moonset: -1 }).showMoon).toBe(true);
    expect(read({ ...base, hour: 23, condition: 'cloudy' }).showMoon).toBe(false);
  });
  it('is lighter in low quality', () => {
    for (const [condition, part] of [['pouring', 'class="d"'], ['snowy', 'class="s"']] as const)
      expect(count(draw({ condition }, true).moving, part)).toBeLessThan(count(draw({ condition }).moving, part) * .6);
    expect(count(draw({ condition: 'lightning' }, true).clouds, 'class="bolt"')).toBe(1);
    expect(count(draw({ condition: 'lightning' }).clouds, 'class="bolt"')).toBe(3);
  });
});
