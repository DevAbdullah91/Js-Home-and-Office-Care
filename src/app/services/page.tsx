import type { Metadata } from "next";
import ServicesPageContent from "@/components/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services — JS Interiors",
  description:
    "Explore HVAC systems, firefighting & life safety, plumbing, building automation (BAS/IoT), and home & office facility care services by JS Interiors.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
