import { useEffect, useRef, useState } from 'react';
import { nav, business } from '../data/site.js';
import { MenuIcon, CloseIcon } from './Icons.jsx';

export default function Header({ onEnquire }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside, restore focus on close.
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const panel = panelRef.current;
    panel?.querySelector('a, button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = panel.querySelectorAll('a[href], button:not([disabled])');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const closeMenu = () => setOpen(false);

  // Note: the menu and backdrop are rendered outside <header> on purpose.
  // The header uses backdrop-filter, which would otherwise become the
  // containing block for these position:fixed elements.
  return (
    <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="header-logo">
          <img src="/images/brand/logo.png" width="211" height="81" alt={`${business.name}: ${business.tagline}`} />
        </a>

        <nav className="desktop-nav" aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>

        <button type="button" className="btn btn-primary btn-sm header-cta" onClick={onEnquire}>
          Enquire Now
        </button>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon width="28" height="28" />
        </button>
      </div>
    </header>

      <div className={`menu-backdrop${open ? ' is-open' : ''}`} onClick={closeMenu} aria-hidden="true" />
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <button type="button" className="menu-close" onClick={() => { closeMenu(); toggleRef.current?.focus(); }} aria-label="Close menu">
          <CloseIcon width="20" height="20" />
        </button>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <li key={item.href}><a href={item.href} onClick={closeMenu}>{item.label}</a></li>
            ))}
            <li><a href="#enquiry" onClick={closeMenu}>Enquire / Order</a></li>
            <li><a href="#stores" onClick={closeMenu}>Visit Our Stores</a></li>
          </ul>
        </nav>
        <div className="mobile-menu-contact">
          <a href={business.phoneHref}>{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>
      </div>
    </>
  );
}
