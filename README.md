# Abhishek Pattar · Developer Portfolio

An interactive portfolio for my BCA journey in Vijayapura. It features an animated AP robot, a tech keyboard, a rotating project gallery, competition results and a contact form. The header lets visitors pause motion. The QR code opens the current site on another device.

## Local development

Use Node.js 22.13 or newer and run `npm ci`.

- Run `npm run dev` for the Vite frontend.
- Run `npm run preview` for the full Worker with a local D1 database.
- Run `npm run check` for TypeScript and the contact tests.
- Run `npm run dry-run` to check the deployment bundle without publishing.

## Deploy to Cloudflare Workers

In Workers & Pages, import the GitHub repository `abhishekpattar07/Portfolio`. Use branch `main`, project name `abhishek-pattar-portfolio`, and the repository root. Leave the build command blank. The deploy command is `npx wrangler deploy`. The Wrangler configuration runs `npm run build` and serves the Vite output from `dist`.

For a local deployment, use `npx wrangler login` followed by `npm run deploy`. Keep account credentials outside the repository.

## Contact form

The Worker accepts JSON at `POST /api/contact`. Its D1 binding is `PORTFOLIO_DB`. The first deployment requests the database `abhishek-pattar-portfolio-messages`. The first valid message creates the table. To read submissions, open the database in the Cloudflare D1 console and run the query below.

```sql
SELECT received, name, email, mobile, topic, message
FROM messages ORDER BY id DESC LIMIT 50;
```

Submissions stay in D1. There is no public inbox endpoint or email forwarding. The email link opens a visitor's mail app.

## Editing

Update projects, achievements, milestones and technology keys in `app/content.ts`. Social links are in `app/page.tsx`. Artwork, icons, the self-hosted font and associated license files are in `public/`.
