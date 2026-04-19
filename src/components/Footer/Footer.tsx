import { Link } from 'react-router-dom';
import './Footer.css';

const ABOUT_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const HELP_LINKS = [
  { label: 'Payment Options', href: '/payment' },
  { label: 'Returns', href: '/returns' },
  { label: 'Privacy Policies', href: '/privacy' },
];

export function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__inner">
        <div className="site-footer__col site-footer__col--about">
          <span className="site-footer__logo">Funiro.</span>
          <address className="site-footer__address">
            400 University Drive Suite 200 Coral Gables,
            <br />FL 33134 USA
          </address>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Links</h3>
          <ul className="site-footer__link-list" role="list">
            {ABOUT_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="site-footer__link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Help</h3>
          <ul className="site-footer__link-list" role="list">
            {HELP_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link to={href} className="site-footer__link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col site-footer__col--newsletter">
          <h3 className="site-footer__heading">Newsletter</h3>
          <form
            className="site-footer__newsletter-form"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter subscription"
          >
            <label htmlFor="footer-email" className="site-footer__newsletter-label">
              Enter your email address
            </label>
            <div className="site-footer__newsletter-row">
              <input
                id="footer-email"
                type="email"
                className="site-footer__newsletter-input"
                placeholder="Enter Your Email Address"
                aria-label="Email address for newsletter"
                autoComplete="email"
              />
              <button type="submit" className="site-footer__newsletter-btn">
                SUBSCRIBE
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          2023 furino. All rights reverved
        </p>
      </div>
    </footer>
  );
}
