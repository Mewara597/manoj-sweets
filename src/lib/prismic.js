// ─────────────────────────────────────────────────────────────
// Prismic connection. Products are edited in Prismic (a headless
// CMS) and fetched here at runtime. If Prismic is not configured
// or cannot be reached, the site keeps using src/data/catalog.js.
// ─────────────────────────────────────────────────────────────
import * as prismic from '@prismicio/client';

const repo = import.meta.env.VITE_PRISMIC_REPO;

// null when no repository is set, so callers can skip the fetch.
export const client = repo ? prismic.createClient(repo) : null;

// Turn one Prismic "product" document into the same shape the
// Products component already uses for local products.
export const toProduct = (doc) => ({
  id: doc.uid || doc.id,
  name: doc.data.name,
  group: doc.data.group,
  price: doc.data.price,
  samplePrice: Boolean(doc.data.sample_price),
  // asImageSrc builds an image CDN URL; w: 600 resizes it. It returns
  // null when the image field is empty (no hover photo).
  image: prismic.asImageSrc(doc.data.image, { w: 600 }),
  image2: prismic.asImageSrc(doc.data.image2, { w: 600 }),
});

// Fetch every published product. Prismic does not keep our grid order,
// so sort by group, then keep products already in the local catalogue
// in their old position; new products go last in their group by name.
const GROUP_ORDER = ['dryfruit', 'diwali', 'ganesh', 'navratri', 'seasonal'];

export async function fetchProducts(localOrder = []) {
  if (!client) return [];
  const docs = await client.getAllByType('product');
  const pos = (id) => {
    const i = localOrder.indexOf(id);
    return i === -1 ? Infinity : i;
  };
  return docs
    .map(toProduct)
    .filter((p) => p.name && p.image && p.price != null) // skip half-filled entries
    .sort(
      (a, b) =>
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) ||
        pos(a.id) - pos(b.id) ||
        a.name.localeCompare(b.name)
    );
}
