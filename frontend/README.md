<div align="center">

# Portfolio Frontend

### A small, bilingual home for my work and ideas.

[Live site](https://bartoszkrawczyk.dev) · [Repository overview](../README.md)

![React](https://img.shields.io/badge/React-UI-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-language-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-646cff?logo=vite&logoColor=white)

</div>

---

## What it includes

- Polish and English language support.
- Responsive portfolio pages for the home page, projects, blog, and legal information.
- A contact form backed by the companion Express API.
- Local sample content for projects and blog posts.

The login and admin views exist in the frontend, but their API routes are not mounted in the current backend. They are not an active production admin panel.

## Local development

**Requirements:** Node.js 20+ and npm.

From this directory:

```sh
npm ci
npm run dev
```

Vite serves the site at `http://localhost:5173`. Requests to `/api` use the development proxy configured in `vite.config.ts`, targeting `http://localhost:5278`. See the [backend setup](../backend/README.md) to start the API.

## Build and deploy

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. Upload its contents to the main website's document root.

`VITE_API_URL` is defined in `.env.production` as the API base URL. Change it there, or override it in the build environment, when deploying to another API host. Vite embeds every `VITE_*` value into public files, so never put credentials or private tokens in these variables.

The profile image loads from `https://bartoszkrawczyk.dev/images/profile_photo.jpg`. Upload that image separately to the website host; it is intentionally excluded from this repository. Brand icons live in `public/images/icons/`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check formatting |

## Security

- The contact form sends data only to the API configured by `VITE_API_URL`.
- CORS is enforced by the backend for browser requests, but is not a substitute for API authentication.
- Blog text is rendered through React rather than inserted as raw HTML. Keep it that way if content later moves to an external API.
- The dormant admin client stores tokens in `localStorage`; review the session model and XSS protections before connecting it to production endpoints.

Run `npm audit` from this directory before publishing dependency updates.
