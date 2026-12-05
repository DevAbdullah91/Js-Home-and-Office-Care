import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — JS Interiors",
  description:
    "Discover JS Interiors—Pakistan's trusted HVAC, firefighting, plumbing, and MEP engineering partner since 1999.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
