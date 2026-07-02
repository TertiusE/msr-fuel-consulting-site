export type SeoLandingPage = {
  slug: string;
  title: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  lead: string;
  intent: string[];
  sections: { heading: string; body: string }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
};

const coordinationNote =
  "MSR Fuel Consulting is a coordination service. We organize information, connect clients with qualified third-party suppliers or licensed professionals, and keep the file moving. Fuel delivery, OBT-1 licensed work, engineering, inspections, certifications, and regulatory decisions remain with the appropriate qualified parties.";

const contactRelated = [
  { label: "Start a coordination request", href: "/contact" },
  { label: "Fuel compliance FAQ", href: "/fuel-compliance-faq" },
  { label: "All services", href: "/services" },
];

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "diesel-generator-fuel",
    title: "Diesel Generator Fuel Coordination for Ontario Buildings",
    eyebrow: "Diesel generator fuel",
    metaTitle: "Diesel Generator Fuel Coordination Ontario | Emergency Generator Fuel",
    metaDescription:
      "Coordinate diesel generator fuel for Ontario buildings. MSR organizes generator tank details, fuel quantity, delivery timing, records, and qualified third-party fuel suppliers.",
    keywords: [
      "diesel generator fuel",
      "diesel generator fuel Ontario",
      "generator diesel fuel",
      "standby generator fuel",
      "building generator fuel coordination",
    ],
    lead:
      "When a building relies on a standby generator, fuel is not just a delivery item — it is part of emergency readiness. MSR coordinates diesel generator fuel support by organizing tank details, fuel levels, delivery access, timing, documentation, and qualified third-party suppliers.",
    intent: [
      "Generator tank fuel fills",
      "Standby generator diesel planning",
      "Load-test fuel readiness",
      "Fuel records for building files",
      "Third-party supplier coordination",
    ],
    sections: [
      {
        heading: "Designed for property managers and facility teams",
        body:
          "Generator fuel requests often involve urgent timing, site access, security, rooftop or mechanical-room equipment, sub-base tanks, and documentation requirements. MSR captures those details upfront so the supplier and building team are working from the same information.",
      },
      {
        heading: "Emergency power fuel readiness",
        body:
          "MSR helps organize fuel quantity, tank size, current level, on-site and off-site supply considerations, load-test timing, and fuel records. Technical determinations remain with qualified professionals, but the coordination layer keeps the process practical and documented.",
      },
      {
        heading: "Coordination only, not direct fuel delivery",
        body: coordinationNote,
      },
    ],
    faqs: [
      {
        question: "Does MSR deliver diesel generator fuel directly?",
        answer:
          "No. MSR coordinates qualified third-party fuel suppliers and organizes the site information, timing, and records required for a generator fuel request.",
      },
      {
        question: "What information is needed for a diesel generator fuel request?",
        answer:
          "Generator location, tank size, current fuel level, approximate litres required, fill-point access, site contact, delivery window, security requirements, and any relevant service or load-test records.",
      },
      {
        question: "Can MSR help before an annual generator load test?",
        answer:
          "Yes. MSR can coordinate fuel availability before a load test and help organize delivery records, fuel-level notes, and documentation for the building file.",
      },
    ],
    related: [
      { label: "Generator emergency fuel coordination", href: "/generator-emergency-fuel-coordination" },
      { label: "Emergency generator diesel fuel", href: "/emergency-generator-diesel-fuel" },
      ...contactRelated,
    ],
  },
  {
    slug: "emergency-fuel-fill",
    title: "Emergency Fuel Fill Coordination in Ontario",
    eyebrow: "Emergency fuel fill",
    metaTitle: "Emergency Fuel Fill Coordination Ontario | Diesel Fuel Fill Support",
    metaDescription:
      "Need emergency fuel fill coordination? MSR organizes site details, timing, fuel type, access, and qualified third-party suppliers for Ontario buildings.",
    keywords: [
      "emergency fuel fill",
      "emergency fuel fill Ontario",
      "emergency diesel fuel fill",
      "urgent fuel delivery coordination",
      "fuel fill near me coordination",
    ],
    lead:
      "Emergency fuel fills move faster when the site details are organized before the supplier is dispatched. MSR coordinates the request, gathers the information fuel providers need, and keeps property managers informed.",
    intent: [
      "Emergency diesel fills",
      "Urgent generator fuel",
      "Building fuel tank fills",
      "After-hours coordination",
      "Supplier and site-contact alignment",
    ],
    sections: [
      {
        heading: "The fastest path is organized information",
        body:
          "Fuel type, litres required, tank location, fill-point access, current fuel level, site contact, security requirements, and delivery window all affect dispatch. MSR packages that information so the fuel provider can respond efficiently.",
      },
      {
        heading: "Avoid delays from missing documentation",
        body:
          "Some fills can be delayed by missing OBT-1 reports, unclear distributor requirements, locked access points, unknown tank size, or incomplete building contacts. MSR identifies those risks early and coordinates the next step.",
      },
      {
        heading: "Coordination model",
        body: coordinationNote,
      },
    ],
    faqs: [
      {
        question: "Can MSR coordinate same-day fuel fills?",
        answer:
          "MSR can coordinate urgent requests with qualified third-party suppliers where availability, access, and site conditions allow. Availability is not guaranteed and depends on supplier capacity and site requirements.",
      },
      {
        question: "What can slow down an emergency fuel fill?",
        answer:
          "Missing site contact information, unclear fill location, locked access, unknown tank capacity, distributor documentation requirements, or a requested fuel type that has not been confirmed.",
      },
      {
        question: "Is this only for generators?",
        answer:
          "No. MSR can coordinate emergency fuel fills for generator tanks, building fuel tanks, and other facility fuel requirements where qualified providers are available.",
      },
    ],
    related: [
      { label: "Emergency diesel fuel fill coordination", href: "/emergency-diesel-fuel-fill-coordination" },
      { label: "Diesel fuel fills", href: "/diesel-fuel-fills" },
      ...contactRelated,
    ],
  },
  {
    slug: "diesel-fuel-fills",
    title: "Diesel Fuel Fills for Buildings, Generators, and Tanks",
    eyebrow: "Diesel fuel fills",
    metaTitle: "Diesel Fuel Fills Ontario | Building & Generator Fuel Coordination",
    metaDescription:
      "Coordinate diesel fuel fills for Ontario buildings, generator tanks, diesel tanks, and facility fuel systems through qualified third-party suppliers.",
    keywords: ["diesel fuel fills", "diesel fuel fill Ontario", "diesel tank fills", "building diesel fuel", "bulk diesel fuel coordination"],
    lead:
      "MSR coordinates diesel fuel fills for buildings that need a practical bridge between property management, site access, documentation, and qualified suppliers.",
    intent: ["Diesel tank fills", "Clear or dyed diesel coordination", "Generator fuel fills", "Building tank access", "Delivery records"],
    sections: [
      {
        heading: "For buildings that need more than a phone number",
        body:
          "Commercial and multi-residential sites often need fuel coordination around loading docks, gate access, fill pipes, mechanical rooms, rooftop equipment, security desks, and documentation. MSR keeps those details organized.",
      },
      {
        heading: "Clear diesel, dyed diesel, and heating-oil context",
        body:
          "The correct product depends on the application, tax status, equipment, and supplier requirements. MSR helps capture the intended use and connect the request with qualified suppliers and technicians where confirmation is needed.",
      },
      { heading: "Truthful supplier coordination", body: coordinationNote },
    ],
    faqs: [
      { question: "Does MSR sell diesel fuel?", answer: "No. MSR coordinates qualified third-party fuel suppliers and keeps the client-side information organized." },
      { question: "Can MSR help if I do not know the tank size?", answer: "Yes. MSR can help gather photos, records, tank details, and stakeholder information so the request can be clarified before supplier coordination." },
      { question: "Can delivery records be organized after the fill?", answer: "Yes. MSR can help organize delivery receipts and related notes for the building file." },
    ],
    related: [
      { label: "Diesel tank fuel fill", href: "/diesel-tank-fuel-fill" },
      { label: "Fuel fill coordination Ontario", href: "/fuel-fill-coordination-ontario" },
      ...contactRelated,
    ],
  },
  {
    slug: "generator-fuel-fill",
    title: "Generator Fuel Fill Coordination",
    eyebrow: "Generator fuel fill",
    metaTitle: "Generator Fuel Fill Coordination Ontario | Diesel Generator Tank Fills",
    metaDescription:
      "Coordinate generator fuel fills for Ontario standby generators, sub-base tanks, day tanks, and building emergency power systems.",
    keywords: ["generator fuel fill", "generator tank fill", "diesel generator tank fill", "generator fuel delivery coordination", "standby generator fuel fill"],
    lead:
      "A generator fuel fill needs the right fuel, quantity, access details, and timing. MSR coordinates those moving parts for property managers and facility teams.",
    intent: ["Sub-base tank fills", "Day tank fuel coordination", "Generator fill-point access", "Load-test fuel planning", "Emergency power records"],
    sections: [
      { heading: "Generator-specific intake", body: "Generator fuel requests should identify the generator location, tank type, usable capacity, current level, fill connection, access route, building contact, and deadline. MSR turns that into a coordination package." },
      { heading: "Records matter after the fill", body: "Generator fuel receipts, fuel-level notes, maintenance records, and load-test documentation help property teams show that emergency power equipment is being managed responsibly." },
      { heading: "Coordination-only role", body: coordinationNote },
    ],
    faqs: [
      { question: "Can MSR coordinate fuel for rooftop generators?", answer: "Yes, where qualified suppliers and safe site access are available. Rooftop or constrained access must be identified during intake." },
      { question: "Can MSR help with generator fuel before an outage?", answer: "Yes. Planned coordination before severe weather, scheduled testing, or known utility work is often easier than emergency coordination after fuel becomes critical." },
      { question: "Can MSR confirm the code-required fuel quantity?", answer: "MSR can coordinate qualified professionals to review requirements. Technical determinations must come from qualified parties." },
    ],
    related: [
      { label: "Diesel generator fuel", href: "/diesel-generator-fuel" },
      { label: "Generator emergency fuel coordination", href: "/generator-emergency-fuel-coordination" },
      ...contactRelated,
    ],
  },
  {
    slug: "obt-1-inspection",
    title: "OBT-1 Inspection Coordination for Fuel Oil Systems",
    eyebrow: "OBT-1 inspection",
    metaTitle: "OBT-1 Inspection Coordination Ontario | Oil Burner Technician 1",
    metaDescription:
      "Coordinate OBT-1 Oil Burner Technician 1 inspection resources, site records, tank details, and fuel distributor report requirements in Ontario.",
    keywords: ["OBT-1 inspection", "OBT 1 inspection", "Oil Burner Technician 1 inspection", "OBT-1 Ontario", "fuel oil inspection coordination"],
    lead:
      "An OBT-1 inspection must be completed by a licensed Oil Burner Technician 1. MSR coordinates the process by organizing site information, documentation, access, and qualified technician resources.",
    intent: ["Licensed technician coordination", "Fuel oil tank review", "Distributor-requested OBT-1", "Inspection report workflow", "TSSA-related documentation"],
    sections: [
      { heading: "OBT-1 means Oil Burner Technician 1", body: "OBT-1 is a licensed/certified technician credential. MSR does not present itself as the licence holder; it coordinates access to qualified resources and keeps the process organized." },
      { heading: "Why buildings ask for OBT-1 coordination", body: "Property managers often need OBT-1 involvement because a fuel distributor requests a current report, the building has incomplete records, the tank has not been reviewed recently, or an authority/stakeholder needs documentation." },
      { heading: "Coordination boundaries", body: coordinationNote },
    ],
    faqs: [
      { question: "Does MSR perform OBT-1 inspections?", answer: "No. OBT-1 inspection work must be performed by a licensed Oil Burner Technician 1. MSR coordinates the workflow and qualified resources." },
      { question: "What should I prepare for OBT-1 coordination?", answer: "Tank location, equipment photos, service history, fuel distributor request, prior reports, building contact, and access notes." },
      { question: "Can this help with a blocked fuel delivery?", answer: "Yes. If a supplier is requesting an OBT-1 report before delivery, MSR can coordinate the report workflow and distributor communication." },
    ],
    related: [
      { label: "OBT-1 inspection report", href: "/obt-1-inspection-report" },
      { label: "Oil Burner Technician 1 & TSSA coordination", href: "/obt1-tssa-inspection-report-coordination" },
      ...contactRelated,
    ],
  },
  {
    slug: "obt-1-inspection-report",
    title: "OBT-1 Inspection Report Coordination",
    eyebrow: "OBT-1 report",
    metaTitle: "OBT-1 Inspection Report Coordination Ontario | Fuel Distributor Reports",
    metaDescription:
      "Need an OBT-1 inspection report for a fuel distributor or building file? MSR coordinates licensed technician resources, records, access, and follow-up.",
    keywords: ["OBT-1 inspection report", "OBT-1 report", "Oil Burner Technician 1 report", "fuel distributor OBT-1 report", "TSSA fuel report coordination"],
    lead:
      "When a distributor or property file requires an OBT-1 report, the fastest path is a clear coordination workflow: collect the site information, arrange qualified licensed technician involvement, and track follow-up.",
    intent: ["Distributor report request", "Licensed technician report", "Fuel oil system documentation", "Tank records", "Delivery delay prevention"],
    sections: [
      { heading: "Built for distributor requirements", body: "Some suppliers ask for current OBT-1 documentation before filling a tank. MSR identifies what is being requested, gathers the building information, and coordinates qualified technician resources." },
      { heading: "Report workflow support", body: "MSR can organize photos, service records, tank details, fill and vent information, access notes, prior reports, and follow-up actions so property teams are not managing the file blindly." },
      { heading: "Licensed work remains licensed", body: coordinationNote },
    ],
    faqs: [
      { question: "Who signs the OBT-1 report?", answer: "A licensed Oil Burner Technician 1 signs or completes the OBT-1 report. MSR coordinates the process but does not issue the licensed report." },
      { question: "Can MSR talk to the distributor?", answer: "MSR can coordinate communications and help clarify what documentation the distributor needs, subject to client authorization." },
      { question: "Can MSR help recover old reports?", answer: "Yes. MSR can coordinate requests to prior service providers, distributors, and property stakeholders, though record availability depends on those parties." },
    ],
    related: [
      { label: "OBT-1 inspection", href: "/obt-1-inspection" },
      { label: "Fuel distributor report", href: "/fuel-distributor-report" },
      ...contactRelated,
    ],
  },
  {
    slug: "fuel-distributor-report",
    title: "Fuel Distributor Report Coordination",
    eyebrow: "Fuel distributor report",
    metaTitle: "Fuel Distributor Report Coordination Ontario | Missing Fuel Records",
    metaDescription:
      "Coordinate fuel distributor reports, delivery documentation, missing fuel records, OBT-1 report requirements, and building compliance files in Ontario.",
    keywords: ["fuel distributor report", "fuel distributor reports", "missing fuel distributor report", "fuel delivery report", "diesel fuel records"],
    lead:
      "Fuel distributor reports and delivery records can become critical when a building needs a fill, an inspection file, or a compliance package. MSR coordinates requests, records, and follow-up with the right parties.",
    intent: ["Missing distributor records", "Delivery receipts", "Supplier documentation", "OBT-1 report requests", "Building compliance file"],
    sections: [
      { heading: "When distributor records matter", body: "A building may need distributor records to support a compliance file, confirm delivery history, respond to a management transition, or satisfy a supplier request before a new fill." },
      { heading: "Records recovery and organization", body: "MSR helps identify what records may exist, coordinate requests, organize received documents, and flag gaps that need an OBT-1 technician, fuel supplier, engineer, or authority input." },
      { heading: "Supplier coordination, not supplier replacement", body: coordinationNote },
    ],
    faqs: [
      { question: "Can MSR guarantee old distributor reports are available?", answer: "No. Availability depends on the distributor, site history, and retention policies. MSR coordinates requests and organizes what can be recovered." },
      { question: "What if the distributor refuses to fill without a report?", answer: "MSR can help clarify the requirement and coordinate OBT-1 technician resources or documentation support where needed." },
      { question: "Are delivery receipts enough?", answer: "Sometimes they are one part of the file, but an inspection/service report from a qualified technician may also be required depending on the situation." },
    ],
    related: [
      { label: "Fuel distributor report coordination service", href: "/fuel-distributor-report-coordination" },
      { label: "OBT-1 inspection report", href: "/obt-1-inspection-report" },
      ...contactRelated,
    ],
  },
  {
    slug: "fuel-fill-coordination-ontario",
    title: "Fuel Fill Coordination Across Ontario",
    eyebrow: "Fuel fill coordination Ontario",
    metaTitle: "Fuel Fill Coordination Ontario | Diesel, Generator & Building Fuel Fills",
    metaDescription:
      "MSR coordinates Ontario fuel fills for buildings, generators, diesel tanks, emergency needs, and documentation-heavy fuel requests through qualified third parties.",
    keywords: ["fuel fill coordination Ontario", "fuel fills Ontario", "diesel fuel coordination", "building fuel fill", "emergency fuel coordination Ontario"],
    lead:
      "MSR gives Ontario property managers one coordination point for fuel fills that involve urgency, access issues, documentation, generators, diesel tanks, or supplier requirements.",
    intent: ["Ontario fuel fills", "Property manager fuel support", "Diesel and heating-oil coordination", "Emergency fill intake", "Documentation-first coordination"],
    sections: [
      { heading: "One coordination layer for several fuel needs", body: "Fuel fills can involve diesel generators, building tanks, heating-oil equipment, distributor documentation, site access, and records. MSR organizes the request so every party knows what is needed." },
      { heading: "Built around the information suppliers need", body: "MSR gathers product type, volume, tank details, fill location, site contact, timing, access, and existing documents before coordinating with qualified suppliers." },
      { heading: "Clear scope", body: coordinationNote },
    ],
    faqs: [
      { question: "What areas does MSR support?", answer: "MSR supports Ontario coordination where qualified third-party providers and licensed resources are available." },
      { question: "Can MSR coordinate planned and emergency fills?", answer: "Yes. MSR can coordinate both planned fuel fills and urgent fuel requests through qualified third-party providers." },
      { question: "Can MSR handle documentation-heavy requests?", answer: "Yes. Missing reports, distributor requirements, OBT-1 coordination, and building file organization are central to the MSR model." },
    ],
    related: [
      { label: "Emergency fuel fill", href: "/emergency-fuel-fill" },
      { label: "Diesel fuel fills", href: "/diesel-fuel-fills" },
      ...contactRelated,
    ],
  },
  {
    slug: "emergency-generator-diesel-fuel",
    title: "Emergency Generator Diesel Fuel Coordination",
    eyebrow: "Emergency generator diesel fuel",
    metaTitle: "Emergency Generator Diesel Fuel Ontario | Generator Fuel Coordination",
    metaDescription:
      "Coordinate emergency generator diesel fuel for Ontario buildings. MSR organizes urgent generator fuel requests, site access, records, and third-party suppliers.",
    keywords: ["emergency generator diesel fuel", "generator emergency diesel", "emergency generator fuel fill", "diesel fuel for emergency generator", "generator fuel emergency Ontario"],
    lead:
      "When a standby generator is low on diesel or an outage risk is approaching, MSR coordinates the fuel request, supplier communication, site details, and documentation workflow.",
    intent: ["Outage readiness", "Emergency generator tank fill", "Critical building fuel", "Same-day coordination", "Fuel-level and access details"],
    sections: [
      { heading: "For urgent emergency-power fuel needs", body: "MSR captures the generator location, fuel level, required litres, deadline, access constraints, and building contacts so qualified suppliers can respond with better information." },
      { heading: "Generator fuel and compliance files connect", body: "Emergency generator fuel records may support maintenance logs, load-test records, insurance files, and emergency readiness documentation. MSR organizes the paper trail while coordinating the fuel request." },
      { heading: "Coordination role", body: coordinationNote },
    ],
    faqs: [
      { question: "Can MSR coordinate fuel during an outage?", answer: "MSR can coordinate urgent requests with qualified suppliers where availability and site conditions allow. Supplier availability, weather, road conditions, and site access can affect response." },
      { question: "What if the building is not sure how much fuel is left?", answer: "MSR can help gather gauge readings, tank information, service records, photos, and site contacts to support the request." },
      { question: "Can MSR coordinate after-hours supplier communication?", answer: "MSR can support urgent coordination workflows, subject to supplier availability and the contact details provided by the property team." },
    ],
    related: [
      { label: "Diesel generator fuel", href: "/diesel-generator-fuel" },
      { label: "Emergency fuel fill", href: "/emergency-fuel-fill" },
      ...contactRelated,
    ],
  },
  {
    slug: "diesel-tank-fuel-fill",
    title: "Diesel Tank Fuel Fill Coordination",
    eyebrow: "Diesel tank fuel fill",
    metaTitle: "Diesel Tank Fuel Fill Coordination Ontario | Building Diesel Tanks",
    metaDescription:
      "Coordinate diesel tank fuel fills for Ontario buildings, generator tanks, storage tanks, and facilities with documentation or access requirements.",
    keywords: ["diesel tank fuel fill", "diesel tank fill", "building diesel tank fill", "fuel tank fill Ontario", "diesel storage tank fuel"],
    lead:
      "Diesel tank fuel fills require more than a volume estimate. MSR organizes tank details, access, fuel type, documentation, and supplier coordination for building and generator tanks.",
    intent: ["Tank capacity and current level", "Fill and vent location", "Indoor/outdoor tank details", "Delivery documentation", "Supplier coordination"],
    sections: [
      { heading: "Tank information matters", body: "Useful details include tank capacity, indoor/outdoor/underground location, fill pipe location, vent arrangement, gauge condition, containment context, access route, and whether a distributor has requested documentation." },
      { heading: "For tanks with missing files", body: "If prior reports, service records, or delivery records are missing, MSR can coordinate documentation recovery and identify whether OBT-1 or other qualified resources are needed before a fill." },
      { heading: "Not a distributor", body: coordinationNote },
    ],
    faqs: [
      { question: "Can MSR coordinate diesel tank fills for buildings?", answer: "Yes. MSR coordinates the client-side information and qualified third-party suppliers for building diesel tank fills." },
      { question: "What if the fill pipe or tank label is unclear?", answer: "MSR can help organize photos, site walkthrough notes, and stakeholder information so the request can be clarified with qualified parties." },
      { question: "Can MSR help if a supplier asks for tank documentation?", answer: "Yes. MSR can coordinate distributor requirements, OBT-1 resources, and records organization where needed." },
    ],
    related: [
      { label: "Diesel fuel fills", href: "/diesel-fuel-fills" },
      { label: "Fuel distributor report", href: "/fuel-distributor-report" },
      ...contactRelated,
    ],
  },
];

export function getSeoLandingPage(slug: string) {
  return seoLandingPages.find((page) => page.slug === slug);
}
