import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config';

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand-link" aria-label={`${SITE_CONFIG.brand} home`}>
          <svg
            className="brand-mark"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2" y="16" width="20" height="5" fill="#17211F" />
            <rect x="5" y="4" width="14" height="10" stroke="#17211F" strokeWidth="2" />
            <rect x="9" y="8" width="6" height="6" fill="#F2C230" />
          </svg>
          <span className="brand-text">
            <span className="brand-name">{SITE_CONFIG.brand}</span>
            <span className="brand-city">{SITE_CONFIG.city}</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <Link
            to="/"
            className="site-nav__link"
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            Homes
          </Link>
        </nav>
      </div>
    </header>
  );
}
