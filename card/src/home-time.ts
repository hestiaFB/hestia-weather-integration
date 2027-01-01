// The time of the home, not of the screen (issue #83): Home Assistant tells its time zone, and the card writes every hour it works
// out itself (the sun, the moon, the banner's clock, the timeline) in it, as the integration does for the forecasts. A screen
// four hours away from home still reads the sunrise of home. Without a time zone (an older Home Assistant), the screen's is kept.
import { dateFormat } from './intl-cache';

let zone: string | undefined;

/** The time zone of Home Assistant (`hass.config.time_zone`), set by the card at each update. */
export function setHomeZone(tz: unknown): void {
  const next = typeof tz === 'string' && tz ? tz : undefined;
  if (next === zone) return;
  try { if (next) new Intl.DateTimeFormat('en-US', { timeZone: next }); zone = next; } catch { zone = undefined; }
}
export const homeZone = () => zone;

/** How far the home's clock is ahead of UTC at `d`, in milliseconds. */
export function homeOffset(d: Date): number {
  if (!zone) return -d.getTimezoneOffset() * 6e4;
  const p: Record<string, number> = {};
  for (const part of dateFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(d))
    if (part.type !== 'literal') p[part.type] = Number(part.value);
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
  return wall - Math.floor(d.valueOf() / 1000) * 1000;
}

/** The hour and minute on the home's clock. */
export function homeClock(d: Date): { h: number; m: number } {
  const w = new Date(d.valueOf() + homeOffset(d));
  return { h: w.getUTCHours(), m: w.getUTCMinutes() };
}

/** The home's midnight starting the day of `d`. */
export function homeMidnight(d: Date): Date {
  const off = homeOffset(d), wall = d.valueOf() + off, start = wall - (((wall % 864e5) + 864e5) % 864e5);
  // Across a change of hour during the night, the offset at midnight is not the one of now.
  return new Date(start - homeOffset(new Date(start - off)));
}

/** Intl options with the home's time zone, for the dates the card writes. */
export const inHome = (options: Intl.DateTimeFormatOptions): Intl.DateTimeFormatOptions => zone ? { ...options, timeZone: zone } : options;
