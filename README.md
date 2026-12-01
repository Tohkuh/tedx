# TEDxUniversity of Bamenda frontend

The standalone React and Vite website is in `web/`. Ticket purchases are
handled by Reckot; this project does not need a backend, database, or environment
variables.

## Run locally

From this repository root:

```powershell
npm --prefix web ci
npm --prefix web run dev
```

## Deploy

Push this frontend repository to GitHub, then import it in Netlify or Vercel.
Both platforms are configured to build the Vite app in `web/` and support
client-side routes such as `/sponsors`.

- **Netlify:** `netlify.toml` sets the base directory to `web`, builds with
  `npm run build`, and publishes `dist`.
- **Vercel:** `vercel.json` installs and builds from `web/`, publishes
  `web/dist`, and rewrites app routes to the frontend entry point.

No build environment variables need to be added.

## Checks

```powershell
npm --prefix web run lint
npm --prefix web run build
```
