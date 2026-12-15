import { SITE_CONFIG } from '../config';
import type { DemoListing } from '../data/listings';
import { ListingCard } from './ListingCard';

interface ResultsRegionProps {
  listings: DemoListing[];
  totalCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  isMobileHidden: boolean;
}

export function ResultsRegion({
  listings,
  totalCount,
  hasActiveFilters,
  onResetFilters,
  isMobileHidden,
}: ResultsRegionProps) {
  const countLabel = hasActiveFilters
    ? `${listings.length} of ${totalCount} properties`
    : `${listings.length} properties`;

  return (
    <section
      id="main-content"
      className={`results-region${isMobileHidden ? ' is-mobile-hidden' : ''}`}
      aria-labelledby="results-heading"
    >
      <div className="demo-notice" role="note">
        <strong>Illustrative listings:</strong> Property details, prices,
        availability, and photos are sample placeholders for Sindhudurg — not
        live properties for sale or rent.
      </div>

      <div className="results-header">
        <h1 id="results-heading" className="results-heading">
          Properties in {SITE_CONFIG.region}
        </h1>
        <p className="results-count num" aria-live="polite">
          {countLabel}
        </p>
      </div>

      {listings.length > 0 ? (
        <div className="listing-grid">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2 className="empty-state__title">No matching properties</h2>
          <p className="empty-state__message">
            Try clearing your keyword, switching taluka, or widening the budget
            range to see all {totalCount} listings across
            Sindhudurg.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onResetFilters}
          >
            Reset all filters
          </button>
        </div>
      )}
    </section>
  );
}
