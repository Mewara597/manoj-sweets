import { categories } from '../data/catalog.js';

export default function Categories() {
  return (
    <section id="categories" className="section categories" aria-labelledby="categories-title">
      <div className="container">
        <h2 id="categories-title" className="section-title gradient-text">From Our Kitchen to You</h2>
      </div>
      <ul className="category-track" aria-label="Product categories">
        {categories.map((c) => (
          <li key={c.id} className="category-card">
            <img src={c.image} alt={c.alt} width="400" height="400" loading="lazy" />
            <h3>{c.name}</h3>
            <p>{c.description}</p>
          </li>
        ))}
      </ul>
      <div className="container center">
        <a href="#products" className="btn btn-primary btn-wide">
          Explore Our Range <span aria-hidden="true">›</span>
        </a>
      </div>
    </section>
  );
}
