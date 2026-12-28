import assert from "node:assert/strict";
import test from "node:test";
import { getWeatherApiWeather as getWeather } from "./weather.mjs";

function fixture(url, temp = 15) {
  const [lat, lon] = url.searchParams.get("q").split(",").map(Number);
  return {
    location: { name: "Fixture location", lat, lon },
    current: {
      temp_c: temp,
      feelslike_c: temp - 1,
      condition: { text: "Clear" },
      last_updated_epoch: 1766563200,
    },
    forecast: {
      forecastday: ["2025-12-24", "2025-12-25", "2025-12-26"].map((date) => ({
        date,
        day: { condition: { text: "Sunny" }, maxtemp_c: temp + 2, mintemp_c: temp - 5 },
      })),
    },
  };
}

test("missing key returns separate fallbacks without making any requests", async () => {
  const result = await getWeather(" ", () => assert.fail("unexpected network request"));
  assert.deepEqual(result.map(({ name, weather }) => [name, weather]), [
    ["Katra", null],
    ["Bhawan", null],
  ]);
});

test("both coordinate lookups request three days and use 30-minute revalidation", async () => {
  const points = [];
  const result = await getWeather("mock-key", async (url, options) => {
    assert.equal(url.origin + url.pathname, "https://api.weatherapi.com/v1/forecast.json");
    assert.equal(url.searchParams.get("key"), "mock-key");
    assert.equal(url.searchParams.get("days"), "3");
    assert.equal(options.next.revalidate, 1800);
    points.push(url.searchParams.get("q"));
    return Response.json(fixture(url, points.length === 1 ? 15 : 8));
  });
  assert.deepEqual(points, ["32.99167,74.93195", "33.03008,74.94809"]);
  assert.deepEqual(result.map(({ weather }) => weather.temperature), [15, 8]);
  for (const { weather } of result) {
    assert.equal(weather.forecastDays.length, 3);
    assert.equal(weather.updatedAt, new Date(1766563200 * 1000).toISOString());
    assert.equal(JSON.stringify(weather).includes("mock-key"), false);
  }
});

test("HTTP errors and timeouts leave the other location available", async () => {
  for (const failure of [
    () => new Response(null, { status: 429 }),
    () => { throw new DOMException("Request timed out", "TimeoutError"); },
  ]) {
    const [katra, bhawan] = await getWeather("mock-key", async (url) =>
      url.searchParams.get("q").startsWith("33.") ? failure() : Response.json(fixture(url)));
    assert.equal(katra.weather.temperature, 15);
    assert.equal(bhawan.weather, null);
  }
});

test("rejects malformed responses and a Bhawan response resolved to Katra", async () => {
  const [katra, bhawan] = await getWeather("mock-key", async (url) => {
    if (url.searchParams.get("q").startsWith("32.")) return new Response("{");
    const data = fixture(url);
    data.location = { name: "Katra", lat: 32.99, lon: 74.93 };
    return Response.json(data);
  });
  assert.equal(katra.weather, null);
  assert.equal(bhawan.weather, null);
});

test("keeps a nearby Bhawan estimate labeled with the provider location and distance", async () => {
  const [, bhawan] = await getWeather("mock-key", async (url) => {
    const data = fixture(url);
    if (url.searchParams.get("q").startsWith("33.")) {
      data.location = { name: "Hansal", lat: 32.996, lon: 74.943 };
    }
    return Response.json(data);
  });
  assert.equal(bhawan.weather.sourceLocation, "Hansal");
  assert.equal(bhawan.weather.sourceDistanceKm.toFixed(1), "3.8");
});
