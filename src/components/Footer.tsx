import Link from "next/link";
import { company } from "@/lib/company";
import { services } from "@/lib/services";
import { seoLandingPages } from "@/lib/seoLandingPages";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footerGrid">
        <div>
          <Logo reversed />
          <p>{company.tagline}</p>
          <p className="finePrint">{company.disclaimer}</p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}><Link href={`/${service.slug}`}>{service.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>SEO Fuel Pages</h2>
          <ul>
            <li><Link href="/fuel-services-ontario">Fuel Services Ontario</Link></li>
            {seoLandingPages.slice(0, 6).map((page) => (
              <li key={page.slug}><Link href={`/${page.slug}`}>{page.eyebrow}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Resources</h2>
          <ul>
            <li><Link href="/fuel-compliance-faq">Fuel Compliance FAQ</Link></li>
            <li><Link href="/obt1-tssa-inspection-report-coordination">OBT-1 Coordination</Link></li>
            <li><Link href="/generator-emergency-fuel-coordination">Generator Fuel Readiness</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <p>{company.primaryRegion}</p>
          <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
          <Link href="/contact" className="footerButton">Start a request</Link>
        </div>
      </div>
    </footer>
  );
}
