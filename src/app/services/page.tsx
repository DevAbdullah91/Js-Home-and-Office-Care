import type { Metadata } from "next";
import ServicesPageContent from "@/components/ServicesPageContent";

export const metadata: Metadata = {
  title: "Services — JS Home & Office Care · JS Engineers",
  description:
    "Explore HVAC systems, firefighting & life safety, plumbing, building automation (BAS/IoT), and home & office facility care services by JS Engineers.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
