# Integration status

## Preview boundary

The supplied repository is a Next.js migration source. It contains no Prostack theme, SDK or confirmed template interface. The separate storefront directory uses plain HTML, CSS and browser JavaScript with Node for local rendering. It is a porting reference, not an installable Prostack package. No external writes are required to preview it.

Use Node 24 and run `npm run preview:storefront`. Only loopback is bound. The preview supplies noindex headers, noindex metadata and robots exclusion. The sitemap uses the proposed production host and excludes private screens, search and pending policy pages. Do not remove staging controls without approval. The root Next.js commands still serve the old site.

## Data and templates

- Port theme.mjs functions to platform sections. Bind products, families, articles, stores, jobs, policies and campaign settings to approved CMS records. Product and article data currently come from data/store. Treat local HTML slots and catalogue files as trusted development inputs. Escape CMS text, validate URLs and sanitise rich content before connecting external editing.
- Obtain native theme access, supported route definitions, media URLs and sandbox credentials through the platform. Verify the admin's field limits, navigation settings, application forms and language support. No credentials belong in Git.
- Replace the local inbox endpoint with a provider that validates input, request origin and consent, limits abuse and confirms delivery. Local POST saves a request to ignored data/private/inbox.jsonl for the existing studio. Other preview ports use preview-test.jsonl. Duplicate newsletter checks last for the current process. No email, account or subscription is created. Test confirmation, unsubscribe, retry and retention with the provider.
- Populate verified boutiques and jobs only. Ensure map links and application destinations work. Configure shipping, returns, privacy and terms independently.

## Commerce handoff

Use native Prostack screens wherever available. The optional second argument to render is a documentation model for server-rendered slots, not a claim about Prostack API names.

- offers keyed by SKU require approved variants with positive AED, integer stock and a trusted native purchaseSlot. Supply variant selection, media synchronisation, quantity, add-to-bag and supported express controls there. Show quick add only for a single confirmed available variant. Connect catalogue filters to the same approved inventory. No purchase control is active in the preview.
- cart needs items, IDs, variants, images, quantities, stock, line totals and subtotal. Wire add, edit, remove, drawer refresh and persistence to the authenticated native cart and reprice on the server.
- checkout requires authoritative lines, deliverySlot, paymentSlot, delivery, tax, discounts, total and error feedback. Use hosted payment fields. Preserve the cart on decline. Protect mutations, validate address and currency, reconcile stock, and use idempotent order submission.
- order needs an authorised reference, summary, payment status and delivery information. session supplies native login, registration and recovery URLs or verified profile, addresses and orders. Enforce ownership on every request. Never accept user-supplied totals or paid status.
- Before release test guest checkout, unsupported addresses, unavailable inventory, payment failure and retry, confirmation refresh, email receipts, stock reconciliation, cancellation and refunds. Verify consent-aware events without logging form values. Confirm backups, DNS rollback, redirects and canonical paths with the owner before cutover.
