import Link from "next/link";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="serviceCard">
      <span>{service.eyebrow}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link href={`/${service.slug}`}>View service →</Link>
    </article>
  );
}
