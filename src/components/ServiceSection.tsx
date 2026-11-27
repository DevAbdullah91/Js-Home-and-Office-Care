"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
}

const SERVICES: ServiceItem[] = [
  {
    id: "hvac-systems",
    number: "01.",
    title: "HVAC & Climate Care",
    description:
      "Backed by JS Engineers, we design, install, and maintain chillers, AHUs, FCUs, VRF/VRV units, and SMACNA-compliant ducting—delivering silent indoor comfort and peak energy efficiency for homes and corporate offices.",
    tags: ["Chillers&AHU", "VRFSystems", "DuctFabrication", "PreventiveCare"],
  },
  {
    id: "firefighting-safety",
    number: "02.",
    title: "Firefighting & Safety",
    description:
      "Civil Defense approved and NFPA-compliant fire sprinklers, smoke detection, alarm networks, and hydrant suppression engineered to safeguard residents, employees, and commercial assets around the clock.",
    tags: ["NFPAStandards", "SmokeDetection", "FireSprinklers", "24/7Safety"],
  },
  {
    id: "plumbing-automation",
    number: "03.",
    title: "Plumbing & Automation",
    description:
      "Complete domestic and commercial plumbing networks, pump rooms, and smart Building Automation Systems (BAS), IoT monitoring, and CCTV security tailored for seamless home and office management.",
    tags: ["SmartBAS", "PlumbingWorks", "CCTVSecurity", "Home&Office"],
  },
];

export default function ServiceSection() {
  const [openId, setOpenId] = useState<string | null>("hvac-systems");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <section
      id="services"
      aria-label="Services"
      style={sectionStyle}
      className="relative w-full bg-white text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 py-12 sm:px-[calc(24*var(--u))] sm:pt-[calc(24*var(--u))] sm:pb-[calc(74*var(--u))]">
        {/* Top Row: Eyebrow + Right-Aligned Statement */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <span className="text-xs sm:text-[calc(11*var(--u))] font-medium leading-none tracking-[-0.01em] text-[#087837]">
            Service
          </span>

          <h2 className="text-[28px] leading-[1.08] sm:text-[calc(35*var(--u))] sm:leading-[calc(36.5*var(--u))] font-light tracking-[-0.02em] text-[#231f20] sm:text-right sm:mr-[calc(4*var(--u))]">
            Complete MEP &amp; care
            <br />
            solutions for homes and
            <br />
            workspaces, from survey
            <br />
            to maintenance.
          </h2>
        </div>

        {/* Main Content: Left Accordion + Right Studio Image */}
        <div className="mt-10 sm:mt-[calc(48*var(--u))] flex flex-col justify-between gap-8 lg:gap-0 sm:flex-row sm:items-start">
          {/* Left Accordion Column */}
          <div className="w-full sm:w-[calc(385*var(--u))]">
            {SERVICES.map((item, idx) => {
              const isOpen = openId === item.id;
              const isLast = idx === SERVICES.length - 1;

              return (
                <div
                  key={item.id}
                  className={
                    !isLast ? "border-b border-[#eaeaea]" : undefined
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`w-full flex items-center justify-between text-left cursor-pointer group transition-colors ${
                      idx === 0
                        ? "pt-[calc(4*var(--u))] pb-3 sm:pb-[calc(16*var(--u))]"
                        : "py-6 sm:pt-[calc(31*var(--u))] sm:pb-[calc(29*var(--u))]"
                    } ${isOpen ? "border-b border-[#eaeaea]" : ""}`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-[calc(26*var(--u))]">
                      <span className="text-xs sm:text-[calc(11.5*var(--u))] font-medium text-[#087837] w-5 sm:w-[calc(20*var(--u))] shrink-0">
                        {item.number}
                      </span>
                      <span className="text-xl sm:text-[calc(22.5*var(--u))] font-light leading-tight tracking-[-0.015em] text-[#231f20] group-hover:text-[#087837] transition-colors">
                        {item.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="text-base sm:text-[calc(15*var(--u))] font-light text-[#087837] pr-1 sm:pr-[calc(4*var(--u))] leading-none"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {/* Accordion Body */}
                  {isOpen && (
                    <div className="pt-5 pb-5 sm:pt-[calc(28*var(--u))] sm:pb-[calc(24*var(--u))]">
                      <p className="text-xs leading-relaxed sm:text-[calc(10.5*var(--u))] sm:leading-[calc(13.8*var(--u))] font-light tracking-[-0.005em] text-[#5c5c5c]">
                        {item.description}
                      </p>

                      <div className="mt-4 sm:mt-[calc(15*var(--u))] flex flex-wrap gap-1.5 sm:gap-x-[calc(5*var(--u))] sm:gap-y-[calc(5*var(--u))] sm:max-w-[calc(260*var(--u))]">
                        {item.tags.map((tag) => {
                          const isSelected = selectedTag === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() =>
                                setSelectedTag((prev) =>
                                  prev === tag ? null : tag
                                )
                              }
                              className={`inline-flex items-center justify-center h-6 px-3 sm:h-[calc(22*var(--u))] sm:px-[calc(12*var(--u))] rounded-full text-[10px] sm:text-[calc(8.8*var(--u))] font-light leading-none border transition-colors cursor-pointer ${
                                isSelected
                                  ? "border-[#087837] bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white"
                                  : "border-[#cfcfcf] bg-transparent text-[#231f20]/70 hover:border-[#0c9b49] hover:text-[#087837]"
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Office Studio Image */}
          <div className="relative w-full h-[380px] sm:w-[calc(318*var(--u))] sm:h-[calc(376*var(--u))] sm:mr-[calc(7*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] shrink-0">
            <Image
              src="/images/service-office.png"
              alt="Bright open-concept architectural studio office with high skylight ceilings and art wall"
              fill
              quality={100}
              sizes="(max-width: 640px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
