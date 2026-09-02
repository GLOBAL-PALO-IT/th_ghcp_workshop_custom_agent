import { useState } from 'react';

const HELP_LINKS = ['Payment Options', 'Returns', 'Privacy Policies'];
const NAV_LINKS = ['Home', 'Shop', 'About', 'Contact'];

export function BlogFooter() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="blog-footer" role="contentinfo">
      <div className="blog-footer__container">
        <div className="blog-footer__col blog-footer__col--about">
          <div className="blog-footer__brand">
            <span className="blog-footer__logo" aria-hidden="true">🌿</span>
            <span className="blog-footer__brand-name">PALO</span>
          </div>
          <address className="blog-footer__address">
            400 University Drive Suite 200<br />
            Coral Gables,<br />
            FL 33134 USA
          </address>
        </div>

        <div className="blog-footer__col">
          <h4 className="blog-footer__col-title">Links</h4>
          <ul className="blog-footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href={`/${link.toLowerCase()}`} className="blog-footer__link">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="blog-footer__col">
          <h4 className="blog-footer__col-title">Help</h4>
          <ul className="blog-footer__links">
            {HELP_LINKS.map((link) => (
              <li key={link}>
                <a href={`/${link.toLowerCase().replace(/\s+/g, '-')}`} className="blog-footer__link">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="blog-footer__col blog-footer__col--newsletter">
          <h4 className="blog-footer__col-title">Newsletter</h4>
          <form className="blog-footer__newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="blog-footer__email-input"
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="blog-footer__subscribe-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      <div className="blog-footer__bottom">
        <p className="blog-footer__copyright">2023 furino. All rights reverved</p>
      </div>
    </footer>
  );
}
