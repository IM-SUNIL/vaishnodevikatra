import React from "react";
import Link from "next/link";
import { shrineContacts } from "@/lib/shrine-contact.mjs";
import Image from "next/image";
import FAQAccordion from "@/components/FAQAccordion";
import NoticeBox from "@/components/NoticeBox";

const title = "Vaishno Devi Yatra RFID Registration Guide | Card & Parchi";
const description = "How to get a free Vaishno Devi RFID card or yatra parchi: online registration, Katra and Jammu collection counters, documents and checkpoint rules.";
const canonical = "https://vaishnodevikatra.in/services/yatra-registration";
const officialPortal = "https://online.maavaishnodevi.org/";
const registrationGuide = "https://www.maavaishnodevi.org/blog/yatra-registration";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "article", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

const collectionPoints = [
  { label: "Arriving by train", icon: "🚆", locations: "Katra Railway Station", note: "Collect your online-booked RFID card at the listed station counter before the trek." },
  { label: "Arriving by bus or car", icon: "🚌", locations: "Katra Bus Stand, Counter No. 02 or Niharika Complex", note: "Use the official registration counter at Bus Stand for fresh walk-in registration, subject to availability." },
  { label: "Arriving through Jammu", icon: "✈️", locations: "Jammu Airport or Vaishnavi Dham, Jammu", note: "These counters are listed for collection against an online booking slip." },
  { label: "Starting at Tarakote / helipad", icon: "🥾", locations: "Tarakote or Serli Helipad", note: "Both appear on the Board's list of online-booking RFID collection points." },
];

function RFIDCounterGuide() {
  return (
    <section id="rfid-counters" aria-labelledby="rfid-counter-title" className="scroll-mt-28 rounded-3xl border border-saffron-200 bg-white p-4 shadow-xs sm:p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-saffron-800">Before you start your Yatra</p>
      <h2 id="rfid-counter-title" className="mt-2 text-xl font-bold font-display text-stone-900">Where to collect your Vaishno Devi RFID card</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">An online yatra parchi is not the physical card. Pick the collection point that matches how you arrive. The official portal lists these counters for pilgrims with an online booking slip.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {collectionPoints.map(({ label, icon, locations, note }) => (
          <article key={label} className="rounded-xl border border-stone-200 bg-stone-50 p-3">
            <p className="text-xs font-semibold text-stone-600"><span aria-hidden="true">{icon} </span>{label}</p>
            <h3 className="mt-1 text-sm font-bold text-stone-900">{locations}</h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-600">{note}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 rounded-xl bg-saffron-50 p-3 text-sm leading-relaxed text-stone-700"><strong>No online booking?</strong> Visit the main Yatra Registration Counter near Katra Bus Stand or YRC-II near the second bus stand on Udhampur Road. Registration is free; wait times depend on crowd and capacity.</p>
      <p className="mt-3 text-xs leading-relaxed text-stone-600">Carry valid photo ID and the confirmed booking slip if registered online. Check operating hours and pickup availability directly with the Board before travelling. Sources: <a href={officialPortal} className="font-semibold text-saffron-800 underline">official booking portal</a> and <a href={registrationGuide} className="font-semibold text-saffron-800 underline">Yatra registration guidance</a>.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={officialPortal} className="rounded-full bg-crimson-700 px-4 py-2 text-sm font-semibold text-white hover:bg-crimson-800">Register on official portal →</a>
        <a href={shrineContacts.tollFree.href} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-semibold text-stone-800">Board helpline: {shrineContacts.tollFree.value}</a>
      </div>
      <p className="mt-3 text-xs text-stone-500">Independent travel guide. Only the Shrine Board can issue the Yatra Access Card.</p>
    </section>
  );
}

export default function YatraRegistrationPage() {
  const faqItems = [
    {
      question: "Is the RFID card mandatory for children?",
      answer: "Yes, every single pilgrim, including children of all age groups, must register and obtain an individual RFID access card. You cannot cross the security gate at Banganga base camp without it.",
    },
    {
      question: "Can I use a screenshot of the online registration slip as an RFID card?",
      answer: "No. The online registration slip is only a booking confirmation. You must physically present this slip (either printed or on your phone) along with valid government ID proofs at an authorised counter in Katra or Jammu to collect your physical RFID card.",
    },
    {
      question: "What should I do if I lose my RFID card during the climb?",
      answer: "Report the loss immediately to the nearest Shrine Board help point or police post and follow their instructions before proceeding. Do not buy or borrow a card from anyone.",
    },
    {
      question: "Is there any fee for registering offline at Katra counters?",
      answer: "No, RFID registration and card issuance are 100% free of cost, whether you book online in advance or register directly at the offline counters in Katra.",
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-cream-50 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative w-full flex items-center overflow-hidden bg-stone-900 py-8 md:min-h-[35svh] md:py-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/shrineservices/yatraregistration.jpg"
            alt="RFID Registration Banner"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left text-white">
          <span className="text-xs font-bold text-saffron-400 tracking-widest uppercase bg-saffron-950/50 px-3 py-1 rounded-md">
            MANDATORY ACCESS PERMIT
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-display text-gradient-gold mt-2">
            Yatra RFID Registration Guide
          </h1>
          <p className="max-w-2xl text-xs md:text-sm text-stone-200 mt-1">
            Complete playbook on securing your mandatory physical RFID access card for the Shri Mata Vaishno Devi pilgrimage.
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="bg-cream-100/50 border-b border-stone-200/50 py-3 text-xs md:text-sm font-semibold text-stone-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Link href="/" className="hover:text-saffron-600 transition-colors">
            Home
          </Link>
          <span className="text-stone-400">/</span>
          <Link href="/services" className="hover:text-saffron-600 transition-colors">
            Services
          </Link>
          <span className="text-stone-400">/</span>
          <span className="text-stone-800">Yatra Registration</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Detailed Content */}
        <div className="lg:col-span-8 space-y-8">
          <RFIDCounterGuide />
          {/* Summary Table */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900 mb-4 font-display">
              Service Overview & Specifications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs md:text-sm">
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
                <span className="block text-stone-400 font-bold mb-1">Official Fee</span>
                <span className="font-extrabold text-stone-850 uppercase text-emerald-600">Free of Cost</span>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
                <span className="block text-stone-400 font-bold mb-1">Card Type</span>
                <span className="font-extrabold text-stone-850">Physical RFID Tag</span>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
                <span className="block text-stone-400 font-bold mb-1">Validity</span>
                <span className="font-extrabold text-stone-850">Single Yatra Loop</span>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-100">
                <span className="block text-stone-400 font-bold mb-1">Booking Window</span>
                <span className="font-extrabold text-stone-850">Check official portal</span>
              </div>
            </div>
          </div>

          {/* Booking Walkthrough */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="text-xl font-bold text-stone-950 font-display border-l-4 border-saffron-500 pl-3">
              Step-by-Step Registration Process
            </h3>
            <div className="space-y-4 text-stone-650 text-xs sm:text-sm leading-relaxed">
              <p>
                To control the crowd density on the 12 km track and ensure the safety of all pilgrims, the Shri Mata Vaishno Devi Shrine Board has mandated RFID (Radio Frequency Identification) cards in place of the old paper slips.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">1</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Online Pre-Registration</strong>
                    Log in to the official Shrine Board booking portal. Navigate to &quot;Yatra Registration&quot;, choose your date, enter pilgrim details (Name, Age, Address, Photo ID details), and download the Registration Slip.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">2</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Katra Counter Collection</strong>
                    Go to an authorised RFID collection point in Katra or Jammu. Present your online booking slip and valid identity proof as required, then collect your physical RFID card.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">3</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Check-in at Banganga</strong>
                    Follow the checkpoint directions. The Board’s registration guidance specifies crossing the first Banganga checkpoint within six hours of card issue; confirm the requirement for your route at the counter.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Verification details */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="text-xl font-bold text-stone-950 font-display">
              Required Documents
            </h3>
            <ul className="list-disc list-inside text-stone-650 text-xs sm:text-sm space-y-2 leading-relaxed">
              <li>Valid photo identity proof for each registering pilgrim. Check the official portal for accepted documents.</li>
              <li>A printout or digital screenshot of the online booking reservation voucher.</li>
              <li>International visitors should carry their passport and applicable travel documents and confirm registration requirements with the Board.</li>
            </ul>
          </div>

          {/* Rules & Warnings */}
          <NoticeBox type="red" title="Critical Rules and Return Mandate">
            <p className="text-xs leading-relaxed">
              Keep your own RFID card with you throughout the Yatra. Follow the Shrine Board’s instructions for returning the card after your pilgrimage, and report a lost card to staff immediately.
            </p>
          </NoticeBox>

          {/* FAQs */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold font-display text-stone-950 border-l-4 border-crimson-700 pl-3">
              Yatra Registration FAQs
            </h3>
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs">
              <FAQAccordion items={faqItems} />
            </div>
          </section>
        </div>

        {/* Right Column - Sidebars */}
        <div className="lg:col-span-4 space-y-8">
          {/* Quick Counter Info */}
          <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
            <h4 className="text-lg font-bold font-display text-stone-900">RFID collection points</h4>
            <p className="text-xs text-stone-600 leading-relaxed">Arriving by train, road or flight? Find the authorised counter before starting your trek.</p>
            <a href="#rfid-counters" className="inline-block text-sm font-semibold text-saffron-800 underline">See counter guide ↑</a>
          </div>

          {/* Tips sidebar */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-lg font-bold text-stone-900 font-display">
              Pilgrim Guidelines & Tips
            </h4>
            <div className="space-y-3 text-xs leading-relaxed text-stone-600">
              <p>
                💡 Register early: check availability on the official portal. Online registration still requires you to collect the RFID card in person; queues can occur during busy periods.
              </p>
              <p>
                💡 Wear it visibly: Keep the RFID card outside your jacket/apparel so that it can be automatically scanned by track checkpoints.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Redirection Action Button */}
      <section className="bg-stone-50 border-t border-stone-200 py-12 text-center w-full">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-widest block">
            Official Booking Gateway Redirect
          </span>
          <h3 className="text-xl md:text-2xl font-bold font-display text-stone-900">
            Book Your Yatra Registration Slot Online
          </h3>
          <p className="text-xs md:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Register for free on the official Shrine Board portal and collect the RFID Access Card before the trek.
          </p>
          <div className="pt-2">
            <a
              href="https://online.maavaishnodevi.org/#/login"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 bg-crimson-700 hover:bg-crimson-850 text-white text-xs font-bold rounded-full shadow-md hover:scale-[1.02] duration-300 uppercase tracking-wider text-center"
            >
              Book on Official Shrine Board Website{" \u2192"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
