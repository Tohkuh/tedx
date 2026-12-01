# TEDxUniversity of Bamenda frontend

Standalone React 19 frontend built with Vite and Tailwind CSS. Ticket selection,
payment, and purchase are handled by Reckot.

## Requirements

- Node.js 22.12+
- npm

## Local development

From this directory, install dependencies and start the development server:

```powershell
npm ci
npm run dev
```

The “Buy tickets” links open the TEDx University of Bamenda event on Reckot.
No local payment API or database is required.

## Checks and production build

```powershell
npm run lint
npm run build
```

The production files are written to `dist`. Netlify and Vercel deployment
configuration is in the repository root; see [the deployment guide](../README.md).
