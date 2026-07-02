import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Fuel Compliance FAQ for Property Managers | MSR Fuel Consulting",
  description:
    "Answers for Ontario property managers about diesel and fuel oil compliance: OBT-1 Oil Burner Technician coordination, fuel distributor reports, tank records, emergency generator fuel readiness, and what to prepare before a delivery.",
  keywords: [
    "fuel compliance FAQ property managers",
    "OBT-1 Oil Burner Technician Ontario",
    "fuel distributor report before delivery",
    "emergency generator fuel readiness Ontario",
    "diesel tank documentation Ontario",
    "TSSA fuel compliance",
    "CSA B139 tank records",
    "CSA C282 generator fuel",
  ],
  alternates: { canonical: "/fuel-compliance-faq" },
};

const faqSections = [
  {
    heading: "Understanding OBT-1 and Licensed Technicians",
    items: [
      {
        question: "What is an Oil Burner Technician 1 (OBT-1)?",
        answer:
          "An Oil Burner Technician 1 (OBT-1) is a licensed technician credential in Ontario. OBT-1 qualified technicians are authorized to inspect, service, and report on fuel oil-burning systems and associated fuel equipment, including tanks, burners, and related components. The OBT-1 credential is issued through the appropriate provincial licensing authority. Property managers should not confuse consulting coordination support with OBT-1 licensed work — they are different roles.",
      },
      {
        question: "Why would a fuel distributor ask for an OBT-1 report before filling my tank?",
        answer:
          "Some fuel distributors require confirmation that a building's fuel oil system is in serviceable condition before making a delivery. A current OBT-1 report — completed by a licensed Oil Burner Technician 1 — can satisfy that requirement by providing documentation that the equipment, tank, and fuel system have been reviewed. If your distributor is asking for this report, MSR can help coordinate qualified OBT-1 technician resources and organize the documentation workflow so your fill is not unnecessarily delayed.",
      },
      {
        question: "Can a consulting firm issue an OBT-1 report?",
        answer:
          "No. An OBT-1 report must be completed by a licensed Oil Burner Technician 1. A consulting or coordination firm can help organize the process, gather site details, and connect property managers with qualified licensed technicians — but the licensed technician must complete and sign the report. MSR coordinates the workflow and qualified resources; it does not represent itself as an OBT-1 licence holder.",
      },
      {
        question: "When does a building need OBT-1 involvement?",
        answer:
          "OBT-1 involvement may be required or recommended when: a fuel distributor requests a current inspection report before filling; a fuel oil system has not been recently serviced; a building is experiencing fuel oil equipment issues; or a compliance file needs documentation from a licensed technician. The specific requirement depends on the equipment type, applicable regulations, and the parties involved. A coordination firm like MSR can help identify whether OBT-1 involvement is relevant for your site.",
      },
    ],
  },
  {
    heading: "Fuel Tank Records and Documentation",
    items: [
      {
        question: "What documents should a building keep for its diesel or fuel oil tank?",
        answer:
          "A well-maintained building fuel file typically includes: tank installation records (size, type, location, installation date), service and maintenance records, inspection reports completed by licensed technicians, fuel delivery receipts and distributor records, photos of the tank, fill pipe, vent pipe, gauge, and access points, records of any corrective actions or repairs, and documentation of overfill protection and secondary containment where applicable. Property managers who inherit a building with incomplete records should prioritize recovering what is available and organizing a gap list for follow-up.",
      },
      {
        question: "What are the key physical components of a fuel oil system that records should cover?",
        answer:
          "A building fuel oil system can include: the tank itself (indoor, outdoor, or underground), fill and vent pipes, fuel gauges, filters and strainers, pumps and valves, emergency shutoff devices, fuel-supply piping, and the connected burner or generator. For generator fuel systems, this can also include sub-base tanks, day tanks, and engine-mounted fuel components. Records should reflect the installed configuration and any modifications, servicing, or corrective work performed.",
      },
      {
        question: "What is secondary containment and why does it matter?",
        answer:
          "Secondary containment is a physical barrier — such as a containment berm, double-walled tank, or containment structure — designed to capture fuel if the primary tank or piping leaks. Secondary containment reduces the risk of fuel reaching the ground, drains, or adjacent areas. Whether secondary containment is required for a specific installation depends on the equipment type, location, volume, and applicable codes. Property managers should discuss secondary containment status with a qualified technician as part of any fuel system review.",
      },
      {
        question: "How often should a building's fuel oil system be serviced and documented?",
        answer:
          "Service frequency depends on the equipment type, fuel system complexity, building classification, and applicable standards. Annual servicing is a common practice for fuel oil equipment in occupied buildings. Records from each service visit should be retained in the building file. Property managers are encouraged to confirm service intervals with their licensed technician and ensure records are up to date before requesting a fuel delivery or responding to a distributor documentation request.",
      },
      {
        question: "What is a fuel distributor report and how is it different from a service record?",
        answer:
          "A fuel distributor report is documentation provided by the distributor as part of a fuel delivery — such as a delivery receipt, product specification, or fill record. A service record, by contrast, is documentation from a licensed technician (such as an OBT-1) confirming that the equipment was inspected, serviced, or found to be in acceptable condition. Both types of records are part of a complete building fuel file. Some distributors require a current service or inspection report before delivering — in addition to their own delivery documentation.",
      },
    ],
  },
  {
    heading: "Emergency Generator Fuel Readiness",
    items: [
      {
        question: "How much diesel fuel should a standby generator have on-site?",
        answer:
          "Emergency generator standards and applicable codes may specify minimum on-site fuel quantities based on facility type, building classification, and applicable requirements. For example, health care facilities, high-rise residential buildings, and other critical-use buildings may face more stringent fuel quantity requirements than general commercial properties. Property managers should confirm the applicable minimum fuel quantity with a qualified professional and ensure current fuel levels meet that requirement — not just at the time of a test, but on an ongoing basis.",
      },
      {
        question: "What is off-site fuel supply and when does it apply to a generator?",
        answer:
          "Off-site fuel supply refers to a pre-arranged agreement with a qualified fuel supplier to deliver additional diesel to a building during an extended outage or emergency. Some emergency power standards allow a portion of the required fuel supply to be fulfilled through off-site supply arrangements — particularly for buildings where on-site storage capacity is limited. Property managers responsible for emergency power equipment should understand whether their building relies on off-site supply, whether that arrangement is current and documented, and who to contact during an actual emergency.",
      },
      {
        question: "Does fuel quality matter for emergency generators?",
        answer:
          "Yes. Diesel stored in tanks over extended periods can degrade — particularly if water, microbial growth, or sediment accumulate. Degraded fuel can cause filter blockages, injector problems, and generator start failures at the worst possible time. Periodic visual fuel inspection, proper tank maintenance, and attention to fuel turnover are part of responsible emergency generator management. MSR can help coordinate qualified fuel suppliers and documentation support for fuel quality review.",
      },
      {
        question: "What records should a building keep for a standby generator's fuel system?",
        answer:
          "Generator fuel documentation should include: tank size, type, and location; current fuel level records; fuel delivery receipts; load-test records including fuel consumed during each test; maintenance logs noting visual fuel inspections, filter changes, and servicing dates; any corrective actions taken; and documentation of on-site or off-site supply arrangements. These records are important for demonstrating that the emergency power system is being maintained in accordance with applicable standards.",
      },
      {
        question: "What happens if a generator fails a load test because of fuel issues?",
        answer:
          "A load-test failure related to fuel — such as running low, fuel quality issues, or filter blockages — should be documented and corrected. The building file should reflect the root cause, the corrective action taken, and the date of the remediation. MSR can help coordinate the fuel supply side, organize documentation, and connect property teams with qualified service resources to address fuel-related load-test concerns.",
      },
      {
        question: "How does an annual load test relate to fuel readiness?",
        answer:
          "Annual load tests verify that emergency power equipment performs as intended under real load conditions. Load tests consume fuel. A building that starts a load test with insufficient fuel, degraded diesel, or a blocked filter risks a test failure and a compliance gap in its records. Planning fuel readiness before a load test — confirming fuel level, quality, and supply access — is a practical step for property managers and facility teams.",
      },
    ],
  },
  {
    heading: "Before a Fuel Delivery: What to Prepare",
    items: [
      {
        question: "What information should a property manager have ready before arranging a diesel fuel delivery?",
        answer:
          "Before arranging a fuel delivery, it helps to have: the tank location and type (indoor, outdoor, rooftop, underground, sub-base), tank capacity in litres, approximate current fuel level, fill pipe location and access notes, any locked-gate, security, or loading-dock requirements, the contact name and number for the site, the preferred delivery window, and any current inspection reports or distributor documentation the supplier may request. Having this information organized reduces back-and-forth and helps the fuel provider arrive prepared.",
      },
      {
        question: "What can delay a fuel delivery?",
        answer:
          "Common delays include: missing or expired OBT-1 reports (when a distributor requires one), incomplete site information provided to the supplier, access issues (locked gates, no site contact, restricted delivery hours), tank overfill protection or equipment issues flagged during the delivery, and incomplete documentation for the distributor's file. MSR can help identify and address these issues before they cause a delay.",
      },
      {
        question: "What is the difference between clear diesel and dyed diesel for building fuel tanks?",
        answer:
          "Clear diesel (sometimes called road diesel) is the standard fuel for on-road vehicles and is taxed accordingly. Dyed diesel is used for off-road purposes — including heating oil, stationary generators, and agricultural equipment — and carries a different tax status. Using the wrong fuel type for your application can create tax, compliance, and equipment issues. Property managers should confirm the correct fuel type for each tank with their fuel supplier and service technician.",
      },
      {
        question: "Can MSR arrange fuel delivery directly?",
        answer:
          "MSR coordinates qualified third-party fuel providers. We organize the site details, requirements, and logistics — and connect property managers with the appropriate supplier. We do not operate fuel delivery trucks or present ourselves as a fuel distributor.",
      },
    ],
  },
  {
    heading: "Compliance Coordination vs. Regulated Inspection",
    items: [
      {
        question: "What is the difference between fuel compliance coordination and a regulated inspection?",
        answer:
          "A regulated inspection is conducted by a licensed or registered party — such as an OBT-1 technician, TSSA inspector, or licensed engineer — and produces an official finding, report, or determination that has regulatory weight. Compliance coordination is an administrative and organizational service: gathering documents, identifying gaps, connecting property managers with the right qualified parties, and keeping the file organized and moving forward. MSR provides coordination support — not licensed inspection services.",
      },
      {
        question: "Does MSR certify that a fuel system is compliant?",
        answer:
          "No. Certification, approval, and official compliance determinations must come from the appropriate qualified professionals and regulatory authorities. MSR helps organize the information and coordinate the parties needed to support those determinations — but MSR does not certify, approve, or guarantee compliance outcomes.",
      },
      {
        question: "What role does TSSA play in Ontario fuel system compliance?",
        answer:
          "The Technical Standards and Safety Authority (TSSA) regulates fuel safety in Ontario, including the storage, handling, and use of liquid fuels, the licensing and auditing of fuel contractors, inspections, and incident reporting. TSSA-regulated work must be performed by licensed or registered parties. Property managers dealing with TSSA-related requirements — including inspections, contractor certifications, or variances — should work through qualified licensed professionals. MSR can help coordinate documentation and stakeholder communication on the administrative side.",
      },
      {
        question: "How does MSR work with OBT-1 technicians, engineers, and fuel distributors?",
        answer:
          "MSR acts as a coordination layer. We gather the site details, organize the documentation, and connect property managers with the appropriate qualified parties for each step: OBT-1 technicians for fuel oil system inspection and reporting, licensed engineers for technical determinations or variance support, and qualified fuel distributors for deliveries. Each party handles their licensed or specialized scope. MSR keeps the file organized and the communication clear across all of them.",
      },
    ],
  },
];

export default function FuelComplianceFaqPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          name: "Fuel Compliance FAQ for Property Managers",
          provider: { "@type": "Organization", name: company.name, url: company.url },
          mainEntity: faqSections.flatMap((section) =>
            section.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            }))
          ),
        }}
      />

      <section className="pageHero compactHero">
        <p className="eyebrow">Resources for property managers</p>
        <h1>Fuel compliance FAQ: what Ontario property managers need to know.</h1>
        <p>
          Answers to common questions about OBT-1 Oil Burner Technician coordination, fuel distributor reports, diesel tank documentation, emergency generator fuel readiness, and what to prepare before arranging a fuel delivery.
        </p>
      </section>

      <section className="section splitSection">
        <div>
          <p className="eyebrow">Why this matters</p>
          <h2>Fuel compliance gaps can delay deliveries, fail load tests, and create documentation problems.</h2>
        </div>
        <p>
          Property managers responsible for buildings with fuel oil systems, heating oil tanks, or standby generators often encounter fuel compliance questions at the worst possible time — during an emergency fuel request, a distributor documentation requirement, or a building inspection. This resource provides plain-language answers to the most common questions MSR hears from property teams across Ontario. If your situation is not covered here, <Link href="/contact" style={{ color: "var(--msr-fuel-amber-dark)", fontWeight: 900 }}>contact MSR directly</Link>.
        </p>
      </section>

      {faqSections.map((section) => (
        <section key={section.heading} className="section faqSection">
          <div className="sectionHeader">
            <h2>{section.heading}</h2>
          </div>
          {section.items.map((item) => (
            <details key={item.question} className="faqItem">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      ))}

      <section className="darkBand">
        <div>
          <p className="eyebrow">Related coordination services</p>
          <h2>MSR helps property managers move the file forward.</h2>
        </div>
        <div className="pillList">
          <span>OBT-1 Technician Coordination</span>
          <span>Fuel Distributor Report Coordination</span>
          <span>Generator Emergency Fuel</span>
          <span>Emergency Diesel Fuel Fill</span>
          <span>Fuel Compliance Report Package</span>
          <span>TSSA Variance Support</span>
        </div>
        <p className="finePrint light">
          MSR coordinates qualified third-party resources and documentation workflows. Official inspections, engineering determinations, certifications, and authority decisions remain with the relevant qualified professionals and regulatory authorities.
        </p>
      </section>

      <section className="ctaSection slim">
        <h2>Ready to sort out your fuel compliance file?</h2>
        <p>
          Send MSR your site details, existing reports, and the question or gap you are dealing with. We will identify the coordination path and the qualified resources needed.
        </p>
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginTop: "14px" }}>
          <Link href="/contact" className="buttonPrimary">Start a coordination request</Link>
          <Link href="/services" className="buttonPrimary" style={{ background: "var(--msr-charcoal)" }}>View all services</Link>
        </div>
      </section>
    </main>
  );
}
