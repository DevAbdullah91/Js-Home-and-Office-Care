import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JS Engineers — Elevate Your Workspace",
  description:
    "JS Engineers delivers high-end residential and commercial developments with a focus on quality, detail, and modern living.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body
        className={`${montserrat.className} min-h-full bg-[#231f20] text-[#231f20] selection:bg-[#0c9b49]/25 selection:text-[#231f20]`}
      >
        {children}
      </body>
    </html>
  );
}
