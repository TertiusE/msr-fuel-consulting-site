import type { Metadata } from "next";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact MSR Fuel Consulting | Fuel Coordination Request",
  description: "Request emergency diesel fuel fill coordination, generator fuel support, OBT-1 Oil Burner Technician coordination, TSSA documentation, or fuel compliance help.",
};

const serviceOptions = [
  "Emergency diesel fuel fill",
  "Generator emergency fuel",
  "Planned diesel tank fuel fill",
  "OBT-1 Oil Burner Technician coordination",
  "TSSA inspector coordination",
  "Fuel distributor report coordination",
  "Fuel compliance report (documentation package)",
  "Generator fuel readiness review",
  "TSSA variance support",
  "Fuel system engineering coordination",
  "Other fuel consulting request",
];

export default function ContactPage() {
  return (
    <main>
      <section className="pageHero compactHero">
        <p className="eyebrow">Request coordination</p>
        <h1>Tell MSR what fuel, report, or inspection support your site needs.</h1>
        <p>Use the form below to organize the details needed to coordinate emergency fuel fills, planned diesel tank fills, OBT-1 Oil Burner Technician resources, TSSA coordination, or fuel documentation support.</p>
      </section>

      <section className="section contactLayout">
        <form className="contactForm" action="/api/contact" method="post">
          <div className="formRow">
            <label>Full name<input required name="name" autoComplete="name" /></label>
            <label>Company<input name="company" autoComplete="organization" /></label>
          </div>
          <div className="formRow">
            <label>Email<input required type="email" name="email" autoComplete="email" /></label>
            <label>Phone<input required name="phone" autoComplete="tel" /></label>
          </div>
          <label>Site address<input required name="siteAddress" placeholder="Building address or nearest city" /></label>
          <div className="formRow">
            <label>Request type
              <select required name="requestType" defaultValue="">
                <option value="" disabled>Select one</option>
                {serviceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>Timeline
              <select required name="timeline" defaultValue="">
                <option value="" disabled>Select one</option>
                <option>Emergency / today</option>
                <option>Within 24 hours</option>
                <option>This week</option>
                <option>Planning ahead</option>
              </select>
            </label>
          </div>
          <div className="formRow">
            <label>Fuel type
              <select name="fuelType" defaultValue="">
                <option value="">Unknown / not applicable</option>
                <option>Diesel</option>
                <option>Clear diesel</option>
                <option>Dyed diesel</option>
                <option>Natural gas coordination / B149-related</option>
                <option>Other</option>
              </select>
            </label>
            <label>Approx. litres needed<input name="litres" inputMode="numeric" placeholder="e.g. 2,000 L" /></label>
          </div>
          <div className="formRow">
            <label>Equipment / tank<input name="equipment" placeholder="Generator, day tank, belly tank, storage tank..." /></label>
            <label>Access notes<input name="access" placeholder="Fill point, loading dock, security, hours..." /></label>
          </div>
          <label>What documents or reports are missing?
            <textarea name="documentation" rows={4} placeholder="OBT-1 report, fuel distributor report, comprehensive fuel inspection report, TSSA variance, tank records, drawings, photos..." />
          </label>
          <label>Request details
            <textarea required name="message" rows={6} placeholder="Tell us what happened, what you need, and any deadline or compliance issue." />
          </label>
          <button className="buttonPrimary" type="submit">Submit coordination request</button>
          <p className="finePrint">This form creates a structured coordination request. Production email delivery can be connected to the final hosting environment.</p>
        </form>
        <aside className="contactAside">
          <h2>Helpful details to include</h2>
          <ul className="checkList">
            <li>Fuel volume and deadline</li>
            <li>Generator or tank make/model if available</li>
            <li>Site contact and access constraints</li>
            <li>Photos of tank, fill point, labels, and existing reports</li>
            <li>Whether this is emergency fuel or compliance documentation</li>
          </ul>
          <div className="contactBox">
            <h3>Email</h3>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <p className="finePrint">{company.disclaimer}</p>
        </aside>
      </section>
    </main>
  );
}
