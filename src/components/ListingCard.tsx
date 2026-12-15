import { Link, useLocation } from 'react-router-dom';
import { useDemoCollections } from '../context/DemoCollectionsContext';
import type { DemoListing } from '../data/listings';
import { formatArea, formatPrice } from '../utils/format';

interface ListingCardProps {
  listing: DemoListing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const { search } = useLocation();
  const { isSaved, toggleSaved, isCompared, toggleCompare } =
    useDemoCollections();

  const saved = isSaved(listing.id);
  const compared = isCompared(listing.id);

  return (
    <article className="listing-card">
      <Link
        to={`/listings/${listing.id}${search}`}
        className="listing-card__link"
        aria-label={`${listing.title} in ${listing.taluka} taluka, ${formatPrice(listing.priceInr)} — view details`}
      >
        <div className="listing-card__media">
          <img
            src={listing.photo}
            alt="Illustrative placeholder exterior photo — not a photograph of this named listing or taluka"
            className="listing-card__photo"
            style={{ objectPosition: listing.photoPosition }}
            loading="lazy"
          />
        </div>

        <div className="listing-card__body">
          <div className="listing-card__labels">
            <span className="listing-card__tag listing-card__tag--demo">
              Demo listing
            </span>
          </div>

          <div className="listing-card__price-row">
            <p className="listing-card__price num">
              {formatPrice(listing.priceInr)}
            </p>
            <span className="listing-card__type">{listing.propertyType}</span>
          </div>

          <h2 className="listing-card__title">{listing.title}</h2>
          <p className="listing-card__taluka">{listing.taluka} taluka</p>

          <dl className="listing-card__specs">
            {listing.configuration && (
              <div className="listing-card__spec">
                <dt className="sr-only">Configuration</dt>
                <dd className="num">{listing.configuration}</dd>
              </div>
            )}
            <div className="listing-card__spec">
              <dt className="sr-only">Area</dt>
              <dd className="num">
                {formatArea(
                  listing.areaValue,
                  listing.areaUnit,
                  listing.areaBasis,
                )}
              </dd>
            </div>
            <div className="listing-card__spec">
              <dt className="sr-only">Status</dt>
              <dd>{listing.statusNote}</dd>
            </div>
          </dl>

          <span className="listing-card__cta" aria-hidden="true">
            View details &rarr;
          </span>
        </div>
      </Link>

      <div className="listing-card__actions">
        <button
          type="button"
          className={`btn btn-compact btn-card-action${saved ? ' is-selected' : ''}`}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${listing.title} from saved`
              : `Save ${listing.title}`
          }
          onClick={() => toggleSaved(listing.id)}
        >
          {saved ? 'Saved' : 'Save'}
        </button>

        <button
          type="button"
          className={`btn btn-compact btn-card-action${compared ? ' is-selected-sea' : ''}`}
          aria-pressed={compared}
          aria-label={
            compared
              ? `Remove ${listing.title} from comparison`
              : `Add ${listing.title} to comparison`
          }
          onClick={() => toggleCompare(listing.id)}
        >
          {compared ? 'In compare' : 'Compare'}
        </button>
      </div>
    </article>
  );
}
