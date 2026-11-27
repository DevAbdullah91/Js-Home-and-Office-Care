"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SiteHeader } from "./SiteHeader";
import { JsEngineersLogo, JsMarkWatermark } from "./JsEngineersLogo";
import CtaFooterSection from "./CtaFooterSection";

const ABOUT_TAGS = [
  "HomeCare",
  "OfficeCare",
  "HVACSystems",
  "FireProtection",
] as const;

const PILLARS = [
  {
    number: "01",
    title: "HVAC & MEP Precision",
    description:
      "Chillers, AHUs, FCUs, VRF systems, SMACNA ducting, and utility piping engineered and maintained for quiet, uninterrupted performance.",
    tone: "dark" as const,
  },
  {
    number: "02",
    title: "Safety & Smart Systems",
    description:
      "NFPA-compliant firefighting, smoke detection, and Building Automation (BAS & IoT) protecting modern homes and corporate facilities.",
    tone: "green" as const,
  },
  {
    number: "03",
    title: "Home & Office Care",
    description:
      "Owned by JS Engineers—delivering fast preventive maintenance, repair, and installation across Karachi, Islamabad, and Lahore since 1999.",
    tone: "light" as const,
  },
];

const PROCESS_STEPS = [
  {
    id: "discovery",
    number: "01",
    shortTitle: "Site Survey & Audit",
    title: "Site Survey & Engineering Audit",
    timeline: "Phase 01 · Days 1–3",
    metricValue: "360°",
    metricLabel: "HVAC, Fire & MEP Audit",
    description:
      "Our engineers inspect cooling loads, airflow balance, electrical capacity, water networks, and life-safety compliance on site.",
    deliverables: [
      "Thermal load & HVAC equipment inspection",
      "Fire safety, plumbing & utility check",
      "Transparent scope & preventive timeline",
    ],
    tags: ["SiteSurvey", "LoadAudit", "FireCheck", "FacilityCare"],
    image: "/images/workspace-card-1.png",
    alt: "Open-plan corporate workplace surveyed for HVAC and MEP systems",
  },
  {
    id: "engineering",
    number: "02",
    shortTitle: "System Design & BoQ",
    title: "HVAC, Fire & Plumbing Design",
    timeline: "Phase 02 · Weeks 1–3",
    metricValue: "NFPA",
    metricLabel: "ASHRAE & Civil Defense Ready",
    description:
      "We prepare detailed mechanical, electrical, plumbing, and BAS specifications tailored to residential villas, corporate offices, and retail.",
    deliverables: [
      "SMACNA ducting & chiller/VRF layouts",
      "NFPA sprinkler, alarm & hydrant schematics",
      "Energy-saving BAS & IoT controls plan",
    ],
    tags: ["ASHRAE", "SMACNA", "FireDesign", "BASControls"],
    image: "/images/card-skyline.png",
    alt: "High-rise commercial building served by engineered MEP and HVAC systems",
  },
  {
    id: "execution",
    number: "03",
    shortTitle: "Precision Execution",
    title: "Installation & Fabrication",
    timeline: "Phase 03 · Weeks 4–10",
    metricValue: "200+",
    metricLabel: "Skilled Engineers & Techs",
    description:
      "Experienced project managers oversee duct fabrication, MS/SS/PPR piping, clean-zone installation, and rigorous workplace safety.",
    deliverables: [
      "Supervised on-site mechanical & piping works",
      "Certified welding, insulation & duct testing",
      "Strict occupational HSE compliance",
    ],
    tags: ["SiteExecution", "Ductwork", "PipeFabrication", "SafetyFirst"],
    image: "/images/workspace-card-2.png",
    alt: "Corporate office interior equipped with linear lighting and climate systems",
  },
  {
    id: "handover",
    number: "04",
    shortTitle: "Handover & AMC Care",
    title: "Commissioning & Ongoing Care",
    timeline: "Phase 04 · 24/7 Support",
    metricValue: "100%",
    metricLabel: "Tested & Maintainable",
    description:
      "Full system balancing, client training, and preventive maintenance contracts keep your home or office protected year-round.",
    deliverables: [
      "Air balancing, pressure & fire alarm testing",
      "Preventive AHU, FCU & chiller servicing",
      "Rapid emergency response in major cities",
    ],
    tags: ["Commissioning", "PreventiveAMC", "HomeCare", "OfficeCare"],
    image: "/images/card-about.png",
    alt: "Active modern office backed by continuous JS Home and Office Care",
  },
] as const;

const TEAM_MEMBERS = [
  {
    name: "Abdul Jabbar",
    role: "Chief Executive Officer (CEO)",
    bio: "15+ years leading HVAC, Firefighting, and Building Automation solutions across Pakistan with a focus on reliability.",
    image: "/images/workspace-card-2.png",
  },
  {
    name: "Engr. Muhammad Tabish",
    role: "Chief Engineering Officer",
    bio: "20+ years directing Mechanical, HVAC, Electrical, and Plumbing projects with uncompromising safety and efficiency.",
    image: "/images/card-about.png",
  },
  {
    name: "Hussain Patni",
    role: "Director of Operations & Projects",
    bio: "Leads planning, field coordination, and on-time MEP delivery from mobilization through preventive maintenance.",
    image: "/images/workspace-card-3.png",
  },
];

const METRICS = [
  { num: "25", suffix: "+", label: "Years Experience" },
  { num: "1,000", suffix: "+", label: "Projects Completed" },
  { num: "120", suffix: "+", label: "Corporate Clients" },
  { num: "200", suffix: "+", label: "Engineering Staff" },
] as const;

export default function AboutPageContent() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const activeStep = PROCESS_STEPS[activeStepIdx];

  const pageStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <main style={pageStyle} className="min-h-screen w-full bg-white text-[#231f20] select-none">
      {/* 1. About Hero Banner */}
      <section
        aria-label="About JS Engineers"
        className="relative w-full min-h-[540px] sm:h-[calc(520*var(--u))] overflow-hidden bg-[#231f20]"
      >
        <Image
          src="/images/workspace-card-1.png"
          alt="JS Engineers modern architectural office interior"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center opacity-45 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#231f20]/90 via-[#231f20]/70 to-[#087837]/65"
        />

        <div className="relative z-10 mx-auto flex h-full w-full flex-col justify-between px-5 pb-12 sm:px-[calc(24*var(--u))] sm:pb-[calc(46*var(--u))]">
          <SiteHeader defaultActive="About" />

          <div className="mt-10 flex flex-col justify-between gap-8 sm:mt-0 sm:flex-row sm:items-end">
            <div className="sm:max-w-[calc(470*var(--u))] animate-hero-fade-up">
              <span className="inline-flex items-center gap-2 text-xs sm:text-[calc(10.5*var(--u))] font-medium tracking-[0.04em] uppercase text-[#0c9b49]">
                About JS Home &amp; Office Care
              </span>
              <h1 className="mt-3 sm:mt-[calc(10*var(--u))] text-[40px] leading-[1.06] sm:text-[calc(58*var(--u))] sm:leading-[calc(62*var(--u))] font-light tracking-[-0.02em] text-white">
                Engineered Care
                <br />
                Since 1999
              </h1>
              <div className="mt-5 sm:mt-[calc(20*var(--u))] flex flex-wrap items-center gap-3 sm:gap-[calc(10*var(--u))]">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(18*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(10*var(--u))] font-medium leading-none shadow-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
                >
                  Book a Site Visit
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(18*var(--u))] rounded-full border border-white/45 bg-white/[0.04] text-white text-xs sm:text-[calc(10*var(--u))] font-light leading-none backdrop-blur-[2px] transition-all duration-200 hover:border-[#0c9b49] hover:bg-[#087837]/40"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div
              className="max-w-[300px] sm:max-w-none sm:w-[calc(240*var(--u))] animate-hero-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              <p className="text-[13px] leading-[1.45] sm:text-[calc(11.5*var(--u))] sm:leading-[calc(16*var(--u))] font-light text-white/90">
                Established in Karachi in 1999, JS Engineers brings 25+ years of
                HVAC, firefighting, plumbing, and smart MEP expertise to every
                home and office we care for.
              </p>

              <div className="mt-3.5 sm:mt-[calc(14*var(--u))] flex flex-wrap gap-1.5 sm:gap-[calc(5*var(--u))]">
                {ABOUT_TAGS.map((tag) => {
                  const isSelected = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setSelectedTag((prev) => (prev === tag ? null : tag))
                      }
                      className={`inline-flex items-center justify-center h-6 px-3 sm:h-[calc(21*var(--u))] sm:px-[calc(10*var(--u))] rounded-full text-[10px] sm:text-[calc(8.8*var(--u))] font-light leading-none border transition-all cursor-pointer ${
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

      {/* 2. Studio Story & Key Metrics */}
      <section
        aria-label="Our Story and Impact"
        className="w-full bg-white px-5 py-14 sm:px-[calc(28*var(--u))] sm:pt-[calc(64*var(--u))] sm:pb-[calc(54*var(--u))]"
      >
        <h2 className="mx-auto text-center text-[24px] leading-[1.18] sm:text-[calc(31.5*var(--u))] sm:leading-[calc(36.5*var(--u))] font-light tracking-[-0.02em] sm:max-w-[calc(680*var(--u))]">
          <span className="text-[#231f20]">
            From a trusted Karachi MEP contractor to Pakistan&apos;s premier
            facility care partner.{" "}
          </span>
          <span className="text-[#7b827b]">
            With 1,000+ completed installations across Karachi, Islamabad, and
            Lahore, our 200+ team keeps critical systems running smoothly.
          </span>
        </h2>

        <div className="relative mt-8 sm:mt-[calc(40*var(--u))] w-full h-[220px] sm:h-[calc(380*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))]">
          <Image
            src="/images/experience-office.png"
            alt="JS Engineers studio team collaborating across open planning boards"
            fill
            quality={100}
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-6 sm:mt-[calc(18*var(--u))]">
          <p className="text-xs sm:text-[calc(11*var(--u))] font-medium leading-none text-[#087837]">
            Built on Measurable Standards
          </p>

          <div className="mt-8 sm:mt-[calc(34*var(--u))] grid grid-cols-2 gap-y-8 gap-x-4 sm:flex sm:items-start sm:justify-between">
            {METRICS.map((m, idx) => (
              <div
                key={m.label}
                className={`flex flex-col ${
                  idx === 0
                    ? "text-left items-start"
                    : "text-center items-center"
                }`}
              >
                <span className="text-4xl sm:text-[calc(50*var(--u))] font-light leading-none tracking-[-0.025em] text-[#231f20]">
                  {m.num}
                  <span className="text-[#0c9b49]">{m.suffix}</span>
                </span>
                <span className="mt-2.5 sm:mt-[calc(12*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] font-light leading-none text-[#231f20]/85">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Engineering & Architectural Pillars */}
      <section
        aria-label="Core Pillars"
        className="w-full bg-white px-5 py-10 sm:px-[calc(24*var(--u))] sm:py-[calc(42*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              Our Philosophy
            </p>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(34*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.02em] text-[#231f20] sm:max-w-[calc(420*var(--u))]">
              Three core pillars guiding every project and maintenance call.
            </h2>
          </div>

          <p className="text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-[#231f20]/80 sm:max-w-[calc(220*var(--u))]">
            Safety, integrity, innovation, and technical excellence across every
            residential and corporate engagement.
          </p>
        </div>

        <div className="mt-8 sm:mt-[calc(32*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-[calc(12*var(--u))]">
          {PILLARS.map((pillar) => {
            if (pillar.tone === "green") {
              return (
                <article
                  key={pillar.number}
                  className="relative flex flex-col justify-between overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-gradient-to-br from-[#065f2b] via-[#087837] to-[#0c9b49] p-6 sm:p-[calc(22*var(--u))] min-h-[220px] sm:min-h-[calc(210*var(--u))] text-white transition-transform duration-300 hover:-translate-y-1"
                >
                  <JsMarkWatermark className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 sm:top-[calc(-8*var(--u))] sm:right-[calc(-8*var(--u))] sm:w-[calc(92*var(--u))] sm:h-[calc(92*var(--u))] text-white/[0.14]" />
                  <div className="relative z-10 flex items-center gap-3 sm:gap-[calc(10*var(--u))]">
                    <JsEngineersLogo
                      variant="light"
                      showBoxBorder
                      className="h-6 w-auto sm:h-[calc(24*var(--u))]"
                    />
                    <span className="text-xs sm:text-[calc(11*var(--u))] font-medium text-white/80">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="relative z-10 mt-6 sm:mt-[calc(24*var(--u))]">
                    <h3 className="text-xl sm:text-[calc(18*var(--u))] font-light tracking-[-0.015em] text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 sm:mt-[calc(8*var(--u))] text-xs sm:text-[calc(10*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-white/90">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            }

            const isDark = pillar.tone === "dark";
            return (
              <article
                key={pillar.number}
                className={`flex flex-col justify-between rounded-xl sm:rounded-[calc(12*var(--u))] p-6 sm:p-[calc(22*var(--u))] min-h-[220px] sm:min-h-[calc(210*var(--u))] transition-transform duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-[#231f20] text-white"
                    : "bg-[#f4f6f4] border border-[#e3e7e3] text-[#231f20]"
                }`}
              >
                <span
                  className={`text-xs sm:text-[calc(11*var(--u))] font-medium ${
                    isDark ? "text-[#0c9b49]" : "text-[#087837]"
                  }`}
                >
                  {pillar.number}
                </span>
                <div className="mt-6 sm:mt-[calc(24*var(--u))]">
                  <h3 className="text-xl sm:text-[calc(18*var(--u))] font-light tracking-[-0.015em]">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2 sm:mt-[calc(8*var(--u))] text-xs sm:text-[calc(10*var(--u))] sm:leading-[calc(14*var(--u))] font-light ${
                      isDark ? "text-white/85" : "text-[#231f20]/75"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Our Approach — Interactive 4-Phase Engineering & Delivery Showcase */}
      <section
        id="approach"
        aria-label="Our Engineering Process"
        className="w-full bg-white px-5 py-12 sm:px-[calc(24*var(--u))] sm:py-[calc(56*var(--u))]"
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs sm:text-[calc(11*var(--u))] font-medium leading-none text-[#087837]">
              Our Approach
            </span>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(34*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.02em] text-[#231f20] sm:max-w-[calc(440*var(--u))]">
              An integrated workflow from first survey to final handover.
            </h2>
          </div>

          <p className="text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-[#231f20]/75 sm:max-w-[calc(220*var(--u))]">
            Four structured engineering phases keeping schedule, quality, and
            architectural intent aligned.
          </p>
        </div>

        {/* Interactive 4-Phase Horizontal Selector Strip */}
        <div
          role="tablist"
          aria-label="Workflow phases"
          className="mt-8 sm:mt-[calc(32*var(--u))] grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-[calc(10*var(--u))]"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStepIdx(idx)}
                className={`group text-left rounded-xl sm:rounded-[calc(10*var(--u))] p-3.5 sm:p-[calc(14*var(--u))] border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0c9b49]/60 ${
                  isActive
                    ? "border-[#087837] bg-[#f4f7f4] shadow-sm"
                    : "border-[#e6e8e6] bg-white hover:border-[#0c9b49]/60 hover:bg-[#f9fbf9]"
                }`}
              >
                {/* Top Progress Bar */}
                <div
                  className={`h-[2px] w-full rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#087837] to-[#0c9b49]"
                      : "bg-[#e3e7e3] group-hover:bg-[#0c9b49]/40"
                  }`}
                />

                <div className="mt-3 sm:mt-[calc(11*var(--u))] flex items-center justify-between">
                  <span
                    className={`text-xs sm:text-[calc(10.5*var(--u))] font-medium ${
                      isActive ? "text-[#087837]" : "text-[#231f20]/50"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 sm:h-[calc(5*var(--u))] sm:w-[calc(5*var(--u))] rounded-full transition-colors ${
                      isActive ? "bg-[#0c9b49]" : "bg-transparent"
                    }`}
                  />
                </div>

                <p
                  className={`mt-1.5 sm:mt-[calc(6*var(--u))] text-xs sm:text-[calc(11.5*var(--u))] font-normal leading-snug tracking-[-0.01em] ${
                    isActive ? "text-[#231f20]" : "text-[#231f20]/70"
                  }`}
                >
                  {step.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Lower Bento Showcase for Selected Phase */}
        <div className="mt-4 sm:mt-[calc(12*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-[1.15fr_1fr] sm:gap-[calc(12*var(--u))]">
          {/* Left Dark Charcoal Stage Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-[#231f20] p-6 sm:p-[calc(26*var(--u))] min-h-[300px] sm:min-h-[calc(285*var(--u))] text-white">
            <JsMarkWatermark className="pointer-events-none absolute -bottom-4 -right-4 w-36 h-36 sm:bottom-[calc(-18*var(--u))] sm:right-[calc(-14*var(--u))] sm:w-[calc(125*var(--u))] sm:h-[calc(125*var(--u))] text-white/[0.04]" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-[#0c9b49]/50 bg-[#087837]/25 px-3 py-1 sm:px-[calc(10*var(--u))] sm:py-[calc(4*var(--u))] text-[10px] sm:text-[calc(8.5*var(--u))] font-medium text-[#6ee7a0]">
                  {activeStep.timeline}
                </span>

                <div className="flex items-center gap-2 sm:gap-[calc(8*var(--u))]">
                  <button
                    type="button"
                    aria-label="Previous phase"
                    onClick={() =>
                      setActiveStepIdx(
                        (prev) =>
                          (prev - 1 + PROCESS_STEPS.length) %
                          PROCESS_STEPS.length
                      )
                    }
                    className="inline-flex items-center justify-center w-7 h-7 sm:w-[calc(24*var(--u))] sm:h-[calc(24*var(--u))] rounded-full border border-white/20 text-white/80 hover:border-[#0c9b49] hover:text-white transition-colors cursor-pointer focus-visible:outline-none"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="w-3 h-3 sm:w-[calc(10*var(--u))] sm:h-[calc(10*var(--u))]"
                    >
                      <path
                        d="M11 8H5M5 8L8 5M5 8L8 11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next phase"
                    onClick={() =>
                      setActiveStepIdx(
                        (prev) => (prev + 1) % PROCESS_STEPS.length
                      )
                    }
                    className="inline-flex items-center justify-center w-7 h-7 sm:w-[calc(24*var(--u))] sm:h-[calc(24*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="w-3 h-3 sm:w-[calc(10*var(--u))] sm:h-[calc(10*var(--u))]"
                    >
                      <path
                        d="M5 8H11M11 8L8 5M11 8L8 11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <h3 className="mt-5 sm:mt-[calc(18*var(--u))] text-2xl sm:text-[calc(23*var(--u))] sm:leading-[calc(27*var(--u))] font-light tracking-[-0.015em] text-white">
                {activeStep.title}
              </h3>

              <p className="mt-2.5 sm:mt-[calc(10*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14.5*var(--u))] font-light text-white/80 sm:max-w-[calc(355*var(--u))]">
                {activeStep.description}
              </p>

              {/* Deliverables Checklist */}
              <ul className="mt-5 sm:mt-[calc(18*var(--u))] space-y-2 sm:space-y-[calc(7*var(--u))]">
                {activeStep.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 sm:gap-[calc(8*var(--u))] text-xs sm:text-[calc(10*var(--u))] font-light text-white/90"
                  >
                    <span className="inline-flex items-center justify-center w-4 h-4 sm:w-[calc(13*var(--u))] sm:h-[calc(13*var(--u))] rounded-full bg-[#0c9b49]/25 text-[#6ee7a0] text-[9px] sm:text-[calc(7.5*var(--u))] shrink-0">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Capability Tags */}
            <div className="relative z-10 mt-6 sm:mt-[calc(20*var(--u))] flex flex-wrap gap-1.5 sm:gap-[calc(5*var(--u))]">
              {activeStep.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center justify-center h-6 px-3 sm:h-[calc(20*var(--u))] sm:px-[calc(10*var(--u))] rounded-full border border-white/20 bg-white/[0.04] text-[10px] sm:text-[calc(8.2*var(--u))] font-light text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Stage Visual Card with Floating Milestone Badge */}
          <div className="relative h-[280px] sm:h-auto sm:min-h-[calc(285*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] bg-[#231f20]">
            <Image
              src={activeStep.image}
              alt={activeStep.alt}
              fill
              loading="eager"
              quality={100}
              sizes="(max-width: 640px) 100vw, 45vw"
              className="object-cover transition-all duration-500"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231f20]/60 via-transparent to-transparent"
            />

            {/* Floating White Metric Pill Card */}
            <div className="absolute bottom-3 left-3 sm:bottom-[calc(12*var(--u))] sm:left-[calc(12*var(--u))] z-10 rounded-lg sm:rounded-[calc(9*var(--u))] bg-white px-4 py-3 sm:px-[calc(14*var(--u))] sm:py-[calc(11*var(--u))] shadow-md">
              <p className="text-[10px] sm:text-[calc(8*var(--u))] font-medium uppercase tracking-[0.04em] text-[#087837]">
                {activeStep.metricLabel}
              </p>
              <p className="mt-1 sm:mt-[calc(3*var(--u))] text-2xl sm:text-[calc(24*var(--u))] font-light leading-none tracking-[-0.02em] text-[#231f20]">
                {activeStep.metricValue}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership Team */}
      <section
        aria-label="Leadership Team"
        className="w-full bg-white px-5 pt-8 pb-6 sm:px-[calc(24*var(--u))] sm:pt-[calc(24*var(--u))] sm:pb-[calc(20*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              Leadership
            </p>
            <h2 className="mt-2 sm:mt-[calc(8*var(--u))] text-[28px] leading-[1.08] sm:text-[calc(34*var(--u))] sm:leading-[calc(36*var(--u))] font-light tracking-[-0.02em] text-[#231f20]">
              The leadership driving JS Engineers.
            </h2>
          </div>

          <p className="text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(14*var(--u))] font-light text-[#231f20]/80 sm:max-w-[calc(220*var(--u))]">
            Seasoned engineering leaders guiding every installation and home &amp;
            office care contract across Pakistan.
          </p>
        </div>

        <div className="mt-8 sm:mt-[calc(28*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-[calc(12*var(--u))]">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))] border border-[#e6e8e6] bg-white transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[220px] sm:h-[calc(190*var(--u))] w-full overflow-hidden bg-[#231f20]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  loading="eager"
                  quality={100}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 sm:p-[calc(16*var(--u))]">
                <h3 className="text-base sm:text-[calc(14*var(--u))] font-normal text-[#231f20]">
                  {member.name}
                </h3>
                <p className="mt-0.5 sm:mt-[calc(3*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#087837]">
                  {member.role}
                </p>
                <p className="mt-2 sm:mt-[calc(8*var(--u))] text-xs sm:text-[calc(9.5*var(--u))] sm:leading-[calc(13*var(--u))] font-light text-[#5c5c5c]">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Shared CTA Banner & Footer */}
      <CtaFooterSection />
    </main>
  );
}
