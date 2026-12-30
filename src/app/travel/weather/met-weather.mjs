// MET Norway Locationforecast for specific elevations above sea level.
// Model results are forecasts, not observations from on-site weather stations.
const indiaDay = (epoch) => new Date(epoch + 19_800_000).toISOString().slice(0, 10);
const HOUR = 3_600_000;
const ROUND = (value) => Math.round(value * 10) / 10;
const WEATHER_LABELS = {
  clearsky: "Clear sky", fair: "Mostly clear", partlycloudy: "Partly cloudy", cloudy: "Cloudy",
  fog: "Fog", lightrain: "Light rain", rain: "Rain", heavyrain: "Heavy rain",
  lightsnow: "Light snow", snow: "Snow", heavysnow: "Heavy snow",
  lightsleet: "Light sleet", sleet: "Sleet", heavysleet: "Heavy sleet",
};
function summary(data) {
  const symbol = data?.next_1_hours?.summary?.symbol_code ??
    data?.next_6_hours?.summary?.symbol_code ?? data?.next_12_hours?.summary?.symbol_code;
  if (typeof symbol !== "string") return "Conditions not available";
  const code = symbol.replace(/_(day|night|polartwilight)$/, "");
  if (WEATHER_LABELS[code]) return WEATHER_LABELS[code];
  const base = code.replace(/andthunder$/, "").replace(/showers$/, "");
  const label = WEATHER_LABELS[base];
  if (!label) return "Conditions not available";
  return label + (code.includes("showers") ? " showers" : "") +
    (code.includes("andthunder") ? " and thunder" : "");
}

export function parseMetWeather(payload, location, now = Date.now()) {
  const coords = payload?.geometry?.coordinates;
  const meta = payload?.properties?.meta;
  const series = payload?.properties?.timeseries;
  const updatedAt = Date.parse(meta?.updated_at);
  if (!Array.isArray(coords) || !coords.every(Number.isFinite) ||
      Math.abs(coords[0] - location.longitude) > 0.001 ||
      Math.abs(coords[1] - location.latitude) > 0.001 ||
      Math.abs(coords[2] - location.elevation) > 1 || !Number.isFinite(coords[2]) ||
      !Number.isFinite(updatedAt) || updatedAt > now + HOUR || now - updatedAt > 24 * HOUR ||
      meta?.units?.air_temperature !== "celsius" || !Array.isArray(series)) return null;

  const points = series.map(({ time, data } = {}) => ({
    time: Date.parse(time),
    temp: data?.instant?.details?.air_temperature,
    wind: data?.instant?.details?.wind_speed,
    summary: summary(data),
  })).filter(({ time, temp }) => Number.isFinite(time) && Number.isFinite(temp))
    .sort((a, b) => a.time - b.time);
  const current = points.reduce((best, point) => {
    return !best || Math.abs(point.time - now) < Math.abs(best.time - now) ? point : best;
  }, null);
  if (!current || Math.abs(current.time - now) > HOUR) return null;
  const forecastDays = Array.from({ length: 3 }, (_, index) => {
    const date = indiaDay(now + index * 24 * HOUR);
    const day = points.filter(point => indiaDay(point.time) === date &&
      (index !== 0 || point.time >= now - HOUR));
    if (day.length < (index === 0 ? 1 : 4)) return null;
    const midpoint = Date.parse(date + "T12:00:00+05:30");
    const representative = day.reduce((best, point) =>
      Math.abs(point.time - midpoint) < Math.abs(best.time - midpoint) ? point : best, day[0]);
    return {
      date, summary: representative.summary, high: ROUND(Math.max(...day.map(p => p.temp))),
      low: ROUND(Math.min(...day.map(p => p.temp))), remaining: index === 0,
    };
  });
  if (forecastDays.some(day => !day)) return null;

  // The global model extends up to ten days, using six-hourly samples
  // later in the forecast. Do not manufacture days outside its coverage
  // or present sparse/partial dates as full-day temperature ranges.
  const extendedDays = Array.from({ length: 7 }, (_, i) => {
    const date = indiaDay(now + (i + 3) * 24 * HOUR);
    const day = points.filter(point => indiaDay(point.time) === date);
    const times = [...new Set(day.map(point => point.time))];
    const midnight = Date.parse(date + "T00:00:00+05:30");
    if (times.length < 4 || times[0] - midnight > 6 * HOUR ||
      times.at(-1) - midnight < 18 * HOUR ||
      times.some((time, index) => index > 0 && time - times[index - 1] > 6 * HOUR)) return null;
    return {
      date,
      high: ROUND(Math.max(...day.map(point => point.temp))),
      low: ROUND(Math.min(...day.map(point => point.temp))),
    };
  }).filter(Boolean);
  return {
    provider: "met", elevation: location.elevation,
    temperature: ROUND(current.temp),
    windKph: Number.isFinite(current.wind) && current.wind >= 0 ? ROUND(current.wind * 3.6) : null,
    // The API's apparent temperature may not be adjusted for the requested elevation.
    // Do not display a misleading feels-like value for the mountain forecast.
    feelsLike: null,
    summary: current.summary,
    validAt: new Date(current.time).toISOString(),
    updatedAt: new Date(updatedAt).toISOString(),
    forecastDays,
    extendedDays,
  };
}

export async function fetchMetWeather(location, fetcher = fetch, now = Date.now()) {
  const url = new URL("https://api.met.no/weatherapi/locationforecast/2.0/complete");
  // Truncate (not round) to at most four decimals, per the API terms.
  const coordinate = (value) => String(Math.trunc(value * 10000) / 10000);
  url.search = new URLSearchParams({
    lat: coordinate(location.latitude), lon: coordinate(location.longitude), altitude: String(location.elevation),
  });
  try {
    const response = await fetcher(url, {
      headers: {
        "User-Agent": "VaishnoDeviKatra/1.0 (https://vaishnodevikatra.in/contact)",
        Accept: "application/json",
      },
      // Global forecasts require at least 3 hours' caching; 3h 15m exceeds
      // both that minimum and the normal response expiry (about 30min).
      next: { revalidate: 11700 },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status !== 200) return null;
    return parseMetWeather(await response.json(), location, now);
  } catch {
    return null;
  }
}
