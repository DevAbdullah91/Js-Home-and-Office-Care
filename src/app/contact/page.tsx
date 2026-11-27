import type { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — JS Engineers",
  description:
    "Start your architecture, structural engineering, MEP, or turnkey office build inquiry with JS Engineers.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
