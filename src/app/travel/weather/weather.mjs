const locations = [
  // Katra town centre: https://cityapi.org/cities/in/katra
  { name: "Katra", label: "Yatra base town", latitude: 32.99167, longitude: 74.93195, maxDistanceKm: 2 },
  // Vaishno Devi shrine on Trikuta hill: https://mapcarta.com/W166322199
  { name: "Bhawan", label: "Vaishno Devi shrine", latitude: 33.03008, longitude: 74.94809, maxDistanceKm: 4 },
];

function parseWeather(payload, { latitude, longitude, maxDistanceKm }) {
  const { location, current, forecast } = payload ?? {};
  const days = forecast?.forecastday;
  if (!Number.isFinite(location?.lat) || !Number.isFinite(location?.lon) ||
      typeof location.name !== "string" || !location.name.trim()) return null;

  // Approximate straight-line distance over this small area.
  const distanceKm = 111.2 * Math.hypot(
    location.lat - latitude,
    (location.lon - longitude) * Math.cos(latitude * Math.PI / 180),
  );

  if (
    distanceKm > maxDistanceKm ||
    !Number.isFinite(current?.temp_c) ||
    !Number.isFinite(current?.feelslike_c) ||
    typeof current?.condition?.text !== "string" ||
    !current.condition.text.trim() ||
    !Number.isFinite(current?.last_updated_epoch) ||
    current.last_updated_epoch <= 0 ||
    !Number.isFinite(new Date(current.last_updated_epoch * 1000).getTime()) ||
    !Array.isArray(days) ||
    days.length !== 3
  ) return null;

  const forecastDays = days.map(({ date, day } = {}) => ({
    date,
    summary: day?.condition?.text,
    high: day?.maxtemp_c,
    low: day?.mintemp_c,
  }));
  if (!forecastDays.every(({ date, summary, high, low }, index) =>
    typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) &&
    (index === 0 || Date.parse(date) - Date.parse(forecastDays[index - 1].date) === 86_400_000) &&
    typeof summary === "string" &&
    summary.trim() &&
    Number.isFinite(high) &&
    Number.isFinite(low) &&
    high >= low
  )) return null;

  return {
    sourceLocation: location.name.trim(),
    sourceDistanceKm: distanceKm,
    temperature: current.temp_c,
    feelsLike: current.feelslike_c,
    summary: current.condition.text,
    updatedAt: new Date(current.last_updated_epoch * 1000).toISOString(),
    forecastDays,
  };
}

async function fetchWeather(location, key, fetcher) {
  const url = new URL("https://api.weatherapi.com/v1/forecast.json");
  url.search = new URLSearchParams({
    key,
    q: `${location.latitude},${location.longitude}`,
    days: "3",
  });

  try {
    const response = await fetcher(url, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? parseWeather(await response.json(), location) : null;
  } catch {
    return null;
  }
}

// Used exclusively by the weather route's Server Component.
export async function getWeather(key = process.env.WEATHERAPI_KEY, fetcher = fetch) {
  const apiKey = key?.trim();
  return Promise.all(locations.map(async (location) => ({
    name: location.name,
    label: location.label,
    weather: apiKey ? await fetchWeather(location, apiKey, fetcher) : null,
  })));
}
