export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <picture className="hero-media">
        <source media="(max-width: 767px)" srcSet="/images/hero/hero-mobile.webp" />
        <img
          src="/images/hero/hero-desktop.webp"
          width="1920"
          height="900"
          alt="A Manoj Sweets gift box of silver-leaf kaju katli, rose-petal sweets, roasted cashews and almonds beside a patterned gift carton"
          fetchpriority="high"
        />
      </picture>
      <div className="container hero-content">
        <h1 id="hero-title" className="display gradient-text">
          Tradition You Can Taste.<br />Freshness You Can Trust.
        </h1>
        <p className="hero-lead">
          Handcrafted sweets, namkeens, cookies, and bakery delights, made fresh, packed with care, and delivered to your doorstep.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">Explore Our Menu</a>
          <a href="#gifting" className="btn btn-soft">Explore Gifting</a>
        </div>
      </div>
    </section>
  );
}
