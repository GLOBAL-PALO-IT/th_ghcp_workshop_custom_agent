import { useState } from 'react';

export function BlogHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header role="banner" className="blog-header">
      <div className="blog-header__container">
        <a href="/" className="blog-header__brand" aria-label="PALO Home">
          <span className="blog-header__logo" aria-hidden="true">🌿</span>
          <span className="blog-header__name">PALO</span>
        </a>

        <nav
          id="main-menu"
          className={`blog-header__nav${menuOpen ? ' blog-header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="blog-header__nav-list">
            <li><a href="/" className="blog-header__nav-link">Home</a></li>
            <li><a href="/shop" className="blog-header__nav-link">Shop</a></li>
            <li><a href="/about" className="blog-header__nav-link">About</a></li>
            <li><a href="/contact" className="blog-header__nav-link">Contact</a></li>
          </ul>
        </nav>

        <button
          className="blog-header__menu-toggle"
          aria-controls="main-menu"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={handleMenuToggle}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
