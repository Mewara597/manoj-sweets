const reasons = [
  { icon: 'handcrafted', text: 'Fresh, handcrafted products' },
  { icon: 'ingredients', text: 'Premium ingredients & pure taste' },
  { icon: 'hygienic', text: '100% hygienic production' },
  { icon: 'delivery', text: 'Multiple delivery & pickup options' },
  { icon: 'secure', text: 'Secure online ordering' },
  { icon: 'gifting', text: 'Available for gifting & bulk orders' },
];

export default function WhyUs() {
  return (
    <section className="why" aria-labelledby="why-title">
      <picture className="why-bg">
        <source media="(max-width: 767px)" srcSet="/images/why/why-bg-mobile.webp" />
        <img src="/images/why/why-bg.webp" alt="" aria-hidden="true" loading="lazy" />
      </picture>
      <div className="container why-inner">
        <img
          className="why-platter"
          src="/images/why/why-platter.webp"
          width="786"
          height="783"
          loading="lazy"
          alt="Rolled dry-fruit sweets with pistachio and rose layers, served on an engraved brass platter"
        />
        <div className="why-panel">
          <h2 id="why-title" className="section-title light">Why Manoj Sweets</h2>
          <ul className="why-grid">
            {reasons.map((r) => (
              <li key={r.icon} className="why-card">
                <img src={`/images/icons/${r.icon}.png`} width="85" height="85" alt="" aria-hidden="true" loading="lazy" />
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
