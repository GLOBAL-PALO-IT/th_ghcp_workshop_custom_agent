import { FEATURE_ITEMS } from '../utils/blogData';
import './FeaturesSection.css';

export function FeaturesSection() {
  return (
    <section className="features-section" aria-labelledby="features-heading">
      <h2 id="features-heading" className="sr-only">Our Features</h2>
      <div className="features-container">
        <ul className="features-list" role="list">
          {FEATURE_ITEMS.map((item) => (
            <li key={item.id} className="feature-item">
              <span className="feature-item__icon" aria-hidden="true">{item.icon}</span>
              <div className="feature-item__text">
                <strong className="feature-item__title">{item.title}</strong>
                <span className="feature-item__description">{item.description}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
