<div align="center">

# Bartosz Krawczyk

### Portfolio · .NET / C# Backend · React

APIs, integrations, and data migration systems — with a little React on the front.

[Visit the portfolio](https://bartoszkrawczyk.dev) · [Contact](mailto:info@bartoszkrawczyk.dev)

![React](https://img.shields.io/badge/React-frontend-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-typed-3178c6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-API-339933?logo=nodedotjs&logoColor=white)

</div>

---

## The project

A personal portfolio with a bilingual React site and a small Node.js API that delivers contact form messages over SMTP.

```mermaid
flowchart LR
  Visitor[Visitor] --> Site[React portfolio]
  Site -->|HTTPS /api/contact| API[Express API]
  API -->|SMTP over TLS| Mailbox[Portfolio mailbox]
```

## Repository map

| Folder | What lives here |
| --- | --- |
| [`frontend/`](frontend/README.md) | React + TypeScript website, built with Vite |
| [`backend/`](backend/README.md) | Express API for the public contact form |
| `resources/` | Shared visual resources and animation assets |

Each app has its own dependencies and setup instructions. Install packages from the corresponding folder.

## Quick start

**Requirements:** Node.js 20+ and npm.

1. Configure the mail service in `backend/.env` using [`backend/.env.example`](backend/.env.example).
2. In one terminal, start the API:

   ```sh
   cd backend
   npm ci
   npm run dev
   ```

3. In another terminal, start the website:

   ```sh
   cd frontend
   npm ci
   npm run dev
   ```

Vite runs the site at `http://localhost:5173` and proxies `/api` requests to `http://localhost:5278`.

## Production setup

- Build the website in `frontend` with `npm run build`, then publish the contents of `frontend/dist` to the main site's document root.
- Build and run the backend as a separate Node.js application on the API subdomain. Set SMTP credentials and `CORS_ORIGINS` in the hosting control panel.
- `frontend/.env.production` contains the public API base URL. It is configuration, not a secret; override `VITE_API_URL` at build time when deploying elsewhere.
- The profile photo is hosted separately at [`/images/profile_photo.jpg`](https://bartoszkrawczyk.dev/images/profile_photo.jpg) and is intentionally kept out of this repository.

## Security notes

- The active API routes are `GET /health` and `POST /api/contact`. The auth, blog, and project modules in the backend source are not mounted by the current app.
- Contact submissions are validated and limited to one per client IP every three minutes. The limiter is in process memory, so it is not shared across instances or restarts.
- CORS controls browser access; it does not authenticate callers. Configure the one-hop `trust proxy` setting to match the actual hosting path.
- The API sends an automatic confirmation to the email address submitted in the form. If abuse becomes a problem, consider disabling that reply or adding a challenge such as CAPTCHA.
- Keep `.env` files and credentials out of Git. Never put secrets in `VITE_*` variables; those values are exposed in the public frontend build.

Run `npm audit` separately in `frontend` and `backend` before deploying dependency updates.
