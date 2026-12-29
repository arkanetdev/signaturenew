# Signature storefront preview

[Phase 2 visual report and previews](PHASE-2.md)

Run `npm run preview:storefront` from the repository root with Node 24, then open http://127.0.0.1:4173. This is the development preview for the Prostack handoff. No package installation is needed for preview or `npm run check:storefront`. Run `npm ci` before `npm run lint:storefront`.

See [project status](PROJECT-STATUS.md) and [integration requirements](INTEGRATION-STATUS.md). Keep the preview private. Use test data only.

---

# Signature by Sillage d’Orient

Next.js 15 and React 19. Use Node 22 or 24 with npm.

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
