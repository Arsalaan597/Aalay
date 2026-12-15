import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import { useDemoCollections } from '../context/DemoCollectionsContext';

export function Header() {
  const { pathname } = useLocation();
  const { savedIds, compareIds } = useDemoCollections();

  const isBuyActive = pathname === '/' || pathname.startsWith('/listings/');

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="site-header__inner">
        <Link
          to="/"
          className="brand-link"
          aria-label={`${SITE_CONFIG.brand} ${SITE_CONFIG.region} home`}
        >
          <svg
            className="brand-mark"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2" y="20" width="24" height="5" fill="#1B2A24" />
            <path d="M5 18V10L14 4L23 10V18" stroke="#1B2A24" strokeWidth="2" />
            <rect x="11" y="12" width="6" height="6" fill="#B44B2B" />
          </svg>
          <span className="brand-text">
            <span className="brand-name">{SITE_CONFIG.brand}</span>
            <span className="brand-region">{SITE_CONFIG.subtitle}</span>
          </span>
        </Link>

        <div className="header-right">
          <nav className="site-nav" aria-label="Primary">
            <Link
              to="/"
              className="site-nav__link site-nav__link--primary"
              aria-current={isBuyActive ? 'page' : undefined}
            >
              Buy
            </Link>
            <Link
              to="/list-property"
              className="site-nav__link site-nav__link--primary"
              aria-current={pathname === '/list-property' ? 'page' : undefined}
            >
              Sell
            </Link>
            <span className="site-nav__divider" aria-hidden="true" />
            <Link
              to="/saved"
              className="site-nav__link site-nav__link--secondary"
              aria-current={pathname === '/saved' ? 'page' : undefined}
            >
              Saved <span className="nav-count num">({savedIds.length})</span>
            </Link>
            <Link
              to="/compare"
              className="site-nav__link site-nav__link--secondary"
              aria-current={pathname === '/compare' ? 'page' : undefined}
            >
              Compare{' '}
              <span className="nav-count num">({compareIds.length})</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
