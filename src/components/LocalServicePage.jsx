import Link from "next/link";
import { localServices, otherLocalServices } from "@/lib/local-enquiry.mjs";
import LocalEnquiry, { WhatsAppEnquiryButton } from "@/components/LocalEnquiry";
import LocalBookingForm from "@/components/LocalBookingForm";

export default function LocalServicePage({ service, title, subtitle, details, checks, related }) {
  const item = localServices[service];
  const extraServiceKeys = otherLocalServices(service);
  const tripLinks = related.filter(([, href]) => !Object.values(localServices).some((entry) => entry.path === href));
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
          {item.fee ? (
            <div className="mt-4 inline-flex flex-wrap items-baseline gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-emerald-900">
              <span className="text-3xl font-extrabold">₹{item.fee}</span><span className="text-sm font-semibold">per consultation</span>
              <span className="w-full text-xs text-emerald-800">Confirm session availability and payment details on WhatsApp. Travel expenses are separate.</span>
            </div>
          ) : <p className="mt-3 text-xs leading-relaxed text-stone-600">Confirm availability and total charges with the local provider before booking.</p>}
          <div className="mt-5 rounded-xl border border-stone-200 bg-stone-50 p-4 sm:p-5">
            <h2 className="text-lg font-bold text-stone-950">{item.booking}</h2>
            <p className="mt-1 text-sm text-stone-600">{item.fee ? "Share a few details to request your consultation. Fields marked * are required." : "Fill in your trip details to request a quote. Fields marked * are required."}</p>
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
        <section className="mt-6" aria-labelledby="more-local-services">
          <h2 id="more-local-services" className="mb-3 text-xl font-bold text-stone-950 font-display">More Local Booking Services</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {extraServiceKeys.map((key) => <LocalEnquiry key={key} service={key} />)}
          </div>
        </section>
        {tripLinks.length > 0 && <section className="mt-5 rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-bold text-stone-950">Plan the rest of your trip</h2>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-crimson-700">
            {tripLinks.map(([label, href]) => <Link key={href} href={href} className="underline underline-offset-4">{label} →</Link>)}
          </div>
        </section>}
      </div>
    </div>
  );
}
