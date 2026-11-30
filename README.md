
# Himanshu Dhewle – Personal Portfolio

A modern, responsive personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. It showcases my technical skills, projects, education, and professional background.

## Requirements

- Node.js 20 or newer
- npm

## Run Locally

Clone the repository and navigate to the project directory.

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build for Production

```powershell
npm ci
npm run build
```

Vite generates the production-ready static files inside the `dist/` directory.

## Preview Production Build

```powershell
npm run preview
```

Open http://localhost:4173 to preview the production build locally.

## Deployment

This project can be deployed using static hosting providers such as:

- Render Static Sites
- Netlify
- Vercel

### Build Configuration

| Setting | Value |
|---|---|
| Build command | `npm ci && npm run build` |
| Publish directory | `dist` |
| Node.js version | `20` or newer |
| Start command | Not required |

The application is a static frontend and does not require a backend server or environment variables.

Deploy the application at the domain root because the project uses root-relative asset paths.

## Assets

Vite copies static assets from the `public/` directory into `dist/` during the production build.

This includes:

- Background animation frames
- Project preview images
- Resume PDF files
- Other public assets

## SEO and Custom Domain

The Open Graph URL and canonical URL are intentionally left unset until the final public domain is available.

After deployment:

1. Add your full HTTPS website URL to `og:url` in `index.html`.
2. Add the same URL to the canonical link.
3. Use absolute image URLs for Open Graph and Twitter sharing metadata.

## Project Notes

- `node_modules/` and `dist/` are excluded from the source repository.
- Hosting providers install dependencies and generate the production build during deployment.
- Footer project links only display projects with a valid GitHub repository URL.
- The contact section uses `mailto:` links and does not submit messages to a backend service.

## Technologies Used

- React
- JavaScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Author

**Himanshu Dhewle**

- GitHub: https://github.com/himanshudhewle
- LinkedIn: https://www.linkedin.com/in/himanshu-dhewle/
- Email: himanshudhewle999@gmail.com
