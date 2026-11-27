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
    id: "anis",
    rating: "4.8",
    quote: [
      '"From concept to completion,',
      "the ARCHI team delivered a",
      "workspace that perfectly",
      'reflects our brand identity."',
    ],
    author: "Anis Morsalin",
    role: "Head of Orbizen Studio",
    company: "Orbizen Studio",
    avatar: "/images/avatar-anis.png",
  },
  {
    id: "elena",
    rating: "4.9",
    quote: [
      '"Every architectural detail',
      "transformed how our team",
      "collaborates, creating calm",
      'focus and lasting energy."',
    ],
    author: "Elena Vance",
    role: "VP Workplace, Northstar",
    company: "Northstar Labs",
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

function NpmLogo() {
  return (
    <svg
      viewBox="0 0 54 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="npm"
      className="h-3.5 sm:h-[calc(14*var(--u))] w-auto"
    >
      <path
        d="M1 1H53V18H27V20.5H15V18H1V1Z"
        stroke="#111111"
        strokeWidth="2.2"
      />
      <path d="M5 5V15H8.5V8H11.5V15H15V5H5Z" fill="#111111" />
      <path
        d="M19 5V17.5H22.5V15H29V5H19ZM25.5 12H22.5V8H25.5V12Z"
        fill="#111111"
      />
      <path
        d="M33 5V15H36.5V8H39.5V15H42.5V8H45.5V15H49V5H33Z"
        fill="#111111"
      />
    </svg>
  );
}

function PwaLogo() {
  return (
    <svg
      viewBox="0 0 60 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PWA"
      className="h-3.5 sm:h-[calc(14*var(--u))] w-auto"
    >
      <path
        d="M2 20V3H10.5C14.2 3 16.5 5.2 16.5 8.6C16.5 12 14.2 14.2 10.5 14.2H6.2V20H2ZM6.2 10.7H10C11.6 10.7 12.5 9.9 12.5 8.6C12.5 7.3 11.6 6.5 10 6.5H6.2V10.7Z"
        fill="#111111"
      />
      <path
        d="M18 3H22.2L25.4 13.8L29.1 3H33.1L36.7 13.8L40 3H44.2L38.6 20H34.7L31.1 9.5L27.4 20H23.6L18 3Z"
        fill="#111111"
      />
      <path
        d="M42.8 20L49.5 3H53.8L59.5 20H55.1L54 16.4H48.9L47.7 20H42.8ZM49.9 13H53L51.5 7.9L49.9 13Z"
        fill="#111111"
      />
    </svg>
  );
}

function BoxLogo() {
  return (
    <svg
      viewBox="0 0 46 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="box"
      className="h-4 sm:h-[calc(19*var(--u))] w-auto"
    >
      <path
        d="M3 2V22M3 15C3 11.4 5.9 8.5 9.5 8.5C13.1 8.5 16 11.4 16 15C16 18.6 13.1 21.5 9.5 21.5C5.9 21.5 3 18.6 3 15Z"
        stroke="#111111"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="24.5"
        cy="15"
        r="6.5"
        stroke="#111111"
        strokeWidth="3.1"
      />
      <path
        d="M34 9L43 21M43 9L34 21"
        stroke="#111111"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SassLogo() {
  return (
    <svg
      viewBox="0 0 74 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sass"
      className="h-5 sm:h-[calc(24*var(--u))] w-auto"
    >
      <text
        x="2"
        y="33"
        fill="#111111"
        fontSize="31"
        fontStyle="italic"
        fontWeight="600"
        fontFamily="Georgia, 'Times New Roman', serif"
        letterSpacing="-1"
      >
        Sass
      </text>
    </svg>
  );
}

function DiggLogo() {
  return (
    <svg
      viewBox="0 0 56 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="digg"
      className="h-5 sm:h-[calc(21*var(--u))] w-auto"
    >
      {/* d */}
      <path
        d="M9 1H14V22H2V9H9V1ZM6 13V18H9V13H6Z"
        fill="#111111"
      />
      {/* i */}
      <rect x="17" y="1" width="5" height="5" fill="#111111" />
      <rect x="17" y="9" width="5" height="13" fill="#111111" />
      {/* g */}
      <path
        d="M25 9H37V29H25V24H32V22H25V9ZM30 13V18H32V13H30Z"
        fill="#111111"
      />
      {/* g */}
      <path
        d="M40 9H52V29H40V24H47V22H40V9ZM45 13V18H47V13H45Z"
        fill="#111111"
      />
    </svg>
  );
}

function MacOsLogo() {
  return (
    <span
      aria-label="macOS"
      className="text-base sm:text-[calc(17*var(--u))] font-medium leading-none tracking-[-0.025em] text-[#111111]"
    >
      macOS
    </span>
  );
}

function PimjoLogo() {
  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-[calc(5*var(--u))]">
      <svg
        viewBox="0 0 20 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-3.5 h-4 sm:w-[calc(14*var(--u))] sm:h-[calc(16*var(--u))]"
      >
        <path
          d="M10 1C5.03 1 1 5.03 1 10V21L5.8 17.5C7.05 18.45 8.48 19 10 19C14.97 19 19 14.97 19 10C19 5.03 14.97 1 10 1ZM10 13.8C7.9 13.8 6.2 12.1 6.2 10C6.2 7.9 7.9 6.2 10 6.2C12.1 6.2 13.8 7.9 13.8 10C13.8 12.1 12.1 13.8 10 13.8Z"
          fill="#111111"
        />
      </svg>
      <span className="text-sm sm:text-[calc(13.5*var(--u))] font-medium leading-none tracking-[0.02em] text-[#111111]">
        PIMJO
      </span>
    </div>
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
      className="relative w-full bg-white text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 py-14 sm:px-[calc(28*var(--u))] sm:pt-[calc(76*var(--u))] sm:pb-[calc(82*var(--u))]">
        {/* Top Split: Rating + Controls on Left, Quote + Author on Right */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[calc(265*var(--u))_1fr] sm:gap-0 items-start">
          {/* Left Column */}
          <div>
            <p className="text-xs sm:text-[calc(11.5*var(--u))] font-medium leading-none text-[#087837]">
              What Our Clients Say
            </p>

            <div className="mt-8 sm:mt-[calc(47*var(--u))] flex items-center gap-3 sm:gap-[calc(15*var(--u))]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex items-center justify-center w-7 h-7 sm:w-[calc(24*var(--u))] sm:h-[calc(24*var(--u))] text-[#231f20] hover:text-[#087837] transition-colors cursor-pointer"
              >
                <ArrowIcon direction="left" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex items-center justify-center w-8 h-8 sm:w-[calc(29*var(--u))] sm:h-[calc(29*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white hover:brightness-110 transition-all cursor-pointer"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>

            <div className="mt-8 sm:mt-[calc(42*var(--u))]">
              <p className="text-5xl sm:text-[calc(62*var(--u))] font-light leading-none tracking-[-0.025em] text-[#231f20]">
                {current.rating}
              </p>
              <p className="mt-3 sm:mt-[calc(13*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] leading-none">
                <span className="font-normal text-[#231f20]/65">Trusted </span>
                <span className="font-medium text-[#231f20]">
                  by clients worldwide.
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
                <div className="relative w-12 h-12 sm:w-[calc(46*var(--u))] sm:h-[calc(46*var(--u))] rounded-full overflow-hidden shrink-0 bg-[#eaeaea]">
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
            Working with Companys that matter
          </p>

          <div className="mt-7 sm:mt-[calc(28*var(--u))] flex flex-wrap items-center justify-between gap-6 sm:gap-0 sm:px-[calc(11*var(--u))] sm:pr-[calc(16*var(--u))]">
            <NpmLogo />
            <PwaLogo />
            <BoxLogo />
            <SassLogo />
            <DiggLogo />
            <MacOsLogo />
            <PimjoLogo />
          </div>
        </div>
      </div>
    </section>
  );
}
