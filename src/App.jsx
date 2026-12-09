import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import About from './components/About.jsx';
import WhyUs from './components/WhyUs.jsx';
import Products from './components/Products.jsx';
import Gifting from './components/Gifting.jsx';
import Testimonials from './components/Testimonials.jsx';
import Promo from './components/Promo.jsx';
import Enquiry from './components/Enquiry.jsx';
import Stores from './components/Stores.jsx';
import Brands from './components/Brands.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  // Prefill request for the enquiry form. `nonce` makes repeated
  // clicks on the same CTA re-apply the prefill.
  const [prefill, setPrefill] = useState(null);

  const startEnquiry = useCallback((topic, message = '') => {
    setPrefill({ topic, message, nonce: Date.now() });
    const section = document.getElementById('enquiry');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Move focus to the first field once scrolling has begun.
      setTimeout(() => document.getElementById('enq-name')?.focus({ preventScroll: true }), 400);
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onEnquire={() => startEnquiry('General enquiry')} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Categories />
        <About />
        <WhyUs />
        <Products onEnquire={startEnquiry} />
        <Gifting onEnquire={startEnquiry} />
        <Testimonials />
        <Promo />
        <Enquiry prefill={prefill} />
        <Stores />
        <Brands />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
