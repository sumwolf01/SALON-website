# Luxe Glow Salon & Spa — Website Demo

A premium, single-page salon & spa website built with **HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step. Open `index.html` in any browser and it works.

## Structure

```text
luxe-glow-salon/
├── index.html        All sections, semantic HTML5
├── css/style.css      Design tokens, layout, components, responsive rules
├── js/script.js       Data (services/team/gallery/etc.) + all interactivity
├── images/            (empty — all demo images are hosted, see "Images" below)
├── assets/            (empty — reserved for a client's own logo/brand assets)
└── README.md
```

## Design tokens

| Role | Value |
|---|---|
| Rose Gold | `#B76E79` |
| Gold | `#D4AF37` |
| Soft Pink | `#FCE4EC` |
| Dark Charcoal | `#2C2C2C` |
| Display font | Cormorant Garamond |
| Body font | Jost |
| Signature accent font | Tangerine (used sparingly in the logo) |

All tokens live in `:root` at the top of `css/style.css` — swap them to re-skin the whole site for a different client in minutes. Dark mode is a `[data-theme="dark"]` override of the same variables.

## Features included

- Sticky, blurred glass navigation with active-section highlighting
- Fullscreen hero with animated entrance
- Animated statistics counters (scroll-triggered)
- Filterable services grid (15 services, 4 categories)
- Three-tier pricing table with a highlighted "most popular" plan
- Team grid with socials
- Appointment booking form with client-side validation + confirmation modal
- Masonry gallery with category filter and a keyboard-navigable lightbox
- Interactive before/after drag sliders
- Auto-playing testimonial carousel
- Blog card grid
- "Why choose us" icon grid
- Accordion FAQ
- Contact section with embedded map, socials and a WhatsApp link
- Footer with newsletter signup
- Floating WhatsApp button, back-to-top button, scroll progress bar
- Auto-appearing newsletter popup (once per session)
- Light/dark mode toggle (persisted)
- `prefers-reduced-motion` respected throughout
- Semantic HTML5, Open Graph tags, meta description for SEO

## Images

This demo uses royalty-free Unsplash photography loaded directly from Unsplash's CDN, so no image files are bundled. For a real client, replace the URLs in `js/script.js` (arrays: `SERVICES`, `TEAM`, `GALLERY`, `BEFORE_AFTER`, `TESTIMONIALS`, `BLOG`) and the hero image in `index.html` with the client's own photography, and drop the files into `/images`.

## Customizing for a client

1. **Branding** — update the salon name/logo in the `.logo` markup (in `index.html`, appears in header and footer) and swap the palette in `css/style.css`.
2. **Content** — all repeating content (services, team, gallery, testimonials, blog) is driven by arrays at the top of `js/script.js` — edit the arrays, the page updates automatically.
3. **Pricing / contact details** — edit directly in `index.html` (`#pricing`, `#contact`, `#appointment`, footer).
4. **Booking form** — currently simulates submission client-side. Wire `#appointmentForm`'s submit handler in `js/script.js` to your backend/CRM of choice to go live.
5. **Map** — replace the Google Maps embed `src` in the `#contact` section with the client's actual address.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). Fully responsive from ~360px mobile up through desktop.
