import { NextResponse } from "next/server";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "The hosted GitHub Pages version uses a mailto-based contact form. Email info@msrfuelconsulting.com to request coordination.",
  });
}
