import { mkdir, appendFile } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

const required = ["name", "email", "phone", "siteAddress", "requestType", "timeline", "message"];

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const payload = Object.fromEntries(form.entries());
  const missing = required.filter((field) => !String(payload[field] ?? "").trim());

  if (missing.length) {
    return NextResponse.json({ ok: false, error: `Missing required fields: ${missing.join(", ")}` }, { status: 400 });
  }

  const record = {
    ...payload,
    submittedAt: new Date().toISOString(),
    source: "msr-fuel-consulting-contact-form",
  };

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "contact-submissions.ndjson"), `${JSON.stringify(record)}\n`, "utf8");

  return new NextResponse(
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Request received | MSR Fuel Consulting</title><style>body{font-family:system-ui,sans-serif;background:#eef2f4;color:#1f2a33;display:grid;place-items:center;min-height:100vh;margin:0}.card{background:#fff;max-width:680px;padding:42px;border-radius:24px;box-shadow:0 20px 60px rgba(20,32,42,.12)}a{color:#b96d23;font-weight:700}</style></head><body><main class="card"><h1>Request received.</h1><p>Thanks. Your MSR Fuel Consulting request has been captured for coordination review.</p><p><a href="/">Return to homepage</a></p></main></body></html>`,
    { status: 200, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
