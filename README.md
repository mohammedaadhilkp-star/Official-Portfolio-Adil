# Mohammed Adil KP — personal portfolio

Next.js portfolio with statically rendered React pages and API routes for Brevo enquiries.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the production build, run `npm run build` and then `npm start`. Run the enquiry tests with `npm test`.

## Edit the site

- Edit page layouts and SEO metadata in `pages/`. The home page also serves `/about`. Default page text, image paths, and alt text are in `content/portfolio-defaults.json`.
- Edit the homepage and services structured data in `components/`.
- Find images, fonts, CSS, and browser interactions in `public/`. The same folder contains the sitemap and robots file.
- Edit redirects and rewrites in `next.config.mjs`.

## Project enquiries

The contact forms post to the Next.js API routes at `/api/audit` and `/api/enquiry`. Provide `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` in `.env.local` for local delivery or as environment variables in production. Set `BREVO_AUDIT_LIST_ID` and `BREVO_PROJECT_LIST_ID` if contacts should also be added to specific Brevo lists.

## Website admin

Open [localhost:3000/admin](http://localhost:3000/admin) after starting Next.js, or use the port printed by your dev server. Open **Pages**, choose a page, and edit the current text, images, link destinations, or SEO. The preview shows the published page and lets you select fields visually. The editor has separate **SEO** (metadata), **AEO** (direct answers), **GEO** (supporting evidence), and **AIO** (Google AI features and snippet controls) tabs. They share the same page content, settings, and publishing workflow. **Save draft** keeps changes in the editor. **Publish** updates what the site serves.

The admin and write endpoints accept local loopback requests only. The data and uploaded images live in the ignored `data/` directory, or in `PORTFOLIO_DATA_DIR` if set. This setup costs nothing locally. Back up that directory to keep edits and uploads. Run `npm run export:content` after publishing dashboard changes locally, then commit `content/published.json` and any new files in `public/uploads/` and push to deploy the public site. The export copies published changes and their uploaded images. Drafts and the local admin stay on this computer.
