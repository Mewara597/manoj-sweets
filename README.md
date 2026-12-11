# Manoj Sweets — website

A one-page, responsive marketing site for Manoj Sweets (Bathinda), built from the Figma file in `../design-reference`.

## Quick start

Requires Node.js 18+ (tested on Node 24).

```powershell
npm install          # install dependencies
npm run dev          # local dev server → http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve the built dist/ locally
npm run assets       # re-export images from ../design-reference/images (only needed if the design assets change)
```

`dist/` is a static site. It can be hosted on Netlify, Vercel, Cloudflare Pages, S3 or any plain web server. **It has not been deployed yet, so there is no live URL.**

## Technologies

- React 18 + Vite 6
- Plain CSS with custom-property design tokens (`src/styles/global.css`), no UI framework
- Google Fonts: Bai Jamjuree (body text) and Cormorant Garamond (headings, standing in for Bellagia Display; see below)
- `sharp` (dev only) exports the design images to WebP/PNG at sensible sizes

## Where to update content

| What | File |
|---|---|
| Phone, WhatsApp, email, hours, address, outlets, Maps link | `src/data/site.js` → `business` |
| Social media links (currently placeholders) | `src/data/site.js` → `socials` (set `href` to a URL) |
| Enquiry form topics, nav links | `src/data/site.js` |
| Products: name, group, price, images | `src/data/catalog.js` → `products` |
| Product filter tabs | `src/data/catalog.js` → `productGroups` |
| Categories, gift hampers, testimonials | `src/data/catalog.js` |
| Images | `public/images/...` (product images: `public/images/products/`) |

**Adding a product:** put an image in `public/images/products/` and add a line to `products`:

```js
p('kaju-katli', 'Kaju Katli', 'diwali', 600, { single: true }),
```

The image file name must match the id (`kaju-katli.webp`). For a product with a second hover photo, leave out `{ single: true }` and name the files `kaju-katli-1.webp` and `kaju-katli-2.webp`.

If a price is an estimate rather than a confirmed one, pass `samplePrice: true`. The card then shows a "Sample price" tag.

### Products from Prismic (CMS)

Products can also be managed in Prismic, without touching code. The site reads them from the Prismic repository named in `VITE_PRISMIC_REPO` (see `.env.example`; copy it to `.env.local` and restart `npm run dev`).

- **Add or edit a product:** in Prismic, open the Page Builder, create a **Product** page, fill in UID, Name, Group, Price, Sample price, Main image and (optionally) Hover image, then **Publish**. The site shows it on the next page load.
- **Fallback:** if `VITE_PRISMIC_REPO` is empty, Prismic cannot be reached, or no products are published, the site shows the local list in `src/data/catalog.js`.
- **Deploying (e.g. Vercel):** add `VITE_PRISMIC_REPO` as an environment variable in the host's project settings, then redeploy.
- Code: `src/lib/prismic.js` (fetch and convert) and `src/components/Products.jsx` (uses it).

**Social links:** an icon becomes a real link only once its `href` is set. Until then it shows as a greyed placeholder that does not link anywhere.

## Enquiry form delivery

By default the form runs in **demo mode**:

- It validates the input: name, a 10-digit Indian mobile number, email, and a message of at least 10 characters.
- It **does not send anything**. A banner and the success message both say so plainly.
- Instead it offers ready-filled Email, Call and WhatsApp buttons.

To deliver submissions for real, set an endpoint that accepts a JSON `POST`, such as Formspree, Getform, Basin or your own API, then rebuild:

```powershell
# .env.local (not committed)
VITE_ENQUIRY_ENDPOINT=https://formspree.io/f/your-id
```

The payload is `{ name, phone, email, topic, message }`. A 2xx response shows "sent"; anything else shows an error and keeps the user's input.

### Google Sheets (each enquiry becomes a row)

1. Create a Google Sheet (any name, e.g. "Manoj Sweets Enquiries") with the Google account that should own the enquiries.
2. In the sheet, open **Extensions → Apps Script**. Delete the sample code and paste in all of `scripts/google-sheet-enquiry.gs`. Change `NOTIFY_EMAIL` if new-enquiry emails should go elsewhere (or set it to `''` to turn them off). Save.
3. Click **Deploy → New deployment**, choose type **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**. Allow the permissions Google asks for (it needs to edit this sheet and send email as you).
4. Copy the **Web app URL** (ends in `/exec`). Opening it in a browser should show `{"ok":true,...}`.
5. Set `VITE_ENQUIRY_ENDPOINT` to that URL in `.env.local` (restart `npm run dev`) and in Vercel's Environment Variables, then redeploy.

The first enquiry creates an **Enquiries** tab with the columns Received at, Name, Phone, Email, Enquiry for, Message, Status. Use the Status column to track replies.

**Changing the script later:** after editing it, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL. A *new* deployment would get a new URL, which you'd have to update on Vercel.

**Spam:** the form has a hidden trap field that bots fill and people never see. The script ignores those submissions, limits field lengths and stops text being run as spreadsheet formulas. The footer newsletter box is also demo-only.

## Assumptions and items needing confirmation

**Design**
- The ZIP held only a native `.fig` file plus raw image fills; there were no frame exports. The layout was rebuilt by decoding the `.fig` node tree (positions, sizes, colors, text, radii). Spacing, alignment and the tablet layout, which the design does not include, are best-effort and **need a visual check by the designer**.
- Heading font **Bellagia Display** was not supplied, so **Cormorant Garamond** stands in for it. To use the real font, add the webfont files and change `--font-display` in `global.css`.
- Tablet layout (768–1023 px) is our own interpretation, since the design has only desktop (1920) and mobile (440) frames.
- The design's "Latest Articles" blog section was left out because there are no articles or pages to link to. Cart, search, account, product-detail and "New In" pages were also out of scope for a one-page site.

**Content and data**
- Prices are the "from ₹…" figures shown in the design, so none are flagged as sample prices. **Please confirm they are current.**
- The four testimonials are copied from the design. **Please confirm they are real customer reviews**, with permission to use them, before publishing.
- Category descriptions and some short hamper descriptions are general placeholder copy we wrote. The About and Why Us text comes from the design.
- Social media URLs, the policy pages (Privacy, Terms, Shipping, Refunds) and the FAQ were not supplied. They show as labelled placeholders and do not link anywhere.
- The store map is a static image from the design, and "Open in Google Maps" runs a search for the head-office address. Replace `mapsHref` with an exact place link if you have one.
- The M Savouries logo has a white background in the source file. A transparent version would look cleaner.

## Project structure

```
src/
  App.jsx              page composition + enquiry prefill logic
  components/          one file per section (Header, Hero, Categories, About, WhyUs,
                       Products, Gifting, Testimonials, Promo, Enquiry, Stores, Brands, Footer)
  data/site.js         business & contact details
  data/catalog.js      products, categories, hampers, testimonials
  lib/validate.js      form validation helpers
  styles/global.css    tokens, components, responsive rules
public/images/         exported design assets
scripts/export-assets.mjs  regenerates public/images from the design reference
```

## Accessibility notes

- Skip link, semantic landmarks and one `h1`.
- Visible focus rings.
- Mobile menu works as a dialog: it traps focus, closes on Escape, returns focus to the menu button and locks page scrolling while open.
- Product filters follow the ARIA tabs pattern and support arrow keys.
- Form errors are linked to their fields with `aria-describedby`/`aria-invalid` and summarised in an alert; focus moves to the first invalid field.
- Every content image has alt text; decorative images use empty `alt`.
