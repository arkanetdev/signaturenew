import records from "../data/store/products.json" with { type: "json" };
import articles from "../data/store/articles.json" with { type: "json" };
const origin = "https://www.sillagedorient.com";
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("—", ", ");
const each = (a, f) => a.map(f).join("");
const link = (url, text, c = "") =>
  `<a class="${c}" href="${esc(url)}">${text}</a>`;
const cta = (url, text) => link(url, text, "cta");
const shop = "/collection",
  care = "/contact";
const families = [
  [
    "gemstone",
    "Gemstone Collection",
    "Six precious stones, six interpretations in scent.",
    43,
    42,
    "From the green of Jade to the midnight blue of Sapphire, each cap carries the colour of its namesake.",
  ],
  [
    "power-of-scent",
    "Power of Scent",
    "Rose, oud and musk meet a brighter palette of fruit and flowers.",
    31,
    27,
    "Begin with a single material or follow the changing colours of Muse, Paradiso and Aura.",
  ],
  [
    "femme-homme",
    "Femme & Homme",
    "A study in contrast, from ivory to noir.",
    "/images/products/homme-noir-coffret.webp",
    "/images/products/femme-blush-coffret.webp",
    "A collection of coffrets, pairing sculpted silhouettes with satin and velvet.",
  ],
].map(([id, name, intro, image, still, story]) => ({
  id,
  name,
  intro,
  image,
  still,
  story,
  url: "/collections/" + id,
}));
const lifestyle = {
  jade: [41, 42, 43],
  aura: [31],
  charm: [36],
  muse: [27, 23],
  paradiso: [40],
};
const products = records
  .filter((p) => p.status === "Active")
  .map((p) => {
    const family = families.find((f) => f.name === p.category);
    const pack = family === families[2] ? p.hoverImage : p.slug;
    return {
      ...p,
      family,
      name: p.slug
        .replaceAll("-", " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      url: shop + "/" + p.slug,
      pack,
      photos: [pack, p.image, ...(lifestyle[p.slug] || [])],
      type: "Eau de Parfum",
    };
  });
const group = (f) => products.filter((p) => p.family === f);
const media = (k) =>
  String(k).startsWith("/") ? k : "/media/" + k + "-1600.webp";
function img(k, alt, c = "", first = false) {
  const src = media(k);
  return `<img class="${c}" src="${esc(src)}" ${src.startsWith("/media/") ? `srcset="/media/${k}-640.webp 640w, ${src} 1600w" sizes="(max-width:760px) 100vw, ${c === "pack" ? "25" : "60"}vw"` : ""} alt="${esc(alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}
const icons = {
  Search: "M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6",
  Favorites: "M12 21 3.4 12.3C-3 5.5 6-1 12 5.6 18-1 27 5.5 20.6 12.3Z",
  Bag: "M4 7h16l1 15H3Z M8 10V6a4 4 0 1 1 8 0v4",
  Menu: "M1 8h22M1 16h22",
  Close: "M4 4l16 16 M4 20L20 4",
};
const icon = (n) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[n]}"/></svg>`;
const trigger = (id, label, content = icon(label)) =>
  `<button aria-label="${label}" data-open="${id}" aria-haspopup="dialog">${content}</button>`;
const dialog = (id, label, html) =>
  `<dialog id="${id}" aria-label="${label}"><button class="close" aria-label="Close" data-close>${icon("Close")}</button>${html}</dialog>`;
const logo = `<img src="/images/signature-logo-horizontal.webp" alt="Signature by Sillage d’Orient" width="320" height="98">`;
const saveButton = (p) =>
  `<button class="save" data-save="${p.slug}" aria-pressed="false" aria-label="Favorite ${p.name}">${icon("Favorites")}</button>`;
const savedDrawer = () =>
  dialog(
    "favorites",
    "Favorites",
    `<h2>Favorites</h2><div class="empty"><p>Your favorites list is empty.</p>${cta(shop, "Explore fragrances")}</div>${each(products, (p) => `<div class="saved-row" hidden data-saved="${p.slug}">${link(p.url, img(p.image, p.name) + p.name)}${saveButton(p)}</div>`)}<output role="status"></output>`,
  );
const ranges = each(families, (f) => link(f.url, f.name));
const maison = link("/about", "The Maison"),
  journal = link("/blog", "Journal"),
  stores = link("/boutiques", "Boutiques"),
  contact = link(care, "Client Concierge"),
  all = link(shop, "Shop All"),
  account = link("/account", "Account");
const faq = link("/contact#faq", "FAQs"),
  policies = link("/shipping", "Shipping") + link("/returns", "Returns");
const accordion = (name, body) =>
  body ? `<details><summary>${name}</summary>${body}</details>` : "";
const familyMenu = (f) =>
  link(f.url, f.name, "label") + each(group(f), (p) => link(p.url, p.name));
const search = (q) =>
  `<form action="/search" class="inline"><input name="q" aria-label="Search fragrances" placeholder="Name, collection or note" value="${esc(q)}"><button>Search</button></form>`;
function header(cart) {
  return `<header>
<nav aria-label="Collections and menu">${trigger("menu", "Menu", icon("Menu") + "<span>Menu</span>")}<div class="desktop">${link("/", "Home")}${trigger("mega", "Collections", "Collections")}${link("/about", "About us")}</div></nav>
${link("/", logo, "logo")}
<nav aria-label="Contact and discovery"><div class="desktop">${link("/careers", "Careers") + link("/blog", "Blog") + link(care, "Contact us")}</div>${trigger("lookup", "Search")}${trigger("favorites", "Favorites")}</nav></header>
${savedDrawer()}
${dialog("mega", "Collections", `<div class="four">${each(families, (f) => "<div>" + familyMenu(f) + "</div>")}${link(families[0].url, img(42, "Jade at sunset") + "Discover Gemstone →")}</div>` + link(shop, "Shop All Fragrances →", "label"))}
${dialog(
  "menu",
  "Menu",
  link("/", logo, "logo") +
    link("/", "Home") +
    all +
    accordion(
      "Collections",
      each(families, (f) => "<div>" + familyMenu(f) + "</div>"),
    ) +
    maison +
    link("/behind-the-scenes", "Behind the Scenes") +
    stores +
    journal +
    link("/careers", "Careers") +
    account +
    trigger(
      "bag",
      "Bag",
      icon("Bag") +
        " Shopping bag (" +
        (cart?.items.reduce((sum, i) => sum + i.quantity, 0) || 0) +
        ")",
    ) +
    contact,
)}
${dialog("lookup", "Search", "<h2>Find a fragrance</h2>" + search("") + ranges)}
${dialog("bag", "Shopping bag", "<h2>Shopping Bag</h2>" + bag(cart) + link("/cart", "View bag"))}`;
}
const footer = `<footer><div class="four"><div>${link("/", logo, "logo")}<p>French perfumery inspired by precious stones and the scents of the Orient.</p>${link("https://www.instagram.com/sillagedorient", "Instagram")}</div>
${accordion("Shop", link(shop, "All Fragrances") + ranges)}
${accordion("The Maison", link("/about", "Our Story") + link("/behind-the-scenes", "Behind the Scenes") + journal + link("/careers", "Careers"))}
${accordion("Client Care", contact + stores + policies + faq + account + link("/cart", "Shopping bag") + link("/#letters", "Newsletter"))}</div><div class="legal">© ${new Date().getFullYear()} Signature by Sillage d’Orient ${link("/privacy", "Privacy Policy") + link("/terms", "Terms and Conditions")}</div></footer>`;
const heading = (title, body = "", tag = "h1") =>
  `<div class="center"><${tag}>${title}</${tag}>${body}</div>`;
const wrap = (body) => `<section class="wrap">${body}</section>`;
const split = (
  photo,
  label,
  title,
  body,
  url = "",
  action = "",
  reverse = false,
) =>
  `<section class="split ${photo === "discovery" ? "gift" : photo === 42 ? "sunset" : ""} ${reverse ? "reverse" : ""}">${img(photo, title)}<div><small>${label}</small><h2>${title}</h2><p>${body}</p>${url ? cta(url, action) : ""}</div></section>`;
const assist = () =>
  wrap(
    heading(
      "Client Concierge",
      "<p>For help choosing a fragrance or finding a boutique, speak with the Maison.</p>" +
        cta(care, "Contact us") +
        link("/boutiques", "Find a Boutique →", "more"),
      "h2",
    ),
  );
const campaigns = ["muse", "jade", "aura"].map((slug) =>
  products.find((p) => p.slug === slug),
);
const arrows = (id) =>
  `<div class="arrows"><button data-${id}="-1" aria-label="Previous ${id}">←</button><button data-${id}="1" aria-label="Next ${id}">→</button></div>`;
function hero() {
  return `<section class="hero" aria-label="Campaigns"><div class="caption">Eau de parfum</div>${each(
    campaigns,
    (p, i) => `<div class="slide" ${i ? "inert" : ""}>
<a class="flacon" href="${p.url}">${img(p.image, p.name, "", !i)}</a>
<div class="copy"><${i ? "h2" : "h1"}>${p.name}</${i ? "h2" : "h1"}><p>${esc(p.subline.split(/Funnel\. /i).at(-1))}</p>${link(p.url, "Discover " + p.name + " →", "more")}</div></div>`,
  )}
<div class="controls"><div aria-live="polite"><span id="index">01</span><progress max="${campaigns.length}" value="1"></progress>0${campaigns.length}</div>${arrows("campaign")}</div></section>`;
}
const format = (p) =>
  p.type +
  (p.size === "EAU DE PARFUM"
    ? ""
    : " · " + p.size.toLowerCase().replace("funnel", "Funnel"));
const price = (p) =>
  p.approved && Number.isFinite(p.aed) && p.aed > 0 && Number.isInteger(p.stock)
    ? "AED " + p.aed + (p.stock ? "" : " · Out of stock")
    : "";
const card = (p) =>
  '<div class="product-tile">' +
  saveButton(p) +
  link(
    p.url,
    `<div class="stage">${img(p.image, p.name, "bottle")}${img(p.pack, p.name + " presentation", "pack")}<span>View fragrance</span></div><h3>${p.name}</h3><div>${format(p)}</div>${price(p)}`,
    "card",
  ) +
  "</div>";
const grid = (ps) => '<div class="grid">' + each(ps, card) + "</div>";
const related = (ps) => wrap(heading("Explore further", "", "h2") + grid(ps));
const tiles = () =>
  wrap(
    heading("The Collections", "", "h2") +
      '<div class="three">' +
      each(families, (f) =>
        link(
          f.url,
          '<div class="frame">' +
            img(
              f === families[0] ? 43 : f === families[1] ? 40 : f.still,
              f.name,
            ) +
            `</div><h3>${f.name}</h3><p>${f.intro}</p><b>Discover Collection →</b>`,
        ),
      ) +
      "</div>",
  );
const rail = () =>
  wrap(
    heading("Discover Your Stone", arrows("fragrance"), "h2") +
      '<div class="rail">' +
      each(group(families[0]), card) +
      "</div>" +
      link(shop, "Explore All Fragrances →", "more"),
  );
const formEnd = (action) =>
  `<input name="website" hidden tabindex="-1" autocomplete="off"><p>Private preview. Use test details only. Requests are saved locally. ${link("/privacy", "Privacy Policy")}</p><button class="cta">${action}</button><output role="status"></output></form>`;
const letters = () =>
  `<section id="letters" class="letters center"><h2>Enter the World of Signature</h2><p>Request letters about new scents and stories from the Maison.</p><form data-request="newsletter" method="post"><input required type="email" name="email" aria-label="Email address" placeholder="Email address">${formEnd("Subscribe")}</section>`;
const blocks = {
  hero,
  tiles,
  rail,
  jade: () =>
    split(
      42,
      "Gemstone Collection",
      "Jade",
      "Bright citrus gives way to amber, Bourbon vanilla and white musk.",
      products[0].url,
      "Discover Jade",
    ),
  house: () =>
    split(
      "/heritage.webp",
      "The Maison",
      "A Parisian Story",
      "In Paris, the colours of precious stones inspire a meeting of French craftsmanship and Oriental perfume traditions. Each composition finds its counterpart in a jewel-like bottle.",
      "/about",
      "Discover the Maison",
      true,
    ),
  gift: () =>
    split(
      "discovery",
      "Discovery & Gifting",
      "The Art of Giving",
      "From a first encounter to a familiar favourite, let our concierge guide your choice of fragrance.",
      care,
      "Enquire about gifting",
    ),
  assist,
  letters,
};
const homeOrder = [
  "hero",
  "tiles",
  "rail",
  "jade",
  "house",
  "gift",
  "assist",
  "letters",
];

const options = (list, val) =>
  each(
    list,
    (v) => `<option ${val === v ? "selected" : ""}>${esc(v)}</option>`,
  );
const select = (name, label, list, value) =>
  `<label>${label}<select name="${name}"><option value="">All</option>${options(list, value)}</select></label>`;
const strip = (s) => s.toLowerCase().replaceAll("saphire", "sapphire").trim();
const notes = (p) => Object.values(p.notes).flat();
function listing(path, params, f) {
  const q = params.get("q") || "",
    isSearch = path === "/search",
    source = f ? group(f) : products;
  const filters = [
    ["family", "Collection", (p) => [p.category]],
    ["type", "Product type", (p) => [p.type]],
    ["note", "Note", notes],
    ["price", "Price (AED)", (p) => (price(p) ? [String(p.aed)] : [])],
    [
      "stock",
      "Availability",
      (p) => (price(p) ? [p.stock ? "Available" : "Out of stock"] : []),
    ],
  ];
  const active = filters.filter(
    ([, , read]) => new Set(source.flatMap(read)).size > 1,
  );
  const ps = source.filter(
    (p) =>
      strip([p.name, p.category, ...notes(p)].join(" ")).includes(strip(q)) &&
      active.every(
        ([key, , read]) =>
          !params.get(key) || read(p).includes(params.get(key)),
      ),
  );
  const sort = params.get("sort"),
    priced = source.every(price);
  if (sort === "alphabetical") ps.sort((a, b) => a.name.localeCompare(b.name));
  if (priced && ["ascending", "descending"].includes(sort))
    ps.sort((a, b) => (a.aed - b.aed) * (sort === "ascending" ? 1 : -1));
  const limit = Math.min(
      ps.length,
      Math.max(12, Number(params.get("show")) || 12),
    ),
    more = new URLSearchParams(params);
  more.set("show", limit + 12);
  const intro = f
    ? banner(f.image, f.name, f.intro, f.id)
    : heading(
        isSearch ? "Search" : "All Fragrances",
        isSearch
          ? search(q)
          : "<p>Explore the three collections of Signature.</p>",
      );
  const fields = each(active, ([key, label, read]) =>
    select(
      key,
      label,
      [...new Set(source.flatMap(read))].sort(),
      params.get(key),
    ),
  );
  return (
    (f ? intro : "") +
    wrap(
      (f ? "" : intro) +
        '<div class="links">' +
        all +
        ranges +
        "</div>" +
        dialog(
          "filters",
          "Filters",
          `<h2>Filter & sort</h2><form><input type="hidden" name="q" value="${esc(q)}">${fields}<label>Sort by<select name="sort">${options(["featured", "alphabetical", ...(priced ? ["ascending", "descending"] : [])], sort)}</select></label><button class="cta">Apply</button></form>`,
        ) +
        `<div class="toolbar">${trigger("filters", "Filter and sort", "Filter & sort +")}${link(path, "Clear all")}<span>${ps.length} fragrances</span></div>` +
        (ps.length
          ? grid(ps.slice(0, limit))
          : heading("No matches", link(shop, "See all fragrances"), "h2")) +
        (limit < ps.length ? link("?" + more, "Load more", "more") : ""),
    ) +
    (f
      ? split(
          f.still,
          "Inspiration",
          f.name,
          f.story,
          families[(families.indexOf(f) + 1) % 3].url,
          "Next collection",
        )
      : "") +
    assist()
  );
}
function banner(photo, title, body = "", style = "") {
  return `<section class="banner ${style}">${img(photo, title, "", true)}${heading(title, body)}</section>`;
}
function gallery(p) {
  return `<div class="gallery"><div class="track" aria-label="Product photographs">${each(p.photos, (k, i) => `<button data-zoom aria-label="Enlarge ${p.name} image ${i + 1}">${img(k, p.name + (i ? "" : " presentation box"), "", !i)}</button>`)}</div>${p.photos.length > 1 ? each(p.photos, (k, i) => `<button data-photo="${i}" aria-label="Show image ${i + 1}">${img(k, "")}</button>`) : ""}${dialog("zoom", "Image preview", '<button data-scale aria-label="Toggle zoom"></button>')}</div>`;
}
const delivery = () => '<div class="links">' + policies + contact + "</div>";
const enquiry = (p) =>
  cta("/contact?product=" + p.slug, "Enquire about " + p.name);
function purchase(p, offer) {
  if (!offer?.approved || !offer.variants?.length || !offer.purchaseSlot)
    return enquiry(p);
  if (
    !offer.variants.every(
      (v) =>
        v.sku &&
        Number.isInteger(v.stock) &&
        v.stock >= 0 &&
        Number.isFinite(v.aed) &&
        v.aed > 0,
    )
  )
    return enquiry(p);
  if (!offer.variants.some((v) => v.stock))
    return "<p>Out of stock</p>" + enquiry(p);
  return offer.purchaseSlot;
}
function panel(p, offer) {
  return `<div class="panel">${link(p.family.url, p.category, "label")}<div class="product-title"><h1>${p.name}</h1>${saveButton(p)}</div><h3>${p.tagline}</h3><p>${format(p)}</p><p>${esc(p.subline.split(/(?:Funnel|spray)\. /i).at(-1))}</p>${price(p)}<div class="purchase">${purchase(p, offer)}</div>${delivery()}${accordion("Product details", format(p) + " · " + p.sku)}${accordion("Packaging", esc(p.size === "EAU DE PARFUM" ? p.subline : p.subline.split(". ")[0]))}</div>`;
}
function pyramid(p) {
  if (p.type === "Diffuser")
    return esc([p.volume, p.usage, p.care].filter(Boolean).join(" · "));
  if (p.included) return each(p.included, (v) => "<p>" + esc(v) + "</p>");
  return notes(p).length
    ? wrap(
        heading("Olfactory Pyramid", "", "h2") +
          '<div class="three center notes">' +
          each(Object.entries(p.notes), ([tier, ns]) =>
            ns.length
              ? `<div><h3>${tier} notes</h3>${esc(ns.join(", "))}</div>`
              : "",
          ) +
          "</div>",
      )
    : "";
}
const paragraphs = (s) => each(s.split("\n\n"), (v) => "<p>" + esc(v) + "</p>");
function detail(p, offer) {
  return (
    `<section class="wrap product"><nav class="crumb">${link("/", "Home")} / ${link(p.family.url, p.category)} / ${p.name}</nav><div class="pair">${gallery(p) + panel(p, offer)}</div></section>` +
    wrap(
      '<div class="prose">' +
        heading("The Story", "", "h2") +
        paragraphs(p.story) +
        paragraphs(p.gemstoneHistory || "") +
        "</div>",
    ) +
    pyramid(p) +
    wrap(
      '<div class="prose">' +
        accordion("Ingredients", esc(p.ingredients)) +
        accordion("How to use", esc(p.usage)) +
        accordion("Frequently asked questions", faq) +
        accordion("Shipping and returns", delivery()) +
        "</div>",
    ) +
    (lifestyle[p.slug]
      ? split(
          lifestyle[p.slug].at(-1),
          p.name,
          p.tagline,
          esc(p.personality),
          p.family.url,
          p.category,
        )
      : "") +
    related(
      group(p.family)
        .filter((v) => v !== p)
        .slice(0, 4),
    ) +
    assist()
  );
}
function about() {
  return (
    banner("/hero-home-1.webp", "The Maison") +
    blocks.house() +
    split(
      43,
      "Precious stones",
      "Colour into Scent",
      "The green of Jade suggests clarity. The deep blue of Sapphire evokes royalty. A stone sets the mood for each composition.",
      families[0].url,
      "Discover Gemstone",
    ) +
    split(
      "/images/pdf-extracted-named/power-of-scent-julia-volet-signature.webp",
      "French craftsmanship",
      "Julia Volet",
      "For Signature, perfumer Julia Volet draws on rose, amber, oud and sandalwood. These materials form a link between French perfumery and the traditions of the Orient.",
      "/behind-the-scenes",
      "Behind the Scenes",
      true,
    ) +
    split(
      "/oud.webp",
      "The art of perfumery",
      "Scent and Memory",
      "A place, a person, a moment in time. The Maison creates fragrances around the way a familiar note can bring a memory back.",
      shop,
      "Explore the Collections",
    )
  );
}
function behind(film) {
  return (
    banner("/hero-home-2.webp", "Behind the Scenes", "The Signature campaign") +
    split(
      41,
      "Creation",
      "A Study in Light",
      "A narrow beam catches the gold of the cap and illuminates the amber colour of the perfume.",
    ) +
    split(
      products[0].pack,
      "The art of the bottle",
      "The Jade Presentation",
      "The presentation box frames a full bottle and a travel spray.",
      products[0].url,
      "Discover Jade",
      true,
    ) +
    split(
      "/rose.webp",
      "Ingredient inspiration",
      "Rose",
      "A single flower lends its name to a composition in Power of Scent.",
      families[1].url,
      "Explore fragrances",
    ) +
    (film
      ? wrap('<video controls preload="none" src="' + esc(film) + '"></video>')
      : "") +
    wrap(
      '<div class="three">' +
        each(
          [
            [31, "Aura in green light"],
            [27, "Muse in blue"],
            [40, "Paradiso in sunlight"],
          ],
          ([k, t]) =>
            "<figure>" +
            img(k, t) +
            "<figcaption>" +
            t +
            "</figcaption></figure>",
        ) +
        "</div>",
    )
  );
}
const stories = articles.map((a, i) => ({
  ...a,
  url: "/blog/" + a.slug,
  cover: ["/rose.webp", "/oud.webp", 31, "/hero-home-2.webp", 27][i],
}));
const storyCard = (a) =>
  link(
    a.url,
    '<div class="frame">' +
      img(a.cover, a.title) +
      "</div>" +
      "<small>" +
      a.category +
      "</small><h3>" +
      a.title +
      "</h3>",
  );
function blog(params) {
  const cat = params.get("category"),
    list = stories.filter((a) => !cat || a.category === cat),
    lead = list[0];
  return (
    wrap(
      heading("Journal") +
        '<div class="links">' +
        link("/blog", "All") +
        each([...new Set(stories.map((a) => a.category))], (v) =>
          link("?category=" + encodeURIComponent(v), v),
        ) +
        "</div>",
    ) +
    (lead
      ? split(
          lead.cover,
          lead.category,
          lead.title,
          lead.date,
          lead.url,
          "Read story",
        )
      : "") +
    wrap('<div class="three">' + each(list.slice(1), storyCard) + "</div>") +
    letters()
  );
}
function article(a) {
  return (
    banner(a.cover, a.title, a.category) +
    wrap(
      '<article class="prose">' +
        heading(
          "From the Journal",
          esc([a.author, a.date, a.readTime].join(" · ")),
          "h2",
        ) +
        each(
          a.sections,
          (s) =>
            "<h3>" +
            esc(s.heading) +
            "</h3>" +
            paragraphs(
              s.body.replace(
                "Budgeting your fragrance profile starts with understanding",
                "Begin by exploring",
              ),
            ),
        ) +
        img(a.image, a.title, "support") +
        "<blockquote>" +
        esc(a.quote) +
        "</blockquote></article>",
    ) +
    wrap(
      '<div class="three">' +
        each(stories.filter((v) => v !== a).slice(0, 3), storyCard) +
        "</div>",
    ) +
    related([products[0], products[6], products[7]])
  );
}
const input = (label, name, type = "text", required = true) =>
  `<label>${label}<input name="${name}" type="${type}" maxlength="140" ${required ? "required" : ""}></label>`;
function concierge(params) {
  return wrap(
    heading(
      "Client Concierge",
      "<p>Ask about a fragrance, a boutique or an order.</p>",
    ) +
      `<div class="pair"><form method="post" data-request="concierge">${input("Full name", "name") + input("Email", "email", "email") + input("Phone (optional)", "phone", "tel", false)}
<label>Enquiry type<select name="topic">${options(["Product enquiry", "Fragrance recommendation", "Order assistance", "Corporate gifting", "Distribution enquiry", "General enquiry"])}</select></label>
<label>Product interest (optional)<select name="product"><option value="">No preference</option>${options(
        products.map((p) => p.name),
        products.find((p) => p.slug === params.get("product"))?.name,
      )}</select></label>
<label>Message<textarea required name="message" maxlength="2000"></textarea></label><label><input type="checkbox" required name="consent"> I agree to the use of these details for my enquiry.</label>${formEnd("Save enquiry")}
<div id="faq">${img("/hero-contact.webp", "Aura among white flowers")}<h2>Frequently Asked Questions</h2>
${accordion("Where can I try a fragrance?", link("/boutiques", "Find a boutique") + " or include your city in your enquiry.") + accordion("How do I choose a scent?", link("/blog/" + articles[0].slug, "Read the guide to choosing your scent.")) + accordion("How can I check availability?", "Select a fragrance in the enquiry form and include your preferred destination.")}${link("https://www.sillagedorient.com/contact", "Official contact channels ↗", "more")}</div></div>`,
  );
}
const locations = [],
  jobs = [],
  legal = {};
function boutiques(params) {
  const filtered = locations.filter((v) =>
    ["city", "country"].every((k) => !params.get(k) || params.get(k) === v[k]),
  );
  return (
    banner("/heritage.webp", "Boutiques") +
    wrap(
      locations.length
        ? "<form>" +
            each(["country", "city"], (k) =>
              select(
                k,
                k,
                [...new Set(locations.map((s) => s[k]))],
                params.get(k),
              ),
            ) +
            "<button>Find</button></form>" +
            each(
              filtered,
              (s) =>
                img(s.image, s.name) +
                heading(
                  s.name,
                  esc([s.address, s.phone, s.hours].join(" · ")) +
                    link(s.map, "Get Directions"),
                  "h2",
                ),
            )
        : heading(
            "Where to find us",
            "Tell the concierge your city to enquire about nearby boutiques.",
            "h2",
          ),
    ) +
    assist()
  );
}
const simple = (title, body) =>
  wrap('<div class="prose">' + heading(title, body) + "</div>");
const names = {
  "/": "Signature",
  "/collection": "All Fragrances",
  "/search": "Search",
  "/about": "The Maison",
  "/behind-the-scenes": "Behind the Scenes",
  "/blog": "Journal",
  "/contact": "Client Concierge",
  "/boutiques": "Boutiques",
  "/careers": "Careers",
  "/privacy": "Privacy Policy",
  "/terms": "Terms and Conditions",
  "/shipping": "Shipping",
  "/returns": "Returns",
  "/cart": "Shopping Bag",
  "/checkout": "Checkout",
  "/confirmation": "Order Confirmation",
  "/account": "Account",
};
const privatePaths = [
  "/search",
  "/cart",
  "/checkout",
  "/confirmation",
  "/account",
];
export const routes = [
  ...Object.keys(names),
  ...[...products, ...families, ...stories].map((p) => p.url),
];
export const sitemap =
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  each(
    routes.filter(
      (r) =>
        !privatePaths.includes(r) &&
        !["/privacy", "/terms", "/shipping", "/returns"].includes(r),
    ),
    (r) => "<url><loc>" + origin + r + "</loc></url>",
  ) +
  "</urlset>";

// Only pass authenticated server-side platform data into these slots.
function summary(order) {
  return (
    each(
      order.items,
      (item) =>
        `<div>${img(item.image, item.name, "thumb")}${esc(item.name)} · ${esc(item.variant)} × ${item.quantity} · AED ${item.total}</div>`,
    ) + `<p>Subtotal AED ${order.subtotal}</p>`
  );
}
function bag(cart) {
  return (
    (cart?.items.length
      ? each(
          cart.items,
          (i) =>
            `<form action="/cart" method="post">${img(i.image, i.name, "thumb")}${esc(i.name)} · ${esc(i.variant)}<input type="hidden" name="line" value="${esc(i.id)}"><label>Quantity<input type="number" name="quantity" min="1" max="${i.stock}" value="${i.quantity}"></label><button>Update</button><button name="remove" value="1">Remove</button></form>`,
        ) +
        `<p>Subtotal AED ${cart.subtotal}</p>` +
        cta("/checkout", "Checkout")
      : "<p>Your bag is empty.</p>") + link(shop, "Continue shopping", "more")
  );
}
function checkout(state) {
  return state
    ? summary(state) +
        `<form method="post">${input("Guest email", "email", "email") + input("Full name", "name") + input("Shipping address", "address") + input("City", "city") + input("Country", "country")}<h3>Delivery method</h3>${state.deliverySlot}<h3>Payment method</h3>${state.paymentSlot}<p>Delivery AED ${state.delivery} · Tax AED ${state.tax}</p><p>Total AED ${state.total}</p><output role="alert">${esc(state.error)}</output><button class="cta">Place order</button></form>`
    : "Online checkout is unavailable." +
        link("/cart", "Return to bag", "more");
}
function confirmation(order) {
  return order
    ? esc(order.reference) +
        " · " +
        esc(order.paymentStatus) +
        summary(order) +
        esc(order.deliveryInfo) +
        link(shop, "Continue shopping", "more")
    : "No confirmed order to display." +
        link(shop, "Continue shopping", "more");
}
function customer(session) {
  return !session
    ? "Account services are unavailable in this preview."
    : session.user
      ? "<h2>Profile</h2>" +
        esc(session.user.name) +
        "<h3>Saved addresses</h3>" +
        each(session.addresses, esc) +
        "<h3>Order history</h3>" +
        each(session.orders, (o) => accordion(esc(o.reference), summary(o)))
      : link(session.login, "Sign in") +
        link(session.register, "Register") +
        link(session.recover, "Recover password");
}
function page(path, params, platform) {
  switch (path) {
    case "/":
      return each(homeOrder, (k) => blocks[k]());
    case shop:
    case "/search":
      return listing(path, params);
    case "/about":
      return about();
    case "/behind-the-scenes":
      return behind(platform.film);
    case "/blog":
      return blog(params);
    case "/contact":
      return concierge(params);
    case "/boutiques":
      return boutiques(params);
    case "/careers":
      return (
        banner("/hero-career.webp", "Careers") +
        simpleSection(
          "Working at Signature",
          "Our work brings together fragrance, design and personal service.",
          each(jobs, (j) =>
            accordion(
              j.title,
              j.location +
                j.description +
                j.requirements.join(" ") +
                link(j.apply, "Apply"),
            ),
          ) || "There are no confirmed openings to display.",
        )
      );
    case "/cart":
      return simple(names[path], bag(platform.cart));
    case "/checkout":
      return simple(names[path], checkout(platform.checkout)) + assist();
    case "/account":
      return simple(names[path], customer(platform.session)) + assist();
    case "/confirmation":
      return simple(names[path], confirmation(platform.order)) + assist();
    default:
      return simple(
        names[path],
        legal[path]
          ? esc(legal[path].date) + paragraphs(legal[path].body)
          : "Approved " +
              names[path].toLowerCase() +
              " information is pending." +
              link(care, "Contact Client Concierge", "more"),
      );
  }
}
function simpleSection(title, intro, body) {
  return wrap(heading(title, "<p>" + intro + "</p>" + body, "h2"));
}
export function render(url, platform = {}) {
  const { pathname: path, searchParams: params } = url;
  const p = products.find((x) => x.url === path),
    f = families.find((x) => x.url === path),
    a = stories.find((x) => x.url === path);
  const title =
    p?.name || f?.name || a?.title || names[path] || "Page not found";
  const description =
    p?.subline ||
    f?.intro ||
    a?.excerpt ||
    title +
      " | Discover French perfumery and precious stones at Signature by Sillage d’Orient.";
  const canonical = origin + path,
    image = origin + media(p?.pack || f?.image || a?.cover || 41);
  const json = (body) =>
    '<script type="application/ld+json">' +
    JSON.stringify({ "@context": "https://schema.org", ...body }).replaceAll(
      "<",
      "\\u003c",
    ) +
    "</script>";
  const schema = p
    ? json({
        "@type": "Product",
        name: title,
        sku: p.sku,
        image,
        description,
      }) +
      json({
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          [p.category, p.family.url],
          [title, path],
        ].map(([name, u], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: origin + u,
        })),
      })
    : a
      ? json({
          "@type": "Article",
          headline: title,
          image,
          author: { "@type": "Organization", name: a.author },
          datePublished: new Date(a.date + " UTC").toISOString(),
        })
      : "";
  const content = p
    ? detail(p, platform.offers?.[p.sku])
    : f
      ? listing(path, params, f)
      : a
        ? article(a)
        : names[path]
          ? page(path, params, platform)
          : simple("Page not found", cta("/", "Return home"));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)} | Signature by Sillage d’Orient</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(canonical)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${esc(image)}"><meta property="og:url" content="${esc(canonical)}"><meta property="og:type" content="${a ? "article" : "website"}">${schema}<link rel="icon" href="/images/logo.webp"><link rel="preload" href="/media/jost-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/theme.css"><script defer src="/ui.js"></script></head><body class="${path === "/" ? "home" : ""}">${header(platform.cart)}<main data-page="${esc(path.split("/")[1])}">${content}</main>${footer}</body></html>`;
}
