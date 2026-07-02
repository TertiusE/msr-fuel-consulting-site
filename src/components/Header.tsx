import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  ["Services", "/services"],
  ["Compliance", "/fuel-compliance-report-coordination"],
  ["Emergency Fuel", "/emergency-diesel-fuel-fill-coordination"],
  ["Resources", "/fuel-compliance-faq"],
  ["Contact", "/contact"],
];

export function Header() {
  return (
    <header className="siteHeader">
      <Link href="/" className="headerLogo" aria-label="MSR Fuel Consulting home">
        <Logo />
      </Link>
      <nav className="mainNav" aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      <Link href="/contact" className="headerCta">Request coordination</Link>
    </header>
  );
}
