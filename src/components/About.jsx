const promises = [
  'Uncompromised Taste',
  'No Artificial Colours',
  'Premium Ingredients',
  'Always Fresh',
  'Traditional Recipes',
];

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <img className="decor-mark decor-mark-left" src="/images/brand/mark-maroon.webp" alt="" aria-hidden="true" />
      <img className="decor-mark decor-mark-right" src="/images/brand/mark-maroon.webp" alt="" aria-hidden="true" />
      <img className="decor decor-vanilla" src="/images/decor/vanilla-2.webp" alt="" aria-hidden="true" />

      <div className="container">
        <h2 id="about-title" className="section-title gradient-text">Made with Love, Shared with Joy</h2>

        <div className="about-feature">
          <img
            className="about-photo"
            src="/images/about/anjeer-gulab.webp"
            width="820"
            height="820"
            loading="lazy"
            alt="Anjeer Gulab sweets topped with dried rose petals and pistachio"
          />
          <div className="maroon-card about-card">
            <img src="/images/brand/mark-white.png" width="100" height="95" alt="" aria-hidden="true" />
            <p>
              At Manoj Sweets, we believe great taste starts with honest ingredients and time-tested recipes.
            </p>
            <p>
              From everyday snacks to festive favourites, everything we make is crafted to bring comfort, joy, and
              authenticity to your table.
            </p>
          </div>
        </div>

        <div className="about-story">
          <div className="about-story-text">
            <h3 className="sub-title gradient-text">Our Story</h3>
            <p>
              Manoj Sweets began as a family kitchen driven by a simple idea: serve food that feels like home. Over
              the years, that idea grew into a brand known for quality, consistency, and authentic taste.
            </p>
            <p>
              While our scale has grown, our approach hasn’t changed. Every product is still made with the same care,
              attention, and respect for tradition that defined our earliest days.
            </p>
          </div>
          <img
            className="about-story-photo"
            src="/images/about/kitchen.webp"
            width="1600"
            height="600"
            loading="lazy"
            alt="Inside a Manoj Sweets store: glass display counters of sweets beneath arched wooden shelves"
          />
        </div>

        <h3 className="sub-title gradient-text center">Promise of Quality</h3>
        <ul className="promise-list">
          {promises.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
