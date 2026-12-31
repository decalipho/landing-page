# Calipho Landing Page (`DE CALIPHO LLP`)

Premium, scroll-animated React + Vite + Tailwind CSS landing page for **Calipho** (`DE CALIPHO LLP`), structured for zero-config serverless deployment on **Vercel**.

## Highlights

- **Official Brand Identity:** Built strictly around Calipho's `#8A00C0` Violet, `#7F0075` Plum, `#42D687` Mute Green, `#231F20` Black, and `#EDEDED` Feather White palette, official SVG logos, geometric quarter-circle brand pattern, and `Montserrat` typography.
- **Scroll Animations & Parallax:** Smooth GPU-accelerated `framer-motion` parallax depth layers across the hero, brand pattern, brand photography, service cards, and tiered ownership showcase, honoring `prefers-reduced-motion`.
- **Meta API Verification Ready:** Prominently displays Legal Entity Name (`DE CALIPHO LLP`), Marketing / Meta Name (`Calipho`), official store locations, Privacy Policy & Terms of Service modals, structured JSON-LD data, and a commented `<meta name="facebook-domain-verification">` tag in `index.html`.
- **Vercel Serverless Endpoints:**
  - `GET /api/health` — Returns service health and public entity metadata.
  - `POST /api/inquiry` — Validates callback / trade-in inquiries with honeypot spam mitigation and optional forwarding via `INQUIRY_WEBHOOK_URL`.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

For testing the `/api/*` serverless functions locally, use the Vercel CLI (`vercel dev`).

## Production Build

```powershell
npm.cmd run build
npm.cmd run preview
```

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket or run `vercel` from the project root.
2. Vercel auto-detects Vite + `/api` serverless functions via `vercel.json`.
3. Optionally set `INQUIRY_WEBHOOK_URL` in Vercel Project Settings → Environment Variables to route form submissions to your CRM, Slack, Make, Zapier, or WhatsApp automation webhook.
4. When verifying your domain with Meta Business Manager, uncomment and update the `facebook-domain-verification` meta tag in `index.html`.

## Store Contact Notes

- **Calicut (Flagship):** Falcon 7 Tower, Kottaram Road, Nadakkavu, Kozhikode, Kerala - 673 006 · `+91 623 555 66 11`
- **Nadapuram:** A4, City Centre Kasthoorikulam, Near HP Petrol Bunk, Nadapuram, Kerala - 673 504 · `+91 623 555 66 53`
- **Perinthalmanna:** Calipho, Opposite Mend, Bypass Road, Perinthalmanna, Kerala · `+91 623 555 66 52`
