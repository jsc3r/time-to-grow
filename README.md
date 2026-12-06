# time-to-grow

**Copyright © 2026 jsc3r. All rights reserved.** The source code is available for public viewing. You need prior permission to run your own deployment, redistribute the code, or publish modifications, except where applicable law or GitHub’s terms already allow it. Third-party components are governed by their own licenses.

An Astro site for a midwifery practice, with visual editing in TinaCMS and form submission through FormPost. The same form appears on the homepage and at `/contact/`. It starts in preview mode with sample content and a `noindex` directive. The default homepage illustrations are AI-generated.

## Run locally

Install Node.js 24.15 or later in the 24.x line and npm 12.2.3. This npm version applies the TinaCMS compatibility patches for Zod 4. You also need Git access to the private [content repository](https://github.com/jsc3r/time-to-grow-content). From the project directory, run

```sh
npm ci
npm run dev
```

- The homepage is at `http://localhost:4321/`.
- The npm dev and build commands check out the content repo into `.content/` if it is missing. To use SSH for the initial checkout, run `git clone git@github.com:jsc3r/time-to-grow-content.git .content` before starting. Use `git -C .content` for content commits and pulls.
- TinaCMS is at `http://localhost:4321/admin/`. Select **Enter Edit Mode** to open the homepage in the visual editor. Click highlighted content to edit its field. Under **Home page**, use **Site logo and favicon**, **Hero image**, **Services image**, **About image** and **Contact image** to select or upload images. Use transparent files if the page background should show through, and add alt text for images that convey information. The homepage document lives at `.content/src/content/homepage/home.json`.
- Local CMS uploads are stored in `.content/public/media/`. The `public/media` link serves those files at their existing `/media/` URLs. The built-in illustrations and logo ship with the application.
- Edit the shared form labels under **Home page → Contact text** and the footer labels under **Home page → Footer link text**. Use the site links in the visual preview to switch pages.
- Edit **Legal notice** and **Privacy notice** under **Legal pages** in TinaCMS. The documents are stored in `.content/src/content/legal/`.
- In local development, the form posts to `/contact-preview/` and displays a test confirmation. This endpoint discards submissions.
- The form looks up German postal codes through the site's `/api/postal-code` route. The route sends the postal code to [Zippopotam.us](https://docs.zippopotam.us/docs/getting-started/), which uses [GeoNames](https://www.geonames.org/export/zip/) data. It requires no API key.
- Run `npm run build:local` to build from local content. Run `npm start` to preview the built site. For editing, use `npm run dev` and open the local TinaCMS admin, which requires no TinaCloud account.

## Publish

1. Replace the sample content and images in TinaCMS. In **Legal pages**, fill in the practice’s details, actual providers, retention periods and legal basis for receiving health data such as the due date. Remove any template sections that do not apply.
2. Connect `jsc3r/time-to-grow` as the generator repo in TinaCloud. Under **Configuration → Content Repository**, enable **Use a separate content repository** and select `jsc3r/time-to-grow-content`. The TinaCloud GitHub App needs access to both repos. Enable the production branch and give the midwife access. Document changes and media uploads from TinaCloud go to the content repo.
3. If deploying with Cloudflare Workers Builds, connect the generator repo. Set `DEPLOY_ADAPTER=cloudflare`, `PUBLIC_TINA_CLIENT_ID`, and `GITHUB_BRANCH` if needed. Store `TINA_TOKEN` and `CONTENT_REPO_TOKEN` as build secrets. Give `CONTENT_REPO_TOKEN` read access to the private content repo. Use `npm run build` as the build command and `npm run deploy` as the deploy command. Set up the website domain as a Worker custom domain. If the website and email share a domain, keep the existing mail DNS records. For automatic rebuilds after editorial changes, connect a TinaCloud webhook for content updates to a deploy hook for the production branch.
4. In FormPost, create a form for the website’s domain and the practice’s inbox. Review the data processing agreement and privacy information. The site uses FormPost’s default confirmation page. Set the form URL as `FORMPOST_URL` in the Cloudflare build environment.
5. In TinaCMS, open **Home page → Contact options** and set the public email address. This is the destination for the email link. Enable the call and WhatsApp links individually and enter their numbers with country codes.
6. When the content, legal pages, inbox, and data processing arrangements are ready, set the `SITE_LIVE=true` build variable and redeploy. A live build requires a valid FormPost URL and a public email address. Test with fictional contact details in FormPost first, then on the live site. Confirm the notification arrives in the practice’s inbox. The free plan ties the form to the configured domain and sends up to ten notifications per day.
