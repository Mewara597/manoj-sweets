import { useState } from 'react';
import { business, socials } from '../data/site.js';
import { isValidEmail } from '../lib/validate.js';
import { socialIcons } from './Icons.jsx';

// Links with a real destination on this one-page site are anchors.
// Pages that don't exist yet are shown as plain text (not links).
const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Products', href: '#products' },
      { label: 'Gifting', href: '#gifting' },
      { label: 'Store Locator', href: '#stores' },
      { label: 'Customer Service', href: '#enquiry' },
    ],
  },
  {
    title: 'Let Us Help You',
    links: [
      { label: 'Call Us', href: business.phoneHref },
      { label: 'Email Us', href: `mailto:${business.email}` },
      { label: 'WhatsApp', href: business.whatsappHref, external: true },
      { label: 'Bulk & Custom Orders', href: '#gifting' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Shipping Policy' },
      { label: 'Returns & Refunds' },
      { label: 'Privacy Policy' },
      { label: 'Terms of Use' },
    ],
  },
];

const helpCards = [
  { icon: 'help-faq', title: 'Have Questions?', text: 'Send us your question and we’ll get back to you quickly.', href: '#enquiry', cta: 'Ask a question' },
  { icon: 'help-assist', title: 'Need Assistance?', text: 'Reach out to us for help with orders, deliveries, or any general queries.', href: business.phoneHref, cta: `Call ${business.phoneDisplay}` },
  { icon: 'help-stores', title: 'Our Stores', text: 'Locate the Manoj Sweets outlet closest to you.', href: '#stores', cta: 'Find a store' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [newsletter, setNewsletter] = useState({ state: 'idle', msg: '' });

  const subscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email.trim())) {
      setNewsletter({ state: 'error', msg: 'Enter a valid email address, e.g. name@example.com.' });
      return;
    }
    setNewsletter({ state: 'demo', msg: 'Demo only: newsletter sign-up isn’t connected yet, so you haven’t been subscribed.' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <ul className="help-cards">
          {helpCards.map((c) => (
            <li key={c.icon}>
              <span className="help-icon"><img src={`/images/icons/${c.icon}.png`} width="80" height="80" alt="" aria-hidden="true" loading="lazy" /></span>
              <h2>{c.title}</h2>
              <p>{c.text}</p>
              <a href={c.href}>{c.cta} <span aria-hidden="true">›</span></a>
            </li>
          ))}
        </ul>

        <div className="footer-cols">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="footer-title gradient-text">{col.title}</h2>
              <ul>
                {col.links.map((l) =>
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a>
                    ) : (
                      <span className="link-placeholder">{l.label} <small>(page to come)</small></span>
                    )}
                  </li>
                )}
              </ul>
            </nav>
          ))}

          <div className="newsletter">
            <h2 className="footer-title gradient-text">A Little Sweetness in Your Inbox</h2>
            <p>From handcrafted flavours to festive gifting ideas, stay inspired with Manoj Sweets.</p>
            <form onSubmit={subscribe} noValidate className="newsletter-form">
              <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setNewsletter({ state: 'idle', msg: '' }); }}
                aria-invalid={newsletter.state === 'error'}
                aria-describedby="newsletter-msg"
              />
              <button type="submit" className="btn btn-primary">Stay Updated</button>
            </form>
            <p id="newsletter-msg" className={`newsletter-msg ${newsletter.state}`} aria-live="polite">{newsletter.msg}</p>
          </div>
        </div>
      </div>

      <div className="footer-band">
        <img className="footer-pattern" src="/images/brand/pattern-footer.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="container footer-band-inner">
          <img src="/images/brand/logo-footer.png" width="180" height="210" alt={`${business.name}: ${business.tagline}`} loading="lazy" />
          <p className="footer-contact">
            <a href={business.phoneHref}>{business.phoneDisplay}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <br />
            {business.address}
          </p>
          <div className="footer-social">
            <p>Connect With Us</p>
            <ul aria-label="Social media">
              {socials.map((s) => {
                const Icon = socialIcons[s.id];
                return (
                  <li key={s.id}>
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}><Icon /></a>
                    ) : (
                      <span className="social-placeholder" title={`${s.label} link not yet provided`}>
                        <Icon /><span className="visually-hidden">{s.label}: link not yet provided</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="copyright">© {new Date().getFullYear()} Manoj Sweets. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
