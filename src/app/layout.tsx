import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/lib/company";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "MSR Fuel Consulting | Emergency Diesel Fuel & Compliance Coordination Ontario",
    template: "%s | MSR Fuel Consulting",
  },
  description: company.description,
  keywords: [
    "emergency fuel fills",
    "diesel fuel fills",
    "generator emergency fuel",
    "OBT-1 inspection report",
    "Oil Burner Technician 1",
    "TSSA inspector coordination",
    "TSSA variance",
    "fuel compliance reports",
    "fuel system installation engineering coordination",
    "generator fuel readiness Ontario",
    "fuel distributor report coordination",
  ],
  openGraph: {
    title: "MSR Fuel Consulting",
    description: company.description,
    url: company.url,
    siteName: company.name,
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
