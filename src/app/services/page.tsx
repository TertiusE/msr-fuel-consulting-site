import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Fuel Consulting & Coordination Services Ontario",
  description: "Emergency diesel fuel fill coordination, generator fuel support, OBT-1 Oil Burner Technician coordination, TSSA documentation, fuel compliance reports, variances, and engineering coordination.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="pageHero compactHero">
        <p className="eyebrow">Services</p>
        <h1>Fuel coordination services for Ontario buildings and critical infrastructure.</h1>
        <p>MSR connects the operational dots between fuel providers, inspection resources, engineering contacts, property teams, and documentation requirements.</p>
      </section>
      <section className="section serviceGrid">
        {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
      </section>
    </main>
  );
}
