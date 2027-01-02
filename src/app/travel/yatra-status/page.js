import Image from "next/image";
import Link from "next/link";
import { getYatraStatus } from "@/components/YatraNotice";

const heading = "Vaishno Devi Yatra Status Today";
const title = "Vaishno Devi Yatra Status Today: Open or Closed?";
const description = "Is Vaishno Devi Yatra open or closed today? Check the latest Katra to Bhawan trek status, Yatra resumption updates, darshan information and yatra parchi guidance.";
const url = "https://vaishnodevikatra.in/travel/yatra-status";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

export default async function YatraStatus() {
  const { closed, today, headline, message, report } = await getYatraStatus();
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="relative isolate overflow-hidden rounded-3xl bg-stone-900 px-6 pt-24 pb-24 text-white sm:px-14 sm:pt-36">
        <Image src="/vaishnodevi_hero_bg.png" alt="" fill priority className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/65 to-transparent" />
        <p className="text-xs font-bold uppercase tracking-[.22em] text-gold-300">Katra &nbsp; / &nbsp; Today: {today}</p>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">{heading}</h1>
      </header>
      <section className="relative mx-3 -mt-14 rounded-2xl border border-gold-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:mx-10 sm:p-9">
        <h2 className={`flex items-center gap-3 text-2xl font-bold sm:text-3xl ${closed ? "text-crimson-800" : "text-emerald-800"}`}>
          <span className={`size-3 shrink-0 rounded-full ring-4 ${closed ? "bg-crimson-700 ring-crimson-100" : "bg-emerald-600 ring-emerald-100"}`} />{headline}
        </h2>
        <p className="mt-2 text-stone-700">Latest reported status (not a live confirmation). {message}</p>
        <div className="mt-4 rounded-xl border border-gold-200 bg-cream-50 p-4 text-sm leading-relaxed text-stone-700">
          <p>
            <strong>Source report:</strong>{" "}
            <time dateTime={report.dateTime}>{report.label}</time>. {report.summary}
          </p>
          <p className="mt-2">
            <a href={report.url} className="font-semibold text-saffron-800 underline">Read the DD India report</a>. This is an independent guide, not an official or live Shrine Board feed; conditions and permissions can change.
          </p>
        </div>
        <div className="mt-6 grid gap-6 border-t border-gold-200 pt-6 sm:grid-cols-2">
          <div>
            <h3 className="font-bold text-stone-900">Already in Katra?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">{closed ? "Wait for a reopening announcement before heading to Banganga." : "Follow the official registration and checkpoint instructions before heading to Banganga."}</p>
          </div>
          <div>
            <h3 className="font-bold text-stone-900">Planning your journey?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">Check your booking with your transport provider. A clear forecast alone does not confirm that the track is open.</p>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-5 font-semibold">
          <a className="rounded-full bg-crimson-800 px-6 py-3 text-white hover:bg-crimson-900" href="https://www.maavaishnodevi.org/">Visit Shrine Board ↗</a>
          <Link className="text-saffron-800 hover:underline" href="/travel/weather">Katra &amp; Bhawan weather →</Link>
        </div>
      </section>

      <section aria-labelledby="yatra-update" className="mx-3 mt-8 rounded-2xl border border-gold-200 bg-white p-6 sm:mx-10 sm:p-9">
        <h2 id="yatra-update" className="text-xl font-bold text-stone-900 sm:text-2xl">Vaishno Devi Yatra Current Status and Latest Update</h2>
        <p className="mt-3 leading-relaxed text-stone-700">
          Wondering whether the Vaishno Devi Yatra is open or closed today? The date above is today’s date in Katra, not a fresh confirmation. Check the latest official advisory before travelling from Katra to Bhawan. The Shrine Board and local authorities decide when pilgrims may use the trek route, even if the weather forecast improves.
        </p>
        <div className="mt-5 border-t border-gold-200 pt-5">
          <h3 className="text-lg font-bold text-stone-900">Has the Vaishno Devi Yatra resumed?</h3>
          <p className="mt-2 leading-relaxed text-stone-700">
            {closed
              ? "The Yatra is suspended according to the latest confirmed update."
              : "Yes. The Shri Mata Vaishno Devi Yatra reopened on 28 December 2026 after a temporary weather-related closure."}
            {" "}Check the latest official advisory before travelling.
          </p>
        </div>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link className="text-saffron-800 hover:underline" href="/trek">Katra to Bhawan trek route →</Link>
          <Link className="text-saffron-800 hover:underline" href="/services/yatra-registration">Yatra parchi and RFID registration →</Link>
          <Link className="text-saffron-800 hover:underline" href="/travel/weather">Katra weather today →</Link>
        </p>
      </section>

      <section aria-labelledby="status-questions" className="mx-3 mt-8 rounded-2xl border border-gold-200 bg-white p-6 sm:mx-10 sm:p-9">
        <h2 id="status-questions" className="text-xl font-bold text-stone-900 sm:text-2xl">Yatra Status: Frequently Asked Questions</h2>
        <div className="mt-5 space-y-5 divide-y divide-gold-200">
          <div>
            <h3 className="font-bold text-stone-900">Is Vaishno Devi Yatra open or closed today?</h3>
            <p className="mt-1 text-sm text-stone-600">Aaj Vaishno Devi yatra chalu hai ya band?</p>
            <p className="mt-2 leading-relaxed text-stone-700">
              {closed
                ? "The latest confirmed report indicates the Yatra is suspended."
                : "The latest confirmed status is open: the Yatra resumed on 28 December 2026."}
              {" "}Confirm the latest official clearance before starting the trek.
            </p>
          </div>
          <div className="pt-5">
            <h3 className="font-bold text-stone-900">When did Vaishno Devi Yatra reopen?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">The Shrine Board announced the resumption of the Yatra on 28 December 2026. Check the latest official guidance for any new restrictions.</p>
          </div>
          <div className="pt-5">
            <h3 className="font-bold text-stone-900">Is Vaishno Devi darshan open today?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">The Yatra status above refers to the pilgrimage route from Katra to Bhawan, not a separate confirmation of darshan arrangements at the shrine. Check the Shrine Board&apos;s latest guidance for both.</p>
          </div>
          <div className="pt-5">
            <h3 className="font-bold text-stone-900">How can I check the latest Yatra status and registration?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">
              Visit the <a href="https://www.maavaishnodevi.org/" className="font-semibold text-saffron-800 underline">official Shri Mata Vaishno Devi Shrine Board website</a> for announcements, and ask at the official registration counter in Katra before collecting your RFID card or travelling to Banganga. A yatra parchi alone does not confirm that the route is open.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
