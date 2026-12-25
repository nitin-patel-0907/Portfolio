# Nitin Patel | AI/ML Engineer

Source code for my portfolio: machine learning skills, applied AI projects and credentials.

**Live:** https://nitin-patel-7337.ai.studio/

## Focus

- **Machine learning:** supervised learning, preprocessing and evaluation with scikit-learn
- **Data:** SQL, Pandas, NumPy and exploratory analysis
- **Applied AI:** Gemini API integration behind an Express backend
- **Learning now:** PyTorch, deep learning, FastAPI and MLOps basics

## Projects

| Project                                                                                  | What it does                                                       | AI/ML part                                             | Type |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------ | ---- |
| [Campus Incident Response](https://github.com/nitin-patel-0907/campus-incident-response) | Incident reporting and tracking for colleges, in English and Hindi | Gemini API triage of complaints                        | Solo |
| [Cybertrace](https://github.com/Yash-pandey1208/Cybertrace)                              | Dashboard for network-threat results and feature importance        | SHAP-style views; results are simulated in the browser | Team |

## About this site

Built with React 19, TypeScript, Vite 6 and Tailwind CSS 4. A serverless function (`api/contact.ts`) sends contact messages through Resend.

```
api/             Contact endpoint, validation and tests
src/data/        All portfolio text (edit content here)
src/components/  Page sections and modals
src/hooks/       Modal accessibility and hero animation
public/          Favicon, social preview image, sitemap
```

## Run locally

Requires Node.js 22.

```bash
npm ci
npm run dev        # http://localhost:3000
```

`npm run dev` serves the frontend only. Use `vercel dev` to run `/api/contact` locally.

| Command                        | Purpose                     |
| ------------------------------ | --------------------------- |
| `npm run build`                | Production build in `dist/` |
| `npm run preview`              | Serve the build locally     |
| `npm run lint`                 | Type check and ESLint       |
| `npm run format:check`         | Prettier check              |
| `npx tsx --test api/*.test.ts` | Contact endpoint tests      |

## Deploy

Import the repository into Vercel. Set these variables to send mail through Resend:

| Variable                | Purpose                      |
| ----------------------- | ---------------------------- |
| `RESEND_API_KEY`        | Resend API key (server only) |
| `CONTACT_TO_EMAIL`      | Where messages arrive        |
| `CONTACT_FROM_EMAIL`    | Verified sender address      |
| `VITE_CONTACT_ENDPOINT` | Set to `/api/contact`        |

If `VITE_CONTACT_ENDPOINT` is empty, the form uses FormSubmit instead. Redeploy after changing it.

## Contact

[Email](mailto:nitinpatel7337@gmail.com) · [LinkedIn](https://www.linkedin.com/in/nitin-patel-0b484738a) · [GitHub](https://github.com/nitin-patel-0907)
