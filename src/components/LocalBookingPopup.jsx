"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { localServices } from "@/lib/local-enquiry.mjs";
import { claimBookingPrompt, shouldShowBookingPrompt } from "@/lib/booking-prompt.mjs";

let shownInMemory = false;

function BookingPrompt({ pathname }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const alreadyShown = shownInMemory;
      let firstVisit = null;
      if (!alreadyShown) {
        for (const name of ["localStorage", "sessionStorage"]) {
          try { firstVisit = claimBookingPrompt(window[name]); } catch { /* Storage may be blocked. */ }
          if (firstVisit !== null) break;
        }
        shownInMemory = true;
      }
      if (shouldShowBookingPrompt(pathname, alreadyShown, firstVisit)) setOpen(true);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  if (!open) return null;

  return (
    <aside aria-labelledby="local-booking-popup-title" className="fixed inset-x-3 bottom-3 z-[55] mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-3 shadow-xl sm:left-auto sm:right-5 sm:bottom-5 sm:mx-0 sm:p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p id="local-booking-popup-title" className="text-base font-extrabold text-stone-950">Plan your Katra journey</p>
          <p className="text-xs text-stone-600">Private local booking assistance · WhatsApp</p>
        </div>
        <button type="button" aria-label="Dismiss local booking popup" onClick={() => setOpen(false)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-stone-600 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-emerald-700">×</button>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {['guide', 'taxi'].map((service) => <Link key={service} href={localServices[service].path} onClick={() => setOpen(false)} className="flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-2 py-2 text-center text-xs font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-sm">{localServices[service].booking}</Link>)}
      </div>
      <button type="button" onClick={() => setOpen(false)} className="mt-2 min-h-11 w-full rounded-lg border border-stone-300 text-sm font-semibold text-stone-700 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-emerald-700">Close</button>
    </aside>
  );
}

export default function LocalBookingPopup() {
  const pathname = usePathname();
  return <BookingPrompt key={pathname} pathname={pathname} />;
}
