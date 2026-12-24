// The weather over a boat, from Open-Meteo (https://open-meteo.com). It is asked for a square of about ten kilometres, never for the exact spot.
const kept = new Map(), HEAVY = { 51: .3, 53: .3, 55: .6, 56: .3, 57: 1, 61: .3, 63: .6, 65: 1, 66: .3, 67: 1, 71: .3, 73: .6, 75: 1, 77: .3, 80: .3, 81: .6, 82: 1, 85: .3, 86: 1, 95: .6, 96: .6, 99: 1 };
/** in plain numbers: degrees, wind in metres a second and where it comes from, cloud cover from 0 to 1, what falls and how hard, how far one can see in kilometres (null: far) */
export function tidy(c) {
  const code = c.weather_code, far = Number.isFinite(c.visibility) ? c.visibility / 1000 : null, fog = code === 45 || code === 48, fall = code >= 71 && code <= 77 || code === 85 || code === 86 ? 'neige' : code >= 51 ? 'pluie' : null;
  return { temp: Number.isFinite(c.temperature_2m) ? Math.round(c.temperature_2m) : null, wind: c.wind_speed_10m ?? null, from: c.wind_direction_10m ?? null, clouds: (c.cloud_cover ?? 0) / 100, fall, heavy: fall ? HEAVY[code] ?? .6 : 0, storm: code >= 95, see: fog ? Math.min(far ?? .8, .8) : far !== null && far < 5 ? far : null };
}
export async function sky(lat, lon, base = 'https://api.open-meteo.com/v1/forecast') {
  const a = lat.toFixed(1), o = lon.toFixed(1), k = a + ',' + o, was = kept.get(k); if (was && Date.now() - was.at < 15 * 60e3) return was.w;
  try { const r = await fetch(`${base}?latitude=${a}&longitude=${o}&wind_speed_unit=ms&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,visibility`, { signal: AbortSignal.timeout(5000) }); if (!r.ok) return null; const w = tidy((await r.json()).current); kept.set(k, { at: Date.now(), w }); if (kept.size > 50) kept.delete(kept.keys().next().value); return w; } catch { return null; }
}
