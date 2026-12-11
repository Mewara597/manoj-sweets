import { useEffect, useMemo, useState } from 'react';
import { products as localProducts, productGroups } from '../data/catalog.js';
import { fetchProducts } from '../lib/prismic.js';

const PAGE = 8;
const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function Products({ onEnquire }) {
  const [group, setGroup] = useState('all');
  const [visible, setVisible] = useState(PAGE);
  // Start with the local list so the grid shows instantly, then swap in
  // the Prismic products once they arrive.
  const [products, setProducts] = useState(localProducts);

  useEffect(() => {
    let cancelled = false; // ignore the answer if the component has gone
    fetchProducts(localProducts.map((p) => p.id))
      .then((items) => {
        if (!cancelled && items.length) setProducts(items);
      })
      .catch((err) => console.warn('Prismic unavailable, using local products.', err));
    return () => {
      cancelled = true;
    };
  }, []);

  const tabs = [{ id: 'all', label: 'All' }, ...productGroups];
  const list = useMemo(
    () => (group === 'all' ? products : products.filter((p) => p.group === group)),
    [group, products]
  );
  const shown = list.slice(0, visible);

  const selectTab = (id) => {
    setGroup(id);
    setVisible(PAGE);
  };

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e, i) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    selectTab(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`)?.focus();
  };

  return (
    <section id="products" className="section products" aria-labelledby="products-title">
      <div className="container">
        <h2 id="products-title" className="section-title gradient-text">Featured Products</h2>
        <p className="section-lead">
          Fresh arrivals and festive favourites, made for the moment. Prices shown are starting prices; the final
          price depends on weight and pack size.
        </p>

        <div className="tabs" role="tablist" aria-label="Product ranges">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={group === t.id}
              aria-controls="product-panel"
              tabIndex={group === t.id ? 0 : -1}
              className={`tab${group === t.id ? ' is-active' : ''}`}
              onClick={() => selectTab(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${group}`}>
          <ul className="product-grid">
            {shown.map((p) => (
              <li key={p.id} className="product-card">
                <div className={`product-media${p.image2 ? ' has-alt' : ''}`}>
                  <img src={p.image} alt={p.name} width="295" height="295" loading="lazy" />
                  {p.image2 && <img className="alt" src={p.image2} alt="" aria-hidden="true" width="295" height="295" loading="lazy" />}
                </div>
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p className="price">
                    <span className="visually-hidden">Price </span>from {formatPrice(p.price)}
                    {p.samplePrice && <span className="sample-tag">Sample price</span>}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-soft btn-sm product-cta"
                  onClick={() => onEnquire('Product order', `I'd like to order ${p.name}. Quantity / pack size: `)}
                  aria-label={`Enquire to order ${p.name}`}
                >
                  Enquire to order
                </button>
              </li>
            ))}
          </ul>
          <p className="visually-hidden" aria-live="polite">
            Showing {shown.length} of {list.length} products
          </p>
          {visible < list.length && (
            <div className="center">
              <button type="button" className="btn btn-primary btn-wide" onClick={() => setVisible((v) => v + PAGE)}>
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
