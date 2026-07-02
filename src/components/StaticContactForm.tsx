"use client";

import { company } from "@/lib/company";

const serviceOptions = [
  "Emergency diesel fuel fill",
  "Generator emergency fuel",
  "Planned diesel tank fuel fill",
  "OBT-1 Oil Burner Technician coordination",
  "TSSA inspector coordination",
  "Fuel distributor report coordination",
  "Fuel compliance report (documentation package)",
  "Generator fuel readiness review",
  "TSSA variance support",
  "Fuel system engineering coordination",
  "Other fuel consulting request",
];

function sanitize(value: FormDataEntryValue | null) {
  return String(value ?? "").trim();
}

export function StaticContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const fields = {
      name: sanitize(data.get("name")),
      companyName: sanitize(data.get("company")),
      email: sanitize(data.get("email")),
      phone: sanitize(data.get("phone")),
      siteAddress: sanitize(data.get("siteAddress")),
      requestType: sanitize(data.get("requestType")),
      timeline: sanitize(data.get("timeline")),
      fuelType: sanitize(data.get("fuelType")),
      litres: sanitize(data.get("litres")),
      equipment: sanitize(data.get("equipment")),
      access: sanitize(data.get("access")),
      documentation: sanitize(data.get("documentation")),
      message: sanitize(data.get("message")),
    };

    const required = ["name", "email", "phone", "siteAddress", "requestType", "timeline", "message"] as const;
    const missing = required.filter((key) => !fields[key]);

    if (missing.length) {
      window.alert(`Please complete the required fields: ${missing.join(", ")}`);
      return;
    }

    const subject = `${fields.requestType} | ${fields.siteAddress} | ${fields.timeline}`;
    const body = [
      `Name: ${fields.name}`,
      `Company: ${fields.companyName || "Not provided"}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Site address: ${fields.siteAddress}`,
      `Request type: ${fields.requestType}`,
      `Timeline: ${fields.timeline}`,
      `Fuel type: ${fields.fuelType || "Not provided"}`,
      `Approx. litres needed: ${fields.litres || "Not provided"}`,
      `Equipment / tank: ${fields.equipment || "Not provided"}`,
      `Access notes: ${fields.access || "Not provided"}`,
      `Missing documents / reports: ${fields.documentation || "Not provided"}`,
      "",
      "Request details:",
      fields.message,
    ].join("\n");

    const mailto = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit}>
      <div className="formRow">
        <label>Full name<input required name="name" autoComplete="name" /></label>
        <label>Company<input name="company" autoComplete="organization" /></label>
      </div>
      <div className="formRow">
        <label>Email<input required type="email" name="email" autoComplete="email" /></label>
        <label>Phone<input required name="phone" autoComplete="tel" /></label>
      </div>
      <label>Site address<input required name="siteAddress" placeholder="Building address or nearest city" /></label>
      <div className="formRow">
        <label>Request type
          <select required name="requestType" defaultValue="">
            <option value="" disabled>Select one</option>
            {serviceOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>Timeline
          <select required name="timeline" defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Emergency / today</option>
            <option>Within 24 hours</option>
            <option>This week</option>
            <option>Planning ahead</option>
          </select>
        </label>
      </div>
      <div className="formRow">
        <label>Fuel type
          <select name="fuelType" defaultValue="">
            <option value="">Unknown / not applicable</option>
            <option>Diesel</option>
            <option>Clear diesel</option>
            <option>Dyed diesel</option>
            <option>Natural gas coordination / B149-related</option>
            <option>Other</option>
          </select>
        </label>
        <label>Approx. litres needed<input name="litres" inputMode="numeric" placeholder="e.g. 2,000 L" /></label>
      </div>
      <div className="formRow">
        <label>Equipment / tank<input name="equipment" placeholder="Generator, day tank, belly tank, storage tank..." /></label>
        <label>Access notes<input name="access" placeholder="Fill point, loading dock, security, hours..." /></label>
      </div>
      <label>What documents or reports are missing?
        <textarea name="documentation" rows={4} placeholder="OBT-1 report, fuel distributor report, comprehensive fuel inspection report, TSSA variance, tank records, drawings, photos..." />
      </label>
      <label>Request details
        <textarea required name="message" rows={6} placeholder="Tell us what happened, what you need, and any deadline or compliance issue." />
      </label>
      <button className="buttonPrimary" type="submit">Draft email request</button>
      <p className="finePrint">This hosted version opens your email app with a prefilled request to {company.email}.</p>
    </form>
  );
}
