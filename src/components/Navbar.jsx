"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { shrineContacts } from "@/lib/shrine-contact.mjs";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <Navigation key={pathname} pathname={pathname} scrolled={scrolled} />;
}

function Navigation({ pathname, scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesDropdownOpen, setGuidesDropdownOpen] = useState(false);
  const [bookingDropdownOpen, setBookingDropdownOpen] = useState(false);
  const [travelDropdownOpen, setTravelDropdownOpen] = useState(false);
  const [localBookingDropdownOpen, setLocalBookingDropdownOpen] = useState(false);
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

  const guidesLinks = [
    { name: "Trek Distance & Route Guide", href: "/trek" },
    { name: "Yatra Registration Guide", href: "/services/yatra-registration" },
    { name: "Room Booking Guide", href: "/services/room-booking" },
    { name: "Helicopter Booking Guide", href: "/services/helicopter" },
    { name: "Battery Car Guide", href: "/services/battery-car" },
    { name: "Ropeway Guide", href: "/services/ropeway" },
    { name: "Palki / Pony Guide", href: "/services/palki-pony" },
    { name: "Prasad Guide", href: "/services/prasad" },
    { name: "Atka Aarti Guide", href: "/services/atka-aarti" },
    { name: "Donation Guide", href: "/services/donation" },
  ];

  const travelLinks = [
    { name: "How to Reach", href: "/travel/how-to-reach" },
    { name: "Yatra Status", href: "/travel/yatra-status" },
    { name: "Weather Guide", href: "/travel/weather" },
    { name: "Packing Guide", href: "/travel/packing-guide" },
  ];

  const localBookingLinks = [
    { name: "Book Travel Guide", href: "/travel/local-guide" },
    { name: "Book Local Taxi", href: "/travel/local-taxi" },
    { name: "Book Local Hotel", href: "/travel/hotels" },
    { name: "Travel Consultation", href: "/travel/consultation" },
  ];

  const isLocalBookingPage = localBookingLinks.some((link) => link.href === pathname);

  const bookingLinks = [
    { name: "Battery Car Booking", href: "/services/battery-car" },
    { name: "Ropeway Booking", href: "/services/ropeway" },
    { name: "Helicopter Booking", href: "/services/helicopter" },
  ];

  return (
    <header className="w-full z-50 flex flex-col">
      {/* Top Utility Bar (Styled like Official Board Website) */}
      <div className="bg-crimson-700 text-white py-2.5 px-4 text-xs font-semibold border-b border-crimson-800/40 shadow-inner z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 md:flex-nowrap md:gap-4">
          {/* Left Buttons */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.maavaishnodevi.org/suggestions.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-crimson-800 hover:bg-crimson-900 px-2 md:px-3 py-1 rounded text-[9px] md:text-[10px] uppercase tracking-wider text-white transition-colors border border-crimson-600/30"
            >
              Suggestions
            </a>
          </div>

          {/* Center Text (Jai Mata Di) */}
          <div lang="hi" className="whitespace-nowrap text-yellow-300 font-extrabold text-xs leading-relaxed md:text-base md:tracking-widest drop-shadow-xs font-display">
            जय माता दी
          </div>

          {/* Right Helplines */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider">
            <a
              href="https://www.maavaishnodevi.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline hover:underline"
            >
              Shrine Board Website
            </a>
            <a
              href={shrineContacts.tollFree.href}
              aria-label={`Call official Shrine Board helpline ${shrineContacts.tollFree.value}`}
              className="bg-crimson-900 hover:bg-crimson-950 px-2 md:px-3 py-1 rounded font-bold hover:underline flex items-center gap-1.5 border border-crimson-850/50"
            >
              <span className="text-[10px] md:text-xs">📞</span> <span className="text-[9px] md:text-xs">{shrineContacts.tollFree.value}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "sticky top-0 bg-white/95 backdrop-blur-md shadow-md py-3"
            : "bg-white py-5"
        } border-b border-stone-100`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Branding */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Custom Spiritual Logo */}
            <div className="w-12 h-12 relative overflow-hidden rounded-full border border-stone-200/60 bg-white transition-transform duration-300 group-hover:scale-105 shadow-xs flex-shrink-0">
              <Image
                src="/finallogo.png"
                alt="Mata Vaishno Devi Guide Logo"
                fill
                sizes="48px"
                className="object-contain p-1"
                priority
              />
            </div>
            <div>
              <div className="text-lg md:text-xl font-bold tracking-tight text-gradient-saffron font-display leading-tight">
                MATA VAISHNO DEVI
              </div>
              <div className="text-[10px] md:text-xs text-stone-500 uppercase tracking-widest font-semibold leading-none">
                Independent Pilgrim Guide
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5 whitespace-nowrap">
            <Link
              href="/"
              className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                pathname === "/"
                  ? "text-saffron-600 bg-saffron-50/50"
                  : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                pathname === "/about"
                  ? "text-saffron-600 bg-saffron-50/50"
                  : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
              }`}
            >
              About Yatra
            </Link>

            {/* Guides Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setGuidesDropdownOpen(true)}
              onMouseLeave={() => setGuidesDropdownOpen(false)}
            >
              <button
                className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                  pathname.startsWith("/services") && pathname !== "/services"
                    ? "text-saffron-600 bg-saffron-50/50"
                    : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
                }`}
                aria-haspopup="true"
                aria-expanded={guidesDropdownOpen}
              >
                Yatra Guides
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    guidesDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Guides Dropdown Menu Panel */}
              <div
                inert={!guidesDropdownOpen}
                className={`absolute left-0 mt-1 w-64 bg-white border border-stone-150 rounded-2xl shadow-xl py-3 z-50 transition-all duration-250 ${
                  guidesDropdownOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }`}
              >
                <div className="px-4 py-1.5 border-b border-stone-50 mb-1.5">
                  <span className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                    Yatra Milestones & Services
                  </span>
                </div>
                {guidesLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-2 text-xs font-semibold transition-all hover:bg-saffron-50/60 ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/40" : "text-stone-700 hover:text-saffron-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Online Booking Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setBookingDropdownOpen(true)}
              onMouseLeave={() => setBookingDropdownOpen(false)}
            >
              <button
                className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                  pathname.startsWith("/services/battery-car") || pathname.startsWith("/services/ropeway") || pathname.startsWith("/services/helicopter")
                    ? "text-saffron-600 bg-saffron-50/50"
                    : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
                }`}
                aria-haspopup="true"
                aria-expanded={bookingDropdownOpen}
              >
                Online Booking
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    bookingDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Online Booking Panel */}
              <div
                inert={!bookingDropdownOpen}
                className={`absolute left-0 mt-1 w-56 bg-white border border-stone-150 rounded-2xl shadow-xl py-3 z-50 transition-all duration-250 ${
                  bookingDropdownOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }`}
              >
                <div className="px-4 py-1.5 border-b border-stone-50 mb-1.5">
                  <span className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                    Direct Services
                  </span>
                </div>
                {bookingLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-2 text-xs font-semibold transition-all hover:bg-saffron-50/60 ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/40" : "text-stone-700 hover:text-saffron-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Travel Info Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setTravelDropdownOpen(true)}
              onMouseLeave={() => setTravelDropdownOpen(false)}
            >
              <button
                className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1 ${
                  pathname.startsWith("/travel") && !isLocalBookingPage
                    ? "text-saffron-600 bg-saffron-50/50"
                    : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
                }`}
                aria-haspopup="true"
                aria-expanded={travelDropdownOpen}
              >
                Travel Info
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    travelDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Travel Info Panel */}
              <div
                inert={!travelDropdownOpen}
                className={`absolute left-0 mt-1 w-56 bg-white border border-stone-150 rounded-2xl shadow-xl py-3 z-50 transition-all duration-250 ${
                  travelDropdownOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }`}
              >
                <div className="px-4 py-1.5 border-b border-stone-50 mb-1.5">
                  <span className="text-[10px] font-bold tracking-widest text-stone-400 uppercase">
                    Logistics & Prep
                  </span>
                </div>
                {travelLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-2 text-xs font-semibold transition-all hover:bg-saffron-50/60 ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/40" : "text-stone-700 hover:text-saffron-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Local Booking Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={() => setLocalBookingDropdownOpen(true)}
              onMouseLeave={() => setLocalBookingDropdownOpen(false)}
              onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setLocalBookingDropdownOpen(false); }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setLocalBookingDropdownOpen(false);
                  event.currentTarget.querySelector("button")?.focus();
                }
              }}
            >
              <button
                type="button"
                onClick={() => setLocalBookingDropdownOpen(true)}
                aria-expanded={localBookingDropdownOpen}
                aria-controls="desktop-local-booking-links"
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-emerald-700 ${isLocalBookingPage ? "bg-emerald-100" : "bg-emerald-50"}`}
              >
                Local Booking
                <svg aria-hidden="true" className={`h-4 w-4 transition-transform ${localBookingDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="desktop-local-booking-links" inert={!localBookingDropdownOpen} className={`absolute left-0 z-50 w-52 rounded-xl border border-stone-200 bg-white py-2 shadow-xl transition-all ${localBookingDropdownOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
                <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-wide text-emerald-800">Private local services</p>
                {localBookingLinks.map((link) => (
                  <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => setLocalBookingDropdownOpen(false)} className={`block px-4 py-2.5 text-sm font-semibold hover:bg-emerald-50 ${pathname === link.href ? "bg-emerald-50 text-emerald-800" : "text-stone-700"}`}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/faq"
              className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                pathname === "/faq"
                  ? "text-saffron-600 bg-saffron-50/50"
                  : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
              }`}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className={`px-2 py-2 rounded-lg text-sm font-semibold transition-all ${
                pathname === "/contact"
                  ? "text-saffron-600 bg-saffron-50/50"
                  : "text-stone-700 hover:text-saffron-600 hover:bg-stone-50"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Quick Action Book Button */}
          <div className="hidden xl:flex shrink-0 items-center">
            <a
              href="https://www.maavaishnodevi.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-saffron hover:bg-gradient-gold text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              Official Shrine Board Site
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-700 p-2 rounded-lg hover:bg-stone-100 focus:outline-none transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Scrolling Advisory Bar (Styled below main Nav) */}
      <div className="bg-gold-500 text-stone-900 py-1.5 px-4 text-xs font-bold overflow-hidden border-b border-gold-600/10 shadow-xs relative">
        <div className="max-w-7xl mx-auto flex items-center">
          <span className="bg-crimson-700 text-white text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-xs flex-shrink-0 mr-4 shadow-sm">
            LATEST ADVISORY
          </span>
          <div className="w-full overflow-hidden whitespace-nowrap motion-reduce:whitespace-normal">
            <div className="inline-block motion-safe:animate-marquee hover:[animation-play-state:paused]">
              📢 RFID Cards are MANDATORY for all Yatris. Collect your card immediately upon arrival at Katra. • Online registration is highly recommended to avoid counter queues. • Helicopter & Room bookings should only be done via the official website. • Heavy rain may affect ropeway services, please check status beforehand.
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`xl:hidden fixed inset-0 z-60 bg-stone-900/40 backdrop-blur-xs transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          id="mobile-navigation"
          inert={!mobileMenuOpen}
          className={`fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl pb-6 px-5 overflow-y-auto overscroll-contain z-50 transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 mb-4 flex items-center justify-between border-b border-stone-100 bg-white py-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 relative overflow-hidden rounded-full border border-stone-200 bg-white flex-shrink-0">
                <Image
                  src="/finallogo.png"
                  alt="Mata Vaishno Devi Guide Logo"
                  fill
                  sizes="24px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-bold text-gradient-saffron font-display">MENU</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full text-stone-600 hover:bg-stone-50 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-saffron-700"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-2">
            <Link
              href="/"
              className={`block py-2 text-base font-bold rounded-lg px-3 transition-colors ${
                pathname === "/" ? "bg-saffron-50 text-saffron-600" : "text-stone-700 hover:bg-stone-50"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`block py-2 text-base font-bold rounded-lg px-3 transition-colors ${
                pathname === "/about" ? "bg-saffron-50 text-saffron-600" : "text-stone-700 hover:bg-stone-50"
              }`}
            >
              About Yatra
            </Link>

            {/* Guides Section Mobile Accordion */}
            <div className="border-t border-stone-50 pt-2">
              <button
                onClick={() => setGuidesDropdownOpen(!guidesDropdownOpen)}
                aria-expanded={guidesDropdownOpen}
                aria-controls="mobile-guides-links"
                className="w-full flex items-center justify-between py-2 text-base font-bold text-stone-700 px-3 rounded-lg hover:bg-stone-50"
              >
                <span>Yatra Guides</span>
                <svg
                  className={`w-4 h-4 text-stone-400 transition-transform ${
                    guidesDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                id="mobile-guides-links"
                hidden={!guidesDropdownOpen}
                className="mt-1 border-l border-saffron-100 py-1 pl-4"
              >
                {guidesLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/50" : "text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Online Booking Section Mobile Accordion */}
            <div className="border-t border-stone-50 pt-2">
              <button
                onClick={() => setBookingDropdownOpen(!bookingDropdownOpen)}
                aria-expanded={bookingDropdownOpen}
                aria-controls="mobile-booking-links"
                className="w-full flex items-center justify-between py-2 text-base font-bold text-stone-700 px-3 rounded-lg hover:bg-stone-50"
              >
                <span>Online Booking</span>
                <svg
                  className={`w-4 h-4 text-stone-400 transition-transform ${
                    bookingDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                id="mobile-booking-links"
                hidden={!bookingDropdownOpen}
                className="mt-1 border-l border-saffron-100 py-1 pl-4"
              >
                {bookingLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/50" : "text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Travel Info Mobile Accordion */}
            <div className="border-t border-stone-50 pt-2">
              <button
                onClick={() => setTravelDropdownOpen(!travelDropdownOpen)}
                aria-expanded={travelDropdownOpen}
                aria-controls="mobile-travel-links"
                className="w-full flex items-center justify-between py-2 text-base font-bold text-stone-700 px-3 rounded-lg hover:bg-stone-50"
              >
                <span>Travel Info</span>
                <svg
                  className={`w-4 h-4 text-stone-400 transition-transform ${
                    travelDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                id="mobile-travel-links"
                hidden={!travelDropdownOpen}
                className="mt-1 border-l border-saffron-100 py-1 pl-4"
              >
                {travelLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block py-2 px-3 text-sm font-semibold rounded-md transition-colors ${
                      pathname === link.href ? "text-saffron-600 bg-saffron-50/50" : "text-stone-600 hover:bg-stone-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Local Booking Mobile Accordion */}
            <div className="border-t border-stone-50 pt-2">
              <button type="button" onClick={() => setLocalBookingDropdownOpen(!localBookingDropdownOpen)} aria-expanded={localBookingDropdownOpen} aria-controls="mobile-local-booking-links" className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-base font-bold text-emerald-800 hover:bg-emerald-100 ${isLocalBookingPage ? "bg-emerald-100" : "bg-emerald-50"}`}>
                <span>Local Booking</span>
                <svg aria-hidden="true" className={`h-4 w-4 transition-transform ${localBookingDropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="mobile-local-booking-links" hidden={!localBookingDropdownOpen} className="mt-1 border-l border-emerald-200 py-1 pl-4">
                {localBookingLinks.map((link) => (
                  <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} onClick={() => { setMobileMenuOpen(false); setLocalBookingDropdownOpen(false); }} className={`block min-h-11 rounded-md px-3 py-2 text-sm font-semibold ${pathname === link.href ? "bg-emerald-50 text-emerald-800" : "text-stone-700 hover:bg-stone-50"}`}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/faq"
              className={`block py-2 text-base font-bold rounded-lg px-3 transition-colors ${
                pathname === "/faq" ? "bg-saffron-50 text-saffron-600" : "text-stone-700 hover:bg-stone-50"
              }`}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className={`block py-2 text-base font-bold rounded-lg px-3 transition-colors ${
                pathname === "/contact" ? "bg-saffron-50 text-saffron-600" : "text-stone-700 hover:bg-stone-50"
              }`}
            >
              Contact
            </Link>

            <div className="pt-6 mt-6 border-t border-stone-100">
              <a
                href="https://www.maavaishnodevi.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center bg-gradient-saffron text-white text-sm font-bold py-3 rounded-full shadow-md hover:bg-saffron-700 transition-colors"
              >
                Official Shrine Board Site
              </a>
              <div className="mt-4 text-center">
                <a href={shrineContacts.tollFree.href} className="text-xs font-semibold text-stone-500 hover:text-stone-800">
                  📞 Shrine Board help: {shrineContacts.tollFree.value}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
