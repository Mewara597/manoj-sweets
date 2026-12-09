import { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/catalog.js';
import { StarIcon } from './Icons.jsx';

export default function Testimonials() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // Track which card is in view (used by the dots on small screens).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.children];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(cards.indexOf(e.target));
        });
      },
      { root: track, threshold: 0.6 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const goTo = (i) => {
    const card = trackRef.current?.children[i];
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="section-title gradient-text">Crafted With Love, Loved By All</h2>
      </div>
      <ul className="testimonial-track" ref={trackRef}>
        {testimonials.map((t, i) => (
          <li key={t.name} className={`testimonial-card${i % 2 ? ' offset' : ''}`}>
            <figure>
              <img src="/images/brand/mark-alt.png" width="100" height="95" alt="" aria-hidden="true" loading="lazy" />
              <div className="stars" role="img" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((s) => <StarIcon key={s} width="22" height="22" />)}
              </div>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption>{t.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="dots" aria-label="Choose testimonial">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            type="button"
            className={`dot${active === i ? ' is-active' : ''}`}
            aria-label={`Show testimonial ${i + 1} of ${testimonials.length}`}
            aria-current={active === i}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
