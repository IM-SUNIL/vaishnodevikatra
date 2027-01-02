import Link from "next/link";
import { localServices } from "@/lib/local-enquiry.mjs";
import { WhatsAppEnquiryButton } from "@/components/LocalEnquiry";
import LocalBookingForm from "@/components/LocalBookingForm";

export default function LocalServicePage({ service, title, subtitle, details, checks, related }) {
  const item = localServices[service];
  return (
    <div className="flex-1 bg-cream-50">
      <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 md:py-10">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-stone-600">
          <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
          <span>Local Booking Services</span><span aria-hidden="true">/</span><span aria-current="page" className="font-semibold text-stone-900">{item.name}</span>
        </nav>
        <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Private local assistance · Katra</p>
          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-stone-950 font-display md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 md:text-base">{subtitle}</p>
          <p className="mt-3 text-xs leading-relaxed text-stone-600">Private booking enquiry, not instant confirmation. Confirm availability and total charges with the local provider.</p>
          <div className="mt-5 rounded-xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
            <h2 className="text-lg font-bold text-stone-950">{item.booking}</h2>
            <p className="mt-1 text-sm text-stone-600">Fill in your trip details to request a quote. Fields marked * are required.</p>
            <LocalBookingForm service={service} />
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-200 pt-3 text-xs text-stone-600"><span>Prefer a simple message?</span><WhatsAppEnquiryButton service={service} /></div>
          </div>
        </section>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-bold text-stone-950 font-display">What to ask about</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-stone-700">
              {details.map(([label, body]) => <li key={label} className="border-l-2 border-saffron-400 pl-3"><strong className="block text-stone-900">{label}</strong>{body}</li>)}
            </ul>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-bold text-stone-950 font-display">Before you confirm</h2>
            <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-stone-700">
              {checks.map((check) => <li key={check}>{check}</li>)}
            </ol>
          </section>
        </div>
        <aside className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-stone-700">
          <h2 className="font-bold text-stone-950">Important: independent private service</h2>
          <p className="mt-2">This is not a Shrine Board booking channel. For yatra registration, official accommodation, darshan, helicopter and other Board services, use the <a href="https://online.maavaishnodevi.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-crimson-700 underline">official Shrine Board portal</a>. No priority darshan or official tickets are offered through this WhatsApp enquiry.</p>
        </aside>
        <section className="mt-5 rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold text-stone-950">Plan the rest of your trip</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-crimson-700">
            {related.map(([label, href]) => <Link key={href} href={href} className="underline underline-offset-4">{label} →</Link>)}
          </div>
        </section>
      </div>
    </div>
  );
}
