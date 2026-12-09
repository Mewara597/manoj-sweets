export default function Promo() {
  return (
    <section className="promo" aria-labelledby="promo-title">
      <div className="container">
        <div className="promo-card">
          <img
            className="promo-img"
            src="/images/promo/crafted-fresh.webp"
            width="1600"
            height="550"
            loading="lazy"
            alt="An open Manoj Sweets box of rose-petal sweets, silver-leaf pedas, dry-fruit rolls and almonds, tied with a branded ribbon"
          />
          <div className="promo-text">
            <h2 id="promo-title" className="gradient-text">
              Crafted Fresh.<br />Packed With Love.<br />Delivered To Your Doorstep.
            </h2>
            <a href="#enquiry" className="btn btn-primary">Order Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}
