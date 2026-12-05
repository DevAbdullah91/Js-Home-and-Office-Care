"use client";

import Image from "next/image";
import { useState, type CSSProperties, type FormEvent } from "react";
import { SiteHeader } from "./SiteHeader";
import { JsEngineersLogo, JsMarkWatermark } from "./JsEngineersLogo";
import CtaFooterSection from "./CtaFooterSection";

const DISCIPLINES = [
  "JS Interiors",
  "Office AMC",
  "HVAC & Chiller",
  "Firefighting & MEP",
] as const;

const BUDGET_RANGES = [
  "Home / Villa",
  "Office Suite",
  "Commercial Tower",
  "Industrial Site",
] as const;

const NEXT_STEPS = [
  {
    num: "01",
    title: "Technical Review Within 24h",
    desc: "Our Karachi or Islamabad engineering desk reviews your HVAC, firefighting, plumbing, or maintenance scope.",
  },
  {
    num: "02",
    title: "On-Site Inspection & Survey",
    desc: "We inspect your home, office, or plant room equipment, airflow, and safety systems directly on site.",
  },
  {
    num: "03",
    title: "Clear Quote & Execution Plan",
    desc: "Receive an itemized BoQ, preventive AMC schedule, or rapid mobilization timeline.",
  },
] as const;

export default function ContactPageContent() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(
    "JS Interiors"
  );
  const [selectedBudget, setSelectedBudget] = useState<string>("Office Suite");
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
      className="min-h-screen w-full bg-[#fef8f1] text-[#231f20] select-none"
    >
      {/* 1. Contact Hero Banner */}
      <section
        aria-label="Contact JS Interiors"
        className="relative w-full min-h-[460px] sm:h-[calc(440*var(--u))] overflow-hidden bg-[#231f20]"
      >
        <Image
          src="/images/workspace-card-3.jpg"
          alt="JS Interiors consultation lounge with casual seating"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center opacity-40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#231f20]/95 via-[#231f20]/75 to-[#6e3d22]/65"
        />

        <div className="relative z-10 mx-auto flex h-full w-full flex-col justify-between px-5 pb-12 sm:px-[calc(24*var(--u))] sm:pb-[calc(44*var(--u))]">
          <SiteHeader defaultActive={null} />

          <div className="mt-10 flex flex-col justify-between gap-6 sm:mt-0 sm:flex-row sm:items-end">
            <div className="sm:max-w-[calc(490*var(--u))] animate-hero-fade-up">
              <span className="inline-flex items-center text-xs sm:text-[calc(10.5*var(--u))] font-medium tracking-[0.04em] uppercase text-[#c49e55]">
                JS Interiors · Contact
              </span>
              <h1 className="mt-3 sm:mt-[calc(10*var(--u))] text-[38px] leading-[1.06] sm:text-[calc(56*var(--u))] sm:leading-[calc(60*var(--u))] font-light tracking-[-0.02em] text-white">
                Trusted Care For
                <br />
                Homes &amp; Offices.
              </h1>
            </div>

            <div
              className="max-w-[300px] sm:max-w-none sm:w-[calc(240*var(--u))] animate-hero-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              <p className="text-[13px] leading-[1.45] sm:text-[calc(11.5*var(--u))] sm:leading-[calc(16*var(--u))] font-light text-white/90">
                Reach JS Interiors for HVAC installations, firefighting audits,
                plumbing, and home or corporate maintenance across Pakistan.
              </p>

              <div className="mt-3 sm:mt-[calc(12*var(--u))] flex flex-wrap gap-2 sm:gap-[calc(6*var(--u))]">
                <a
                  href="mailto:info@jsinterior.pk"
                  className="inline-flex items-center rounded-full border border-[#c49e55]/80 bg-[#6e3d22]/45 px-3.5 py-1.5 sm:px-[calc(12*var(--u))] sm:py-[calc(5*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white transition-colors hover:bg-[#6e3d22]/80"
                >
                  info@jsinterior.pk
                </a>
                <a
                  href="#inquiry-form"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/[0.05] px-3.5 py-1.5 sm:px-[calc(12*var(--u))] sm:py-[calc(5*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/90 transition-colors hover:border-[#c49e55]"
                >
                  Request Quote ↓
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
        className="w-full bg-[#fef8f1] px-5 py-14 sm:px-[calc(24*var(--u))] sm:py-[calc(60*var(--u))]"
      >
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.22fr_0.78fr] sm:gap-[calc(18*var(--u))] items-start">
          {/* Left Column: Interactive Inquiry Form */}
          <div className="rounded-2xl sm:rounded-[calc(14*var(--u))] border border-[#e5dccf] bg-[#fdf8f1] p-6 sm:p-[calc(28*var(--u))]">
            <div className="flex items-center justify-between gap-4 border-b border-[#e8dfd2] pb-4 sm:pb-[calc(16*var(--u))]">
              <div>
                <p className="text-xs sm:text-[calc(10.5*var(--u))] font-medium text-[#6e3d22]">
                  Service Request
                </p>
                <h2 className="mt-1 sm:mt-[calc(4*var(--u))] text-2xl sm:text-[calc(24*var(--u))] font-light tracking-[-0.015em] text-[#231f20]">
                  Tell us about your home or office.
                </h2>
              </div>
              <span className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center rounded-full border border-[#6e3d22]/25 bg-[#6e3d22]/10 px-[calc(10*var(--u))] py-[calc(4*var(--u))] text-[calc(8.5*var(--u))] font-medium text-[#6e3d22]">
                24h Response SLA
              </span>
            </div>

            {submitted ? (
              <div className="py-10 sm:py-[calc(42*var(--u))] text-center">
                <div className="mx-auto flex h-12 w-12 sm:h-[calc(44*var(--u))] sm:w-[calc(44*var(--u))] items-center justify-center rounded-full bg-gradient-to-r from-[#6e3d22] to-[#c49e55] text-white text-lg">
                  ✓
                </div>
                <h3 className="mt-4 sm:mt-[calc(16*var(--u))] text-xl sm:text-[calc(20*var(--u))] font-normal text-[#231f20]">
                  Inquiry Received, {fullName}
                </h3>
                <p className="mx-auto mt-2 sm:mt-[calc(8*var(--u))] max-w-md text-xs sm:text-[calc(10.5*var(--u))] sm:leading-[calc(15*var(--u))] font-light text-[#5c5348]">
                  Thank you for reaching out regarding{" "}
                  <strong className="font-medium text-[#231f20]">
                    {selectedDiscipline}
                  </strong>{" "}
                  ({selectedBudget}). Our engineering team will reply to{" "}
                  <span className="text-[#6e3d22]">{email}</span> within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 sm:mt-[calc(22*var(--u))] inline-flex items-center justify-center h-9 px-6 sm:h-[calc(28*var(--u))] sm:px-[calc(18*var(--u))] rounded-full border border-[#6e3d22] text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#6e3d22] hover:bg-[#6e3d22] hover:text-white transition-colors cursor-pointer"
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
                              ? "border-[#6e3d22] bg-gradient-to-r from-[#6e3d22] to-[#c49e55] text-white font-medium"
                              : "border-[#dad0c0] bg-white text-[#231f20]/75 font-light hover:border-[#c49e55]"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Property Type Selector */}
                <div>
                  <label className="block text-xs sm:text-[calc(9.5*var(--u))] font-medium text-[#231f20]/80">
                    Property Type / Scope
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
                              : "border-[#dad0c0] bg-white text-[#231f20]/75 font-light hover:border-[#6e3d22]"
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
                      placeholder="Hamza Siddiqui"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#ddd3c4] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#6e3d22] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.pk"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#ddd3c4] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#6e3d22] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      Company / Residence
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization or Residence Name"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#ddd3c4] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#6e3d22] focus:outline-none transition-colors select-text"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                    >
                      City / Area
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Karachi · Shahrah-e-Faisal"
                      className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#ddd3c4] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#6e3d22] focus:outline-none transition-colors select-text"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs sm:text-[calc(9.2*var(--u))] font-medium text-[#231f20]/80"
                  >
                    Service Details &amp; Preferred Date
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your HVAC, firefighting, plumbing, or home/office maintenance needs and city..."
                    className="mt-1.5 sm:mt-[calc(5*var(--u))] w-full rounded-lg sm:rounded-[calc(8*var(--u))] border border-[#ddd3c4] bg-white px-3.5 py-2.5 sm:px-[calc(12*var(--u))] sm:py-[calc(9*var(--u))] text-xs sm:text-[calc(10*var(--u))] text-[#231f20] placeholder:text-[#231f20]/35 focus:border-[#6e3d22] focus:outline-none transition-colors resize-none select-text"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-[11px] sm:text-[calc(8.8*var(--u))] font-light text-[#5c5348]">
                    Direct WhatsApp also available on +92 301 9364407.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center h-10 px-6 sm:h-[calc(30*var(--u))] sm:px-[calc(20*var(--u))] rounded-full bg-gradient-to-r from-[#6e3d22] to-[#c49e55] text-white text-xs sm:text-[calc(10*var(--u))] font-medium shadow-sm transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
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
            <article className="relative overflow-hidden rounded-2xl sm:rounded-[calc(12*var(--u))] bg-gradient-to-br from-[#4a2a14] via-[#6e3d22] to-[#c49e55] p-6 sm:p-[calc(22*var(--u))] text-white">
              <JsMarkWatermark className="pointer-events-none absolute -top-3 -right-3 w-28 h-28 sm:top-[calc(-10*var(--u))] sm:right-[calc(-10*var(--u))] sm:w-[calc(95*var(--u))] sm:h-[calc(95*var(--u))] text-white/[0.14]" />

              <div className="relative z-10">
                <JsEngineersLogo
                  variant="light"
                  showBoxBorder
                  className="h-20 w-auto sm:h-[calc(84*var(--u))]"
                />

                <p className="mt-5 sm:mt-[calc(18*var(--u))] text-[11px] sm:text-[calc(9*var(--u))] font-light text-white/80">
                  Direct Engineering Desk
                </p>
                <a
                  href="mailto:info@jsinterior.pk"
                  className="mt-1 block text-xl sm:text-[calc(20*var(--u))] font-normal tracking-[-0.015em] text-white hover:underline"
                >
                  info@jsinterior.pk
                </a>

                <div className="mt-4 sm:mt-[calc(14*var(--u))] flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/90">
                  <div>
                    <span className="block text-[10px] sm:text-[calc(8*var(--u))] text-white/70">
                      Karachi · Islamabad
                    </span>
                    021-34320361 · 051-8990621
                  </div>
                  <div>
                    <span className="block text-[10px] sm:text-[calc(8*var(--u))] text-white/70">
                      WhatsApp Support
                    </span>
                    +92 301 9364407
                  </div>
                </div>
              </div>
            </article>

            {/* Dark Charcoal Office Locations Card */}
            <article className="rounded-2xl sm:rounded-[calc(12*var(--u))] bg-[#231f20] p-6 sm:p-[calc(22*var(--u))] text-white">
              <span className="text-[11px] sm:text-[calc(9*var(--u))] font-medium text-[#c49e55]">
                OUR OFFICES · PAKISTAN
              </span>

              <div className="mt-4 sm:mt-[calc(14*var(--u))] space-y-4 sm:space-y-[calc(14*var(--u))]">
                <div className="border-b border-white/10 pb-3 sm:pb-[calc(12*var(--u))]">
                  <h3 className="text-sm sm:text-[calc(12.5*var(--u))] font-normal text-white">
                    Head Office — Karachi
                  </h3>
                  <p className="mt-1 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/75">
                    Office # 506, 5th Floor, M. Yousuf Chamber, Plot No: A-30,
                    Block 7/8, K.C.H.S.U., Main Shahrah-e-Faisal, Karachi
                  </p>
                </div>

                <div>
                  <h3 className="text-sm sm:text-[calc(12.5*var(--u))] font-normal text-white">
                    Regional Office — Islamabad
                  </h3>
                  <p className="mt-1 text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/75">
                    1st Floor, Plaza No. 25, Westeria Road, Phase II, Islamabad
                    (Near Giga Mall / World Trade Center)
                  </p>
                </div>
              </div>
            </article>

            {/* Compact Photo Card with Response Badge */}
            <div className="relative h-[170px] sm:h-[calc(145*var(--u))] overflow-hidden rounded-2xl sm:rounded-[calc(12*var(--u))] bg-[#231f20]">
              <Image
                src="/images/card-workspace.jpg"
                alt="Simple office kitchen and review area"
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
                <p className="text-[9px] sm:text-[calc(7.5*var(--u))] font-medium uppercase tracking-[0.04em] text-[#6e3d22]">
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
        className="w-full bg-[#fbf6ee] px-5 py-12 sm:px-[calc(24*var(--u))] sm:py-[calc(48*var(--u))]"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs sm:text-[calc(11*var(--u))] font-medium text-[#6e3d22]">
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
              className="rounded-xl sm:rounded-[calc(10*var(--u))] border border-[#e5dccf] bg-white p-5 sm:p-[calc(18*var(--u))]"
            >
              <span className="text-xs sm:text-[calc(10.5*var(--u))] font-medium text-[#6e3d22]">
                {item.num}
              </span>
              <h3 className="mt-3 sm:mt-[calc(10*var(--u))] text-base sm:text-[calc(14.5*var(--u))] font-normal text-[#231f20]">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-[calc(6*var(--u))] text-xs sm:text-[calc(9.8*var(--u))] sm:leading-[calc(13.8*var(--u))] font-light text-[#5c5348]">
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
