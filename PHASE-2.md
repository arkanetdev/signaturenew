# Signature visual review

Run `npm run preview:storefront` on Node 24. The default URL is http://127.0.0.1:4173. If an earlier preview is already running, set SIGNATURE_PORT to a free local port before launching. Restart the preview after changing the server templates. Use fictional form details only.

[Desktop](previews/desktop.jpg) · [Mobile](previews/mobile.jpg) · [Jade](previews/jade.jpg)

## Typography

The archived app/layout.tsx loads Jost Latin via next/font/google, normal and italic, weights 300 through 700, with swap. Its Tailwind theme in app/globals.css uses --font-jost for both display and body. The code-only archive has no binary fonts. The repository also contains public/Jost.ttf with a 100–900 weight axis. The storefront now self-hosts Jost Latin variable WOFF2, normal and italic, from Fontsource with the SIL Open Font License. Only the normal face is preloaded. The horizontal crest and wordmark come from public/images/signature-logo-horizontal.webp. The header reuses the SVG paths from src/components/Navbar.tsx.

Chrome computed styles on the [original home](https://www.sillagedorient.com/) and [Jade](https://www.sillagedorient.com/collection/jade) at 1280px informed these settings. Headings and controls are uppercase. Paragraphs retain sentence case.

|Role|Weight|Size and line height|Tracking|
|---|---|---|---|
|Hero|300|1.9vw, capped at 32px, 1.25|.12em|
|Section|300|1.65vw, capped at 26px, 1.25|.10em|
|Body|350|15px, 1.65|normal|
|Desktop navigation|350|11–15px, 1.5|.12em|
|Product card|400|16px, 1.5|.08em|
|Product title|400|27px, 1.25|.05em|
|Buttons|500|11px, 1.5|.15em|

Mobile uses 15px body text and a 24px product title. The navigation retains lighter weight and tighter tracking at intermediate widths.

## Art direction and scope

[Sospiro](https://sospirointernational.com/) informed the compact navigation, generous campaign space and single product focus. [Creed](https://www.creedfragrance.com/) and [Tom Ford Beauty](https://www.tomfordbeauty.com/) provided additional retail references. Dior Beauty, Maison Francis Kurkdjian and Amouage returned blocked or unavailable pages during the second visual review.

- The home campaign uses Muse, Jade and Aura in manual rotation. The header uses the supplied screenshot’s charcoal, warm white and champagne palette. Menu provides bag and account access. Favorites use the original local storage key on the current origin. The editorial mega menu, search, mobile menu, shopping drawer, contacts, footer and forms share the restored type system.
- Three collections use separate banner treatments. The 20 product cards align transparent bottle images on warm white with verified packaging on hover. Product pages keep the pack first and pair a seven-column gallery with five columns of information. Mobile visitors can return directly to the product enquiry after scrolling past it.
- The Maison, campaign gallery, Journal, articles, service pages, policies and transactional states share the new grid and typography. All 17 template types, 45 routes and eight homepage sections remain in place.
- All 49 archive assets were inventoried, including the AI master. [Asset mapping](ASSET-MAPPING.md) lists the selections. The Discovery Set photograph illustrates gifting only. Celi, mixed red campaigns and diffuser stock remain held. The six Femme & Homme presentations reuse repository media.
- Motion includes one-second campaign fades, slow image movement, a 650ms image hover, 380ms drawers, animated underlines and 750ms section entrances. Reduced motion removes transitions and smooth scrolling.

## Verification and limits

The route and syntax checks, storefront ESLint, legacy build and legacy lint passed. Legacy lint reported 21 warnings. Chrome found no horizontal document overflow in 405 combinations of 45 routes and widths 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.

Desktop and mobile screenshots covered home, all families, Shop All, Jade, Maison, contact, Journal, navigation and bag. The latest revision uses transparent bottles on charcoal and a smaller campaign title. Browser tests covered saving, reloading and removing a favorite. Browser checks covered crossfade, reduced motion, mobile footer, enquiry preselection, validation, local form storage, duplicate requests, simulated network failure, search, note filtering, zoom, Escape and 404.

Native Prostack inventory, payment, account data, form delivery and policy approvals remain outstanding. There are no fabricated purchase actions. Quick add, paid checkout and order confirmation still require verified platform state. Physical devices, field performance, RTL and production sign-off remain open. See [integration notes](INTEGRATION-STATUS.md).
