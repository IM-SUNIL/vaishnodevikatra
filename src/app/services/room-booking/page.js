import React from "react";
import Link from "next/link";
import Image from "next/image";
import FAQAccordion from "@/components/FAQAccordion";
import NoticeBox from "@/components/NoticeBox";
import LocalEnquiry from "@/components/LocalEnquiry";

export const metadata = {
  title: "Room & Accommodation Booking Guide - Shri Mata Vaishno Devi Yatra",
  description: "Independent guide to Vaishno Devi room booking, Shrine Board guest houses, paid dormitories and free rest halls in Katra, Adhkuwari, Sanjichhat and Bhawan.",
};

export default function RoomBookingPage() {
  const faqItems = [
    {
      question: "Are lockers/cloakrooms available in Shrine Board rooms?",
      answer: "The Shrine Board lists free cloakrooms at its accommodation units. Ask the reception about luggage storage and locker facilities at your chosen property.",
    },
    {
      question: "Can I book a room on arrival (spot booking)?",
      answer: "Yes, subject to availability. Ask at the reception of the guest house or the Enquiry and Reservation counter at Niharika Complex in Katra. Advance booking is advisable, especially on weekends and holidays.",
    },
    {
      question: "Are blankets and drinking water provided in dormitories?",
      answer: "The Board lists blanket stores near its free accommodation halls. Confirm bedding and other facilities for your selected paid dormitory at the reception.",
    },
    {
      question: "Can unmarried couples book a room together?",
      answer: "Check the current accommodation terms and ID requirements with the Shrine Board before booking; eligibility can depend on the room and booking conditions.",
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-cream-50 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative w-full flex items-center overflow-hidden bg-stone-900 py-8 md:min-h-[35svh] md:py-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/shrineservices/accomodation.jpg"
            alt="Room Booking Banner"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left text-white">
          <span className="text-xs font-bold text-saffron-400 tracking-widest uppercase bg-saffron-950/50 px-3 py-1 rounded-md">
            GUEST HOUSES & DORMITORIES
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight font-display text-gradient-gold mt-2">
            Room Booking Guide
          </h1>
          <p className="max-w-2xl text-xs md:text-sm text-stone-200 mt-1">
            Complete guide to securing clean, budget guest houses and dormitories managed by the Shrine Board.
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
          <span className="text-stone-800">Room Booking</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Detailed Content */}
        <div className="lg:col-span-8 space-y-8">
          {/* Summary Table */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900 mb-4 font-display">
              Accommodation Rates & Categories
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm text-stone-600 border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 text-stone-400 font-bold">
                    <th className="py-2">Location</th>
                    <th className="py-2">Type</th>
                    <th className="py-2">Published tariff examples</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-semibold text-stone-850">
                  <tr>
                    <td className="py-3 text-stone-900 font-bold">Katra Base Camp</td>
                    <td className="py-3">Dormitories / AC Rooms / Suites</td>
                    <td className="py-3 text-saffron-700">₹150/bed; ₹2,200 double AC at Niharika</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-stone-900 font-bold">Adhkuwari (Midpoint)</td>
                    <td className="py-3">Dormitories & Double Rooms</td>
                    <td className="py-3 text-saffron-700">₹150/bed; ₹800 double room</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-stone-900 font-bold">Sanjichhat</td>
                    <td className="py-3">Dormitory Beds & Double Rooms</td>
                    <td className="py-3 text-saffron-700">₹150/bed; ₹1,200 double room</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-stone-900 font-bold">Bhawan (Main Shrine)</td>
                    <td className="py-3">Rooms / Huts / Paid Dormitory Beds</td>
                    <td className="py-3 text-saffron-700">₹150/bed; ₹2,400 double room in main complex</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-stone-600 leading-relaxed">
              Examples from the <a href="https://www.maavaishnodevi.org/blog/rented-accomodation" className="text-crimson-700 underline" target="_blank" rel="noopener noreferrer">Shrine Board tariff guide</a>, not live prices. Confirm current rates, room facilities and availability on the official booking portal for your dates. Free rest halls are separate from these paid rooms and dormitory beds.
            </p>
          </div>

          {/* Booking Walkthrough */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="text-xl font-bold text-stone-950 font-display border-l-4 border-saffron-500 pl-3">
              How to Book Rooms Online
            </h3>
            <div className="space-y-4 text-stone-650 text-xs sm:text-sm leading-relaxed">
              <p>
                For visit dates from February 2027, the <a href="https://www.maavaishnodevi.org/" className="text-crimson-700 underline" target="_blank" rel="noopener noreferrer">Shrine Board&apos;s quota notice</a> announces daily online releases at <strong>10:00 AM IST, 60 days ahead</strong>. Check your specific date and room category on the <a href="https://online.maavaishnodevi.org/#/login" className="text-crimson-700 underline" target="_blank" rel="noopener noreferrer">official booking portal</a>; a quota release does not guarantee room availability.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">1</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Log In to Portal</strong>
                    Access the official portal and log in using your registered credentials.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">2</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Choose Location & Date</strong>
                    Navigate to &quot;Accommodation&quot;, select the available location (such as Katra, Adhkuwari, Sanjichhat or Bhawan), select your date, and select the room type.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">3</div>
                  <div>
                    <strong className="text-stone-900 block mb-0.5">Complete Payment & Print Slip</strong>
                    Verify names, make the payment, and print the confirmation voucher. Keep it ready along with the matching ID proofs for check-in.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Verification details */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="text-xl font-bold text-stone-950 font-display">
              Check-In Guidelines & Documents
            </h3>
            <ul className="list-disc list-inside text-stone-650 text-xs sm:text-sm space-y-2 leading-relaxed">
              <li>Printout of the Accommodation Booking Voucher.</li>
              <li><strong>Matching original photo ID</strong> used during the booking (Aadhaar Card, Passport, etc.).</li>
              <li>Check-in is permitted only for the pilgrims whose names are printed on the slip.</li>
            </ul>
          </div>

          {/* Cancellation policy */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
            <h3 className="text-xl font-bold text-stone-950 font-display">
              Cancellation & Refund Policy
            </h3>
            <p className="text-stone-650 text-xs sm:text-sm leading-relaxed">
              Check the accommodation-specific cancellation deadline, deductions and refund terms in your booking confirmation or the official Shrine Board portal. Do not assume the helicopter refund rules apply to room reservations. For assistance, use the Board’s enquiry and reservation contact listed in its room reservations guide.
            </p>
          </div>

          {/* FAQs */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold font-display text-stone-950 border-l-4 border-crimson-700 pl-3">
              Accommodation FAQs
            </h3>
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs">
              <FAQAccordion items={faqItems} />
            </div>
          </section>
        </div>

        {/* Right Column - Sidebars */}
        <div className="lg:col-span-4 space-y-8">
          {/* Main Guest Houses list */}
          <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-md space-y-4">
            <h4 className="text-lg font-bold font-display text-gradient-gold">
              Popular Guest Houses
            </h4>
            <a href="https://www.maavaishnodevi.org/blog/room-reservations" className="text-xs text-saffron-200 underline" target="_blank" rel="noopener noreferrer">Shrine Board room reservations guide</a>
            <div className="space-y-3 text-xs">
              <div className="border-l-2 border-saffron-500 pl-3">
                <strong className="block text-stone-200">Niharika Complex (Katra)</strong>
                Budget double rooms, deluxe suites, and dormitories. Near bus stand.
              </div>
              <div className="border-l-2 border-saffron-500 pl-3">
                <strong className="block text-stone-200">Shakti Bhawan (Katra)</strong>
                Dormitory accommodation and the reservation counter at Niharika Complex near the bus stand.
              </div>
              <div className="border-l-2 border-saffron-500 pl-3">
                <strong className="block text-stone-200">SMVD Cottages (Katra)</strong>
                The Board has announced online bookings for this additional accommodation. Check its portal for dates and room rates.
              </div>
              <div className="border-l-2 border-saffron-500 pl-3">
                <strong className="block text-stone-200">Saraswati Dham (Jammu)</strong>
                Convenient transit lodging near Jammu railway station.
              </div>
            </div>
          </div>

          {/* Note */}
          <NoticeBox type="gold" title="Free Accommodations">
            <p className="text-[11px] leading-relaxed">
              The <a href="https://maavaishnodevi.org/blog/free-accomodation" className="underline" target="_blank" rel="noopener noreferrer">Shrine Board lists free rest halls</a> at Adhkuwari, Sanjichhat and Bhawan on a first-come, first-served basis. They are not reserved beds; paid dormitories are a separate option. During busy periods the Board may also provide free accommodation at Katra&apos;s Niharika Complex.
            </p>
          </NoticeBox>
          <LocalEnquiry service="hotel" />
        </div>
      </div>

      {/* Redirection Action Button */}
      <section className="bg-stone-50 border-t border-stone-200 py-12 text-center w-full">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold text-stone-500 uppercase tracking-widest block">
            Official Booking Gateway Redirect
          </span>
          <h3 className="text-xl md:text-2xl font-bold font-display text-stone-900">
            Book Guest Rooms & Dormitories Online
          </h3>
          <p className="text-xs md:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Ensure a peaceful night&apos;s rest at Katra, Adhkuwari, or the Holy Bhawan. Advance online booking is highly recommended.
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
