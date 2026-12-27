import Image from "next/image";
import Link from "next/link";
import { getYatraStatus } from "@/components/YatraNotice";

const heading = "Vaishno Devi Yatra Status Today";
const title = "Vaishno Devi Yatra Status Today: Open or Closed?";
const description = "Is Vaishno Devi Yatra open or closed today? Check Katra trek status, reopening updates, yatra parchi guidance and Shrine Board information in English and Hindi.";
const report = {
  url: "https://theprint.in/india/vaishno-devi-yatra-suspended-for-third-day-due-to-inclement-weather/3137423/",
  dateTime: "2026-12-27T12:48:00+05:30",
  label: "27 December 2026, 12:48 pm IST",
};
const url = "https://vaishnodevikatra.in/travel/yatra-status";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

export default async function YatraStatus() {
  const { closed, date, headline, message } = await getYatraStatus();
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="relative isolate overflow-hidden rounded-3xl bg-stone-900 px-6 pt-24 pb-24 text-white sm:px-14 sm:pt-36">
        <Image src="/vaishnodevi_hero_bg.png" alt="" fill priority className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/65 to-transparent" />
        <p className="text-xs font-bold uppercase tracking-[.22em] text-gold-300">Katra &nbsp; / &nbsp; {date} IST</p>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">{heading}</h1>
      </header>
      <section className="relative mx-3 -mt-14 rounded-2xl border border-gold-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:mx-10 sm:p-9">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-crimson-800 sm:text-3xl">
          <span className="size-3 shrink-0 rounded-full bg-crimson-700 ring-4 ring-crimson-100" />{headline}
        </h2>
        <p lang="hi" className="mt-3 text-lg font-semibold">{closed ? "आज माता वैष्णो देवी यात्रा बंद है।" : "आज की यात्रा की जानकारी का इंतज़ार है।"}</p>
        <p className="mt-2 text-stone-700">{message}</p>
        <div className="mt-4 rounded-xl border border-gold-200 bg-cream-50 p-4 text-sm leading-relaxed text-stone-700">
          <p>
            <strong>Last reported Yatra update:</strong>{" "}
            <time dateTime={report.dateTime}>{report.label}</time>. PTI reported that the Katra to Bhawan pilgrimage remained suspended due to adverse weather. No reopening time was confirmed in that report.
          </p>
          <p className="mt-2">
            <a href={report.url} className="font-semibold text-saffron-800 underline">Read the dated PTI report</a>. This is an independent guide, not an official or live Shrine Board feed; conditions and permissions can change.
          </p>
        </div>
        <div className="mt-6 grid gap-6 border-t border-gold-200 pt-6 sm:grid-cols-2">
          <div>
            <h3 className="font-bold text-stone-900">Already in Katra?</h3>
            <p className="mt-2 leading-relaxed text-stone-700">{closed ? "Wait for a reopening announcement before heading to Banganga." : "Confirm that the track is open before heading to Banganga."} Follow instructions at the local checkpoints.</p>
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
          Wondering whether the Vaishno Devi Yatra is open or closed today? Check the dated status above before travelling from Katra to Bhawan. The Shrine Board and local authorities decide when pilgrims may use the trek route, even if the weather forecast improves.
        </p>
        <div lang="hi" className="mt-5 border-t border-gold-200 pt-5">
          <h3 className="text-lg font-bold text-stone-900">वैष्णो देवी यात्रा चालू है या बंद?</h3>
          <p className="mt-2 leading-relaxed text-stone-700">
            {closed
              ? "27 दिसंबर 2026 की उपलब्ध रिपोर्ट के अनुसार, खराब मौसम के कारण कटरा से भवन की यात्रा स्थगित थी। यात्रा दोबारा कब शुरू होगी, इसकी पुष्टि उस रिपोर्ट में नहीं थी।"
              : "आज की यात्रा की स्थिति की पुष्टि अभी उपलब्ध नहीं है। पिछली रिपोर्ट की तारीख ऊपर देखें।"}
            {" "}यात्रा शुरू करने से पहले श्राइन बोर्ड की आधिकारिक सूचना ज़रूर देखें।
          </p>
        </div>
        <p lang="hi" className="mt-3 text-sm text-stone-600">वैष्णो देवी यात्रा अपडेट: यात्रा की स्थिति, मौसम और यात्रा पर्ची की जानकारी के लिए नीचे दिए गए गाइड देखें।</p>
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
                ? "The last dated report on 27 December indicated that the Yatra was suspended."
                : "No current-day status has been verified on this page."}
              {" "}Confirm the latest official clearance before starting the trek.
            </p>
          </div>
          <div className="pt-5">
            <h3 className="font-bold text-stone-900">Vaishno Devi yatra kab khulegi?</h3>
            <p lang="hi" className="mt-2 font-semibold text-stone-900">वैष्णो देवी यात्रा कब से शुरू होगी?</p>
            <p lang="hi" className="mt-2 leading-relaxed text-stone-700">यात्रा फिर से शुरू होने का समय ऊपर दी गई रिपोर्ट में घोषित नहीं था। मौसम ठीक होने के बावजूद मार्ग की सुरक्षा जाँच और आधिकारिक अनुमति का इंतज़ार करें।</p>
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
