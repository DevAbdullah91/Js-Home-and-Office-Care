import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — JS Home & Office Care · JS Engineers",
  description:
    "Discover JS Home & Office Care powered by JS Engineers—Pakistan's trusted HVAC, firefighting, plumbing, and MEP engineering partner since 1999.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
