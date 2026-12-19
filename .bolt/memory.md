# Project memory

## Product intent & audience

- MAISON: French fashion e-commerce homepage (practice project, collaborative web dev exercise).
- Positioning: minimalist, editorial, premium; exclusivity, simplicity, modernity. User asked for a "más moderna" look — addressed with modern touches (see UX section).
- Full app has 5 views: Home (index.html, this task), Catalog (catalog.html), Product (product.html), Cart (cart.html), Checkout (checkout.html). Teammates build the other four; DESIGN_SYSTEM.md is their mandatory reference.
- User explicitly confirmed the 5-view route list; navbar links all five views (desktop + mobile).
- Visual references for tone only (COS, ARKET, Massimo Dutti) — original identity, no copying.

## Brand personality & voice

- Tagline "L'élégance dans la simplicité." (ES: "La elegancia está en la sencillez."); labels COLLECTION AUTOMNE / HIVER, NEW, BESTSELLER.
- Voice: elegant, understated, editorial.

## Visual design & UX direction

- Color tokens (exclusive palette): Noir #171717, Ivory #F7F5F0, Sand #D8D0C4, Taupe #A69A89, White #FFFFFF. No gradients, no saturated colors, no heavy shadows.
- Typography (Google Fonts): Cormorant Garamond (headings/brand), DM Sans (nav, buttons, body). H1 48–64px desktop, H2 32–40, H3 22–28, body 14–16, labels 11–12; adapt for mobile.
- Spacing: 4px multiple system, generous whitespace.
- Components: typographic MAISON logo navbar (search, working FR/ES switcher, account icon, cart) with nav links to all 5 views; reusable product cards (image, name, EUR price, NEW/BESTSELLER badges, hover); horizontal product rows (4 items); editorial banner; 3-column footer (CATÉGORIES / INFORMATIONS / CONTACT) with © 2026 MAISON. Tous droits réservés.
- Hero: large campaign photo + tagline + subhead + CTA "DÉCOUVRIR LA COLLECTION".
- Modern touches: black top announcement ribbon, sliding marquee ribbon with brand motto between hero and products, scroll-triggered fade-in section animations.
- Banner image: user rejected a cropped-head ("cabeza cortada") photo; replaced with a full-body editorial shot (woman in beige trench coat) matching brand aesthetic. Prefer full-body/complete-subject images for editorial banners.
- Stock fashion photography (rights-free, e.g. Pexels) with descriptive alt text.
- Responsive: desktop/tablet/mobile; mobile menu, no horizontal overflow.
- Tailwind CSS via CDN plus organized custom CSS.

## Decisions, constraints & rationale

- Vanilla JS only (no frameworks/backend): mobile menu, basic search (passes keyword toward catalog), user dropdown, language switcher — **i18n switched from FR/EN to FR/ES** per user request; ES translates nav, hero, sections, badges, banner, footer, search message; persisted via localStorage; auto-detects Spanish browser locale to pick initial language.
- Semantic HTML + JSON-LD Schema.org (Organization, WebSite, Product) with fictional info; no real physical addresses.
- File structure at project root: index.html, css/styles.css, js/main.js, assets/images, assets/icons, README.md, DESIGN_SYSTEM.md (root placement so preview serves directly).
- Docs: README.md and DESIGN_SYSTEM.md (16 sections; teammates must not deviate in colors/type/buttons without approval). DESIGN_SYSTEM.md may still reference old EN strings — check for consistency.
- No real auth, inventory, or payment; no simulated unimplemented features; no JS-generated page structure; no real credentials anywhere.
- Teammate pages (catalog/product/cart/checkout) don't exist yet; all links verified to point at correct filenames.

## Open questions & assumptions

- Exact catalog/product route details (query params, product IDs) to be agreed with teammates.
- i18n is client-side FR/ES only (no backend/locale routing); translations cover homepage content only.
- Hero/banner images are placeholder stock photography; final brand assets may replace them.
- Whether remaining pages reuse the exact navbar/footer markup or copy into templates — structure kept consistent to allow either.
- Teammates' pages don't exist yet; their links currently 404/empty until created.