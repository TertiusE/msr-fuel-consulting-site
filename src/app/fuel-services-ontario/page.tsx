import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/lib/company";
import { seoLandingPages } from "@/lib/seoLandingPages";

export const metadata: Metadata = {
  title: "Fuel Services Ontario | Diesel, Generator, OBT-1 & Distributor Report Coordination",
  description:
    "Ontario fuel coordination hub for emergency fuel fills, diesel generator fuel, diesel tank fills, OBT-1 inspection report coordination, and fuel distributor reports.",
  keywords: [
    "fuel services Ontario",
    "diesel generator fuel Ontario",
    "emergency fuel fill Ontario",
    "OBT-1 inspection Ontario",
    "fuel distributor reports Ontario",
    "diesel fuel fills Ontario",
  ],
  alternates: { canonical: "/fuel-services-ontario" },
};

export default function FuelServicesOntarioPage() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Fuel Services Ontario",
        provider: { "@type": "Organization", name: company.name, url: company.url },
        description: metadata.description,
      }} />

      <section className="pageHero">
        <p className="eyebrow">Ontario fuel coordination hub</p>
        <h1>Emergency fuel fills, diesel generator fuel, OBT-1 reports, and fuel distributor documentation.</h1>
        <p>
          MSR Fuel Consulting helps property managers and facility teams coordinate the fuel, records, licensed technician resources, and supplier communication needed to keep building fuel files moving.
        </p>
        <Link href="/contact" className="buttonPrimary">Start a coordination request</Link>
      </section>

      <section className="section splitSection">
        <div>
          <p className="eyebrow">Coordination only</p>
          <h2>Built to rank for the searches distributors miss — without pretending to be a distributor.</h2>
        </div>
        <p>
          MSR does not claim to deliver fuel, perform OBT-1 licensed inspections, certify fuel systems, engineer installations, or approve compliance. The business coordinates qualified third-party suppliers, licensed technicians, engineers, documentation, and stakeholder follow-up so property managers have a clear path forward.
        </p>
      </section>

      <section className="section serviceGridSection">
        <div className="sectionHeader wide">
          <p className="eyebrow">High-intent SEO pages</p>
          <h2>Focused pages for emergency fuel, generator diesel, fuel fills, OBT-1, and distributor report searches.</h2>
        </div>
        <div className="serviceGrid">
          {seoLandingPages.map((page) => (
            <article className="serviceCard" key={page.slug}>
              <span>{page.eyebrow}</span>
              <h3>{page.title}</h3>
              <p>{page.metaDescription}</p>
              <Link href={`/${page.slug}`}>Open page →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="darkBand">
        <div>
          <p className="eyebrow">Search themes</p>
          <h2>MSR targets urgent and documentation-heavy searches where property managers need a coordinator.</h2>
        </div>
        <div className="pillList">
          <span>diesel generator fuel</span>
          <span>emergency fuel fill</span>
          <span>diesel fuel fills</span>
          <span>generator fuel fill</span>
          <span>OBT-1 inspection report</span>
          <span>fuel distributor report</span>
          <span>diesel tank fuel fill</span>
        </div>
        <p className="finePrint light">
          Search rankings cannot be guaranteed. This content structure gives MSR a stronger, more specific foundation for organic search, internal linking, and future Google Business/Profile and backlink work.
        </p>
      </section>
    </main>
  );
}
