# Signature by Sillage d’Orient

Next.js 15 and React 19. Use Node 22 or 24 with npm.

## Storefront preview

The homepage retains the original campaign slideshow. The five-fragrance showcase is available at /showcase through The Maison or the mobile menu. The header retains the original Signature logo, Jost type and black and white palette. Collections and The Maison open full-width menus on desktop and use the same links inside the mobile drawer. Current catalogue storage, inbox and admin authentication remain in place. After installing dependencies, run `npm run preview:storefront` and open http://127.0.0.1:4178. Set SIGNATURE_PREVIEW=1 before building a staging copy to disable indexing.

[Desktop](previews/showcase-desktop.jpg) · [Mobile](previews/showcase-mobile.jpg) · [Collections menu](previews/collections-menu.jpg) · [Mobile navigation](previews/navigation-mobile.jpg)

The separate [Phase 2 concept](PHASE-2.md) is preserved under storefront/ for later work. Run `npm run preview:concept` to review it. Its integration notes and route inventory apply only to that concept.

## Run locally

1. Run `npm ci`.
2. To enable the studio, create an untracked `.env.local` with `ADMIN_USERNAME=admin` and `ADMIN_PASSWORD=` followed by a unique, high-entropy password. Leave the password unset to disable sign-in.
3. Run `npm run dev` and open http://localhost:3000. Use `npm run build` followed by `npm start` for the production build.
4. With the server running, run `node tests/smoke.mjs`. The optional BASE_URL environment variable selects another local port.

## Content and operations

The home page leads to /collection, individual fragrances, /about, /blog and its articles, /contact, /careers and each vacancy. The legacy /career route remains available. The scent finder, favorites, terms and privacy open in dialogs. The store uses the supplied JSON content in data/store and local brand media in public. The external Elixir link follows the original purchase flow.

Use /admin to edit content. The server requires an authenticated HTTP-only session for changes. /admin?inbox=1 displays enquiries, applications and newsletter requests. Submissions are saved in data/private/inbox.jsonl. No automated email or mailing list provider is connected. Favorites use local browser storage.

Use a single Node server with persistent writable data and public/uploads directories. Back up the data and uploads before replacing a deployment. Keep submissions, uploads and credentials out of source control. Review the contact details, job availability, legal copy, retention policy, spam prevention and retail links before launch. Use HTTPS. The preview is for test submissions.

See [the fragrance website review](BENCHMARK.md) for Dubai, UAE and international references.
