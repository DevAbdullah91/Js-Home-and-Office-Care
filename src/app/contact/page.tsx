import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — JS Home & Office Care · JS Engineers",
  description:
    "Contact JS Home & Office Care by JS Engineers in Karachi and Islamabad for HVAC, firefighting, plumbing, MEP, and maintenance quotes.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
