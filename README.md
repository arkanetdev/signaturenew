# Signature by Sillage d’Orient

Open public/index.html directly or start a local server from the project folder with Python 3.

    python3 -m http.server 3000 --bind 127.0.0.1 --directory public

On Windows use py instead of python3. Visit http://localhost:3000.

The static storefront uses the 20 active fragrances in the supplied catalog and photography from www.sillagedorient.com. Edit public/catalog.js to update fragrance details. Favorites are stored in the current browser. Product enquiries open an email draft to concierge@sillagedorient.com.

This first build covers fragrance discovery. It does not run the previous Next.js admin, APIs, blog or careers system. No checkout or payment processing is connected.

Cormorant Garamond is distributed under the SIL Open Font License in public/media/OFL.txt.
