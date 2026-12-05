"use client";

import Image from "next/image";
import { type CSSProperties } from "react";

const STATS = [
  {
    num: "25",
    suffix: "+",
    label: "Years Experience",
    align: "text-left items-start",
  },
  {
    num: "1,000",
    suffix: "+",
    label: "Projects Completed",
    align: "text-center items-center",
  },
  {
    num: "120",
    suffix: "+",
    label: "Corporate Clients",
    align: "text-center items-center",
  },
  {
    num: "200",
    suffix: "+",
    label: "Engineering Staff",
    align: "text-center items-center",
  },
] as const;

export default function ExperienceStatsSection() {
  const sectionStyle = {
    "--u": "clamp(0.75px, 0.12224939vw, 1.95px)",
  } as CSSProperties;

  return (
    <section
      id="experience"
      aria-label="JS Interiors Experience and Metrics"
      style={sectionStyle}
      className="relative w-full bg-[#fef8f1] text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 py-12 sm:px-[calc(28*var(--u))] sm:pt-[calc(20*var(--u))] sm:pb-[calc(48*var(--u))]">
        {/* Centered Two-Tone Editorial Statement */}
        <h2 className="mx-auto text-center text-[24px] leading-[1.18] sm:text-[calc(31.5*var(--u))] sm:leading-[calc(36.5*var(--u))] font-light tracking-[-0.02em] sm:max-w-[calc(670*var(--u))]">
          <span className="text-[#231f20]">
            At JS Interiors, every space is
            <br />
            engineered for reliability.{" "}
          </span>
          <span className="text-[#78705f]">
            Powered by
            <br />
            JS Interiors, we protect comfort, safety,
            <br />
            and performance across Pakistan.
          </span>
        </h2>

        {/* Full-Width Rounded Studio Banner Image */}
        <div className="relative mt-8 sm:mt-[calc(40*var(--u))] w-full h-[220px] sm:h-[calc(414*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))]">
          <Image
            src="/images/experience-office.jpg"
            alt="Regular office corridor maintained by JS Interiors teams"
            fill
            quality={100}
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Bottom Eyebrow + 4 Key Metrics */}
        <div className="mt-5 sm:mt-[calc(14*var(--u))]">
          <p className="text-xs sm:text-[calc(11*var(--u))] font-medium leading-none text-[#6e3d22]">
            JS Interiors · Excellence Since 1999
          </p>

          <div className="mt-8 sm:mt-[calc(36*var(--u))] grid grid-cols-2 gap-y-8 gap-x-4 sm:flex sm:items-start sm:justify-between">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col ${stat.align}`}
              >
                <span className="text-4xl sm:text-[calc(50*var(--u))] font-light leading-none tracking-[-0.025em] text-[#231f20]">
                  {stat.num}
                  <span className="text-[#c49e55]">{stat.suffix}</span>
                </span>
                <span className="mt-2.5 sm:mt-[calc(12*var(--u))] text-xs sm:text-[calc(10.5*var(--u))] font-light leading-none text-[#231f20]/85">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
