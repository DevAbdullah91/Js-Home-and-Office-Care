"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties } from "react";
import { JsEngineersLogo } from "./JsEngineersLogo";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

const FOOTER_SOCIAL = [
  { label: "WhatsApp", href: "https://wa.me/+923019364407" },
  { label: "jsengineers.pk", href: "https://jsengineers.pk/" },
  { label: "Karachi HQ", href: "/contact" },
  { label: "Islamabad Office", href: "/contact" },
] as const;

export default function CtaFooterSection() {
  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="contact" style={sectionStyle} className="w-full bg-white select-none">
      {/* Top White Spacer allowing Building Roofline to Protrude */}
      <div className="pt-8 sm:pt-[calc(54*var(--u))]">
        {/* Brand Green Gradient CTA Banner */}
        <section
          aria-label="Start your project"
          className="relative w-full bg-gradient-to-br from-[#087837] to-[#0c9b49] text-white"
        >
          <div className="relative mx-auto w-full px-5 py-12 sm:px-[calc(33*var(--u))] sm:py-0 sm:h-[calc(315*var(--u))] flex flex-col justify-center">
            <div className="relative z-10 sm:mt-[calc(12*var(--u))] sm:max-w-[calc(285*var(--u))]">
              <h2 className="text-3xl leading-[1.08] sm:text-[calc(37.5*var(--u))] sm:leading-[calc(39.5*var(--u))] font-normal tracking-[-0.02em] text-white">
                Care For
                <br />
                Every Space
              </h2>

              <p className="mt-4 sm:mt-[calc(16*var(--u))] text-xs leading-relaxed sm:text-[calc(9.5*var(--u))] sm:leading-[calc(12.8*var(--u))] font-light text-white/90 max-w-[260px] sm:max-w-[calc(216*var(--u))]">
                Partner with JS Home &amp; Office Care by JS Engineers for
                reliable HVAC, firefighting, plumbing, and facility care.
              </p>

              <div className="mt-5 sm:mt-[calc(19*var(--u))]">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(17*var(--u))] rounded-full bg-white text-[#231f20] text-xs sm:text-[calc(9.5*var(--u))] font-medium leading-none shadow-sm transition-all duration-200 hover:bg-[#231f20] hover:text-white hover:scale-[1.02] active:scale-[0.98]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>

            {/* Right Cutout Architectural Building (Protruding above Banner Top) */}
            <div className="relative mt-8 h-[240px] w-full sm:mt-0 sm:absolute sm:bottom-0 sm:right-[calc(18*var(--u))] sm:w-[calc(442*var(--u))] sm:h-[calc(338*var(--u))] pointer-events-none">
              <Image
                src="/images/cta-building.png"
                alt="Modern curved JS Engineers building facade"
                fill
                loading="eager"
                quality={100}
                sizes="(max-width: 640px) 100vw, 55vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Charcoal Footer (#231f20 from logo) */}
      <footer className="w-full bg-[#231f20] text-white">
        <div className="mx-auto w-full px-5 pt-10 pb-8 sm:px-[calc(33*var(--u))] sm:pt-[calc(26*var(--u))] sm:pb-[calc(26*var(--u))]">
          {/* Top Email CTA Row */}
          <p className="text-xs sm:text-[calc(10*var(--u))] font-light text-white/88">
            Need HVAC, MEP, or home &amp; office maintenance support?
          </p>

          <div className="mt-2 sm:mt-[calc(6*var(--u))] flex flex-wrap items-center justify-between gap-4">
            <a
              href="mailto:info@jsengineers.pk"
              className="text-3xl sm:text-[calc(58*var(--u))] font-light leading-none tracking-[-0.02em] text-[#0c9b49] transition-opacity duration-200 hover:opacity-85 break-all"
            >
              info@jsengineers.pk
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(27*var(--u))] sm:px-[calc(17*var(--u))] rounded-full bg-gradient-to-r from-[#087837] to-[#0c9b49] text-white text-xs sm:text-[calc(9.5*var(--u))] font-medium leading-none transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] shrink-0"
            >
              Contact Us
            </Link>
          </div>

          {/* Middle Info & Columns Row */}
          <div className="mt-12 sm:mt-[calc(38*var(--u))] flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
            {/* Left Copyright + Description */}
            <div className="sm:max-w-[calc(265*var(--u))]">
              <p className="text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/88">
                © 2026 JS Home &amp; Office Care · Owned by JS Engineers
              </p>

              <p className="mt-4 sm:mt-[calc(14*var(--u))] text-sm leading-relaxed sm:text-[calc(11.8*var(--u))] sm:leading-[calc(15.5*var(--u))] font-light text-white/90">
                Trusted HVAC, firefighting, plumbing, building automation, and
                facility care across Karachi, Islamabad, and Lahore since 1999.
              </p>
            </div>

            {/* Right Navigation & Social Columns */}
            <div className="flex gap-14 sm:gap-[calc(62*var(--u))] sm:mr-[calc(46*var(--u))]">
              <div>
                <h3 className="text-sm sm:text-[calc(11.5*var(--u))] font-normal text-white">
                  Navigation
                </h3>
                <ul className="mt-3 sm:mt-[calc(11*var(--u))] space-y-2.5 sm:space-y-[calc(7.5*var(--u))]">
                  {FOOTER_NAV.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/80 transition-colors hover:text-[#0c9b49]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm sm:text-[calc(11.5*var(--u))] font-normal text-white">
                  Connect
                </h3>
                <ul className="mt-3 sm:mt-[calc(11*var(--u))] space-y-2.5 sm:space-y-[calc(7.5*var(--u))]">
                  {FOOTER_SOCIAL.map((item) => {
                    const isExternal = item.href.startsWith("http");
                    return (
                      <li key={item.label}>
                        {isExternal ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/80 transition-colors hover:text-[#0c9b49]"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="text-xs sm:text-[calc(9.5*var(--u))] font-light text-white/80 transition-colors hover:text-[#0c9b49]"
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Brand Lockup + Scroll-To-Top Button */}
          <div className="mt-14 sm:mt-[calc(28*var(--u))] flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center transition-opacity hover:opacity-85"
            >
              <JsEngineersLogo
                variant="light"
                className="h-9 sm:h-[calc(38*var(--u))]"
              />
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex items-center justify-center w-10 h-10 sm:w-[calc(36*var(--u))] sm:h-[calc(36*var(--u))] rounded-full border border-[#0c9b49]/50 text-[#0c9b49] transition-all duration-200 hover:border-[#0c9b49] hover:bg-gradient-to-r hover:from-[#087837] hover:to-[#0c9b49] hover:text-white hover:-translate-y-0.5 cursor-pointer"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-4 h-4 sm:w-[calc(13*var(--u))] sm:h-[calc(13*var(--u))]"
              >
                <path
                  d="M8 13V3M8 3L4 7M8 3L12 7"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
