"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { SiteHeader } from "./SiteHeader";

const TAG_ITEMS = [
  "LuxuryOffice",
  "WorkspaceInnovation",
  "OfficeDesign",
  "SmartOffice",
] as const;

export default function HeroSection() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Proportional design unit: equals 1px at 818px reference width, scales smoothly up for 1280-1920px desktops
  const heroStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <section
      id="home"
      aria-label="JS Engineers Hero"
      style={heroStyle}
      className="relative w-full min-h-screen sm:h-[calc(716*var(--u))] sm:min-h-[100dvh] overflow-hidden select-none bg-[#087837]"
    >
      {/* Full-bleed high-resolution architectural background */}
      <Image
        src="/images/hero-bg.png"
        alt="Modern curved architectural commercial and residential building against a clear blue sky"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-bottom pointer-events-none"
      />

      {/* Foreground UI container */}
      <div className="relative z-10 mx-auto w-full h-full px-5 sm:px-[calc(21*var(--u))]">
        <SiteHeader defaultActive="Home" />

        {/* Hero Main Copy & Actions */}
        <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between mt-10 sm:mt-[calc(50*var(--u))]">
          {/* Left Column: Headline & Primary CTA */}
          <div className="sm:max-w-[calc(460*var(--u))] animate-hero-fade-up">
            <h1 className="text-[48px] leading-[1.06] sm:text-[calc(69*var(--u))] font-light sm:leading-[calc(73*var(--u))] tracking-[-0.012em] text-white">
              Elevate Your
              <br />
              Workspace
            </h1>

            <div className="mt-5 sm:mt-[calc(21*var(--u))]">
              <a
                href="#start-project"
                className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(26*var(--u))] sm:px-[calc(17*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(10*var(--u))] font-medium leading-none tracking-[-0.005em] shadow-[0_2px_8px_rgba(0,0,0,0.16)] transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Your Project
              </a>
            </div>
          </div>

          {/* Right Column: Description & Category Tags */}
          <div
            className="mt-8 sm:mt-[calc(18*var(--u))] sm:mr-[calc(9*var(--u))] max-w-[280px] sm:max-w-none sm:w-[calc(225*var(--u))] animate-hero-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            <p className="text-[14px] leading-[1.4] sm:text-[calc(13*var(--u))] font-light sm:leading-[calc(17.5*var(--u))] tracking-[-0.015em] text-white/92">
              ARCHI delivers high-end residential
              <br />
              developments with a focus on
              <br />
              quality, detail, and modern living.
            </p>

            <div className="mt-3.5 sm:mt-[calc(15*var(--u))] flex flex-wrap gap-x-1.5 gap-y-1.5 sm:gap-x-[calc(5*var(--u))] sm:gap-y-[calc(3*var(--u))]">
              {TAG_ITEMS.map((tag) => {
                const isSelected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setSelectedTag((prev) => (prev === tag ? null : tag))
                    }
                    className={`inline-flex items-center justify-center h-7 px-3 sm:h-[calc(22*var(--u))] sm:px-[calc(10.5*var(--u))] rounded-full text-[11px] sm:text-[calc(9.5*var(--u))] font-light leading-none tracking-[0.005em] border transition-all duration-200 backdrop-blur-[2px] cursor-pointer ${
                      isSelected
                        ? "border-[#0c9b49] bg-[#087837]/65 text-white"
                        : "border-white/25 bg-white/[0.03] text-white/85 hover:border-[#0c9b49]/80 hover:bg-[#087837]/35 hover:text-white"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
