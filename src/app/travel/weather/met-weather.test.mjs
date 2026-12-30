import assert from "node:assert/strict";
import test from "node:test";
import { getWeather } from "./weather.mjs";
import { parseMetWeather } from "./met-weather.mjs";

const NOW = Date.parse("2026-12-28T09:27:40Z");
const HOUR = 3_600_000;
const katra = { latitude: 32.99167, longitude: 74.93195, elevation: 762 };
const bhawan = { latitude: 33.03008, longitude: 74.94809, elevation: 1585 };
const pointFor = (url) => url.searchParams.get("altitude") === "762" ? katra : bhawan;
function fixture(location, temperature) {
  const start = Math.floor(NOW / HOUR) * HOUR;
  return {
    geometry: { coordinates: [location.longitude, location.latitude, location.elevation] },
    properties: {
      meta: { updated_at: new Date(NOW - 600_000).toISOString(), units: { air_temperature: "celsius" } },
      timeseries: Array.from({ length: 80 }, (_, i) => ({
        time: new Date(start + HOUR * i).toISOString(),
        data: {
          instant: { details: { air_temperature: temperature - (i % 4), apparent_air_temperature: 11.8, wind_speed: 2.8 } },
          next_1_hours: { summary: { symbol_code: "fair_day" } },
        },
      })),
    },
  };
}
test("both coordinates use their correct altitude, same model, minimum global cache, and no API key", async () => {
  const calls = [];
  const result = await getWeather("unused-key", async (url, options) => {
    assert.equal(url.origin, "https://api.met.no");
    assert.equal(url.pathname, "/weatherapi/locationforecast/2.0/complete");
    assert(!url.searchParams.has("key"));
    assert(options.next.revalidate >= 10800);
    assert.match(options.headers["User-Agent"], /vaishnodevikatra\.in/);
    assert(url.searchParams.get("lat").split(".")[1].length <= 4);
    calls.push(url.searchParams.get("altitude"));
    const location = pointFor(url);
    return Response.json(fixture(location, location.elevation === 762 ? 12.6 : 7.6));
  }, NOW);
  assert.deepEqual(calls, ["762", "1585"]);
  assert.deepEqual(result.map(({ weather }) => weather.temperature), [12.6, 7.6]);
  assert.equal(result[1].weather.sourceDistanceKm, undefined);
  assert.equal(result[1].weather.feelsLike, null);
  assert.equal(result[1].weather.windKph, 10.1);
  assert.deepEqual(result[1].weather.forecastDays.map(x => x.date), ["2026-12-28", "2026-12-29", "2026-12-30"]);
  assert.equal(result[1].weather.forecastDays[0].remaining, true);
  assert(result.every(x => x.weather.forecastDays.every(d => d.high >= d.low)));
});
test("never invents a temperature difference when provider predicts the same value", () => {
  assert.equal(parseMetWeather(fixture(katra, 12), katra, NOW).temperature,
    parseMetWeather(fixture(bhawan, 12), bhawan, NOW).temperature);
});
test("malformed, stale, wrong altitude and insufficient forecasts return null", () => {
  const wrongAltitude = fixture(katra, 12);
  assert.equal(parseMetWeather(wrongAltitude, bhawan, NOW), null);
  const stale = fixture(bhawan, 7.6); stale.properties.meta.updated_at = "2026-12-25T10:00:00Z";
  assert.equal(parseMetWeather(stale, bhawan, NOW), null);
  const short = fixture(bhawan, 7.6); short.properties.timeseries.length = 1;
  assert.equal(parseMetWeather(short, bhawan, NOW), null);
});
test("failure never replaces Bhawan with lowland WeatherAPI data", async () => {
  const calls = [];
  const result = await getWeather("mock-key", async (url) => {
    calls.push(url.origin);
    if (url.origin === "https://api.met.no") return new Response(null, { status: 503 });
    return Response.json({
      location: { name: "Katra", lat: katra.latitude, lon: katra.longitude },
      current: { temp_c: 15, feelslike_c: 12, condition: { text: "Sunny" }, last_updated_epoch: Math.floor(NOW / 1000) },
      forecast: { forecastday: ["2026-12-28","2026-12-29","2026-12-30"].map(date => ({ date, day: { condition: { text: "Sunny" }, maxtemp_c: 15, mintemp_c: 4 } })) },
    });
  }, NOW);
  assert.equal(result[0].weather.provider, "weatherapi");
  assert.equal(result[1].weather, null);
  assert.equal(calls.filter(c => c === "https://api.weatherapi.com").length, 1);
});
test("India-local day rollover is used rather than UTC date", () => {
  const now = Date.parse("2026-12-28T19:00:00Z");
  const weather = parseMetWeather(fixture(bhawan, 7.6), bhawan, now);
  assert.equal(weather.forecastDays[0].date, "2026-12-29");
});

test("extended outlook uses up to seven additional local dates without extra calls", () => {
  const payload = fixture(bhawan, 7.6);
  const series = payload.properties.timeseries;
  const last = Date.parse(series.at(-1).time);
  for (let i = 1; i <= 28; i++) {
    series.push({
      time: new Date(last + i * 6 * HOUR).toISOString(),
      data: { instant: { details: { air_temperature: i % 4 - 3 } },
        next_6_hours: { summary: { symbol_code: "cloudy" } } },
    });
  }
  const weather = parseMetWeather(payload, bhawan, NOW);
  assert.equal(weather.forecastDays.length, 3);
  assert.deepEqual(weather.extendedDays.map(d => d.date),
    ["2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-05", "2027-01-06"]);
  assert.equal(weather.extendedDays[0].high, 7.6);
  assert(weather.extendedDays.slice(1).every(d => d.high === 0 && d.low === -3));
});

test("incomplete or duplicate medium-range samples never fabricate a full day", () => {
  const payload = fixture(katra, 12);
  const firstFuture = "2026-12-31T00:00:00Z";
  payload.properties.timeseries = payload.properties.timeseries.filter(p => p.time < firstFuture);
  const sample = (time) => ({ time, data: { instant: { details: { air_temperature: 1 } } } });
  payload.properties.timeseries.push(...Array(4).fill(sample(firstFuture)), sample("2026-12-31T06:00:00Z"), sample("2026-12-31T18:00:00Z"));
  const weather = parseMetWeather(payload, katra, NOW);
  assert.equal(weather.forecastDays.length, 3);
  assert.deepEqual(weather.extendedDays, []);
});
