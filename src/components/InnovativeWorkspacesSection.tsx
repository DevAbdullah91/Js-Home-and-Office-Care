"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

interface WorkspaceCard {
  id: string;
  title: string;
  multilineTitle?: [string, string];
  subtitle?: string;
  image: string;
  alt: string;
  wide?: boolean;
}

const WORKSPACE_CARDS: WorkspaceCard[] = [
  {
    id: "workspace-1",
    title: "Corporate Office & Facility Care",
    subtitle:
      "End-to-end HVAC, electrical, and smart workplace upkeep engineered for zero downtime.",
    image: "/images/workspace-card-1.png",
    alt: "Open-plan modern corporate office maintained with integrated HVAC and lighting systems",
    wide: true,
  },
  {
    id: "workspace-2",
    title: "Residential & Villa MEP Care",
    multilineTitle: ["Residential &", "Villa Care"],
    image: "/images/workspace-card-2.png",
    alt: "Modern interior environment featuring precision climate control and LED illumination",
  },
  {
    id: "workspace-3",
    title: "Preventive Maintenance Plans",
    multilineTitle: ["Preventive", "Maintenance"],
    image: "/images/workspace-card-3.png",
    alt: "Clean climate-controlled workspace backed by JS Engineers preventive servicing",
  },
];

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-3.5 h-3.5 sm:w-[calc(11*var(--u))] sm:h-[calc(11*var(--u))] text-[#087837] group-hover:text-white transition-all duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function InnovativeWorkspacesSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <section
      id="about"
      aria-label="Innovative Workspaces"
      style={sectionStyle}
      className="relative w-full bg-white text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 pt-12 pb-10 sm:px-[calc(24*var(--u))] sm:pt-[calc(58*var(--u))] sm:pb-[calc(30*var(--u))]">
        {/* Top Row: Heading + Supporting Copy */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <h2 className="text-[30px] leading-[1.06] sm:text-[calc(34*var(--u))] sm:leading-[calc(35*var(--u))] font-light tracking-[-0.02em] text-[#231f20] sm:max-w-[calc(390*var(--u))]">
            Dependable spaces
            <br />
            maintained for modern
            <br />
            living &amp; work.
          </h2>

          <p className="text-[13px] leading-[1.35] sm:mt-[calc(23*var(--u))] sm:mr-[calc(26*var(--u))] sm:w-[calc(188*var(--u))] sm:text-[calc(10.2*var(--u))] sm:leading-[calc(13.5*var(--u))] font-light tracking-[-0.01em] text-[#231f20]/85">
            Delivering residential and commercial MEP care with precision and
            reliability—keeping HVAC, plumbing, and safety systems peak-ready.
          </p>
        </div>

        {/* Bottom Row: 3 Asymmetric Full-Bleed Workspace Cards */}
        <div className="mt-8 sm:mt-[calc(43*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-[1.54fr_1fr_1fr] sm:gap-[calc(15*var(--u))]">
          {WORKSPACE_CARDS.map((card) => {
            const isSelected = activeCard === card.id;
            return (
              <article
                key={card.id}
                onClick={() =>
                  setActiveCard((prev) => (prev === card.id ? null : card.id))
                }
                className={`group relative h-[320px] sm:h-[calc(328*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${
                  isSelected ? "ring-2 ring-[#0c9b49]" : ""
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  quality={100}
                  sizes={
                    card.wide
                      ? "(max-width: 640px) 100vw, 42vw"
                      : "(max-width: 640px) 100vw, 28vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Bottom contrast gradient for crisp legible white text */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#231f20]/90 via-[#231f20]/40 to-transparent"
                />

                {/* Top-Right Circular Arrow Button */}
                <button
                  type="button"
                  aria-label={`View ${card.title}`}
                  className="absolute top-3.5 right-3.5 sm:top-[calc(14*var(--u))] sm:right-[calc(14*var(--u))] z-10 inline-flex items-center justify-center w-9 h-9 sm:w-[calc(32*var(--u))] sm:h-[calc(32*var(--u))] rounded-full bg-white shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-gradient-to-r group-hover:from-[#087837] group-hover:to-[#0c9b49] cursor-pointer"
                >
                  <ArrowUpRightIcon />
                </button>

                {/* Bottom-Left Overlay Copy */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:px-[calc(19*var(--u))] sm:pb-[calc(16*var(--u))]">
                  <h3 className="text-lg sm:text-[calc(15.5*var(--u))] sm:leading-[calc(18*var(--u))] font-light tracking-[-0.01em] text-white">
                    {card.multilineTitle ? (
                      <>
                        {card.multilineTitle[0]}
                        <br />
                        {card.multilineTitle[1]}
                      </>
                    ) : (
                      card.title
                    )}
                  </h3>

                  {card.subtitle && (
                    <p className="mt-1.5 sm:mt-[calc(7*var(--u))] text-xs sm:text-[calc(8.4*var(--u))] sm:leading-[calc(11*var(--u))] font-light text-white/85 sm:max-w-[calc(238*var(--u))]">
                      {card.subtitle}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
