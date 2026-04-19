import './Features.css';

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

const FEATURE_ITEMS: FeatureItem[] = [
  { icon: '🏆', title: 'High Quality', description: 'Crafted from top materials' },
  { icon: '🛡️', title: 'Warranty Protection', description: 'Over 2 years' },
  { icon: '🚚', title: 'Free Shipping', description: 'Order over $150' },
  { icon: '🎧', title: '24 / 7 Support', description: 'Dedicated support' },
];

export function Features() {
  return (
    <section className="features-section" aria-label="Our features">
      <div className="features-section__inner">
        {FEATURE_ITEMS.map(({ icon, title, description }) => (
          <div key={title} className="features-section__item">
            <span className="features-section__icon" aria-hidden="true">{icon}</span>
            <div className="features-section__text">
              <h3 className="features-section__title">{title}</h3>
              <p className="features-section__desc">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
