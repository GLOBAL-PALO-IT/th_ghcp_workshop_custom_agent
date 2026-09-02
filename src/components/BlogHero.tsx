export function BlogHero() {
  return (
    <section className="blog-hero" aria-label="Blog hero section">
      <div className="blog-hero__overlay" />
      <div className="blog-hero__content">
        <span className="blog-hero__logo" aria-hidden="true">🌿</span>
        <h1 className="blog-hero__heading">Blog</h1>
        <nav className="blog-hero__breadcrumb" aria-label="Breadcrumb">
          <a href="/" className="blog-hero__breadcrumb-link">Home</a>
          <span className="blog-hero__breadcrumb-separator" aria-hidden="true">/</span>
          <span className="blog-hero__breadcrumb-current" aria-current="page">Blog</span>
        </nav>
      </div>
    </section>
  );
}
