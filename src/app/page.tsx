import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ServiceCard } from "@/components/ServiceCard";
import { company, complianceFrameworks, serviceAreas } from "@/lib/company";
import { services } from "@/lib/services";
import { seoLandingPages } from "@/lib/seoLandingPages";

export default function Home() {
  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: company.name,
        url: company.url,
        email: company.email,
        areaServed: company.serviceArea,
        description: company.description,
      }} />

      <section className="hero">
        <div className="heroContent">
          <p className="eyebrow">Ontario fuel consulting & coordination</p>
          <h1>Emergency diesel fuel and fuel compliance coordination for critical buildings.</h1>
          <p className="heroLead">
            MSR Fuel Consulting helps property managers, contractors, and facility operators coordinate emergency diesel fuel fills, generator fuel support, Oil Burner Technician 1 (OBT-1) report workflows, TSSA-related resources, variances, and fuel-system documentation.
          </p>
          <div className="heroActions">
            <Link href="/contact" className="buttonPrimary">Request fuel coordination</Link>
            <Link href="/services" className="buttonSecondary">View services</Link>
          </div>
          <dl className="heroStats" aria-label="MSR service focus">
            <div><dt>24/7 needs</dt><dd>Emergency fuel coordination</dd></div>
            <div><dt>Ontario</dt><dd>Buildings & facilities</dd></div>
            <div><dt>Compliance</dt><dd>Reports, TSSA & OBT-1 support</dd></div>
          </dl>
        </div>
        <div className="heroPanel" aria-label="Fuel coordination request snapshot">
          <span className="statusDot">Live coordination intake</span>
          <h2>Fast site triage</h2>
          <ul>
            <li>Fuel type, litres required, and deadline</li>
            <li>Generator or tank details</li>
            <li>Site access, fill point, and constraints</li>
            <li>Inspection, report, or variance needs</li>
          </ul>
        </div>
      </section>

      <section className="section splitSection">
        <div>
          <p className="eyebrow">What MSR coordinates</p>
          <h2>One point of contact for fuel logistics, compliance gaps, and technical resources.</h2>
        </div>
        <p>
          MSR is built for sites that need fuel support but do not have time to chase distributors, inspectors, engineers, property stakeholders, and paperwork separately. We coordinate the workflow and keep the file moving.
        </p>
      </section>

      <section className="section serviceGridSection">
        <div className="sectionHeader">
          <p className="eyebrow">Core services</p>
          <h2>High-intent support for emergency power, diesel tanks, and fuel documentation.</h2>
        </div>
        <div className="serviceGrid">
          {services.slice(0, 6).map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>

      <section className="darkBand">
        <div>
          <p className="eyebrow">Compliance-aware language</p>
          <h2>Support for fuel systems that need records, reports, inspection coordination, or a path forward.</h2>
        </div>
        <div className="pillList">
          {complianceFrameworks.map((item) => <span key={item}>{item}</span>)}
          <span>Fuel distributor reports</span>
          <span>Comprehensive fuel inspection reports</span>
          <span>Engineering coordination</span>
        </div>
        <p className="finePrint light">
          MSR coordinates qualified third-party resources and documentation workflows. Official inspections, engineering, certifications, and authority decisions remain with the relevant qualified professionals and authorities.
        </p>
      </section>

      <section className="section processGrid">
        <div className="sectionHeader wide">
          <p className="eyebrow">How it works</p>
          <h2>A practical intake designed for fuel-fill urgency and compliance documentation.</h2>
        </div>
        {[
          ["1", "Scope the need", "Tell us whether this is emergency fuel, planned fuel, OBT-1/TSSA coordination, missing reports, or installation support."],
          ["2", "Organize site details", "We collect tank/generator information, access constraints, volume, timing, photos, and available documentation."],
          ["3", "Coordinate resources", "MSR coordinates the appropriate fuel providers, inspectors, engineers, or documentation stakeholders."],
          ["4", "Track follow-up", "We keep the file organized so property teams can see what was requested, what is missing, and what remains."],
        ].map(([num, title, text]) => (
          <article className="processCard" key={num}>
            <span>{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="section serviceGridSection">
        <div className="sectionHeader wide">
          <p className="eyebrow">High-intent fuel searches</p>
          <h2>Dedicated pages for the exact diesel generator fuel, emergency fuel fill, OBT-1, and distributor-report searches MSR needs to win.</h2>
        </div>
        <div className="serviceGrid">
          {seoLandingPages.slice(0, 6).map((page) => (
            <article className="serviceCard" key={page.slug}>
              <span>{page.eyebrow}</span>
              <h3>{page.title}</h3>
              <p>{page.metaDescription}</p>
              <Link href={`/${page.slug}`}>View SEO page →</Link>
            </article>
          ))}
        </div>
        <p style={{ marginTop: "18px" }}>
          <Link href="/fuel-services-ontario" style={{ color: "var(--msr-fuel-amber-dark)", fontWeight: 900 }}>View the full Ontario fuel services hub →</Link>
        </p>
      </section>

      <section className="section areaSection">
        <div>
          <p className="eyebrow">Service area</p>
          <h2>Ontario coordination for property managers, contractors, and facility teams.</h2>
          <p>MSR supports fuel coordination requests across the GTA and Ontario where qualified third-party resources are available.</p>
        </div>
        <div className="areaGrid">
          {serviceAreas.map((area) => <span key={area}>{area}</span>)}
        </div>
      </section>

      <section className="section splitSection">
        <div>
          <p className="eyebrow">Property manager resources</p>
          <h2>Understand fuel compliance before the distributor calls.</h2>
        </div>
        <p>
          Not sure what an OBT-1 report is, why a distributor is asking for documentation, or what your building needs before a diesel fill? The MSR fuel compliance FAQ covers the questions property managers ask most — including tank records, generator fuel readiness, and what to have ready before arranging a delivery.{" "}
          <Link href="/fuel-compliance-faq" style={{ color: "var(--msr-fuel-amber-dark)", fontWeight: 900 }}>Read the property manager FAQ →</Link>
        </p>
      </section>

      <section className="ctaSection">
        <p className="eyebrow">Start now</p>
        <h2>Need emergency fuel coordination or help with missing fuel documentation?</h2>
        <p>Send the site details, fuel need, deadline, and any reports or photos you already have.</p>
        <Link href="/contact" className="buttonPrimary">Open coordination form</Link>
      </section>
    </main>
  );
}
