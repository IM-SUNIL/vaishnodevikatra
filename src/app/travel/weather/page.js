import YatraNotice from "@/components/YatraNotice";
import Link from "next/link";
import { getWeather } from "./weather.mjs";

const title = "Vaishno Devi Weather Today & Temperature | Katra, Bhawan";
const description = "Check Vaishno Devi temperature today, Katra ka mausam and Bhawan weather forecasts up to 10 days. See snowfall months and the best time to visit Vaishno Devi.";
const canonical = "https://vaishnodevikatra.in/travel/weather";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  keywords: [
    "vaishno devi weather", "weather vaishno devi", "vaishno devi temperature",
    "vaishno devi ka temperature", "vaishno devi ka mausam", "katra weather",
    "vaishno devi katra weather", "katra vaishno devi weather", "weather katra vaishno devi",
    "vaishnodevi weather", "vaishno devi best time to visit", "best time to visit vaishno devi",
    "katra ka mausam", "vaishno devi mausam", "katra temperature",
  ],
  openGraph: {
    title,
    description,
    url: canonical,
    locale: "en_IN",
    type: "article",
  },
  twitter: { card: "summary", title, description },
};

export const revalidate = 1800;

const updatedAtFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});
const forecastDateFormat = new Intl.DateTimeFormat("en-IN", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const seasons = [
  {
    name: "Spring",
    months: "March – May",
    emoji: "🌸",
    rating: 5,
    tag: "Best Season",
    tagColor: "bg-saffron-700 text-white",
    accent: "border-saffron-300 bg-saffron-50/30",
    katTemp: "12°C – 28°C",
    bhawanTemp: "5°C – 18°C",
    crowd: "Moderate",
    highlights: [
      "Pleasant cool weather ideal for the 12 km trek",
      "Flowers bloom along the trail — Trikuta mountain is stunning",
      "Navratri (March/April) brings massive pilgrim surge",
      "Snow typically melts at higher altitudes — check official trail updates before you go",
    ],
    warnings: ["Navratri brings extreme crowds — book accommodation weeks in advance"],
  },
  {
    name: "Summer",
    months: "June – August",
    emoji: "☀️",
    rating: 3,
    tag: "Hot in Katra",
    tagColor: "bg-gold-600 text-white",
    accent: "border-gold-300 bg-gold-50/20",
    katTemp: "28°C – 42°C",
    bhawanTemp: "15°C – 25°C",
    crowd: "High",
    highlights: [
      "Katra is hot but Bhawan altitude stays pleasantly cool",
      "No risk of snow on the trail",
      "Good for early morning or night treks to beat the heat",
      "Schools are on break — family pilgrim groups peak",
    ],
    warnings: [
      "Monsoon rains (July–August) can make the trail slippery",
      "Carry rain ponchos — sudden downpours are common",
      "Bhairon Nath ropeway may stop during heavy rain",
    ],
  },
  {
    name: "Autumn",
    months: "September – November",
    emoji: "🍂",
    rating: 5,
    tag: "Best Season",
    tagColor: "bg-saffron-700 text-white",
    accent: "border-crimson-300 bg-crimson-50/20",
    katTemp: "15°C – 30°C",
    bhawanTemp: "5°C – 15°C",
    crowd: "Very High",
    highlights: [
      "Post-monsoon clarity — crystal clear mountain views",
      "Navratri (October) — most auspicious time for Yatra",
      "Cool pleasant temperatures throughout the trek",
      "Ideal for photography — sky is clearest in October",
    ],
    warnings: [
      "October Navratri is the single busiest period — 1 lakh+ pilgrims per day",
      "Darshan wait times can stretch 8–12 hours — book Atka Aarti in advance",
    ],
  },
  {
    name: "Winter",
    months: "December – February",
    emoji: "❄️",
    rating: 2,
    tag: "Challenging",
    tagColor: "bg-stone-600 text-white",
    accent: "border-stone-300 bg-stone-50/30",
    katTemp: "5°C – 18°C",
    bhawanTemp: "-8°C – 5°C",
    crowd: "Varies",
    highlights: [
      "Christmas and New Year can be especially busy, even in winter",
      "Snow may fall at Bhawan and higher elevations, but is not guaranteed",
      "Check official updates if you plan to use helicopter services",
      "Plan accommodation ahead during holiday periods",
    ],
    warnings: [
      "Heavy snowfall may close the trek trail temporarily",
      "Weather may interrupt ropeway services; check advisories",
      "Carry warm layers, gloves, and shoes with good grip",
      "Check trail status on the official website before departure",
    ],
  },
];

const tempTable = [
  { month: "January", katra: "5°C – 18°C", bhawan: "-8°C – 2°C", snow: "Possible", crowd: "Varies" },
  { month: "February", katra: "7°C – 20°C", bhawan: "-5°C – 4°C", snow: "Possible", crowd: "Varies" },
  { month: "March", katra: "12°C – 26°C", bhawan: "0°C – 10°C", snow: "Light", crowd: "Moderate" },
  { month: "April", katra: "16°C – 30°C", bhawan: "5°C – 15°C", snow: "None", crowd: "Very High (Navratri)" },
  { month: "May", katra: "22°C – 36°C", bhawan: "8°C – 18°C", snow: "None", crowd: "High" },
  { month: "June", katra: "26°C – 40°C", bhawan: "12°C – 22°C", snow: "None", crowd: "High" },
  { month: "July", katra: "28°C – 38°C", bhawan: "14°C – 22°C", snow: "None", crowd: "High" },
  { month: "August", katra: "26°C – 36°C", bhawan: "13°C – 21°C", snow: "None", crowd: "High" },
  { month: "September", katra: "22°C – 32°C", bhawan: "8°C – 18°C", snow: "None", crowd: "Moderate" },
  { month: "October", katra: "16°C – 28°C", bhawan: "4°C – 14°C", snow: "None", crowd: "Very High (Navratri)" },
  { month: "November", katra: "10°C – 22°C", bhawan: "-2°C – 8°C", snow: "Light", crowd: "Moderate" },
  { month: "December", katra: "6°C – 18°C", bhawan: "-6°C – 2°C", snow: "Possible", crowd: "High near New Year" },
];

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= count ? "text-saffron-500" : "text-stone-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function LocationWeather({ name, label, weather }) {
  return (
    <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
      <h3 className="text-xl font-bold font-display text-stone-900">{name}</h3>
      <p className="text-sm text-stone-600">{label}</p>
      {weather ? (
        <>
          {weather.provider === "met" && (
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              MET Norway · Elevation-aware forecast at approximately {weather.elevation.toLocaleString("en-IN")} m (model estimate, not a station reading).
            </p>
          )}
          {weather.provider === "weatherapi" && (
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              WeatherAPI.com · Nearby estimate for {weather.sourceLocation}, about {weather.sourceDistanceKm.toFixed(1)} km from {name}.
            </p>
          )}
          <p className="mt-4 text-3xl font-bold text-stone-900">{weather.temperature}°C</p>
          <p className="mt-1 text-sm text-stone-700">{weather.summary}{Number.isFinite(weather.feelsLike) ? ` · Feels like ${weather.feelsLike}°C` : Number.isFinite(weather.windKph) ? ` · Wind ${weather.windKph} km/h` : ""}</p>
          <p className="mt-2 text-xs text-stone-600">
            {weather.validAt ? <>Forecast for <time dateTime={weather.validAt}>{updatedAtFormat.format(new Date(weather.validAt))} IST</time> · Model updated </> : "Conditions updated "}<time dateTime={weather.updatedAt}>{updatedAtFormat.format(new Date(weather.updatedAt))} IST</time>
          </p>
          <h4 className="mt-5 text-sm font-semibold text-stone-900">3-day forecast</h4>
          {weather.provider === "met" && <p className="mt-1 text-xs text-stone-500">Forecast temperature ranges; today covers the remaining hours.</p>}
          <ul className="mt-2 divide-y divide-stone-100">
            {weather.forecastDays.map(({ date, summary, high, low }) => (
              <li key={date} className="flex items-center justify-between gap-3 py-2 text-sm text-stone-700">
                <div>
                  <time dateTime={date} className="font-semibold text-stone-900">{forecastDateFormat.format(new Date(date))}</time>
                  <p>{summary}</p>
                </div>
                <p className="shrink-0 text-right">{high}°C high<br />{low}°C low</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 rounded-xl bg-stone-50 p-3 text-sm text-stone-700">
          {name === "Bhawan" ? "Bhawan-specific forecast is temporarily unavailable. We do not substitute Katra’s temperature for the shrine." : "Current conditions and forecast are temporarily unavailable. See the seasonal guide below."}
        </p>
      )}
    </article>
  );
}

function ExtendedForecast({ locations }) {
  const forecasts = locations.map(({ weather }) =>
    weather?.provider === "met" ? new Map(weather.extendedDays?.map(day => [day.date, day]) ?? []) : new Map());
  const dates = [...new Set(forecasts.flatMap(map => [...map.keys()]))].sort();
  return (
    <section aria-labelledby="extended-weather" className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="extended-weather" className="font-display text-lg font-bold text-stone-900 sm:text-xl">Vaishno Devi weather forecast up to 10 days</h2>
        <span className="rounded-full bg-saffron-50 px-2.5 py-1 text-xs font-semibold text-saffron-800">Extended outlook</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">Compare Katra and Bhawan for the rest of the forecast period, beyond the 3-day forecast above. Longer-range estimates are less certain; check again close to your travel date.</p>
      {dates.length ? (
        <details open className="mt-4 rounded-xl border border-stone-200">
          <summary className="cursor-pointer px-3 py-3 text-sm font-semibold text-stone-800 sm:px-4">Temperature comparison (°C)</summary>
          <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
            <caption className="sr-only">Extended Katra and Bhawan temperature ranges from MET Norway, in Celsius</caption>
            <thead className="bg-stone-50 text-stone-600">
              <tr>
                <th scope="col" className="w-[27%] px-2 py-2 sm:px-4">Date</th>
                {locations.map(({ name }) => <th scope="col" key={name} className="px-2 py-2 sm:px-4">{name}<span className="block text-[10px] font-normal">Low / High</span></th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {dates.map(date => (
                <tr key={date} className="text-stone-800">
                  <th scope="row" className="px-2 py-2.5 font-medium sm:px-4"><time dateTime={date}>{forecastDateFormat.format(new Date(date))}</time></th>
                  {forecasts.map((forecast, index) => {
                    const day = forecast.get(date);
                    return <td key={locations[index].name} className="px-2 py-2.5 tabular-nums sm:px-4">{day ? <><span className="text-stone-600">{day.low}°</span><span className="px-1 text-stone-400">/</span><strong>{day.high}°</strong></> : <span className="text-stone-500">Unavailable</span>}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      ) : <p className="mt-3 rounded-xl bg-stone-50 p-3 text-sm text-stone-600">Extended forecast is temporarily unavailable. See the shorter forecast above if available.</p>}
      <p className="mt-3 text-xs leading-relaxed text-stone-500">Ranges use available MET Norway model samples, not measured daily extrema. Missing or incomplete dates are omitted; actual conditions may differ.</p>
    </section>
  );
}

function SnowfallGuide() {
  return (
    <section aria-labelledby="snowfall-guide" className="rounded-2xl border border-blue-100 bg-white p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="rounded-xl bg-blue-50 p-2 text-2xl">❄️</span>
        <div>
          <h2 id="snowfall-guide" className="font-display text-lg font-bold text-stone-900 sm:text-xl">Vaishno Devi snowfall time: winter travel guide</h2>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Planning a trip to Bhawan in winter? Here is what to expect, without relying on guessed snowfall dates.</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-stone-50 p-3">
          <h3 className="text-sm font-bold text-stone-900">When does it snow?</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">December and January are typical snowfall months according to the Shrine Board. Snow can occur in February too, but no date or accumulation is guaranteed.</p>
        </div>
        <div className="rounded-xl bg-stone-50 p-3">
          <h3 className="text-sm font-bold text-stone-900">Katra or Bhawan?</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Bhawan and higher hill areas are colder than Katra. Rain in the base town does not rule out snow higher up. Check the two forecasts separately.</p>
        </div>
        <div className="rounded-xl bg-stone-50 p-3">
          <h3 className="text-sm font-bold text-stone-900">Planning a winter Yatra</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">Pack warm layers and footwear with grip. The second half of December and New Year holidays can mean longer queues. Follow official advisories and allow extra time.</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-stone-600">Sources: <a href="https://www.maavaishnodevi.org/blog/climate-clothing" className="underline font-semibold text-saffron-800">Shrine Board climate guide</a>, <a href="https://www.maavaishnodevi.org/blog/yatra-registration" className="underline font-semibold text-saffron-800">registration guidance</a>, and <a href="https://timesofindia.indiatimes.com/city/jammu/fresh-snowfall-at-vaishno-devi-shrine-rains-in-jammu/articleshow/107313194.cms" className="underline font-semibold text-saffron-800">February 2024 snowfall report</a>.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/travel/packing-guide" className="rounded-full border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50">Winter packing guide →</Link>
        <a href="https://www.maavaishnodevi.org/" className="rounded-full border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50">Official Shrine Board advisories →</a>
      </div>
    </section>
  );
}

export default async function WeatherPage() {
  const locations = await getWeather();

  return (
    <div className="flex flex-col w-full min-h-screen bg-cream-50 animate-fade-in-up">
      <header className="mx-auto w-full max-w-7xl px-4 pt-5 pb-5 sm:px-6 sm:pt-8 sm:pb-7 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-stone-600">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><Link href="/" className="transition-colors hover:text-saffron-800">Home</Link></li>
            <li aria-hidden="true" className="text-stone-400">/</li>
            <li>Travel Info</li>
            <li aria-hidden="true" className="text-stone-400">/</li>
            <li aria-current="page" className="font-semibold text-stone-800">Weather Guide</li>
          </ol>
        </nav>
        <div aria-hidden="true" className="mt-4 h-px w-10 bg-saffron-600 sm:mt-5 sm:w-12" />
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-stone-900 font-display sm:text-4xl lg:text-5xl">
          Vaishno Devi Weather Today
        </h1>
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-stone-700 sm:text-base">
          Check the temperature and 3-day forecast for Katra and Bhawan, plus an extended outlook up to 10 days. Use the seasonal guide to find the best time to visit Vaishno Devi.
        </p>
      </header>

      <div className="mx-auto w-full max-w-7xl space-y-14 px-4 pb-14 sm:px-6 lg:px-8">
        <section aria-labelledby="current-weather" className="space-y-3 sm:space-y-4">
          <YatraNotice />
          <div className="space-y-1">
            <h2 id="current-weather" className="text-lg font-bold leading-snug text-stone-900 sm:text-xl">
              Katra and Bhawan Temperature Today
            </h2>
            <p className="text-sm text-stone-600">Check Vaishno Devi ka mausam with elevation-aware temperature estimates and 3-day forecasts for Katra and Bhawan.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {locations.map((location) => <LocationWeather key={location.name} {...location} />)}
          </div>
          <p className="text-sm leading-relaxed text-stone-600">
            Forecast data from <a className="font-semibold text-saffron-800 underline" href="https://docs.api.met.no/doc/locationforecast/">MET Norway</a> (<a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), processed into local hourly and daily estimates. Katra regional fallback from <a className="font-semibold text-saffron-800 underline" href="https://www.weatherapi.com/">WeatherAPI.com</a>.
            Mountain conditions can vary along the trek. For track, helicopter and ropeway updates, check the{" "}
            <a className="font-semibold text-saffron-800 underline" href="https://www.maavaishnodevi.org/">official Shrine Board advisories</a>.
          </p>
        </section>

        <div className="space-y-5">
          <ExtendedForecast locations={locations} />
          <SnowfallGuide />
        </div>

        {/* Altitude notice */}
        <div className="bg-saffron-50 border border-saffron-200 rounded-2xl px-6 py-4 flex gap-3 items-start">
          <span className="text-xl flex-shrink-0">⛰️</span>
          <div>
            <p className="text-xs font-bold text-saffron-800 mb-1">Two Different Climates on the Same Trek</p>
            <p className="text-xs text-saffron-700 leading-relaxed">
              The <a className="underline" href="https://www.maavaishnodevi.org/blog/distancealtitudetemperature">Shrine Board’s altitude guide</a> lists Katra base camp at about 762 m (2,500 ft), Bhawan at 1,585 m (5,200 ft), and Bhairon Nath Temple at around 2,010 m (6,600 ft). Bhawan is generally cooler, but the temperature difference varies with weather and time of day. Always carry warm layers even in summer.
            </p>
          </div>
        </div>

        {/* Season Cards */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-xs font-bold text-saffron-600 tracking-widest uppercase bg-saffron-50 px-3.5 py-1.5 rounded-full">
              Weather &amp; Best Time to Visit
            </span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-stone-900 mt-3">
              Season-by-Season Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {seasons.map((s) => (
              <div key={s.name} className={`bg-white border-2 ${s.accent} rounded-3xl overflow-hidden shadow-xs`}>
                <div className="px-6 pt-6 pb-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-3xl mb-1">{s.emoji}</div>
                    <h3 className="text-lg font-bold text-stone-900 font-display">{s.name}</h3>
                    <p className="text-xs text-stone-500 font-semibold">{s.months}</p>
                    <StarRating count={s.rating} />
                  </div>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest flex-shrink-0 ${s.tagColor}`}>
                    {s.tag}
                  </span>
                </div>

                <div className="px-6 pb-2 grid grid-cols-3 gap-2">
                  <div className="bg-stone-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Katra Temp</p>
                    <p className="text-xs font-bold text-stone-800 mt-0.5">{s.katTemp}</p>
                  </div>
                  <div className="bg-stone-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Bhawan Temp</p>
                    <p className="text-xs font-bold text-stone-800 mt-0.5">{s.bhawanTemp}</p>
                  </div>
                  <div className="bg-stone-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Crowd</p>
                    <p className="text-xs font-bold text-stone-800 mt-0.5">{s.crowd}</p>
                  </div>
                </div>

                <div className="px-6 py-3 space-y-1.5">
                  {s.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-saffron-500 font-bold text-xs mt-0.5 flex-shrink-0">✓</span>
                      <p className="text-xs text-stone-650 leading-relaxed">{h}</p>
                    </div>
                  ))}
                </div>

                {s.warnings.length > 0 && (
                  <div className="mx-6 mb-5 bg-crimson-50 border border-crimson-100 rounded-xl p-3 space-y-1">
                    {s.warnings.map((w, i) => (
                      <p key={i} className="text-[11px] text-crimson-700 leading-relaxed">⚠️ {w}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Temp Table */}
        <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-stone-100">
            <h2 className="text-lg font-bold text-stone-900 font-display">Monthly Temperature Reference</h2>
            <p className="text-xs text-stone-500 mt-0.5">Typical temperature ranges at Katra and Bhawan across the year</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-100">
                  <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-widest">Month</th>
                  <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-widest">Katra (~762m)</th>
                  <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-widest">Bhawan (~1585m)</th>
                  <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-widest">Snowfall</th>
                  <th className="px-5 py-3 font-bold text-stone-500 uppercase tracking-widest">Crowd Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {tempTable.map((row) => (
                  <tr key={row.month} className="hover:bg-saffron-50/30 transition-colors">
                    <td className="px-5 py-3 font-bold text-stone-900">{row.month}</td>
                    <td className="px-5 py-3 text-stone-600">{row.katra}</td>
                    <td className="px-5 py-3 text-stone-600">{row.bhawan}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        row.snow === "Heavy" ? "bg-stone-200 text-stone-700" :
                        row.snow === "Moderate" ? "bg-stone-100 text-stone-600" :
                        (row.snow === "Light" || row.snow === "Possible") ? "bg-blue-50 text-blue-700" :
                        "bg-saffron-50 text-saffron-700"
                      }`}>
                        {row.snow}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-stone-600">{row.crowd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dark CTA Strip */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 text-center space-y-4">
          <h3 className="text-xl font-bold font-display">🌤️ Best Months to Visit</h3>
          <p className="text-stone-300 text-sm max-w-lg mx-auto leading-relaxed">
            <strong className="text-saffron-400">March–May</strong> and <strong className="text-saffron-400">September–November</strong> offer the most comfortable trekking conditions. For a quieter visit, consider <strong className="text-gold-400">January or February</strong> outside holiday peaks, subject to weather and official advisories.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/travel/packing-guide" className="inline-block px-6 py-2.5 bg-saffron-700 hover:bg-saffron-800 text-white text-xs font-bold rounded-full shadow-md transition-all duration-300">
              🎒 Packing Guide →
            </Link>
            <Link href="/travel/how-to-reach" className="inline-block px-6 py-2.5 bg-white/10 border border-white/20 hover:bg-white/20 text-white text-xs font-bold rounded-full transition-all duration-300">
              How to Reach Katra →
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
