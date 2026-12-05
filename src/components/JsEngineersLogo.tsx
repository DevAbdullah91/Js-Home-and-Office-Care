"use client";

import Image from "next/image";

interface JsEngineersLogoProps {
  variant?: "dark" | "light";
  showBoxBorder?: boolean;
  className?: string;
}

/**
 * Renders the JS Interiors logo (no_bg.png, 1312x1199, transparent).
 * Single full-color mark — used as-is on light and dark surfaces.
 */
export function JsEngineersLogo({
  variant = "dark",
  showBoxBorder = false,
  className = "",
}: JsEngineersLogoProps) {
  void variant;
  const src = "/images/no_bg.png";

  return (
    <span
      className={`inline-flex items-center shrink-0 ${
        showBoxBorder
          ? "rounded-sm bg-white/[0.06] px-1.5 py-1 ring-1 ring-white/25"
          : ""
      }`}
    >
      <Image
        src={src}
        alt="JS Interiors"
        width={1312}
        height={1199}
        priority
        quality={100}
        className={`w-auto object-contain ${className}`}
      />
    </span>
  );
}

/**
 * Watermark mark for subtle card backgrounds.
 */
export function JsMarkWatermark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/no_bg.png"
      alt=""
      aria-hidden="true"
      width={1312}
      height={1199}
      className={`object-contain opacity-[0.12] ${className}`}
    />
  );
}
