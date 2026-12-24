"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function HeroSlider({ images = [], children }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-stone-950 pt-8 pb-3 md:min-h-[85vh] md:py-16">
      {/* Background Images Layer */}
      <div className="absolute inset-0 z-0">
        {images.map((src, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
              } transition-transform duration-10000`}
            >
              <Image
                src={src}
                alt={`Vaishno Devi Backdrop ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover object-center"
              />
            </div>
          );
        })}
        {/* Contrast behind the text on narrow screens and the left-aligned desktop hero */}
        <div className="absolute inset-0 bg-stone-950/30 md:hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/60 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent z-10"></div>
      </div>

      {/* Hero Content (Children) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl text-left text-white">
          {children}
        </div>
      </div>

      {/* Pagination Indicator Dots */}
      {images.length > 1 && (
        <div className="relative z-30 mt-3 flex justify-center gap-1 md:absolute md:inset-x-0 md:bottom-12 md:mt-0 md:gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="grid h-8 min-w-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:h-auto md:min-w-0"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <span aria-hidden="true" className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-saffron-500" : "w-2.5 bg-white/60"
              }`} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
