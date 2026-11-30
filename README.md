# time-to-grow

**Copyright © 2026 jsc3r. All rights reserved.** The source code is available for public viewing. You need prior permission to run your own deployment, redistribute the code, or publish modifications, except where applicable law or GitHub’s terms already allow it. Third-party components are governed by their own licenses.

A one-page Astro site for a midwifery practice, with visual editing in TinaCMS and form submission through FormPost. It starts in preview mode with sample content, a disabled contact form, and a `noindex` directive. The featured still life is AI-generated.

## Run locally

Install Node.js 24.15 or later in the 24.x line and npm 12.2.3. This npm version applies the TinaCMS compatibility patches for Zod 4. From the project directory, run

```sh
npm ci
npm run dev
```

- The homepage is at `http://localhost:4321/`.
- TinaCMS is at `http://localhost:4321/admin/`. Select **Enter Edit Mode** to open the homepage in the visual editor. Click highlighted content to edit its field. Use **Site logo and favicon** and **Hero image** to select or upload images, and set **Hero image alt text** for the selected photo. Local uploads go to `public/media/`, and saving the document updates `src/content/homepage/home.json`.
- Run `npm run build:local` to build from local content. Run `npm start` to preview the built site. For editing, use `npm run dev` and open the local TinaCMS admin, which requires no TinaCloud account.

## Publish

1. Replace the sample content and images in TinaCMS. Add the practice’s details to `src/pages/legal-notice.astro` and the final privacy notice to `src/pages/privacy.astro`.
2. Connect your GitHub repository to TinaCloud. Enable the production branch and give the midwife access. The Tina editor saves content changes as commits. The build generates the files in `tina/__generated__` and `public/admin`.
3. Connect the repository to Cloudflare Workers Builds. Set `DEPLOY_ADAPTER=cloudflare`, `PUBLIC_TINA_CLIENT_ID`, and `GITHUB_BRANCH` if needed. Store `TINA_TOKEN` as a build secret. Use `npm run build` as the build command and `npm run deploy` as the deploy command. Set up the website domain as a Worker custom domain. If the website and email share a domain, keep the existing mail DNS records.
4. In FormPost, create a form for the website’s domain and the practice’s inbox. Review the data processing agreement and privacy information. The site uses FormPost’s default confirmation page. Set the form URL as `FORMPOST_URL` in the Cloudflare build environment.
5. In TinaCMS, open **Home page → Contact options** and set the public email address. This is the destination for the email link. Enable the call and WhatsApp links individually and enter their numbers with country codes.
6. When the content, legal pages, inbox, and data processing arrangements are ready, set the `SITE_LIVE=true` build variable and redeploy. A live build requires a valid FormPost URL and a public email address. Test with fictional contact details in FormPost first, then on the live site. Confirm the notification arrives in the practice’s inbox. The free plan ties the form to the configured domain and sends up to ten notifications per day.
