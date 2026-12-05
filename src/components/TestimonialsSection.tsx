"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

interface Testimonial {
  id: string;
  rating: string;
  quote: [string, string, string, string];
  author: string;
  role: string;
  company: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "getz-pharma",
    rating: "4.9",
    quote: [
      '"JS Interiors delivered our',
      "sterile HVAC and firefighting",
      "systems with remarkable",
      'precision and reliability."',
    ],
    author: "Facilities Engineering",
    role: "Sterile HVAC & Fire Safety",
    company: "Getz Pharma",
    avatar: "/images/avatar-anis.png",
  },
  {
    id: "medtronic",
    rating: "4.9",
    quote: [
      '"From AHU and FCU setups to',
      "proactive maintenance in",
      "Karachi, their team keeps",
      'our critical spaces online."',
    ],
    author: "Operations Management",
    role: "AHU & FCU Care Partner",
    company: "Medtronic",
    avatar: "/images/avatar-anis.png",
  },
  {
    id: "gulahmed",
    rating: "4.9",
    quote: [
      '"Across flagship retail and',
      "production spaces, JS delivers",
      "consistent HVAC and fire",
      'safety performance on time."',
    ],
    author: "Project Engineering",
    role: "HVAC & Fire Protection",
    company: "Gul Ahmed",
    avatar: "/images/avatar-anis.png",
  },
];

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-3.5 h-3.5 sm:w-[calc(13*var(--u))] sm:h-[calc(13*var(--u))]"
    >
      {direction === "left" ? (
        <path
          d="M13 8H3M3 8L7 4M3 8L7 12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M3 8H13M13 8L9 4M13 8L9 12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      aria-label="What Our Clients Say"
      style={sectionStyle}
      className="relative w-full bg-[#fef8f1] text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 py-14 sm:px-[calc(28*var(--u))] sm:pt-[calc(76*var(--u))] sm:pb-[calc(82*var(--u))]">
        {/* Top Split: Rating + Controls on Left, Quote + Author on Right */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[calc(265*var(--u))_1fr] sm:gap-0 items-start">
          {/* Left Column */}
          <div>
            <p className="text-xs sm:text-[calc(11.5*var(--u))] font-medium leading-none text-[#6e3d22]">
              What Our Clients Say
            </p>

            <div className="mt-8 sm:mt-[calc(47*var(--u))] flex items-center gap-3 sm:gap-[calc(15*var(--u))]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex items-center justify-center w-7 h-7 sm:w-[calc(24*var(--u))] sm:h-[calc(24*var(--u))] text-[#231f20] hover:text-[#6e3d22] transition-colors cursor-pointer"
              >
                <ArrowIcon direction="left" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex items-center justify-center w-8 h-8 sm:w-[calc(29*var(--u))] sm:h-[calc(29*var(--u))] rounded-full bg-gradient-to-r from-[#6e3d22] to-[#c49e55] text-white hover:brightness-110 transition-all cursor-pointer"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>

            <div className="mt-8 sm:mt-[calc(42*var(--u))]">
              <p className="text-5xl sm:text-[calc(62*var(--u))] font-light leading-none tracking-[-0.025em] text-[#231f20]">
                {current.rating}
              </p>
              <p className="mt-3 sm:mt-[calc(13*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] leading-none">
                <span className="font-normal text-[#231f20]/65">Rated </span>
                <span className="font-medium text-[#231f20]">
                  by 120+ clients in Pakistan.
                </span>
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <blockquote className="text-[26px] leading-[1.15] sm:text-[calc(34*var(--u))] sm:leading-[calc(37.5*var(--u))] font-light tracking-[-0.014em] text-[#231f20]">
              {current.quote.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </blockquote>

            <div className="mt-8 sm:mt-[calc(26*var(--u))] flex flex-wrap items-center justify-between gap-4 sm:pr-[calc(16*var(--u))]">
              <div className="flex items-center gap-3 sm:gap-[calc(14*var(--u))]">
                <div className="relative w-12 h-12 sm:w-[calc(46*var(--u))] sm:h-[calc(46*var(--u))] rounded-full overflow-hidden shrink-0 bg-[#ede5d8]">
                  <Image
                    src={current.avatar}
                    alt={current.author}
                    fill
                    quality={100}
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-[calc(15.5*var(--u))] font-light leading-tight text-[#111111]">
                    {current.author}
                  </p>
                  <p className="mt-0.5 sm:mt-[calc(3*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-light leading-tight text-[#444444]">
                    {current.role}
                  </p>
                </div>
              </div>

              <span className="text-base sm:text-[calc(16.5*var(--u))] font-medium tracking-[-0.02em] text-[#111111]">
                {current.company}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Logos Row */}
        <div className="mt-12 sm:mt-[calc(41*var(--u))]">
          <p className="text-xs sm:text-[calc(12*var(--u))] font-normal leading-none text-[#111111]">
            Trusted by leading brands across Pakistan
          </p>

          <div className="mt-7 sm:mt-[calc(28*var(--u))] flex flex-wrap items-center justify-between gap-6 sm:gap-0 sm:px-[calc(11*var(--u))] sm:pr-[calc(16*var(--u))]">
            {[
              "GETZ PHARMA",
              "Medtronic",
              "KFC",
              "Gul Ahmed",
              "Abbott",
              "Allied Bank",
              "PC Hotel",
            ].map((brand) => (
              <span
                key={brand}
                className="text-sm sm:text-[calc(13.5*var(--u))] font-medium leading-none tracking-[-0.015em] text-[#231f20]/80"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
