import { business, socials } from '../data/site.js';
import { socialIcons } from './Icons.jsx';

export default function Stores() {
  return (
    <section id="stores" className="section stores" aria-labelledby="stores-title">
      <div className="container">
        <h2 id="stores-title" className="section-title gradient-text">Visit Our Stores</h2>
        <p className="section-lead">
          Want to enjoy our sweets and snacks in person? Find a Manoj Sweets outlet near you and taste them fresh.
        </p>

        <div className="map-card">
          <img
            src="/images/contact/map.webp"
            width="1600"
            height="550"
            loading="lazy"
            alt="Map of Bathinda showing the area around the Manoj Sweets outlets"
          />
          <div className="outlets">
            <h3>Our Outlets</h3>
            <ul>
              {business.outlets.map((o) => <li key={o}>{o}</li>)}
              <li><strong>Head office:</strong> {business.address}</li>
            </ul>
            <a className="btn btn-primary btn-sm" href={business.mapsHref} target="_blank" rel="noopener noreferrer">
              Open in Google Maps<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="care-grid">
          <div>
            <h3 className="sub-title gradient-text">Customer Care Hours</h3>
            <p className="strong-copy">{business.hours}</p>
            <p>{business.responseTime}</p>
          </div>
          <div>
            <h3 className="sub-title gradient-text">Connect With Us</h3>
            <p>For faster support and quick updates</p>
            <ul className="social-list" aria-label="Social media">
              {socials.map((s) => {
                const Icon = socialIcons[s.id];
                return (
                  <li key={s.id}>
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                        <Icon />
                      </a>
                    ) : (
                      <span className="social-placeholder" title={`${s.label} link not yet provided`}>
                        <Icon />
                        <span className="visually-hidden">{s.label}: link not yet provided</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            {socials.every((s) => !s.href) && (
              <p className="placeholder-note">Placeholder: social media links will be added once confirmed.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
