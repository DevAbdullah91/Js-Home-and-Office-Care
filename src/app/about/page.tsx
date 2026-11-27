import type { Metadata } from "next";
import AboutPageContent from "@/components/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us — JS Engineers",
  description:
    "Learn how JS Engineers combines structural engineering precision, architectural craft, and turnkey execution to create enduring modern workspaces.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
