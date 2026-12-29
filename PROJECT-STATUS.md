# Signature development preview

Run `npm run preview:storefront` on Node 24 and open http://127.0.0.1:4173. The preview uses the supplied store JSON and WebP assets. Use fictional test data only. The production site and domain are unchanged.

## Scope

- 17 template types, 45 destinations plus a custom 404. See [routes](PAGE-STRUCTURE.md) and [components](COMPONENT-INVENTORY.md).
- Eight homepage blocks. Muse leads the campaign. The Discovery Set photograph illustrates the gifting enquiry. See [Phase 2](PHASE-2.md).
- Six Gemstone, eight Power of Scent and six Femme & Homme records. The 14 supplied pack shots are paired with catalogue slugs including the Sapphire spelling correction. Repository media covers all 20 secondary views and the six missing coffrets. Eight campaign stills, two logos and the normal and italic Jost variable font files are included. See [asset register](ASSET-MAPPING.md).
- Five articles migrated for private review. No unverified openings, boutique addresses, pricing, stock or policy promises are displayed.
- Server-rendered route templates, campaign controls, mobile and desktop menus, search, note and collection filters, alphabetical and curated order, load more, product zoom, disclosures and local test requests work. Native commerce, authenticated accounts and external message delivery await [integration](INTEGRATION-STATUS.md) and [approval](MISSING-CONTENT.md).

## Verification

- `npm run check:storefront` renders all routes, checks internal destinations, primary images, headings, section count and JavaScript syntax. `npm run lint:storefront` passes.
- Chrome automation checked all 45 routes at 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. No document width overflow. Visual spot checks covered home and Jade. These checks do not establish real-device performance.
- Browser checks covered campaign switching, mobile menu, family to Jade, gallery and zoom, product preselection, required fields, local save, filtering, Sapphire alias, bag opening, desktop mega menu and keyboard focus, duplicate newsletter request, network failure and 404.
- Legacy `npm run build` passes. Legacy `npm run lint` passes with 21 warnings. The supplied project lacked an ESLint preset. Added the Next base preset and escaped an apostrophe in an admin label without changing displayed text.
- No payment or real enquiry was sent. No public deployment. [Remaining design review](DESIGN-PHASE-TODO.md).

## Reference material

The migration uses the supplied catalogue, PRD, both archives, repository content and the live [Maison](https://www.sillagedorient.com/about), [Jade](https://www.sillagedorient.com/collection/jade) and [contact](https://www.sillagedorient.com/contact) pages. [Sospiro](https://sospirointernational.com/) informed the collection navigation and service hierarchy. Further references included [Frédéric Malle](https://www.fredericmalle.com/), [Creed](https://www.creedfragrance.com/), [Amouage](https://amouage.com/) and [Tom Ford Beauty](https://www.tomfordbeauty.com/). Dior returned its region selector and the Maison Francis Kurkdjian homepage was inaccessible during review.
