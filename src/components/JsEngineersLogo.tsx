"use client";

import Image from "next/image";

interface JsEngineersLogoProps {
  variant?: "dark" | "light";
  showBoxBorder?: boolean;
  className?: string;
}

/**
 * Renders the exact J.S. Engineers horizontal logo (1001x182).
 * Uses the unmodified original logo on light surfaces and a white-ink wordmark
 * variant (preserving the exact #0c9b49 [J.S.] box) on dark/colored surfaces.
 */
export function JsEngineersLogo({
  variant = "dark",
  showBoxBorder = false,
  className = "",
}: JsEngineersLogoProps) {
  const src =
    variant === "light"
      ? "/images/js-engineers-logo-light.png"
      : "/images/js-engineers-logo.png";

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
        alt="J.S. Engineers"
        width={1001}
        height={182}
        priority
        quality={100}
        className={`w-auto object-contain ${className}`}
      />
    </span>
  );
}

/**
 * Watermark [J.S.] mark for subtle card backgrounds.
 */
export function JsMarkWatermark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/js-mark-white.png"
      alt=""
      aria-hidden="true"
      width={275}
      height={175}
      className={`object-contain opacity-[0.12] ${className}`}
    />
  );
}
