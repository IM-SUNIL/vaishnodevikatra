import Link from "next/link";
import { localServices, localWhatsAppUrl } from "@/lib/local-enquiry.mjs";

export function WhatsAppEnquiryButton({ service }) {
  return (
    <a
      href={localWhatsAppUrl(service)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
    >
      <svg aria-hidden="true" className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.7-.3-3.8-.9L4 20l.9-4.2a8.5 8.5 0 1 1 15.6-4.3Z" />
        <path d="M9.1 7.5c-.6 0-1.1.5-1.1 1.5 0 2.7 3.3 6 6 6 1 0 1.5-.5 1.5-1.1l-2-1.1-.9.9c-1.4-.6-2.7-1.8-3.3-3.3l.9-.9-1.1-2Z" />
      </svg>
      {localServices[service].button}
    </a>
  );
}

export default function LocalEnquiry({ service }) {
  const item = localServices[service];
  return (
    <article className="flex h-full min-w-0 flex-col gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs sm:p-6">
      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">Private local assistance · WhatsApp only</p>
      <h3 className="text-lg font-bold text-stone-950 font-display">{item.heading}</h3>
      <p className="flex-1 text-sm leading-relaxed text-stone-600">{item.intro}</p>
      <p className="text-xs leading-relaxed text-stone-500">Private enquiry, separate from Shrine Board bookings. Confirm availability and charges before booking.</p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href={item.path} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{item.booking} →</Link>
      </div>
    </article>
  );
}
