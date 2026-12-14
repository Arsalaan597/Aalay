import { SITE_CONFIG } from '../config';
import type { Listing } from '../data/listings';
import { ListingCard } from './ListingCard';

interface ResultsRegionProps {
  listings: Listing[];
  totalCount: number;
  query: string;
  onClearSearch: () => void;
}

export function ResultsRegion({
  listings,
  totalCount,
  query,
  onClearSearch,
}: ResultsRegionProps) {
  const hasQuery = query.trim().length > 0;
  const countLabel = hasQuery
    ? `${listings.length} of ${totalCount} apartments`
    : `${listings.length} apartments`;

  return (
    <section className="results-region" aria-labelledby="results-heading">
      <div className="results-header">
        <h1 id="results-heading" className="results-heading">
          Apartments for sale in {SITE_CONFIG.city}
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
          <p className="empty-state__message">
            No apartments match &ldquo;{query.trim()}&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearSearch}
          >
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}
