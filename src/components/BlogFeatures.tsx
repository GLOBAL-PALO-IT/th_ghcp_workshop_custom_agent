import { FEATURES } from '../utils/blogData';

export function BlogFeatures() {
  return (
    <section className="blog-features" aria-label="Store features">
      <div className="blog-features__container">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="blog-features__item">
            <span className="blog-features__icon" aria-hidden="true">{feature.icon}</span>
            <div className="blog-features__text">
              <h4 className="blog-features__title">{feature.title}</h4>
              <p className="blog-features__description">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
