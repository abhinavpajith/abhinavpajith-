import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_CONFIG.name} — Electronics, AI/ML & Systems Engineer`,
  description:
    "Personal engineering portfolio of Abhinav P Ajith — Final-year B.Tech ECE undergraduate at Amrita Vishwa Vidyapeetham, Bengaluru working across FPGA signal processing, AI/ML, embedded systems, automation, and distributed data systems.",
  keywords: [
    "Abhinav P Ajith",
    "Electronics and Communication Engineering",
    "FPGA",
    "AI ML Engineer",
    "Embedded Systems",
    "Distributed Data Systems",
    "Software Engineering",
    "Bengaluru",
    "Hyderabad",
  ],
  openGraph: {
    title: `${PORTFOLIO_CONFIG.name} — Personal Engineering Portfolio`,
    description:
      "Curiosity in. Engineering out. Exploring electronics, artificial intelligence, embedded systems, and distributed data engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-obsidian text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
