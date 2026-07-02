export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  outcomes: string[];
  details: string[];
  questions: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "emergency-diesel-fuel-fill-coordination",
    title: "Emergency Diesel Fuel Fill Coordination",
    eyebrow: "Urgent fuel logistics",
    description:
      "Coordinate emergency diesel fuel fills through qualified third-party fuel providers for generators, building fuel tanks, and critical facility needs across Ontario.",
    metaTitle: "Emergency Diesel Fuel Fill Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "Need urgent diesel fuel fill coordination? MSR helps Ontario facilities coordinate emergency fuel fills, generator fuel support, diesel tank fills, and related documentation.",
    keywords: [
      "emergency fuel fills",
      "emergency diesel fuel fill Ontario",
      "diesel fuel fills",
      "diesel tank fuel fill",
      "emergency fuel coordination",
    ],
    outcomes: [
      "Fuel type, volume, and deadline captured and confirmed",
      "Site access, fill point, and delivery constraints organized",
      "Qualified third-party fuel supplier coordinated",
      "Clear communication maintained between property team, contractor, and fuel provider",
      "Delivery records organized for the building file",
    ],
    details: [
      "Property managers and facility teams often face urgent diesel fuel needs without a clear coordination path. MSR serves as a single point of contact — gathering site details, organizing constraints, and connecting buildings with qualified fuel providers so nothing falls through the cracks.",
      "Every site is different. Sub-base generator tanks, rooftop or mechanical-room belly tanks, and outdoor storage tanks each have unique access, fill-point, and capacity considerations. MSR captures those details upfront so the fuel provider arrives prepared.",
      "Documentation follows every fill. Delivery records, site access notes, and fuel receipts can be organized and returned to the property file for future reference, compliance review, or distributor documentation purposes.",
    ],
    questions: [
      {
        question: "Does MSR deliver the fuel directly?",
        answer:
          "No. MSR coordinates qualified third-party fuel providers who handle delivery. We organize the site information, timing, and logistics so the right supplier arrives with the right product and quantity.",
      },
      {
        question: "Can you help during an emergency generator fuel situation?",
        answer:
          "Yes. MSR can quickly organize site details, identify the appropriate fuel provider, and coordinate an urgent delivery for generator and diesel tank emergencies.",
      },
      {
        question: "What information should I have ready when I call?",
        answer:
          "Fuel type (diesel, clear diesel, dyed diesel, or heating oil), approximate volume needed, tank or generator location, fill-point access details, site contact information, and your deadline or urgency level.",
      },
    ],
  },
  {
    slug: "generator-emergency-fuel-coordination",
    title: "Generator Emergency Fuel Coordination",
    eyebrow: "Backup power fuel support",
    description:
      "Coordinate diesel fuel support for standby generators and emergency power systems serving Ontario buildings — including fuel quantity planning, delivery coordination, and documentation for building files.",
    metaTitle: "Generator Emergency Fuel Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "MSR coordinates generator emergency fuel support for Ontario buildings through qualified third-party fuel providers, fuel quantity planning, and generator documentation resources.",
    keywords: [
      "generator emergency fuel",
      "generator tank fills",
      "generator diesel fuel fill",
      "emergency generator fuel Ontario",
      "standby generator diesel fuel",
      "generator fuel readiness Ontario",
    ],
    outcomes: [
      "Generator fuel volume, tank size, and deadline documented",
      "Fill-point access, site contact, and delivery constraints organized",
      "Qualified third-party fuel provider coordinated",
      "Delivery records organized for building maintenance file",
      "Fuel readiness gaps identified before urgent situations arise",
    ],
    details: [
      "Standby generator fuel readiness involves more than scheduling a fill. Property managers and facility teams benefit from knowing current fuel levels, minimum on-site quantity considerations, planned fill intervals, and whether on-site fuel storage is supplemented by any off-site supply arrangements. MSR helps organize that picture and coordinate the next step.",
      "Fuel quality matters for emergency generators. Diesel stored in tanks over extended periods can degrade in ways that affect generator reliability. MSR can help property managers organize documentation review, coordinate qualified fuel suppliers, and flag readiness gaps — before an emergency exposes them.",
      "Load tests and annual operational tests consume fuel. MSR can help coordinate fuel availability ahead of scheduled load tests and support records organization so that test documentation, maintenance logs, and fuel receipts are available in one organized building file.",
    ],
    questions: [
      {
        question: "What site details are useful when requesting generator fuel coordination?",
        answer:
          "Generator location, sub-base tank or day tank size, approximate current fuel level, fill-point location, site access details, building contact information, deadline, and any existing service or load-test records.",
      },
      {
        question: "What is a minimum fuel quantity requirement for a standby generator?",
        answer:
          "Emergency generator standards and applicable codes may specify minimum fuel quantities that must be maintained on-site. The specific requirement depends on the facility type, building classification, and the applicable code. MSR can help coordinate qualified resources to review your documentation and current fuel status.",
      },
      {
        question: "Can MSR coordinate recurring generator fuel planning?",
        answer:
          "Yes. MSR can help organize planned fill schedules, documentation workflows, and qualified fuel provider coordination on a recurring basis.",
      },
      {
        question: "Can MSR help with load-test fuel requirements?",
        answer:
          "Yes. Load tests use fuel. MSR can help coordinate fuel availability for scheduled or annual load tests and ensure delivery and consumption records are organized for your building file.",
      },
    ],
  },
  {
    slug: "obt1-tssa-inspection-report-coordination",
    title: "Oil Burner Technician 1 (OBT-1) & TSSA Coordination",
    eyebrow: "Licensed technician coordination",
    description:
      "Coordinate with Oil Burner Technician 1 (OBT-1) qualified technicians and support TSSA-related documentation for Ontario fuel oil systems, building tanks, and generator fuel equipment.",
    metaTitle: "OBT-1 Oil Burner Technician & TSSA Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "MSR helps coordinate OBT-1 Oil Burner Technician 1 inspection report workflows, TSSA-related documentation, and fuel system records for Ontario property managers and facility teams.",
    keywords: [
      "OBT-1 inspection report",
      "Oil Burner Technician 1 Ontario",
      "OBT-1 report coordination",
      "TSSA inspector coordination",
      "TSSA fuel inspection Ontario",
      "fuel system inspection coordination",
    ],
    outcomes: [
      "OBT-1 involvement need identified and scoped",
      "Site records, photos, and equipment details organized",
      "Qualified OBT-1 technician resource coordinated through third-party arrangements",
      "TSSA-related documentation workflow organized",
      "Follow-up items tracked after licensed technician review",
    ],
    details: [
      "An Oil Burner Technician 1 (OBT-1) is a licensed technician credential in Ontario for fuel oil equipment. OBT-1 qualified technicians are authorized to inspect, service, and report on oil-burning systems and associated fuel equipment. When a property requires an OBT-1 report — whether for a fuel distributor, a compliance file, or a building inspection — MSR helps coordinate access to qualified technician resources through appropriate third-party arrangements.",
      "Some fuel distributors require a current OBT-1 report or documentation before filling a building's tank. MSR can help organize the site information needed and coordinate with OBT-1 qualified resources to support the report workflow — so property managers are not left chasing licensed technicians and distributors independently.",
      "TSSA regulates fuel safety in Ontario, including inspections, contractor certification, storage, handling, and use. TSSA-related processes and determinations must be handled by licensed or registered parties. MSR supports documentation organization, information gathering, and coordination on the administrative side — not inspection, certification, or regulated technical work.",
    ],
    questions: [
      {
        question: "What is an Oil Burner Technician 1 (OBT-1)?",
        answer:
          "OBT-1 is a licensed technician credential in Ontario for fuel oil equipment. Holders are qualified to inspect, service, and report on oil-burning systems and associated fuel equipment. MSR can help coordinate access to OBT-1 qualified resources when your building needs a report or technician review.",
      },
      {
        question: "Does MSR issue OBT-1 inspection reports?",
        answer:
          "No. OBT-1 reports must be completed by a licensed Oil Burner Technician 1. MSR can help organize the workflow, gather site details, and coordinate with qualified OBT-1 technician resources on your behalf.",
      },
      {
        question: "What if a fuel distributor requires an OBT-1 report before delivery?",
        answer:
          "This is a common requirement for some distributors before filling a building's fuel oil tank. MSR can help organize the site information needed and coordinate with qualified OBT-1 technician resources to support the report and delivery workflow.",
      },
      {
        question: "What building details are needed for OBT-1 coordination?",
        answer:
          "Tank location, equipment type, existing service records, fuel system photos, any prior reports on file, access requirements, and the distributor or authority requesting the report.",
      },
    ],
  },
  {
    slug: "fuel-compliance-report-coordination",
    title: "Fuel Compliance Report Coordination",
    eyebrow: "Organized records and documentation",
    description:
      "Organize fuel system documentation, inspection records, distributor reports, and technical inputs into a clear, actionable package — for property managers, condo boards, contractors, and building owners dealing with compliance gaps.",
    metaTitle: "Fuel Compliance Report Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "Coordinate fuel compliance reports, inspection documentation, OBT-1 technician records, distributor reports, and fuel system information for Ontario buildings and diesel generator tanks.",
    keywords: [
      "fuel compliance reports",
      "fuel inspection report",
      "comprehensive fuel inspection report",
      "diesel fuel compliance report",
      "fuel system compliance Ontario",
      "fuel tank documentation",
    ],
    outcomes: [
      "Documentation gaps identified against what the file should contain",
      "Existing inspection and distributor records organized",
      "OBT-1 technician or technical resources coordinated where required",
      "Missing reports and records flagged with a practical follow-up path",
      "Organized package ready for distributor, authority, or property file",
    ],
    details: [
      "A complete fuel compliance file typically includes equipment details (tank type, capacity, location, indoor/outdoor/underground configuration), service and maintenance records, distributor delivery documentation, and any inspection reports completed by licensed technicians. MSR helps property managers identify what is on file, what is missing, and what steps are needed to close the gap.",
      "Fuel system documentation considerations under applicable codes and frameworks may include: tank configuration and secondary containment, fill and vent pipe condition, overfill protection and leak detection equipment, gauges and emergency shutoff devices, and records of installation, servicing, and corrective actions. MSR can help organize available information and coordinate qualified parties for any technical determinations.",
      "When records are missing — whether due to lost paperwork, building ownership changes, or incomplete prior documentation — MSR can help coordinate with fuel distributors, OBT-1 technicians, and other stakeholders to recover available records and build a practical recovery plan.",
    ],
    questions: [
      {
        question: "Is a fuel compliance report a regulatory certification?",
        answer:
          "No. MSR coordinates documentation, organizes records, and connects property managers with qualified parties. Regulatory certification, official technical determinations, and licensed inspections must come from the appropriate qualified professionals and authorities.",
      },
      {
        question: "Can MSR help identify missing documents?",
        answer:
          "Yes. MSR can review available records and create a practical gap list — identifying what the file should contain, what is already on hand, and what needs to be recovered or created through qualified parties.",
      },
      {
        question: "What frameworks are relevant to fuel system documentation in Ontario?",
        answer:
          "CSA B139 (installation code for oil-burning equipment), CSA C282 (emergency power supply for buildings), and TSSA regulatory processes are commonly relevant. MSR references these frameworks at a high level for coordination purposes and always defers technical determinations to qualified professionals.",
      },
    ],
  },
  {
    slug: "tssa-variance-coordination-support",
    title: "TSSA Variance Coordination Support",
    eyebrow: "Complex site conditions",
    description:
      "Coordinate documentation, technical input, and qualified professional support for site-specific fuel system conditions that may require TSSA variance consideration.",
    metaTitle: "TSSA Variance Coordination Support Ontario | MSR Fuel Consulting",
    metaDescription:
      "Coordinate documentation, technical resources, and professional support for TSSA variance processes related to fuel systems and site-specific conditions in Ontario.",
    keywords: [
      "TSSA variance",
      "TSSA variance support",
      "fuel system variance Ontario",
      "TSSA compliance coordination",
      "fuel tank variance support",
    ],
    outcomes: [
      "Site condition summary and non-standard factors organized",
      "Required supporting documents identified and gathered",
      "Engineering or technical resource coordination arranged",
      "Clear communication with stakeholders maintained",
      "File kept organized and moving forward",
    ],
    details: [
      "Non-standard fuel system installations, legacy equipment, confined site conditions, and unusual configurations may require formal documentation of the variance or alternative-compliance path. MSR helps coordinate the people, paperwork, and technical inputs needed to support that process.",
      "TSSA variance submissions and alternative-compliance paths typically require supporting technical documentation. MSR can help organize site information, coordinate licensed engineers or technical professionals, and manage the documentation workflow — while keeping clear that approval decisions rest with TSSA and qualified professionals.",
      "Property managers and building owners dealing with inherited site conditions, older equipment, or complex multi-tenant configurations often need coordination support across multiple stakeholders. MSR is built for that kind of file management.",
    ],
    questions: [
      {
        question: "Can MSR guarantee a TSSA variance approval?",
        answer:
          "No. Variance approval decisions are made by TSSA and the relevant qualified professionals. MSR coordinates documentation and stakeholder communication to support the process — but outcomes are never guaranteed.",
      },
      {
        question: "Can engineering input be coordinated?",
        answer:
          "Yes. MSR can help coordinate qualified engineering resources where technical support is required for a variance or alternative-compliance documentation package.",
      },
    ],
  },
  {
    slug: "fuel-system-installation-engineering-coordination",
    title: "Fuel System Installation Engineering Coordination",
    eyebrow: "Technical coordination",
    description:
      "Coordinate qualified engineering and technical professionals for fuel system installation planning, upgrades, documentation, and compliance review workflows for Ontario buildings.",
    metaTitle: "Fuel System Installation Engineering Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "MSR coordinates qualified engineering and technical resources for fuel system installation planning, upgrades, documentation, and compliance support in Ontario.",
    keywords: [
      "fuel system installation engineering coordination",
      "fuel system engineering Ontario",
      "diesel fuel system installation support",
      "generator fuel system engineering",
      "fuel tank installation coordination",
    ],
    outcomes: [
      "Scope, site constraints, and access conditions documented",
      "Licensed engineer or technical resource coordination arranged",
      "Installer, inspector, and stakeholder communication organized",
      "Documentation requirements and permit considerations tracked",
    ],
    details: [
      "New and replacement fuel system projects involve tanks, piping, fill and vent connections, secondary containment, overfill protection, gauges, and integration with generator or building fuel equipment. MSR helps coordinate communication between building owners, contractors, engineers, inspectors, and suppliers across all project phases.",
      "Fuel system installations may require engineering design, licensed contractor involvement, and inspection or commissioning steps before a system is placed in service. MSR coordinates those resources and keeps the documentation workflow organized — without acting as the engineer, inspector, or licensed party.",
      "Generator fuel system projects, including sub-base tank additions, day tank installations, and fill/vent pipe upgrades, often involve coordination across multiple contractors and authority requirements. MSR helps property teams stay organized and informed throughout.",
    ],
    questions: [
      {
        question: "Does MSR provide stamped engineering drawings?",
        answer:
          "No. Stamped engineering work must be completed by a licensed professional engineer. MSR coordinates engineering resources and documentation workflows — not engineering services directly.",
      },
      {
        question: "Can MSR coordinate installation planning from the beginning?",
        answer:
          "Yes. MSR can help organize project information, identify qualified stakeholders, manage documentation, and coordinate communication across the full project from initial scoping through commissioning support.",
      },
    ],
  },
  {
    slug: "fuel-distributor-report-coordination",
    title: "Fuel Distributor Report Coordination",
    eyebrow: "Missing records support",
    description:
      "Coordinate with fuel distributors and third-party providers to gather fuel delivery documentation, distributor reports, and supporting records for building compliance files and pre-delivery requirements.",
    metaTitle: "Fuel Distributor Report Coordination Ontario | MSR Fuel Consulting",
    metaDescription:
      "MSR helps coordinate fuel distributor reports, fuel delivery documentation, OBT-1 technician records, and compliance file support for Ontario property managers.",
    keywords: [
      "fuel distributor report",
      "fuel delivery documentation",
      "diesel fuel distributor report",
      "fuel supplier documentation",
      "fuel records coordination Ontario",
    ],
    outcomes: [
      "Available supplier and delivery records identified",
      "Distributor communications coordinated on behalf of property manager",
      "OBT-1 technician coordination arranged where distributor requires a current report",
      "Delivery documentation organized for the building file",
      "Record gaps flagged with a recovery path",
    ],
    details: [
      "Some fuel distributors require a current OBT-1 report or site documentation before filling a building's tank. MSR can help identify what the distributor is requesting, coordinate with qualified OBT-1 technician resources to support the report, and organize the delivery documentation workflow so fills are not unnecessarily delayed.",
      "Property files for fuel systems commonly require delivery records, service histories, tank details, and inspection reports. When those records are incomplete — due to building ownership changes, lost paperwork, or previous management gaps — MSR can coordinate requests to distributors and stakeholders and organize received information for client review.",
      "Record availability depends on the distributor, site history, and retention policies. MSR coordinates requests and organizes what is recoverable — and flags where gaps remain so the property team can take informed next steps.",
    ],
    questions: [
      {
        question: "Can MSR retrieve old delivery records from a previous distributor?",
        answer:
          "MSR can coordinate requests with distributors and stakeholders, but record availability depends on the supplier, site history, and their own retention practices. MSR organizes what is recoverable and flags remaining gaps.",
      },
      {
        question: "What if the distributor needs an OBT-1 report before delivering?",
        answer:
          "MSR can coordinate the OBT-1 technician workflow alongside distributor documentation so both requirements are addressed together — reducing delays and keeping the property team informed.",
      },
      {
        question: "Can this be paired with a broader fuel compliance report package?",
        answer:
          "Yes. Distributor records are typically one part of a complete fuel compliance file. MSR can coordinate the full documentation package, including distributor reports, OBT-1 technician records, tank details, and service history.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
