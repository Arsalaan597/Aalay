import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config';
import {
  PROPERTY_TYPES,
  TALUKA_BELTS,
  TALUKA_NOTES,
  TALUKAS,
  type PropertyType,
  type Taluka,
} from '../data/listings';

type ExploreTab = 'Popular' | 'Homes' | 'Plots & land' | 'Coastal belt' | 'Inland belt';

interface ExploreItem {
  title: string;
  subtitle: string;
  to: string;
}

const TYPE_DESCRIPTIONS: Record<PropertyType, string> = {
  'Independent Home': 'Homes & villas',
  Apartment: 'Apartments',
  'NA Plot': 'Residential plots',
  'Land / Orchard': 'Orchards & land',
};

function talukaLink(taluka: Taluka): ExploreItem {
  return {
    title: taluka,
    subtitle: `${TALUKA_BELTS[taluka]} · ${TALUKA_NOTES[taluka]}`,
    to: `/?taluka=${encodeURIComponent(taluka)}#explore-properties`,
  };
}

function typeLink(type: PropertyType): ExploreItem {
  return {
    title: type,
    subtitle: TYPE_DESCRIPTIONS[type],
    to: `/?type=${encodeURIComponent(type)}#explore-properties`,
  };
}

const EXPLORE_ITEMS: Record<ExploreTab, ExploreItem[]> = {
  Popular: TALUKAS.map(talukaLink),
  Homes: [typeLink('Independent Home'), typeLink('Apartment'), ...TALUKAS.slice(0, 4).map(talukaLink)],
  'Plots & land': [typeLink('NA Plot'), typeLink('Land / Orchard'), ...TALUKAS.slice(4).map(talukaLink)],
  'Coastal belt': TALUKAS.filter((taluka) => TALUKA_BELTS[taluka] === 'Coastal').map(talukaLink),
  'Inland belt': TALUKAS.filter((taluka) => TALUKA_BELTS[taluka] === 'Inland / Ghat').map(talukaLink),
};

const EXPLORE_TABS = Object.keys(EXPLORE_ITEMS) as ExploreTab[];

export function Footer() {
  const [activeTab, setActiveTab] = useState<ExploreTab>('Popular');

  return (
    <footer className="site-footer">
      <div className="site-footer__explore">
        <h2 className="site-footer__explore-title">Discover homes &amp; land in Sindhudurg</h2>
        <div className="site-footer__tabs" role="group" aria-label="Explore property categories">
          {EXPLORE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeTab === tab}
              className={`site-footer__tab${activeTab === tab ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div
          id="footer-explore-panel"
          className="site-footer__explore-grid"
        >
          {EXPLORE_ITEMS[activeTab].map((item) => (
            <Link key={`${item.title}-${item.to}`} to={item.to} className="site-footer__explore-item">
              <span className="site-footer__explore-name">{item.title}</span>
              <span className="site-footer__explore-description">{item.subtitle}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="site-footer__directory">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__title">
            {SITE_CONFIG.brand} <span>— {SITE_CONFIG.subtitle}</span>
          </Link>
          <p className="site-footer__tagline">{SITE_CONFIG.tagline}</p>
          <p className="site-footer__location">
            {SITE_CONFIG.region}, {SITE_CONFIG.state}
          </p>
        </div>

        <nav className="site-footer__column" aria-label="Property categories">
          <h3>Browse properties</h3>
          {PROPERTY_TYPES.map((type) => (
            <Link key={type} to={`/?type=${encodeURIComponent(type)}#explore-properties`}>{type}</Link>
          ))}
          <Link to="/?#explore-properties">All listings</Link>
        </nav>

        <nav className="site-footer__column" aria-label="Buyer tools">
          <h3>Buyer tools</h3>
          <Link to="/saved">Saved properties</Link>
          <Link to="/compare">Compare properties</Link>
          <Link to="/#explore-properties">Search Sindhudurg</Link>
        </nav>

        <nav className="site-footer__column" aria-label="Owners and support">
          <h3>For owners</h3>
          <Link to="/list-property">Sell · List your property</Link>
          <h3 className="site-footer__subheading">Contact &amp; support</h3>
          <p className="site-footer__contact-note">
            No live phone or email is connected yet. Listing enquiries are local previews only.
          </p>
          <Link to="/listings/sd-01?inquiry=preview">Try the inquiry preview</Link>
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__credit">{SITE_CONFIG.credit}</p>
        <p className="site-footer__note">
          Property details, prices, availability, and photos are illustrative. Enquiry and owner forms do not send or store information.
        </p>
      </div>
    </footer>
  );
}
