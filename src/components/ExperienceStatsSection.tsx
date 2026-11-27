"use client";

import Image from "next/image";
import { type CSSProperties } from "react";

const STATS = [
  {
    num: "10",
    suffix: "+",
    label: "Years Experience",
    align: "text-left items-start",
  },
  {
    num: "150",
    suffix: "+",
    label: "Projects Completed",
    align: "text-center items-center",
  },
  {
    num: "50",
    suffix: "+",
    label: "Corporate Clients",
    align: "text-center items-center",
  },
  {
    num: "100",
    suffix: "%",
    label: "Client Satisfaction",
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
      aria-label="ARCHI Experience and Metrics"
      style={sectionStyle}
      className="relative w-full bg-white text-[#231f20] select-none"
    >
      <div className="mx-auto w-full px-5 py-12 sm:px-[calc(28*var(--u))] sm:pt-[calc(20*var(--u))] sm:pb-[calc(48*var(--u))]">
        {/* Centered Two-Tone Editorial Statement */}
        <h2 className="mx-auto text-center text-[24px] leading-[1.18] sm:text-[calc(31.5*var(--u))] sm:leading-[calc(36.5*var(--u))] font-light tracking-[-0.02em] sm:max-w-[calc(670*var(--u))]">
          <span className="text-[#231f20]">
            At ARCHI, every office is more than a
            <br />
            workspace—it&apos;s an experience.{" "}
          </span>
          <span className="text-[#7b827b]">
            We craft
            <br />
            designs that inspire teams, impress
            <br />
            clients, and reflect your brand&apos;s vision.
          </span>
        </h2>

        {/* Full-Width Rounded Studio Banner Image */}
        <div className="relative mt-8 sm:mt-[calc(40*var(--u))] w-full h-[220px] sm:h-[calc(414*var(--u))] overflow-hidden rounded-xl sm:rounded-[calc(12*var(--u))]">
          <Image
            src="/images/experience-office.png"
            alt="Collaborative ARCHI office interior with planning wall, workstations, and glass partitions"
            fill
            quality={100}
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Bottom Eyebrow + 4 Key Metrics */}
        <div className="mt-5 sm:mt-[calc(14*var(--u))]">
          <p className="text-xs sm:text-[calc(11*var(--u))] font-medium leading-none text-[#087837]">
            Excellence in Every Detail
          </p>

          <div className="mt-8 sm:mt-[calc(36*var(--u))] grid grid-cols-2 gap-y-8 gap-x-4 sm:flex sm:items-start sm:justify-between">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col ${stat.align}`}
              >
                <span className="text-4xl sm:text-[calc(50*var(--u))] font-light leading-none tracking-[-0.025em] text-[#231f20]">
                  {stat.num}
                  <span className="text-[#0c9b49]">{stat.suffix}</span>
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
