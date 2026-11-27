import type { Metadata } from "next";
import ServicesPageContent from "@/components/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services — JS Engineers",
  description:
    "Explore JS Engineers' integrated architecture, structural & civil engineering, MEP systems, and turnkey design-build services.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
