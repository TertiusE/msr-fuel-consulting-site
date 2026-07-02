import type { Metadata } from "next";
import { company } from "@/lib/company";
import { StaticContactForm } from "@/components/StaticContactForm";

export const metadata: Metadata = {
  title: "Contact MSR Fuel Consulting | Fuel Coordination Request",
  description: "Request emergency diesel fuel fill coordination, generator fuel support, OBT-1 Oil Burner Technician coordination, TSSA documentation, or fuel compliance help.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="pageHero compactHero">
        <p className="eyebrow">Request coordination</p>
        <h1>Tell MSR what fuel, report, or inspection support your site needs.</h1>
        <p>Use the form below to organize the details needed to coordinate emergency fuel fills, planned diesel tank fills, OBT-1 Oil Burner Technician resources, TSSA coordination, or fuel documentation support.</p>
      </section>

      <section className="section contactLayout">
        <StaticContactForm />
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
