import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { ListingCard } from '../components/ListingCard';
import { useDemoCollections } from '../context/DemoCollectionsContext';

export function SavedPage() {
  const { savedListings, clearSaved } = useDemoCollections();

  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="collection-workspace">
        <div className="demo-notice" role="note">
          <strong>Local shortlist:</strong> Saved listings are stored only in
          this browser. Property details, prices, availability, and photos are
          illustrative.
        </div>

        <div className="results-header">
          <div>
            <h1 className="results-heading">Saved properties</h1>
            <p className="collection-subtitle">
              Your shortlist is saved in this browser.
            </p>
          </div>

          <div className="collection-header-actions">
            <p className="results-count num" aria-live="polite">
              {savedListings.length}{' '}
              {savedListings.length === 1 ? 'saved listing' : 'saved listings'}
            </p>
            {savedListings.length > 0 && (
              <button
                type="button"
                className="btn btn-compact btn-reset"
                onClick={clearSaved}
              >
                Clear all saved
              </button>
            )}
          </div>
        </div>

        {savedListings.length > 0 ? (
          <div className="listing-grid">
            {savedListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <section className="empty-state" aria-labelledby="saved-empty-heading">
            <h2 id="saved-empty-heading" className="empty-state__title">
              No saved properties yet
            </h2>
            <p className="empty-state__message">
              Use the Save button on any listing card or detail page to keep
              Sindhudurg properties here for quick review.
            </p>
            <Link to="/" className="btn btn-primary">
              Browse Sindhudurg listings
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
