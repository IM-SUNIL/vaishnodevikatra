"use client";

import { useState } from "react";
import { localEnquiryFields, localWhatsAppUrl } from "@/lib/local-enquiry.mjs";

const fieldClass = "mt-1.5 w-full min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 outline-none focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-200 sm:text-sm";

export default function LocalBookingForm({ service }) {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (service === "hotel" && values.checkout <= values.checkin) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    window.location.assign(localWhatsAppUrl(service, values));
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4" aria-label="Local booking enquiry">
      <div className="grid gap-3 sm:grid-cols-2">
        {localEnquiryFields[service].map(({ name, label, options, multiline, ...props }) => (
          <label key={name} className={`block min-w-0 text-sm font-semibold text-stone-800 ${multiline ? "sm:col-span-2" : ""}`}>
            {label}{props.required && <span className="text-crimson-700" aria-hidden="true"> *</span>}
            {options ? (
              <select name={name} required={props.required} defaultValue="" className={fieldClass}>
                <option value="">{props.required ? "Choose an option" : "Optional"}</option>
                {options.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : multiline ? (
              <textarea name={name} rows={2} maxLength={500} className={fieldClass} {...props} />
            ) : (
              <input name={name} maxLength={props.type === "number" ? undefined : 150} className={fieldClass} {...props} />
            )}
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-crimson-700">{error}</p>}
      <button type="submit" className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Continue to WhatsApp →</button>
      <p className="mt-2 text-xs leading-relaxed text-stone-600">No payment or account is required to send an enquiry. Your details stay on this page until you choose to open WhatsApp; review the message there before sending.</p>
    </form>
  );
}
