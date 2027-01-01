import { afterEach, describe, expect, it } from 'vitest';
import { homeClock, homeMidnight, setHomeZone } from '../src/home-time';
import { astro, hourOf } from '../src/astro';

afterEach(() => setHomeZone(undefined));

describe('The time of the home (issue #83)', () => {
  it('writes an hour on the home’s clock, whatever the screen’s', () => {
    const at = new Date('2027-01-01T12:00:00Z');
    setHomeZone('Europe/Paris');
    expect(homeClock(at)).toEqual({ h: 13, m: 0 });
    setHomeZone('America/Martinique');
    expect(homeClock(at)).toEqual({ h: 8, m: 0 });
    setHomeZone('Asia/Kolkata');
    expect(homeClock(at)).toEqual({ h: 17, m: 30 });
  });

  it('finds the home’s midnight, also on the night the hour changes', () => {
    setHomeZone('Europe/Paris');
    expect(homeMidnight(new Date('2027-01-01T23:30:00Z')).toISOString()).toBe('2027-01-01T23:00:00.000Z');
    expect(homeMidnight(new Date('2027-03-28T10:00:00Z')).toISOString()).toBe('2027-03-27T23:00:00.000Z');
    expect(homeMidnight(new Date('2027-10-31T10:00:00Z')).toISOString()).toBe('2027-10-30T22:00:00.000Z');
  });

  it('puts the sunrise of Paris in the morning of Paris, seen from a screen four hours away', () => {
    setHomeZone('Europe/Paris');
    const sky = astro(new Date('2027-01-01T15:00:00Z'), 48.85, 2.35);
    expect(hourOf(sky.sun.sunrise)).toBeGreaterThan(8.5);
    expect(hourOf(sky.sun.sunrise)).toBeLessThan(9);
    expect(hourOf(sky.sun.sunset)).toBeGreaterThan(17);
  });

  it('keeps the screen’s clock without a time zone, or with one it does not know', () => {
    const at = new Date('2027-01-01T12:00:00Z');
    setHomeZone('Nowhere/Nothing');
    expect(homeClock(at)).toEqual({ h: at.getHours(), m: at.getMinutes() });
  });
});

describe('The length of the day (issue #85)', () => {
  it('never writes 60 minutes', async () => {
    const { setLanguage } = await import('../src/i18n');
    const { length } = await import('../src/views/sun');
    setLanguage('fr');
    expect(length(539.6)).toBe('9 h 00');
    expect(length(539.4)).toBe('8 h 59');
    expect(length(583)).toBe('9 h 43');
  });
});
