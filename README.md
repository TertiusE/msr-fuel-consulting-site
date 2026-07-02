# MSR Fuel Consulting Website

Production-oriented Next.js marketing site for MSR Fuel Consulting.

## Positioning

MSR Fuel Consulting is presented as a fuel consulting and coordination company, not a direct fuel distributor, TSSA inspector, or engineering firm. Copy is intentionally phrased around coordination of qualified third-party providers, inspectors, engineers, and documentation resources.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start -- -p 3000
```

## Contact form

The `/contact` form posts to `/api/contact` and appends submissions to `.data/contact-submissions.ndjson` in Node hosting. For serverless/static hosting, connect the endpoint to production email/CRM storage before launch.

## Launch blockers / confirmations

- Confirm final domain, email, and phone number.
- Confirm actual service area and emergency response claims before publishing.
- Confirm whether MSR has direct contracts/credentials for any fuel distributor, TSSA inspector, or engineering services before strengthening claims.
- Connect production contact form delivery to email/CRM.
