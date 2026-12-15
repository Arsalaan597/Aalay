import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import {
  MAX_COMPARE_ITEMS,
  useDemoCollections,
} from '../context/DemoCollectionsContext';
import { TALUKA_BELTS } from '../data/listings';
import { formatArea, formatPrice } from '../utils/format';

export function ComparePage() {
  const { compareListings, removeCompare, clearCompare } =
    useDemoCollections();

  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="collection-workspace">
        <div className="demo-notice" role="note">
          <strong>Illustrative values:</strong> Compared prices and property
          details are illustrative. Area units and bases (carpet, built-up, plot, guntha,
          acre) are shown as stated without cross-unit price-per-area
          calculations.
        </div>

        <div className="results-header">
          <div>
            <h1 className="results-heading">Compare properties</h1>
            <p className="collection-subtitle">
              Side-by-side view for up to {MAX_COMPARE_ITEMS} Sindhudurg
              listings.
            </p>
          </div>

          <div className="collection-header-actions">
            <p className="results-count num" aria-live="polite">
              {compareListings.length} of {MAX_COMPARE_ITEMS} selected
            </p>
            {compareListings.length > 0 && (
              <button
                type="button"
                className="btn btn-compact btn-reset"
                onClick={clearCompare}
              >
                Clear comparison
              </button>
            )}
          </div>
        </div>

        {compareListings.length === 0 ? (
          <section
            className="empty-state"
            aria-labelledby="compare-empty-heading"
          >
            <h2 id="compare-empty-heading" className="empty-state__title">
              No properties selected to compare
            </h2>
            <p className="empty-state__message">
              Select Compare on up to {MAX_COMPARE_ITEMS} listings while browsing
              to review their taluka, type, price, area basis, and status side by
              side.
            </p>
            <Link to="/" className="btn btn-primary">
              Browse Sindhudurg listings
            </Link>
          </section>
        ) : (
          <>
            {compareListings.length === 1 && (
              <p className="compare-hint" role="note">
                1 listing selected.{' '}
                <Link to="/" className="inline-link">
                  Browse listings
                </Link>{' '}
                to add up to {MAX_COMPARE_ITEMS - 1} more for side-by-side
                comparison.
              </p>
            )}

            <div className="compare-table-wrap">
              <table className="compare-table">
                <caption className="sr-only">
                  Side-by-side comparison of selected Sindhudurg properties
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="compare-table__row-header">
                      Detail
                    </th>
                    {compareListings.map((listing) => (
                      <th key={listing.id} scope="col" className="compare-col">
                        <div className="compare-col__head">
                          <img
                            src={listing.photo}
                            alt="Illustrative placeholder exterior photo — not a photograph of this named listing or taluka"
                            className="compare-col__photo"
                            style={{ objectPosition: listing.photoPosition }}
                          />
                          <div className="compare-col__labels">
                            <span className="listing-card__tag listing-card__tag--demo">
                              Demo listing
                            </span>
                            <span className="listing-card__tag">
                              Representative photo
                            </span>
                          </div>
                          <Link
                            to={`/listings/${listing.id}`}
                            className="compare-col__title"
                          >
                            {listing.title}
                          </Link>
                          <button
                            type="button"
                            className="btn btn-compact btn-secondary"
                            aria-label={`Remove ${listing.title} from comparison`}
                            onClick={() => removeCompare(listing.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Property type</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id}>{listing.propertyType}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Taluka</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id}>
                        {listing.taluka} ({TALUKA_BELTS[listing.taluka]} belt)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Price</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id} className="num compare-price">
                        {formatPrice(listing.priceInr)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Area (stated basis &amp; unit)</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id} className="num">
                        {formatArea(
                          listing.areaValue,
                          listing.areaUnit,
                          listing.areaBasis,
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Configuration</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id} className="num">
                        {listing.configuration ?? '—'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Status</th>
                    {compareListings.map((listing) => (
                      <td key={listing.id}>{listing.statusNote}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
