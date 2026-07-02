import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/lib/company";
import { getService, services } from "@/lib/services";
import { getSeoLandingPage, seoLandingPages } from "@/lib/seoLandingPages";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [
    ...services.map((service) => ({ slug: service.slug })),
    ...seoLandingPages.map((page) => ({ slug: page.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      keywords: service.keywords,
      alternates: { canonical: `/${service.slug}` },
    };
  }

  const seoPage = getSeoLandingPage(slug);
  if (seoPage) {
    return {
      title: seoPage.metaTitle,
      description: seoPage.metaDescription,
      keywords: seoPage.keywords,
      alternates: { canonical: `/${seoPage.slug}` },
    };
  }

  return {};
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (service) {
    return (
      <main>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          provider: { "@type": "Organization", name: company.name, url: company.url },
          areaServed: company.serviceArea,
          description: service.description,
        }} />

        <section className="pageHero">
          <p className="eyebrow">{service.eyebrow}</p>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <Link href="/contact" className="buttonPrimary">Request this service</Link>
        </section>

        <section className="section detailGrid">
          <div>
            <p className="eyebrow">What this helps with</p>
            <h2>Clear coordination when time, documentation, or compliance matters.</h2>
            <ul className="checkList">
              {service.outcomes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <aside className="detailPanel">
            <h2>Search topics covered</h2>
            <div className="pillList compact">
              {service.keywords.map((item) => <span key={item}>{item}</span>)}
            </div>
          </aside>
        </section>

        <section className="section cardsThree">
          {service.details.map((item) => (
            <article key={item} className="infoCard"><p>{item}</p></article>
          ))}
        </section>

        <section className="section faqSection">
          <div className="sectionHeader">
            <p className="eyebrow">Questions</p>
            <h2>Common questions about {service.title.toLowerCase()}.</h2>
          </div>
          {service.questions.map((qa) => (
            <details key={qa.question} className="faqItem">
              <summary>{qa.question}</summary>
              <p>{qa.answer}</p>
            </details>
          ))}
        </section>

        <section className="ctaSection slim">
          <h2>Ready to move the file forward?</h2>
          <p>Send MSR the site, timing, fuel, and documentation details. We will organize the coordination path.</p>
          <Link href="/contact" className="buttonPrimary">Start request</Link>
        </section>
      </main>
    );
  }

  const seoPage = getSeoLandingPage(slug);
  if (!seoPage) notFound();

  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: seoPage.title,
        provider: { "@type": "Organization", name: company.name, url: company.url },
        areaServed: company.serviceArea,
        description: seoPage.lead,
        serviceType: seoPage.keywords,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: seoPage.faqs.map((qa) => ({
          "@type": "Question",
          name: qa.question,
          acceptedAnswer: { "@type": "Answer", text: qa.answer },
        })),
      }} />

      <section className="pageHero">
        <p className="eyebrow">{seoPage.eyebrow}</p>
        <h1>{seoPage.title}</h1>
        <p>{seoPage.lead}</p>
        <Link href="/contact" className="buttonPrimary">Request coordination</Link>
      </section>

      <section className="section detailGrid">
        <div>
          <p className="eyebrow">High-intent search focus</p>
          <h2>Built for the exact fuel, generator, report, and OBT-1 searches property managers use.</h2>
          <ul className="checkList">
            {seoPage.intent.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <aside className="detailPanel">
          <h2>Search phrases covered</h2>
          <div className="pillList compact">
            {seoPage.keywords.map((item) => <span key={item}>{item}</span>)}
          </div>
        </aside>
      </section>

      <section className="section cardsThree">
        {seoPage.sections.map((section) => (
          <article key={section.heading} className="infoCard">
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      <section className="section faqSection">
        <div className="sectionHeader">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions about {seoPage.title.toLowerCase()}.</h2>
        </div>
        {seoPage.faqs.map((qa) => (
          <details key={qa.question} className="faqItem">
            <summary>{qa.question}</summary>
            <p>{qa.answer}</p>
          </details>
        ))}
      </section>

      <section className="darkBand">
        <div>
          <p className="eyebrow">Related MSR pages</p>
          <h2>Continue through the fuel coordination cluster.</h2>
        </div>
        <div className="pillList">
          {seoPage.related.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </div>
        <p className="finePrint light">
          MSR coordinates qualified third-party resources and documentation workflows. Official inspections, engineering determinations, fuel delivery, certifications, and authority decisions remain with the relevant qualified professionals, suppliers, and authorities.
        </p>
      </section>
    </main>
  );
}
