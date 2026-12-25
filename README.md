# Nitin Patel — Portfolio

Personal portfolio for Nitin Patel (AI/ML Engineer).

## Stack

- React 19
- TypeScript 5.8 (`strict: true`)
- Vite 6
- Tailwind CSS 4
- Lucide React
- Vercel serverless function (`api/contact.ts`) for contact email delivery via Resend

## Local Development

Requires Node.js 22 and npm.

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — create production bundle in `dist/`
- `npm run preview` — serve `dist/` locally
- `npm run typecheck` — run `tsc --noEmit`
- `npm run lint` — run `tsc --noEmit` and ESLint
- `npm run format` — format files with Prettier
- `npm run format:check` — verify Prettier formatting
- `npm test` — run unit tests for contact validation helpers

## Deployment (Vercel)

1. Push the repository to GitHub and import it into Vercel.
2. Vercel detects Vite automatically (`npm run build`, output `dist/`).
3. `vercel.json` excludes `/api/*` from the SPA rewrite rule.
4. Set the environment variables below in Vercel Project Settings to enable `/api/contact`.

## Environment Variables

Copy `.env.example` to `.env.local` for local testing. Never commit real keys.

| Variable                | Scope  | Purpose                                                                                                                     |
| ----------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`        | Server | API key for sending contact emails via Resend                                                                               |
| `CONTACT_TO_EMAIL`      | Server | Recipient address for submitted messages                                                                                    |
| `CONTACT_FROM_EMAIL`    | Server | Verified sender address used by Resend                                                                                      |
| `VITE_CONTACT_ENDPOINT` | Client | Set to `/api/contact` once Resend is configured; otherwise the form falls back to FormSubmit with a `_honey` honeypot field |

## Screenshot

Social preview image (1200×630 PNG) is stored at `public/og-image.png`. Live site: `https://portfolio-ni-tin.vercel.app/`.
