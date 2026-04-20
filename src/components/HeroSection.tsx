import './HeroSection.css';

export function HeroSection() {
  return (
    <section className="hero-section" aria-label="Blog hero banner">
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-logo" aria-hidden="true">🪑</div>
          <h1 className="hero-heading">Blog</h1>
          <nav aria-label="Breadcrumb" className="hero-breadcrumb">
            <ol className="breadcrumb-list" role="list">
              <li className="breadcrumb-item">
                <a href="/" className="breadcrumb-link">Home</a>
              </li>
              <li className="breadcrumb-separator" aria-hidden="true">/</li>
              <li className="breadcrumb-item breadcrumb-item--active" aria-current="page">
                Blog
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
