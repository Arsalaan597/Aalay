import type { Listing } from '../data/listings';
import { formatArea, formatPrice, formatPricePerSqFt } from '../utils/format';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="listing-card">
      <div className="listing-card__media">
        <img
          src={listing.photo}
          alt={`${listing.title} in ${listing.locality}`}
          className="listing-card__photo"
          style={{ objectPosition: listing.photoPosition }}
          loading="lazy"
        />
      </div>

      <div className="listing-card__body">
        <div className="listing-card__labels">
          <span className="listing-card__tag">Sample listing</span>
          <span className="listing-card__tag">Representative photo</span>
        </div>

        <div className="listing-card__price-row">
          <p className="listing-card__price num">{formatPrice(listing.price)}</p>
          <p className="listing-card__ppsf num">
            {formatPricePerSqFt(listing.price, listing.carpetArea)}
          </p>
        </div>

        <h2 className="listing-card__title">{listing.title}</h2>
        <p className="listing-card__locality">{listing.locality}</p>

        <dl className="listing-card__specs">
          <div className="listing-card__spec">
            <dt className="sr-only">Configuration</dt>
            <dd className="num">{listing.bhk} BHK</dd>
          </div>
          <div className="listing-card__spec">
            <dt className="sr-only">Carpet area</dt>
            <dd className="num">{formatArea(listing.carpetArea)}</dd>
          </div>
          <div className="listing-card__spec">
            <dt className="sr-only">Possession</dt>
            <dd className="num">{listing.possession}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
