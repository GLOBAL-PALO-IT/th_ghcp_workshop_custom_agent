import { useState } from 'react';
import './Footer.css';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const HELP_LINKS = [
  { label: 'Payment Options', href: '/help/payment' },
  { label: 'Returns', href: '/help/returns' },
  { label: 'Privacy Policies', href: '/help/privacy' },
];

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-col footer-col--about">
            <span className="footer-logo">Funiro.</span>
            <address className="footer-address">
              400 University Drive Suite 200<br />
              Coral Gables, FL 33134 USA
            </address>
          </div>

          <nav className="footer-col" aria-label="Footer links">
            <h3 className="footer-col__heading">Links</h3>
            <ul className="footer-link-list" role="list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Help links">
            <h3 className="footer-col__heading">Help</h3>
            <ul className="footer-link-list" role="list">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer-link">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col__heading">Newsletter</h3>
            <form
              className="footer-newsletter-form"
              onSubmit={handleSubscribe}
              aria-label="Newsletter subscription"
            >
              <input
                type="email"
                className="footer-newsletter-input"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
                required
              />
              <button type="submit" className="footer-newsletter-btn">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            2023 furino. All rights reverved
          </p>
        </div>
      </div>
    </footer>
  );
}
