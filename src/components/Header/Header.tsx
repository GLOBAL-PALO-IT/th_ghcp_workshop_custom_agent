import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const MENU_TOGGLE_ID = 'main-nav';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header className="site-header" role="banner">
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Furniro home">
          <span className="site-header__logo" aria-hidden="true">Ψ</span>
          <span className="site-header__brand-name">Furniro</span>
        </Link>

        <nav
          id={MENU_TOGGLE_ID}
          className={`site-header__nav${menuOpen ? ' site-header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="site-header__nav-list" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="site-header__nav-link" onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="site-header__menu-toggle"
          aria-controls={MENU_TOGGLE_ID}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={toggleMenu}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
