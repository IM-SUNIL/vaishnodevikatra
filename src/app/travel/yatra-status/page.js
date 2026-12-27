import Image from "next/image";
import Link from "next/link";
import { getYatraStatus } from "@/components/YatraNotice";

const title = "Vaishno Devi Yatra Status Today";
const description = "Is the Vaishno Devi Yatra open or closed today? Check the local update from Katra, reopening information and what to do before trekking to Bhawan.";
const url = "https://vaishnodevikatra.in/travel/yatra-status";

export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

export default async function YatraStatus() {
  const { closed, date, headline, message } = await getYatraStatus();
  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="relative isolate overflow-hidden rounded-3xl bg-stone-900 px-6 pt-24 pb-24 text-white sm:px-14 sm:pt-36">
        <Image src="/vaishnodevi_hero_bg.png" alt="" fill priority className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-stone-950 via-stone-950/65 to-transparent" />
        <p className="text-xs font-bold uppercase tracking-[.22em] text-gold-300">Katra &nbsp; / &nbsp; {date} IST</p>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
      </header>
      <section className="relative mx-3 -mt-14 rounded-2xl border border-gold-200 bg-white p-6 shadow-xl shadow-stone-900/5 sm:mx-10 sm:p-9">
        <h2 className="flex items-center gap-3 text-2xl font-bold text-crimson-800 sm:text-3xl">
          <span className="size-3 shrink-0 rounded-full bg-crimson-700 ring-4 ring-crimson-100" />{headline}
        </h2>
        <p lang="hi" className="mt-3 text-lg font-semibold">{closed ? "आज माता वैष्णो देवी यात्रा बंद है।" : "आज की यात्रा की जानकारी का इंतज़ार है।"}</p>
        <p className="mt-2 text-stone-700">{message}</p>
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
    </article>
  );
}
