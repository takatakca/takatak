# GROUPE TAKATAK — website front end

**Digital Solutions. Real Results.** The customer-facing site for GROUPE TAKATAK (Montréal): hosting, domains, university courses, sign-up and login with email codes, a customer dashboard, invoices and checkout.

- **Production:** Vercel project `takatak` (team `takatakcas-projects`), deployed from `main`. It serves https://takatak-delta.vercel.app and the `takatak-*.vercel.app` aliases. The `takatak.ca` domain is not attached to this project (see `FINALISATION.md`).
- **Status, remaining work and blockers:** [`FINALISATION.md`](FINALISATION.md) (in French, dated and signed).

## Stack

- Next.js 15 (App Router) with React 19, exported as a static site (`output: 'export'`, `trailingSlash: true`, built into `out/`).
- Tailwind CSS 4, CSS modules, MUI, Montserrat via `next/font`.
- [Upmind](https://upmind.com) widgets for domain search and ordering (the `upm-dac` element, loaded once in `src/app/layout.js`).
- Backend API on Render (`takatak.onrender.com`): sign-up, login, email codes (OTP), dashboard. On Render's free plan the API sleeps when idle and takes 30 to 60 seconds to wake up.

## Commands

```bash
npm install
npm run dev     # development server on http://localhost:3000
npm run build   # static export into out/
npm run lint    # ESLint CLI (covers .js, .jsx and .mjs)
npm test        # build, then the tests in tests/ (node:test)
```

Every pull request should pass `npm run lint` and `npm test`.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://takatak.onrender.com` | Backend base URL. Every API call goes through `API_URL` in `src/app/context/AppContext.js`. |

`NEXT_PUBLIC_*` values are compiled into the public JavaScript. Never put a secret in them, or anywhere in this repository.

## Layout

```
src/app/            routes (one folder per page) and layout.js
src/app/components/ navbar, footer, home sections, user dashboard
src/app/context/    AppContext: auth state and API calls
public/             images and static files
tests/              build, config and lint tests
docs/taktak-skills/ shared rules for TAKATAK agents
```

## Rules for contributors (people and agents)

- [`AGENTS.md`](AGENTS.md): work-log rule (claim a line in [`WORKLOG.md`](WORKLOG.md) before you start, update it before you stop).
- [`BRAND.md`](BRAND.md): name, tagline, colours and logo. Electric blue on deep navy, green only for status, never the old gold "TK" logo.
- [`docs/taktak-skills/`](docs/taktak-skills/README.md): coordination rules shared by every TAKATAK agent.
