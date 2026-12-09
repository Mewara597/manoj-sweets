import { hampers } from '../data/catalog.js';

const customOptions = [
  { icon: 'logo-printing', text: 'Logo or message printing' },
  { icon: 'theme-boxes', text: 'Theme-based boxes' },
  { icon: 'volume-pricing', text: 'Volume pricing & bulk support' },
];

const steps = [
  { icon: 'step-select', title: 'Select Your Gifts', text: 'Choose from pre-designed boxes or request customisation.' },
  { icon: 'step-personal', title: 'Add Personal Touch', text: 'Include branding, messages, or notes for recipients.' },
  { icon: 'step-bulk', title: 'Place Bulk Order', text: 'Quick and easy bulk ordering with dedicated assistance.' },
  { icon: 'step-delivery', title: 'Delivered With Care', text: 'On-time shipping with secure packaging to ensure freshness.' },
];

export default function Gifting({ onEnquire }) {
  return (
    <section id="gifting" className="section gifting" aria-labelledby="gifting-title">
      <div className="container">
        <h2 id="gifting-title" className="section-title gradient-text">Make Every Occasion Sweeter</h2>
        <p className="section-lead">
          This festive season and beyond, celebrate life’s special moments with thoughtfully curated gifts from Manoj
          Sweets. From traditional sweets to premium dry fruits and handcrafted assortments, each box is designed to
          impress and delight.
        </p>

        <ul className="hamper-grid">
          {hampers.map((h) => (
            <li key={h.id} className="hamper-card">
              <img src={h.image} alt={h.alt} width="400" height="400" loading="lazy" />
              <div className="hamper-body">
                <h3>{h.name}</h3>
                <p>{h.description}</p>
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => onEnquire(h.topic, `I'm interested in ${h.name}. Occasion, quantity and delivery date: `)}
                  aria-label={`Enquire about ${h.name}`}
                >
                  Enquire <span aria-hidden="true">›</span>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="custom-orders">
          <h3 className="sub-title gradient-text">Custom Orders</h3>
          <p>Want something unique? Collaborate with us to create customised gift boxes tailored to your event.</p>
          <h4 className="small-title gradient-text">Custom options include</h4>
          <ul className="custom-options">
            {customOptions.map((o) => (
              <li key={o.icon}>
                <img src={`/images/icons/${o.icon}.png`} width="100" height="100" alt="" aria-hidden="true" loading="lazy" />
                <span>{o.text}</span>
              </li>
            ))}
          </ul>

          <h4 className="small-title gradient-text">Gifting Made Easy</h4>
          <ol className="gift-steps">
            {steps.map((s) => (
              <li key={s.icon}>
                <span className="step-icon">
                  <img src={`/images/icons/${s.icon}.png`} width="80" height="80" alt="" aria-hidden="true" loading="lazy" />
                </span>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>

          <div className="center">
            <button
              type="button"
              className="btn btn-primary btn-wide"
              onClick={() => onEnquire('Bulk / custom order', 'I would like a custom / bulk gifting order. Occasion, quantity, budget per box and delivery date: ')}
            >
              Contact for Custom Orders
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
