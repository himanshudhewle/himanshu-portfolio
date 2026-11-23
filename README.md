# Himanshu Dhewle Portfolio

A React portfolio built with Vite. It is a static site and does not require a backend server or environment variables.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

From the project directory:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and preview the production site

```powershell
npm ci
npm run build
npm run preview
```

Open [http://localhost:4173](http://localhost:4173) to verify the production build locally. Vite writes the deployable static site to `dist/`.

## Deploy to a static host

Create a static-site project and use:

| Setting | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Publish/output directory | `dist` |
| Node.js version | `20` or newer |

This works with static hosting providers such as Render Static Sites, Netlify, and Vercel. No start command or backend service is needed. Deploy the site at the domain root; the app references public assets from root-relative paths.

Vite copies the portrait frames, project images, and resume PDFs from `public/` into `dist/` during the production build.


## Before connecting a custom domain

The Open Graph URL and canonical URL are intentionally not set until the final public domain is known. After deployment, add the same full HTTPS URL to `og:url` and the canonical link in `index.html`. Do not use an email address as a website URL.

## Notes

- `node_modules/` and `dist/` are excluded from the source archive; the hosting provider installs dependencies and creates `dist/` during deployment.
- Footer project links only show projects with a valid GitHub repository URL.
- The contact section currently uses `mailto:` links; it does not submit messages to a backend form.
