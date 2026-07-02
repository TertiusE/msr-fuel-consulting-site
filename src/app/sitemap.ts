import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { services } from "@/lib/services";
import { seoLandingPages } from "@/lib/seoLandingPages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: company.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${company.url}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${company.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${company.url}/fuel-compliance-faq`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${company.url}/fuel-services-ontario`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    ...seoLandingPages.map((page) => ({
      url: `${company.url}/${page.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    })),
    ...services.map((service) => ({
      url: `${company.url}/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];
}
