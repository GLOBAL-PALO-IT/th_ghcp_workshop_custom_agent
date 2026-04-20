import { useState } from 'react';
import { NAV_LINKS } from '../utils/blogData';
import './Header.css';

const MENU_ID = 'main-navigation';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="site-header" role="banner">
      <div className="header-container">
        <a href="/" className="header-logo" aria-label="Furniro home">
          <span className="header-logo-icon" aria-hidden="true">🪑</span>
          <span className="header-brand-name">Furniro</span>
        </a>

        <nav
          id={MENU_ID}
          className={`header-nav${isMenuOpen ? ' header-nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="header-nav-list" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="header-nav-item">
                <a href={link.href} className="header-nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="header-menu-toggle"
          aria-controls={MENU_ID}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          onClick={toggleMenu}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
