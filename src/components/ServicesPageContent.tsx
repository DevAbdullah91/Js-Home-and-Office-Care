"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { SiteHeader } from "./SiteHeader";
import { JsEngineersLogo, JsMarkWatermark } from "./JsEngineersLogo";
import CtaFooterSection from "./CtaFooterSection";

const HERO_FILTERS = [
  "HVACSystems",
  "FireSafety",
  "PlumbingWorks",
  "SmartBAS",
] as const;

const DISCIPLINES = [
  {
    id: "hvac",
    num: "01",
    name: "HVAC & Climate Control",
    tagline: "Design, supply, installation & maintenance of chillers, AHUs, FCUs & VRF.",
    turnaround: "24/7 Care & Turnkey Install",
    standard: "ASHRAE & SMACNA Compliant",
    overview:
      "We engineer precision indoor comfort for residences, corporate offices, hospitals, and retail flagships—covering central HVAC plants, VRF/VRV units, duct fabrication, and preventive servicing.",
    scope: [
      "Chillers, AHUs, FCUs & VRF/VRV installation",
      "SMACNA-compliant GI & pre-insulated ducting",
      "Airflow balancing & preventive AMC servicing",
      "Energy-efficient retrofits & troubleshooting",
    ],
    image: "/images/service-office.png",
    alt: "Climate-controlled architectural commercial office space",
  },
  {
    id: "firefighting",
    num: "02",
    name: "Firefighting & Life Safety",
    tagline: "Civil Defense approved detection, sprinkler & suppression protection.",
    turnaround: "Certified Supply & Audit",
    standard: "NFPA & Civil Defense Compliant",
    overview:
      "Complete fire protection engineered to save lives and protect property—from addressable smoke detection and alarms to UL/FM fire pumps, sprinklers, and hydrant systems.",
    scope: [
      "Automatic fire sprinklers & standpipe hydrants",
      "Addressable smoke detection & alarm panels",
      "Fire pump room installation & pressure testing",
      "Clean-agent suppression for server & IT rooms",
    ],
    image: "/images/card-skyline.png",
    alt: "High-rise building protected by integrated firefighting systems",
  },
  {
    id: "plumbing",
    num: "03",
    name: "Plumbing & Utility Piping",
    tagline: "Reliable water supply, sanitary networks & industrial pipe fabrication.",
    turnaround: "Full Supply, Fit & Test",
    standard: "ASTM / ASME Engineering Standards",
    overview:
      "JS Engineers delivers heavy-duty plumbing, MS/SS/PPR/copper pipe spools, pump stations, steam lines, and compressed-air utilities for homes and commercial facilities.",
    scope: [
      "Domestic hot/cold water & sanitary drainage",
      "MS, SS, PPR & copper pipeline fabrication",
      "Booster pumps, RO & utility water systems",
      "Leak detection, valve replacement & maintenance",
    ],
    image: "/images/workspace-card-2.png",
    alt: "Modern interior supported by concealed MEP and plumbing networks",
  },
  {
    id: "automation",
    num: "04",
    name: "Building Automation & Office Care",
    tagline: "Smart BAS, IoT monitoring, CCTV & dedicated home/office upkeep.",
    turnaround: "Scheduled & On-Demand",
    standard: "ISO-Aligned Facility Protocol",
    overview:
      "Uniting smart controls, IP surveillance, access control, and annual maintenance contracts (AMC) so homes and busy offices stay secure, efficient, and fault-free.",
    scope: [
      "Building Automation Systems (BAS) & IoT sensors",
      "IP CCTV cameras & biometric access control",
      "Preventive Home & Office Care checklists",
      "Dedicated response teams in Karachi & Islamabad",
    ],
    image: "/images/workspace-card-3.png",
    alt: "Modern workspace integrated with lighting, security, and smart controls",
  },
] as const;

const ENGAGEMENT_MODELS = [
  {
    tier: "Residential",
    title: "JS Home Care",
    timeline: "On-Demand / Plan",
    summary:
      "Complete household HVAC, electrical, plumbing, smoke detector, and CCTV care delivered by JS Engineers' trained technicians.",
    features: [
      "AC, VRF & inverter servicing & gas checks",
      "Plumbing, pump & water tank maintenance",
      "Smoke alarm, surge & CCTV safety checks",
      "Priority call-out support across major cities",
    ],
    variant: "light" as const,
  },
  {
    tier: "Most Popular",
    title: "Office & Commercial AMC",
    timeline: "Annual Contract",
    summary:
      "Scheduled preventive maintenance for corporate offices, banks, healthcare facilities, and retail outlets to eliminate downtime.",
    features: [
      "Monthly AHU, FCU, chiller & duct servicing",
      "NFPA firefighting & smoke alarm inspections",
      "Plumbing, lighting & BAS telemetry audits",
      "Guaranteed SLA response & detailed reporting",
    ],
    variant: "green" as const,
  },
  {
    tier: "Turnkey MEP",
    title: "Design & Installation",
    timeline: "Project-Based",
    summary:
      "End-to-end engineering, equipment supply, duct/pipe fabrication, and commissioning for new buildings and commercial fit-outs.",
    features: [
      "HVAC, firefighting & plumbing engineering",
      "In-house duct & steel/pipe fabrication",
      "Building Automation (BAS) & CCTV rollout",
      "Full balancing, testing & handover support",
    ],
    variant: "dark" as const,
  },
] as const;

const SECTORS = [
  "Homes & Villas",
  "Corporate Offices",
  "Pharma & Cleanrooms",
  "Retail & Hospitality",
] as const;

const FAQS = [
  {
    q: "What is JS Home & Office Care by JS Engineers?",
    a: "JS Home & Office Care is our dedicated residential and workplace division, bringing 25+ years of JS Engineers' industrial HVAC, firefighting, plumbing, and automation expertise directly to homeowners and corporate offices.",
  },
  {
    q: "Do you offer maintenance contracts for chillers, AHU, VRF & FCU systems?",
    a: "Yes. We provide tailored Annual Maintenance Contracts (AMC) and on-demand servicing for central chillers, Air Handling Units, Fan Coil Units, VRF/VRV systems, and ducting across offices and commercial buildings.",
  },
  {
    q: "Can you install Civil Defense compliant fire alarm and smoke detection systems?",
    a: "Absolutely. Our firefighting division designs, supplies, and tests addressable fire alarms, smoke detectors, sprinkler networks, and hydrant systems in strict compliance with NFPA and Civil Defense regulations.",
  },
  {
    q: "Which cities in Pakistan do your teams cover?",
    a: "With our Head Office in Karachi and Regional Office in Islamabad, JS Engineers serves residential and commercial clients across Karachi, Islamabad, Rawalpindi, Lahore, Multan, and nationwide project sites.",
  },
] as const;

export default function ServicesPageContent() {
  const [activeFilter, setActiveFilter] = useState<string>("HVACSystems");
  const [activeDisciplineId, setActiveDisciplineId] =
    useState<string>("hvac");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === activeDisciplineId) ?? DISCIPLINES[0];

  const pageStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <main
      style={pageStyle}
      className="min-h-screen w-full bg-white text-[#231f20] select-none"
    >
      {/* 1. Services Hero Banner */}
      <section
        aria-label="JS Engineers Services"
        className="relative w-full min-h-[540px] sm:h-[calc(520*var(--u))] overflow-hidden bg-[#231f20]"
      >
        <Image
          src="/images/card-skyline.png"
          alt="JS Engineers commercial high-rise architecture"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center opacity-40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#231f20]/95 via-[#231f20]/75 to-[#087837]/65"
        />

        <div className="relative z-10 mx-auto flex h-full w-full flex-col justify-between px-5 pb-12 sm:px-[calc(24*var(--u))] sm:pb-[calc(46*var(--u))]">
          <SiteHeader defaultActive="Services" />

          <div className="mt-10 flex flex-col justify-between gap-8 sm:mt-0 sm:flex-row sm:items-end">
            <div className="sm:max-w-[calc(490*var(--u))] animate-hero-fade-up">
              <span className="inline-flex items-center text-xs sm:text-[calc(10.5*var(--u))] font-medium tracking-[0.04em] uppercase text-[#0c9b49]">
                JS Home &amp; Office Care · Services
              </span>
              <h1 className="mt-3 sm:mt-[calc(10*var(--u))] text-[38px] leading-[1.06] sm:text-[calc(56*var(--u))] sm:leading-[calc(60*var(--u))] font-light tracking-[-0.02em] text-white">
                Precision HVAC.
                <br />
                Complete Facility Care.
              </h1>
              <div className="mt-5 sm:mt-[calc(20*var(--u))] flex flex-wrap items-center gap-3 sm:gap-[calc(10*var(--u))]">
                <a
                  href="#disciplines"
                  className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(18*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(10*var(--u))] font-medium leading-none shadow-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
                >
                  Explore Services
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(18*var(--u))] rounded-full border border-white/45 bg-white/[0.04] text-white text-xs sm:text-[calc(10*var(--u))] font-light leading-none backdrop-blur-[2px] transition-all duration-200 hover:border-[#0c9b49] hover:bg-[#087837]/40"
                >
                  Request a Quote
                </a>
              </div>
            </div>

            <div
              className="max-w-[300px] sm:max-w-none sm:w-[calc(240*var(--u))] animate-hero-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              <p className="text-[13px] leading-[1.45] sm:text-[calc(11.5*var(--u))] sm:leading-[calc(16*var(--u))] font-light text-white/90">
                Owned by JS Engineers—providing HVAC, firefighting, plumbing,
                building automation, and preventive home &amp; office care
                across Pakistan.
              </p>

              <div className="mt-3.5 sm:mt-[calc(14*var(--u))] flex flex-wrap gap-1.5 sm:gap-[calc(5*var(--u))]">
                {HERO_FILTERS.map((tag, idx) => {
                  const isSelected = activeFilter === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setActiveFilter(tag);
                        const mapped = DISCIPLINES[idx]?.id;
                        if (mapped) setActiveDisciplineId(mapped);
                      }}
                      className={`inline-flex items-center justify-center h-6 px-3 sm:h-[calc(21*var(--u))] sm:px-[calc(10*var(--u))] rounded-full text-[10px] sm:text-[calc(8.8*var(--u))] font-light leading-none border transition-all cursor-pointer focus-visible:outline-none ${
                        isSelected
                          ? "border-[#0c9b49] bg-[#087837]/70 text-white"
                          : "border-white/30 bg-white/[0.04] text-white/85 hover:border-[#0c9b49]"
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

      {/* 2. Interactive Discipline Explorer (Index List + Live Technical Dossier) */}
      <section
        id="disciplines"
        aria-label="Core Engineering Disciplines"
        className="w-full bg-white px-5 py-14 sm:px-[calc(24*var(--u))] sm:py-[calc(64*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              Core Disciplines
            </p>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(35*var(--u))] sm:leading-[calc(37*var(--u))] font-light tracking-[-0.02em] text-[#231f20] sm:max-w-[calc(440*var(--u))]">
              Four core divisions protecting every home &amp; office.
            </h2>
          </div>

          <p className="text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-[#231f20]/75 sm:max-w-[calc(220*var(--u))]">
            Select any engineering division to review technical deliverables,
            standards, and maintenance support.
          </p>
        </div>

        <div className="mt-8 sm:mt-[calc(36*var(--u))] grid grid-cols-1 gap-6 sm:grid-cols-[0.88fr_1.12fr] sm:gap-[calc(16*var(--u))] items-stretch">
          {/* Left Vertical Discipline Selector */}
          <div className="flex flex-col justify-between gap-2.5 sm:gap-[calc(8*var(--u))]">
            {DISCIPLINES.map((item) => {
              const isSelected = item.id === activeDiscipline.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveDisciplineId(item.id)}
                  className={`group flex flex-col justify-between text-left rounded-xl sm:rounded-[calc(11*var(--u))] p-4 sm:p-[calc(16*var(--u))] border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c9b49]/60 ${
                    isSelected
                      ? "border-[#087837] bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white shadow-sm"
                      : "border-[#e6e8e6] bg-[#fafbfa] text-[#231f20] hover:border-[#0c9b49]/60 hover:bg-[#f4f7f4]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs sm:text-[calc(10.5*var(--u))] font-medium ${
                        isSelected ? "text-white/85" : "text-[#087837]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[calc(8.5*var(--u))] font-light ${
                        isSelected ? "text-white/85" : "text-[#231f20]/55"
                      }`}
                    >
                      {item.turnaround}
                    </span>
                  </div>

                  <div className="mt-2 sm:mt-[calc(8*var(--u))]">
                    <h3 className="text-base sm:text-[calc(15.5*var(--u))] font-normal tracking-[-0.01em]">
                      {item.name}
                    </h3>
                    <p
                      className={`mt-1 sm:mt-[calc(3*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-light ${
                        isSelected ? "text-white/88" : "text-[#5c5c5c]"
                      }`}
                    >
                      {item.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Technical Dossier Card */}
          <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-[#231f20] text-white">
            <div className="relative h-[220px] sm:h-[calc(210*var(--u))] w-full overflow-hidden">
              <Image
                src={activeDiscipline.image}
                alt={activeDiscipline.alt}
                fill
                loading="eager"
                quality={100}
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231f20] via-[#231f20]/25 to-transparent"
              />
              <span className="absolute top-3 left-3 sm:top-[calc(12*var(--u))] sm:left-[calc(14*var(--u))] inline-flex items-center rounded-full bg-white/95 px-3 py-1 sm:px-[calc(10*var(--u))] sm:py-[calc(4*var(--u))] text-[10px] sm:text-[calc(8.2*var(--u))] font-medium text-[#231f20]">
                {activeDiscipline.standard}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-[calc(22*var(--u))]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-[calc(21*var(--u))] font-light tracking-[-0.015em] text-white">
                    {activeDiscipline.name}
                  </h3>
                  <span className="text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#6ee7a0]">
                    {activeDiscipline.turnaround}
                  </span>
                </div>

                <p className="mt-2.5 sm:mt-[calc(10*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14.5*var(--u))] font-light text-white/80">
                  {activeDiscipline.overview}
                </p>

                <div className="mt-5 sm:mt-[calc(18*var(--u))] grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-[calc(8*var(--u))]">
                  {activeDiscipline.scope.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 sm:gap-[calc(6*var(--u))] rounded-lg sm:rounded-[calc(7*var(--u))] bg-white/[0.04] px-3 py-2 sm:px-[calc(10*var(--u))] sm:py-[calc(7*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/90"
                    >
                      <span className="text-[#0c9b49] font-medium">✓</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 sm:mt-[calc(18*var(--u))] flex items-center justify-between border-t border-white/10 pt-4 sm:pt-[calc(14*var(--u))]">
                <span className="text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/60">
                  Ready for scope review & site assessment
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-8 px-4 sm:h-[calc(24*var(--u))] sm:px-[calc(14*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(9*var(--u))] font-medium transition-all hover:brightness-110"
                >
                  Request Scope
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Specialized Capabilities Bento Grid */}
      <section
        aria-label="Specialized Capabilities"
        className="w-full bg-[#f7f8f7] px-5 py-14 sm:px-[calc(24*var(--u))] sm:py-[calc(58*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              Technical Edge
            </p>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(34*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.02em] text-[#231f20]">
              Every system engineered to work in quiet harmony.
            </h2>
          </div>
        </div>

        <div className="mt-8 sm:mt-[calc(30*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-[calc(12*var(--u))]">
          {/* Wide Charcoal Card: Smart Engineering */}
          <article className="sm:col-span-7 relative overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-[#231f20] p-6 sm:p-[calc(24*var(--u))] min-h-[200px] sm:min-h-[calc(195*var(--u))] text-white flex flex-col justify-between">
            <JsMarkWatermark className="pointer-events-none absolute -bottom-4 -right-4 w-32 h-32 sm:w-[calc(110*var(--u))] sm:h-[calc(110*var(--u))] text-white/[0.05]" />
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-[calc(10*var(--u))] font-medium text-[#0c9b49]">
                01 / SMART BAS &amp; IOT
              </span>
              <span className="text-xl sm:text-[calc(22*var(--u))] font-light text-white/90">
                24/7 Care
              </span>
            </div>
            <div className="mt-6 sm:mt-[calc(20*var(--u))] sm:max-w-[calc(360*var(--u))]">
              <h3 className="text-xl sm:text-[calc(19*var(--u))] font-light text-white">
                Intelligent Controls &amp; Preventive Diagnostics
              </h3>
              <p className="mt-2 sm:mt-[calc(6*var(--u))] text-xs sm:text-[calc(10*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-white/78">
                Building automation and IoT telemetry keep HVAC temperatures,
                fire panels, and power systems monitored before faults occur.
              </p>
            </div>
          </article>

          {/* Green Gradient Card: Energy */}
          <article className="sm:col-span-5 relative overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-gradient-to-br from-[#065f2b] via-[#087837] to-[#0c9b49] p-6 sm:p-[calc(24*var(--u))] min-h-[200px] sm:min-h-[calc(195*var(--u))] text-white flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-[calc(10*var(--u))] font-medium text-white/80">
                02 / SUSTAINABILITY
              </span>
              <JsEngineersLogo
                variant="light"
                showBoxBorder
                className="h-6 w-auto sm:h-[calc(22*var(--u))]"
              />
            </div>
            <div className="mt-6 sm:mt-[calc(20*var(--u))]">
              <p className="text-4xl sm:text-[calc(38*var(--u))] font-light leading-none">
                -35%
              </p>
              <h3 className="mt-2 sm:mt-[calc(6*var(--u))] text-lg sm:text-[calc(16*var(--u))] font-light text-white">
                HVAC Energy Optimization
              </h3>
              <p className="mt-1 sm:mt-[calc(4*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/88">
                High-efficiency chillers, VRF balancing &amp; sustainable MEP tuning.
              </p>
            </div>
          </article>

          {/* Light Card: Life Safety */}
          <article className="sm:col-span-5 rounded-xl sm:rounded-[calc(12*var(--u))] border border-[#e3e7e3] bg-white p-6 sm:p-[calc(24*var(--u))] min-h-[190px] sm:min-h-[calc(185*var(--u))] flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-[calc(10*var(--u))] font-medium text-[#087837]">
                03 / COMPLIANCE
              </span>
              <span className="text-xl sm:text-[calc(20*var(--u))] font-light text-[#231f20]">
                NFPA
              </span>
            </div>
            <div className="mt-6 sm:mt-[calc(18*var(--u))]">
              <h3 className="text-lg sm:text-[calc(17*var(--u))] font-light text-[#231f20]">
                Civil Defense &amp; Sterile HVAC
              </h3>
              <p className="mt-1.5 sm:mt-[calc(6*var(--u))] text-xs sm:text-[calc(10*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-[#5c5c5c]">
                Trusted by pharma leaders and commercial towers for cleanroom
                airflow and code-certified fire safety systems.
              </p>
            </div>
          </article>

          {/* Wide Photo Card: Nationwide Delivery */}
          <article className="sm:col-span-7 relative overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] min-h-[190px] sm:min-h-[calc(185*var(--u))] flex flex-col justify-end p-6 sm:p-[calc(24*var(--u))] text-white">
            <Image
              src="/images/workspace-card-1.png"
              alt="Completed commercial office maintained by JS Engineers"
              fill
              loading="eager"
              quality={100}
              sizes="(max-width: 640px) 100vw, 55vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231f20]/90 via-[#231f20]/45 to-transparent"
            />
            <div className="relative z-10 sm:max-w-[calc(380*var(--u))]">
              <span className="text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#6ee7a0]">
                04 / NATIONWIDE PRESENCE
              </span>
              <h3 className="mt-1 sm:mt-[calc(4*var(--u))] text-xl sm:text-[calc(19*var(--u))] font-light text-white">
                1,000+ Projects Delivered Across Pakistan
              </h3>
              <p className="mt-1.5 sm:mt-[calc(5*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/85">
                Backed by 25+ years of JS Engineers field expertise in Karachi,
                Islamabad, and Lahore.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Engagement Models (3-Column Package Cards) */}
      <section
        aria-label="Engagement Models"
        className="w-full bg-white px-5 py-14 sm:px-[calc(24*var(--u))] sm:py-[calc(60*var(--u))]"
      >
        <div className="mx-auto text-center sm:max-w-[calc(520*var(--u))]">
          <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
            Engagement Models
          </p>
          <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(34*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.02em] text-[#231f20]">
            Structured delivery built around your project scope.
          </h2>
        </div>

        <div className="mt-10 sm:mt-[calc(36*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-[calc(12*var(--u))] items-stretch">
          {ENGAGEMENT_MODELS.map((model) => {
            const isGreen = model.variant === "green";
            const isDark = model.variant === "dark";
            return (
              <article
                key={model.title}
                className={`flex flex-col justify-between rounded-xl sm:rounded-[calc(12*var(--u))] p-6 sm:p-[calc(22*var(--u))] transition-transform duration-300 hover:-translate-y-1 ${
                  isGreen
                    ? "bg-gradient-to-br from-[#065f2b] via-[#087837] to-[#0c9b49] text-white shadow-md"
                    : isDark
                    ? "bg-[#231f20] text-white"
                    : "bg-[#fafbfa] border border-[#e6e8e6] text-[#231f20]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 sm:px-[calc(9*var(--u))] sm:py-[calc(3*var(--u))] text-[10px] sm:text-[calc(8*var(--u))] font-medium ${
                        isGreen
                          ? "bg-white text-[#231f20]"
                          : isDark
                          ? "bg-[#0c9b49]/25 text-[#6ee7a0]"
                          : "bg-[#087837]/10 text-[#087837]"
                      }`}
                    >
                      {model.tier}
                    </span>
                    <span
                      className={`text-[11px] sm:text-[calc(9*var(--u))] font-light ${
                        isGreen || isDark ? "text-white/75" : "text-[#5c5c5c]"
                      }`}
                    >
                      {model.timeline}
                    </span>
                  </div>

                  <h3 className="mt-4 sm:mt-[calc(14*var(--u))] text-xl sm:text-[calc(18*var(--u))] font-normal tracking-[-0.015em]">
                    {model.title}
                  </h3>
                  <p
                    className={`mt-2 sm:mt-[calc(8*var(--u))] text-xs sm:text-[calc(9.8*var(--u))] sm:leading-[calc(13.8*var(--u))] font-light ${
                      isGreen || isDark ? "text-white/85" : "text-[#5c5c5c]"
                    }`}
                  >
                    {model.summary}
                  </p>

                  <ul className="mt-5 sm:mt-[calc(18*var(--u))] space-y-2 sm:space-y-[calc(8*var(--u))]">
                    {model.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2 sm:gap-[calc(7*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-light ${
                          isGreen || isDark
                            ? "text-white/92"
                            : "text-[#231f20]/85"
                        }`}
                      >
                        <span
                          className={
                            isGreen
                              ? "text-white font-medium"
                              : "text-[#0c9b49] font-medium"
                          }
                        >
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`mt-6 sm:mt-[calc(22*var(--u))] inline-flex items-center justify-center w-full h-9 sm:h-[calc(28*var(--u))] rounded-full text-xs sm:text-[calc(9.5*var(--u))] font-medium transition-all ${
                    isGreen
                      ? "bg-white text-[#231f20] hover:bg-[#231f20] hover:text-white"
                      : isDark
                      ? "bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white hover:brightness-110"
                      : "border border-[#087837] text-[#087837] hover:bg-[#087837] hover:text-white"
                  }`}
                >
                  Select {model.title}
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Sectors & Engineering FAQ */}
      <section
        aria-label="Sectors and Frequently Asked Questions"
        className="w-full bg-white px-5 pt-4 pb-10 sm:px-[calc(24*var(--u))] sm:pt-[calc(12*var(--u))] sm:pb-[calc(28*var(--u))]"
      >
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[0.85fr_1.15fr] sm:gap-[calc(28*var(--u))] items-start border-t border-[#eaeaea] pt-10 sm:pt-[calc(44*var(--u))]">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              Sectors & FAQ
            </p>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[26px] leading-[1.1] sm:text-[calc(30*var(--u))] sm:leading-[calc(33*var(--u))] font-light tracking-[-0.02em] text-[#231f20]">
              Common questions from our project partners.
            </h2>

            <div className="mt-5 sm:mt-[calc(18*var(--u))] flex flex-wrap gap-1.5 sm:gap-[calc(6*var(--u))]">
              {SECTORS.map((sec) => (
                <span
                  key={sec}
                  className="inline-flex items-center rounded-full border border-[#dce1dc] bg-[#f7f8f7] px-3 py-1 sm:px-[calc(10*var(--u))] sm:py-[calc(4*var(--u))] text-[11px] sm:text-[calc(8.8*var(--u))] font-light text-[#231f20]/80"
                >
                  {sec}
                </span>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#eaeaea]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaq((prev) => (prev === idx ? null : idx))
                    }
                    className="flex w-full items-center justify-between gap-4 py-4 sm:py-[calc(16*var(--u))] text-left cursor-pointer focus-visible:outline-none group"
                  >
                    <span className="text-sm sm:text-[calc(13*var(--u))] font-normal text-[#231f20] group-hover:text-[#087837] transition-colors">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-base sm:text-[calc(15*var(--u))] font-light text-[#087837] shrink-0"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-4 sm:pb-[calc(16*var(--u))] text-xs sm:text-[calc(10.2*var(--u))] sm:leading-[calc(14.5*var(--u))] font-light text-[#5c5c5c]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Shared CTA Banner & Footer */}
      <CtaFooterSection />
    </main>
  );
}
