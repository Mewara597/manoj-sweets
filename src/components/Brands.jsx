export default function Brands() {
  return (
    <section className="section brands" aria-labelledby="brands-title">
      <div className="container">
        <div className="brands-card">
          <h2 id="brands-title" className="section-title gradient-text">Our Brands</h2>
          <ul className="brand-logos">
            <li><img src="/images/brand/brand-mbakes.png" width="230" height="139" alt="M Bakes by Manoj Sweets logo" loading="lazy" /></li>
            <li><img src="/images/brand/brand-manoj.png" width="150" height="180" alt="Manoj Sweets logo" loading="lazy" /></li>
            <li><img src="/images/brand/brand-third.png" width="310" height="139" alt="M Savouries by Manoj Sweets logo" loading="lazy" /></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
