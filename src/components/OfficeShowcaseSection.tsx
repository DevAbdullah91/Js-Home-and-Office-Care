"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { JsEngineersLogo, JsMarkWatermark } from "./JsEngineersLogo";

const SLIDES = [
  "Complete residential and corporate MEP maintenance backed by JS Engineers' 25+ years in Pakistan.",
  "Precision HVAC chillers, VRF, AHU, and ducting engineered for silent efficiency and comfort.",
  "NFPA-compliant firefighting, smoke detection, and plumbing upgrades across Karachi & Islamabad.",
  "Scheduled preventive maintenance contracts keeping homes, offices, and flagship outlets online 24/7.",
] as const;

export default function OfficeShowcaseSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <section
      id="projects"
      aria-label="Premium Office Spaces"
      style={sectionStyle}
      className="relative w-full bg-white text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 pt-16 pb-10 sm:px-[calc(24*var(--u))] sm:pt-[calc(79*var(--u))] sm:pb-[calc(34*var(--u))]">
        {/* Top Row: Display Heading + Supporting Copy */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <h2 className="text-[32px] leading-[1.06] sm:text-[calc(35.5*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.018em] text-[#231f20] sm:max-w-[calc(365*var(--u))]">
            Engineered home &amp;
            <br />
            office care built for
            <br />
            modern spaces.
          </h2>

          <p className="text-[13px] leading-[1.35] sm:mt-[calc(28*var(--u))] sm:mr-[calc(7*var(--u))] sm:w-[calc(185*var(--u))] sm:text-[calc(10.5*var(--u))] sm:leading-[calc(13.8*var(--u))] font-light tracking-[-0.01em] text-[#231f20]/85">
            JS Engineers keeps homes, corporate towers, and retail spaces running
            safely, efficiently, and comfortably year-round.
          </p>
        </div>

        {/* Bottom Row: 4 Staggered Bottom-Aligned Showcase Cards */}
        <div className="mt-10 sm:mt-[calc(41*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-4 sm:items-end sm:gap-[calc(8*var(--u))]">
          {/* Card 1: Corporate MEP Care */}
          <article className="flex flex-col rounded-xl sm:rounded-[calc(10*var(--u))] bg-[#231f20] p-2 sm:p-[calc(6*var(--u))] h-[360px] sm:h-[calc(276*var(--u))] transition-transform duration-300 hover:-translate-y-1">
            <h3 className="px-2 pt-2 pb-3 sm:px-[calc(6*var(--u))] sm:pt-[calc(6*var(--u))] sm:pb-[calc(11*var(--u))] text-lg sm:text-[calc(13*var(--u))] sm:leading-[calc(15*var(--u))] font-light tracking-[-0.01em] text-white">
              HVAC &amp;
              <br />
              Chiller Care
            </h3>
            <div className="relative flex-1 w-full overflow-hidden rounded-lg sm:rounded-[calc(7*var(--u))]">
              <Image
                src="/images/card-skyline.png"
                alt="Skyline Tower Office modern glass high-rise building"
                fill
                quality={100}
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </article>

          {/* Card 2: JS Engineers Brand & Carousel Card */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-xl sm:rounded-[calc(10*var(--u))] bg-gradient-to-br from-[#065f2b] via-[#087837] to-[#0c9b49] p-4 sm:p-[calc(12*var(--u))] h-[210px] sm:h-[calc(157*var(--u))] text-white transition-transform duration-300 hover:-translate-y-1">
            {/* Oversized Top-Right Watermark */}
            <JsMarkWatermark className="pointer-events-none absolute -top-2 -right-2 w-28 h-20 sm:top-[calc(-6*var(--u))] sm:right-[calc(-8*var(--u))] sm:w-[calc(88*var(--u))] sm:h-[calc(56*var(--u))]" />

            {/* Top-Left Brand Lockup */}
            <div className="relative z-10 mt-0.5 sm:mt-[calc(1*var(--u))]">
              <JsEngineersLogo
                variant="light"
                showBoxBorder
                className="h-5 sm:h-[calc(21*var(--u))]"
              />
            </div>

            {/* Lower Centered Copy + Progress Bars */}
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-center text-xs sm:text-[calc(7.6*var(--u))] sm:leading-[calc(10.2*var(--u))] font-light text-white/95 px-1">
                {SLIDES[activeSlide]}
              </p>

              <div
                className="mt-3 sm:mt-[calc(11*var(--u))] flex items-center justify-center gap-1.5 sm:gap-[calc(4*var(--u))]"
                role="tablist"
                aria-label="Highlight slides"
              >
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === idx}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-[2px] w-5 sm:h-[calc(1.5*var(--u))] sm:w-[calc(15*var(--u))] rounded-full transition-colors cursor-pointer ${
                      activeSlide === idx
                        ? "bg-white/65"
                        : "bg-white/25 hover:bg-white/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </article>

          {/* Card 3: Collaborative Office + Average Rating */}
          <article className="relative overflow-hidden rounded-xl sm:rounded-[calc(10*var(--u))] h-[340px] sm:h-[calc(260*var(--u))] transition-transform duration-300 hover:-translate-y-1">
            <Image
              src="/images/card-workspace.png"
              alt="Collaborative team meeting inside a bright loft workspace"
              fill
              quality={100}
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover"
            />

            {/* Top-Right View Details Button */}
            <a
              href="#details"
              onClick={(e) => e.preventDefault()}
              className="absolute top-3 right-3 sm:top-[calc(9*var(--u))] sm:right-[calc(9*var(--u))] z-10 inline-flex items-center justify-center h-7 px-4 sm:h-[calc(20*var(--u))] sm:px-[calc(11*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(8*var(--u))] font-medium leading-none shadow-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.03]"
            >
              View Details
            </a>

            {/* Bottom-Left Floating Rating Card */}
            <div className="absolute bottom-2 left-2 sm:bottom-[calc(6*var(--u))] sm:left-[calc(6*var(--u))] z-10 flex flex-col justify-between rounded-lg sm:rounded-[calc(8*var(--u))] bg-white p-3 sm:px-[calc(9*var(--u))] sm:pt-[calc(10*var(--u))] sm:pb-[calc(8*var(--u))] w-[124px] h-[142px] sm:w-[calc(87*var(--u))] sm:h-[calc(106*var(--u))] shadow-sm">
              <div>
                <p className="text-[10px] sm:text-[calc(7.1*var(--u))] font-normal leading-tight text-[#231f20]/80">
                  Client Rating
                </p>
                <p className="mt-1 sm:mt-[calc(4*var(--u))] text-3xl sm:text-[calc(23*var(--u))] font-normal leading-none tracking-[-0.02em] text-[#231f20]">
                  4.9
                </p>
              </div>

              <a
                href="#testimonials"
                className="inline-flex items-center justify-center w-full h-6 sm:h-[calc(17*var(--u))] rounded-full border border-[#087837]/50 text-[10px] sm:text-[calc(6.8*var(--u))] font-medium leading-none text-[#087837] transition-colors duration-200 hover:bg-[#087837] hover:text-white hover:border-[#087837]"
              >
                See all
              </a>
            </div>
          </article>

          {/* Card 4: About Us */}
          <article className="flex flex-col rounded-xl sm:rounded-[calc(10*var(--u))] bg-[#231f20] p-2 sm:p-[calc(6*var(--u))] h-[390px] sm:h-[calc(299*var(--u))] transition-transform duration-300 hover:-translate-y-1">
            <h3 className="px-2 pt-2.5 pb-3 sm:px-[calc(6*var(--u))] sm:pt-[calc(9*var(--u))] sm:pb-[calc(10*var(--u))] text-lg sm:text-[calc(13*var(--u))] leading-none font-light tracking-[-0.01em] text-white">
              About JS
            </h3>
            <div className="relative w-full flex-1 overflow-hidden rounded-lg sm:rounded-[calc(7*var(--u))]">
              <Image
                src="/images/card-about.png"
                alt="JS Engineers commercial workspace and MEP systems team"
                fill
                quality={100}
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <p className="px-1 pt-3 pb-2 sm:px-[calc(4*var(--u))] sm:pt-[calc(10*var(--u))] sm:pb-[calc(6*var(--u))] text-[11px] sm:text-[calc(7.5*var(--u))] sm:leading-[calc(10*var(--u))] font-light text-white/90">
              Owned by JS Engineers—1,000+ MEP, HVAC, and facility care projects
              completed across Pakistan since 1999.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
