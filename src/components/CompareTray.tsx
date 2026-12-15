import { Link, useLocation } from 'react-router-dom';
import {
  MAX_COMPARE_ITEMS,
  useDemoCollections,
} from '../context/DemoCollectionsContext';

export function CompareTray() {
  const { pathname } = useLocation();
  const {
    compareListings,
    removeCompare,
    clearCompare,
    compareLimitMessage,
    dismissCompareLimitMessage,
  } = useDemoCollections();

  if (pathname === '/compare' || compareListings.length === 0) {
    return null;
  }

  return (
    <aside
      className="compare-tray"
      aria-label="Selected listings for comparison"
    >
      <div className="compare-tray__inner">
        {compareLimitMessage && (
          <div className="compare-tray__limit" role="status">
            <span>{compareLimitMessage}</span>
            <button
              type="button"
              className="btn btn-compact btn-secondary"
              onClick={dismissCompareLimitMessage}
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="compare-tray__row">
          <div className="compare-tray__items">
            <span className="compare-tray__label num">
              Compare ({compareListings.length}/{MAX_COMPARE_ITEMS}):
            </span>
            <ul className="compare-tray__list">
              {compareListings.map((item) => (
                <li key={item.id} className="compare-tray__chip">
                  <span className="compare-tray__chip-title">{item.title}</span>
                  <button
                    type="button"
                    className="compare-tray__chip-remove"
                    aria-label={`Remove ${item.title} from comparison`}
                    onClick={() => removeCompare(item.id)}
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="compare-tray__actions">
            <button
              type="button"
              className="btn btn-compact btn-secondary"
              onClick={clearCompare}
            >
              Clear
            </button>
            <Link to="/compare" className="btn btn-compact btn-primary">
              Compare now
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
