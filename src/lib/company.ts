export const company = {
  name: "MSR Fuel Consulting",
  legalName: "MSR Fuel Consulting",
  shortName: "MSR",
  tagline: "Fuel coordination for buildings, generators, and critical infrastructure.",
  email: "info@msrfuelconsulting.com",
  phone: "",
  serviceArea: "Ontario",
  primaryRegion: "Greater Toronto Area and Ontario",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.msrfuelconsulting.com",
  description:
    "Ontario fuel consulting and coordination for emergency diesel fuel fills, generator fuel support, Oil Burner Technician 1 (OBT-1) report coordination, TSSA coordination, variances, and fuel compliance documentation.",
  disclaimer:
    "MSR Fuel Consulting coordinates qualified third-party providers, inspectors, engineers, and documentation resources. MSR does not present itself as a fuel distributor, TSSA inspector, or engineering firm unless separately confirmed in writing.",
} as const;

export const serviceAreas = [
  "Toronto",
  "Brampton",
  "Mississauga",
  "Vaughan",
  "Markham",
  "Hamilton",
  "Burlington",
  "Oakville",
  "Kitchener-Waterloo",
  "London",
  "Ottawa",
  "Barrie",
  "Niagara Region",
  "Durham Region",
  "York Region",
  "Peel Region",
  "Halton Region",
];

export const complianceFrameworks = ["CSA B139", "CSA C282", "CSA B149", "TSSA processes"];
