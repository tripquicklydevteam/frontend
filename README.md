# Trip Quickly Frontend

Trip Quickly website: feature-based React app using Vite, JavaScript (ES modules), React Router,
Axios, TanStack Query, Zustand, React Hook Form and Zod.

## Requirements

- Node.js 20.19+ or 22.12+ (use a supported LTS release)
- npm

## Setup

```bash
npm install
cp .env.example .env.development
npm run dev
```

On Windows CMD, copy the environment file with:

```cmd
copy .env.example .env.development
```

## Commands

```bash
npm run dev
npm run build
npm run build:uat
npm run build:production
npm run preview
npm run lint
npm run format
npm run test:run
npm run test:e2e
```

Create `.env.uat` and `.env.production` from the supplied examples, then set the correct
public API base URL. Vite variables prefixed with `VITE_` are bundled into browser code:
never place secrets, database credentials, private API keys, or signing keys in them.

## Architecture

- `src/app`: application bootstrap, providers and routing
- `src/features`: business modules; each owns its API, hooks, components, pages and tests
- `src/components`: globally reusable UI
- `src/layouts`: application layouts
- `src/services`: shared API and integration infrastructure
- `src/store`: small client-side state stores
- `src/lib`: third-party library setup
- `src/utils`: shared pure utilities
- `src/test`: test setup and reusable test helpers

## Design and pages

The pages are converted from the HTML version (`index.html`, `holiday.html`, ...). The design
CSS is in `src/styles/pages` and keeps the HTML class names. Each page file only applies when
`<body>` has that page's class, which `usePage()` sets. Inside those files write
`&.hotel-page .box` (with `&`) when a rule needs the body class itself.

| Page                             | Address                                                            | Feature folder |
| -------------------------------- | ------------------------------------------------------------------ | -------------- |
| Home                             | `/`                                                                | `home`         |
| Package list / details           | `/packages`, `/packages/:slug`                                     | `packages`     |
| Hotels / search / details        | `/hotels`, `/hotels/search`, `/hotels/:slug`, `/hotels/:slug/book` | `hotels`       |
| Homestays & Villas               | `/homestays`                                                       | `homestays`    |
| Enquiry, About, Gallery, Contact | `/enquiry`, `/about-us`, `/gallery`, `/contact`                    | same names     |
| Book a package (login needed)    | `/packages/:slug/book`, `/booking-received`                        | `bookings`     |
| My Account (login needed)        | `/my-account/profile`, `trips`, `tq-coin`, `refer-a-friend`        | `account`      |

The holiday packages, the login (SMS code, `features/auth`) and My Account (`features/account`,
payments with Razorpay) and the booking of a holiday package (`features/bookings`) use the real API. Requests that
need the signed-in customer use `apiClient` with `{ withAuth: true }`, which also renews the
token. Everything else runs on sample data: search the
code for `TODO (API)`. Each one is in a `features/*/api` file, so the pages don't change when
the real API is connected.

## Backend integration

The sample API paths are illustrative. Match `src/services/api/apiEndpoints.js` to the
actual Node.js/Strapi routes. The API client uses credentialed requests; configure the
backend CORS allowlist, cookie attributes and CSRF protections accordingly.

The backend must enforce authorization, validate booking data, calculate final prices,
and verify payment status. Frontend route guards are not a security boundary.

## API secret

The backend requires an `x-api-secret` header. The browser calls `/api` on the same origin
and the Vite dev server adds the header while proxying to `API_PROXY_TARGET`. Set
`API_SECRET` in `.env` (git-ignored) and restart the dev server after changing it.

UAT and production need the same arrangement: set `VITE_API_BASE_URL=/api` and have Nginx
proxy `/api` to the backend with `proxy_set_header x-api-secret ...`.

## Deployment

Build output is in `dist/`. Configure Nginx to serve this directory and fall back to
`index.html` for client-side routes. Deploy environment-specific builds to separate
development/UAT/production environments.
