"use client";

import Image from "next/image";
import { useState, type CSSProperties, type FormEvent } from "react";
import { SiteHeader } from "./SiteHeader";
import { JsEngineersLogo, JsMarkWatermark } from "./JsEngineersLogo";
import CtaFooterSection from "./CtaFooterSection";

const DISCIPLINES = [
  "Office Architecture",
  "Structural Engineering",
  "MEP Systems",
  "Turnkey Build",
] as const;

const BUDGET_RANGES = [
  "< $250K",
  "$250K – $1M",
  "$1M – $5M",
  "$5M+",
] as const;

const NEXT_STEPS = [
  {
    num: "01",
    title: "Scope Review Within 24h",
    desc: "A principal architect or structural lead reviews your brief, drawings, and timeline.",
  },
  {
    num: "02",
    title: "Site & Feasibility Call",
    desc: "We align on technical constraints, regulatory permits, and preliminary budget targets.",
  },
  {
    num: "03",
    title: "Tailored Proposal & Schedule",
    desc: "Receive a clear deliverable roadmap with fixed milestones and team assignments.",
  },
] as const;

export default function ContactPageContent() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(
    "Office Architecture"
  );
  const [selectedBudget, setSelectedBudget] = useState<string>("$250K – $1M");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const pageStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setCompany("");
    setLocation("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <main
      style={pageStyle}
      className="min-h-screen w-full bg-white text-[#231f20] select-none"
    >
      {/* 1. Contact Hero Banner */}
      <section
        aria-label="Contact JS Engineers"
        className="relative w-full min-h-[460px] sm:h-[calc(440*var(--u))] overflow-hidden bg-[#231f20]"
      >
        <Image
          src="/images/workspace-card-3.png"
          alt="JS Engineers studio consultation space"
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

        <div className="relative z-10 mx-auto flex h-full w-full flex-col justify-between px-5 pb-12 sm:px-[calc(24*var(--u))] sm:pb-[calc(44*var(--u))]">
          <SiteHeader defaultActive={null} />

          <div className="mt-10 flex flex-col justify-between gap-6 sm:mt-0 sm:flex-row sm:items-end">
            <div className="sm:max-w-[calc(490*var(--u))] animate-hero-fade-up">
              <span className="inline-flex items-center text-xs sm:text-[calc(10.5*var(--u))] font-medium tracking-[0.04em] uppercase text-[#0c9b49]">
                Start a Conversation
              </span>
              <h1 className="mt-3 sm:mt-[calc(10*var(--u))] text-[38px] leading-[1.06] sm:text-[calc(56*var(--u))] sm:leading-[calc(60*var(--u))] font-light tracking-[-0.02em] text-white">
                Let&apos;s Build Something
                <br />
                Enduring Together.
              </h1>
            </div>

            <div
              className="max-w-[300px] sm:max-w-none sm:w-[calc(240*var(--u))] animate-hero-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              <p className="text-[13px] leading-[1.45] sm:text-[calc(11.5*var(--u))] sm:leading-[calc(16*var(--u))] font-light text-white/90">
                Share your project brief, site location, or structural inquiry.
                Our principal engineers respond within one business day.
              </p>

              <div className="mt-3 sm:mt-[calc(12*var(--u))] flex flex-wrap gap-2 sm:gap-[calc(6*var(--u))]">
                <a
                  href="mailto:hello@archiof.com"
                  className="inline-flex items-center rounded-full border border-[#0c9b49]/80 bg-[#087837]/45 px-3.5 py-1.5 sm:px-[calc(12*var(--u))] sm:py-[calc(5*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white transition-colors hover:bg-[#087837]/80"
                >
                  hello@archiof.com
                </a>
                <a
                  href="#inquiry-form"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/[0.05] px-3.5 py-1.5 sm:px-[calc(12*var(--u))] sm:py-[calc(5*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/90 transition-colors hover:border-[#0c9b49]"
                >
                  Project Brief ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Split Project Inquiry Form + Direct Channels */}
      <section
        id="inquiry-form"
        aria-label="Project Inquiry Form"
        className="w-full bg-white px-5 py-14 sm:px-[calc(24*var(--u))] sm:py-[calc(60*var(--u))]"
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.22fr_0.78fr] sm:gap-[calc(18*var(--u))] items-start">
          {/* Left Column: Interactive Inquiry Form */}
          <div className="rounded-2xl sm:rounded-[calc(14*var(--u))] border border-[#e3e7e3] bg-[#fafbfa] p-6 sm:p-[calc(28*var(--u))]">
            <div className="flex items-center justify-between gap-4 border-b border-[#e6e8e6] pb-4 sm:pb-[calc(16*var(--u))]">
              <div>
                <p className="text-xs sm:text-[calc(10.5*var(--u))] font-medium text-[#087837]">
                  Project Brief
                </p>
                <h2 className="mt-1 sm:mt-[calc(4*var(--u))] text-2xl sm:text-[calc(24*var(--u))] font-light tracking-[-0.015em] text-[#231f20]">
                  Tell us about your workspace.
                </h2>
              </div>
              <span className="hidden sm:inline-flex items-center rounded-full border border-[#087837]/25 bg-[#087837]/10 px-[calc(10*var(--u))] py-[calc(4*var(--u))] text-[calc(8.5*var(--u))] font-medium text-[#087837]">
                24h Response SLA
              </span>
            </div>

            {submitted ? (
              <div className="py-10 sm:py-[calc(42*var(--u))] text-center">
                <div className="mx-auto flex h-12 w-12 sm:h-[calc(44*var(--u))] sm:w-[calc(44*var(--u))] items-center justify-center rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-lg">
                  ✓
                </div>
                <h3 className="mt-4 sm:mt-[calc(16*var(--u))] text-xl sm:text-[calc(20*var(--u))] font-normal text-[#231f20]">
                  Inquiry Received, {fullName}
                </h3>
                <p className="mx-auto mt-2 sm:mt-[calc(8*var(--u))] max-w-md text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(15*var(--u))] font-light text-[#5c5c5c]">
                  Thank you for reaching out regarding{" "}
                  <strong className="font-medium text-[#231f20]">
                    {selectedDiscipline}
                  </strong>{" "}
                  ({selectedBudget}). Our engineering team will reply to{" "}
                  <span className="text-[#087837]">{email}</span> within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 sm:mt-[calc(22*var(--u))] inline-flex items-center justify-center h-9 px-6 sm:h-[calc(28*var(--u))] sm:px-[calc(18*var(--u))] rounded-full border border-[#087837] text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#087837] hover:bg-[#087837] hover:text-white transition-colors cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 sm:mt-[calc(20*var(--u))] space-y-5 sm:space-y-[calc(18*var(--u))]"
              >
                {/* Discipline Selector */}
                <div>
                  <label className="block text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#231f20]/80">
                    Primary Discipline
                  </label>
                  <div className="mt-2 sm:mt-[calc(8*var(--u))] flex flex-wrap gap-2 sm:gap-[calc(6*var(--u))]">
                    {DISCIPLINES.map((item) => {
                      const active = selectedDiscipline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedDiscipline(item)}
                          className={`inline-flex items-center justify-center h-8 px-3.5 sm:h-[calc(24*var(--u))] sm:px-[calc(12*var(--u))] rounded-full text-[11px] sm:text-[calc(9*var(--u))] border transition-all cursor-pointer focus-visible:outline-none ${
                            active
                              ? "border-[#087837] bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white font-medium"
                              : "border-[#d8dcd8] bg-white text-[#231f20]/75 font-light hover:border-[#0c9b49]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Selector */}
                <div>
                  <label className="block text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#231f20]/80">
                    Estimated Project Scope
                  </label>
                  <div className="mt-2 sm:mt-[calc(8*var(--u))] flex flex-wrap gap-2 sm:gap-[calc(6*var(--u))]">
                    {BUDGET_RANGES.map((range) => {
                      const active = selectedBudget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setSelectedBudget(range)}
                          className={`inline-flex items-center justify-center h-8 px-3.5 sm:h-[calc(24*var(--u))] sm:px-[calc(12*var(--u))] rounded-full text-[11px] sm:text-[calc(9*var(--u))] border transition-all cursor-pointer focus-visible:outline-none ${
                            active
                              ? "border-[#231f20] bg-[#231f20] text-white font-medium"
                              : "border-[#d8dcd8] bg-white text-[#231f20]/75 font-light hover:border-[#087837]"
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Inputs Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[calc(12*var(--u))]">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#dce0dc] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#087837] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#dce0dc] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#087837] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Company / Studio
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Orbizen Studio"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#dce0dc] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#087837] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Project City / Site
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="New York · Midtown"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#dce0dc] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#087837] focus:outline-none transition-colors select-text"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                  >
                    Project Brief & Target Timeline
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share approximate floor area (sq ft), site condition (shell & core or renovation), and desired move-in quarter..."
                    className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#dce0dc] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#087837] focus:outline-none transition-colors resize-none select-text"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-[11px] sm:text-[calc(8.8*var(--u))] font-light text-[#5c5c5c]">
                    NDA protection available upon initial request.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-10 px-6 sm:h-[calc(30*var(--u))] sm:px-[calc(20*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(10*var(--u))] font-medium shadow-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    Send Project Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact Cards & Studio Locations */}
          <div className="flex flex-col gap-4 sm:gap-[calc(12*var(--u))]">
            {/* Brand Green Direct Contact Card */}
            <article className="relative overflow-hidden rounded-2xl sm:rounded-[calc(12*var(--u))] bg-gradient-to-br from-[#065f2b] via-[#087837] to-[#0c9b49] p-6 sm:p-[calc(22*var(--u))] text-white">
              <JsMarkWatermark className="pointer-events-none absolute -top-3 -right-3 w-28 h-28 sm:top-[calc(-10*var(--u))] sm:right-[calc(-10*var(--u))] sm:w-[calc(95*var(--u))] sm:h-[calc(95*var(--u))] text-white/[0.14]" />

              <div className="relative z-10">
                <JsEngineersLogo
                  variant="light"
                  showBoxBorder
                  className="h-7 w-auto sm:h-[calc(25*var(--u))]"
                />

                <p className="mt-5 sm:mt-[calc(18*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/80">
                  Direct Engineering Desk
                </p>
                <a
                  href="mailto:hello@archiof.com"
                  className="mt-1 block text-xl sm:text-[calc(20*var(--u))] font-normal tracking-[-0.015em] text-white hover:underline"
                >
                  hello@archiof.com
                </a>

                <div className="mt-4 sm:mt-[calc(14*var(--u))] flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/90">
                  <div>
                    <span className="block text-[10px] sm:text-[calc(8*var(--u))] text-white/70">
                      Phone
                    </span>
                    +1 (555) 284-9100
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-[calc(8*var(--u))] text-white/70">
                      Studio Hours
                    </span>
                    Mon – Fri · 8:30 – 18:00
                  </div>
                </div>
              </div>
            </article>

            {/* Dark Charcoal Office Locations Card */}
            <article className="rounded-2xl sm:rounded-[calc(12*var(--u))] bg-[#231f20] p-6 sm:p-[calc(22*var(--u))] text-white">
              <span className="text-[11px] sm:text-[calc(9*var(--u))] font-medium text-[#0c9b49]">
                STUDIO LOCATIONS
              </span>

              <div className="mt-4 sm:mt-[calc(14*var(--u))] space-y-4 sm:space-y-[calc(14*var(--u))]">
                <div className="border-b border-white/10 pb-3 sm:pb-[calc(12*var(--u))]">
                  <h3 className="text-sm sm:text-[calc(12.5*var(--u))] font-normal text-white">
                    Headquarters & Engineering Lab
                  </h3>
                  <p className="mt-1 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/75">
                    440 Lexington Avenue, Suite 1400 · Design District
                  </p>
                </div>

                <div>
                  <h3 className="text-sm sm:text-[calc(12.5*var(--u))] font-normal text-white">
                    Architectural Fit-Out Workshop
                  </h3>
                  <p className="mt-1 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/75">
                    118 Industrial Loft Row · Custom Joinery & Mockups
                  </p>
                </div>
              </div>
            </article>

            {/* Compact Photo Card with Response Badge */}
            <div className="relative h-[170px] sm:h-[calc(145*var(--u))] overflow-hidden rounded-2xl sm:rounded-[calc(12*var(--u))] bg-[#231f20]">
              <Image
                src="/images/card-workspace.png"
                alt="JS Engineers studio review table"
                fill
                loading="eager"
                quality={100}
                sizes="(max-width: 640px) 100vw, 35vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231f20]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-3 sm:bottom-[calc(10*var(--u))] sm:left-[calc(10*var(--u))] rounded-lg sm:rounded-[calc(8*var(--u))] bg-white px-3.5 py-2 sm:px-[calc(11*var(--u))] sm:py-[calc(7*var(--u))] shadow-sm">
                <p className="text-[9px] sm:text-[calc(7.5*var(--u))] font-medium uppercase tracking-[0.04em] text-[#087837]">
                  Consultation
                </p>
                <p className="text-sm sm:text-[calc(12*var(--u))] font-normal text-[#231f20]">
                  On-Site Surveys Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Happens Next (3-Step Consultation Strip) */}
      <section
        aria-label="What Happens Next"
        className="w-full bg-[#f7f8f7] px-5 py-12 sm:px-[calc(24*var(--u))] sm:py-[calc(48*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#087837]">
              What Happens Next
            </p>
            <h2 className="mt-1.5 sm:mt-[calc(6*var(--u))] text-2xl sm:text-[calc(30*var(--u))] font-light tracking-[-0.02em] text-[#231f20]">
              From first message to site kickoff.
            </h2>
          </div>
        </div>

        <div className="mt-7 sm:mt-[calc(26*var(--u))] grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-[calc(12*var(--u))]">
          {NEXT_STEPS.map((item) => (
            <article
              key={item.num}
              className="rounded-xl sm:rounded-[calc(10*var(--u))] border border-[#e3e7e3] bg-white p-5 sm:p-[calc(18*var(--u))]"
            >
              <span className="text-xs sm:text-[calc(10.5*var(--u))] font-medium text-[#087837]">
                {item.num}
              </span>
              <h3 className="mt-3 sm:mt-[calc(10*var(--u))] text-base sm:text-[calc(14.5*var(--u))] font-normal text-[#231f20]">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-[calc(6*var(--u))] text-xs sm:text-[calc(9.8*var(--u))] sm:leading-[calc(13.8*var(--u))] font-light text-[#5c5c5c]">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Shared CTA Banner & Footer */}
      <CtaFooterSection />
    </main>
  );
}
