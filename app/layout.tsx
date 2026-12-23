import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { Nav } from "@/components/nav";
import { Network } from "@/components/network";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const description = "High-school math student in Ho Chi Minh City. AI research and projects.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: `${profile.name} · AI research and projects`, template: `%s · ${profile.name}` },
  description,
  openGraph: { type: "website", siteName: profile.name, title: profile.name, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#03050f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Network />
        <Nav />
        {children}
        <Reveal />
      </body>
    </html>
  );
}
