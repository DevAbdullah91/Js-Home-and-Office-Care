"use client";

import Link from "next/link";
import { useState } from "react";
import { JsEngineersLogo } from "./JsEngineersLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
] as const;

interface SiteHeaderProps {
  defaultActive?: (typeof NAV_LINKS)[number]["label"] | null;
}

export function SiteHeader({ defaultActive = "Home" }: SiteHeaderProps) {
  const [activeNav, setActiveNav] = useState<string | null>(defaultActive);

  return (
    <header className="relative flex items-center justify-between pt-4 sm:pt-[calc(14*var(--u))] h-28 sm:h-[calc(110*var(--u))] animate-hero-fade-in">
      {/* Brand Logo */}
      <Link
        href="/"
        onClick={() => setActiveNav("Home")}
        className="flex items-center transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
      >
        <JsEngineersLogo
          variant="light"
          className="h-24 sm:h-[calc(96*var(--u))]"
        />
      </Link>

      {/* Center Pill Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden sm:flex items-center gap-[calc(17*var(--u))] absolute left-1/2 -translate-x-1/2 top-[calc(55*var(--u))]"
      >
        {NAV_LINKS.map(({ label, href }) => {
          const isActive = activeNav === label;
          return (
            <Link
              key={label}
              href={href}
              onClick={() => setActiveNav(label)}
              className={`inline-flex items-center justify-center h-[calc(23*var(--u))] px-[calc(12.5*var(--u))] rounded-full text-[calc(10*var(--u))] leading-none tracking-[0.005em] border transition-all duration-200 backdrop-blur-[2px] ${
                isActive
                  ? "border-[#c49e55] bg-[#6e3d22]/65 font-medium text-white"
                  : "border-white/40 bg-white/[0.02] font-light text-white/88 hover:border-[#c49e55]/80 hover:bg-[#6e3d22]/40 hover:text-white"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Right CTA Button */}
      <Link
        href="/contact"
        className="inline-flex items-center justify-center h-9 px-5 sm:h-[calc(29*var(--u))] sm:px-[calc(17*var(--u))] rounded-full bg-gradient-to-r from-[#6e3d22] to-[#c49e55] text-white text-xs sm:text-[calc(10.5*var(--u))] font-medium leading-none tracking-[-0.01em] shadow-[0_2px_10px_rgba(0,0,0,0.16)] transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
      >
        Lets Talk
      </Link>
    </header>
  );
}
