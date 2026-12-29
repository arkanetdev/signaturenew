# Component inventory

Source lives in storefront/theme.mjs. CSS and browser behaviours are in theme.css and ui.js. Templates render HTML without client framework dependencies.

|Area|Reusable functions and configuration|
|---|---|
|Shell|header, familyMenu, dialog, trigger, icon, logo, footer and legal links. Header composes utility bar, mega menu, mobile navigation, search and bag.|
|Layout|heading, wrap, split, banner, simple, img, link, cta, accordion and arrows|
|Home|homeOrder and blocks. Move or remove keys to reorder or disable. campaigns holds desktop and mobile media, copy, action and optional focal point.|
|Browse|tiles, card, grid, rail, listing, select, search, options, group, related|
|Detail|detail with breadcrumb, gallery with thumbnails and zoom, panel, purchase, pyramid, disclosures and delivery|
|Editorial|about, behind with media gallery and optional film, storyCard, blog and article|
|Service|assist, boutiques with optional store cards, concierge, input, formEnd and letters. Browser handlers manage loading, duplicate, failure and saved states.|
|Commerce|bag includes quantity controls, summary, checkout, confirmation and customer. Native provider supplies verified state.|
|Fallbacks|simple, heading, conditional listings, error responses and form output|

The 12-column layout changes at 1100 and 760 CSS pixels, with four mobile tracks. Colour, spacing, navigation height, column count and easing duration are CSS variables. Directional spacing uses logical properties where possible. RTL navigation, carousel direction and translated checkout require another pass.
