# Page structure

The router in storefront/theme.mjs renders 45 destinations across 17 templates. All paths are local preview routes pending confirmation in Prostack.

|Template|Paths|Behaviour|
|---|---|---|
|Home|/|Campaign, families, six stones, Jade, Maison, gifting, help, newsletter|
|Shop|/collection|20 records, filters, sort, pagination|
|Collection|/collections/gemstone, /collections/power-of-scent, /collections/femme-homme|Hero, products, inspiration and next family|
|Product|/collection/{slug}|20 pages with pack, gallery, story, supplied notes and product enquiry|
|Search|/search?q=|Partial names, Sapphire alias, notes and collections|
|Maison|/about|Paris, precious stones, Julia Volet and perfume|
|Behind the Scenes|/behind-the-scenes|Campaign stills and bottle presentation|
|Boutiques|/boutiques|Concierge until stores are verified|
|Journal|/blog|Category links and story cards|
|Article|/blog/{slug}|Five legacy articles, supporting photography and related reading|
|Contact|/contact?product=jade|Concierge form, FAQ and official contact link|
|Careers|/careers|No confirmed openings|
|Policy|/shipping, /returns, /privacy, /terms|Separate approval states|
|Bag|/cart|Empty drawer and page, line editor template|
|Checkout|/checkout|Unavailable state and guest checkout template|
|Confirmation|/confirmation|No order until authenticated data exists|
|Account|/account|Unavailable state and native account slots|

## Migration

Preserve the 20 active product paths, all five article paths and existing top-level editorial URLs. /career redirects to /careers. Map old category queries to the matching family after export. Replace legacy Privacy and Terms fragment redirects with separate routes. Review /careers/{id} for retained positions. Use 410 for confirmed retirements, including inactive product URLs only after approval. Unrecognised paths currently return 404 with a home link. Map legacy favourites and scent finder dialogs separately if retained. Confirm final paths and analytics landing pages before applying redirects.
