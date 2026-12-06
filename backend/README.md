<div align="center">

# Portfolio API

### The small service behind the contact form.

![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-API-111111?logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-language-3178c6?logo=typescript&logoColor=white)

</div>

---

## Overview

An Express + TypeScript API that validates portfolio contact requests and delivers them through an SMTP server using TLS.

### Active endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/health` | Returns a simple service status |
| `POST` | `/api/contact` | Validates and sends a contact message |

The auth, blog, project, database, and OpenAPI modules currently present in `src/` are not mounted by `src/app.ts`; they are not active public endpoints.

## Configuration

Copy `.env.example` to `.env`, then set the mail credentials and allowed website origins.

| Variable | Required | Description |
| --- | --- | --- |
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_PORT` | No | SMTP port; defaults to `465` |
| `SMTP_USER` | Yes | Sending mailbox username |
| `SMTP_PASSWORD` | Yes | Sending mailbox password or app password |
| `CONTACT_RECIPIENT` | No | Destination mailbox; defaults to `SMTP_USER` |
| `CORS_ORIGINS` | Yes in production | Comma-separated website origins, without paths or trailing slashes |
| `PORT` | No | Listening port; defaults to `5278` |

Example for local development and the production website:

```env
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,https://bartoszkrawczyk.dev,https://www.bartoszkrawczyk.dev
```

Keep `.env` and all credentials out of version control. On the host, use its environment-variable or secret settings. Never put SMTP credentials in frontend `VITE_*` variables.

## Run locally

```sh
npm ci
npm run dev
```

The API listens on port `5278` by default. Start the frontend separately; its Vite development proxy forwards `/api` requests to this service.

## Build and deploy

```sh
npm ci
npm run build
npm start
```

The build is written to `dist/`; `npm start` launches `dist/server.js`. Configure the Node.js host or Passenger to start this entry point (or an equivalent wrapper) and serve the API over HTTPS.

The app trusts one proxy hop (`trust proxy = 1`) so Express can identify client IPs for rate limiting. This value must match the real hosting topology. Do not remove hosting-generated Passenger configuration unless the application is being reconfigured in the hosting panel.

## Security posture

- Helmet adds security headers; CORS allows only configured browser origins; JSON request bodies are capped at 1 MB.
- Contact fields are validated, and submissions are limited to one per client IP every three minutes.
- The rate limiter uses in-process memory. Multiple backend instances do not share counters, and restarts clear them.
- The hidden honeypot and IP limit reduce simple spam but are not a CAPTCHA or proof of email ownership.
- An automatic confirmation is sent to the address supplied in the form. If that is abused, consider disabling the auto-reply or adding a challenge.
- CORS does not authenticate API clients; non-browser tools can call a public endpoint directly.

Run `npm audit` from this directory before deploying dependency updates, and commit `package-lock.json` to keep installs reproducible.
