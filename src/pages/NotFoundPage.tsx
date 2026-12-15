import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export function NotFoundPage() {
  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="collection-workspace">
        <section className="empty-state" aria-labelledby="not-found-page-heading">
          <h1 id="not-found-page-heading" className="empty-state__title">
            Page not found
          </h1>
          <p className="empty-state__message">
            The route you opened does not exist on Aalay Sindhudurg. You can
            return to property browsing or open the property submission
            preview.
          </p>
          <div className="inquiry-form__actions">
            <Link to="/" className="btn btn-primary">
              Browse Sindhudurg listings
            </Link>
            <Link to="/list-property" className="btn btn-secondary">
              List your property
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
