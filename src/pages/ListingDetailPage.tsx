import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { ListingGallery } from '../components/ListingGallery';
import { useDemoCollections } from '../context/DemoCollectionsContext';
import { DEMO_LISTINGS, TALUKA_BELTS } from '../data/listings';
import { formatArea, formatPrice } from '../utils/format';

interface InquiryErrors {
  name?: string;
  contact?: string;
}

interface SubmittedPreview {
  name: string;
  contact: string;
  message: string;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const hasOnlyPhoneChars = /^[0-9\s-]+$/.test(trimmed);
  const digitsOnly = trimmed.replace(/\D/g, '');
  const isPhone = hasOnlyPhoneChars && digitsOnly.length === 10;
  return isEmail || isPhone;
}

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { search } = useLocation();
  const backParams = new URLSearchParams(search);
  backParams.delete('inquiry');
  const backUrl = backParams.size ? `/?${backParams.toString()}` : '/';

  const listing = DEMO_LISTINGS.find((item) => item.id === id);
  const { isSaved, toggleSaved, isCompared, toggleCompare } =
    useDemoCollections();
  const saved = listing ? isSaved(listing.id) : false;
  const compared = listing ? isCompared(listing.id) : false;

  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedPreview, setSubmittedPreview] =
    useState<SubmittedPreview | null>(null);

  const requestBtnRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const handleOpenInquiry = () => {
    setIsInquiryOpen(true);
    setSubmittedPreview(null);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  useEffect(() => {
    if (new URLSearchParams(search).get('inquiry') === 'preview' && listing) {
      handleOpenInquiry();
    }
  }, [search, listing]);

  const handleCloseInquiry = () => {
    setIsInquiryOpen(false);
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
    setSubmittedPreview(null);
    requestAnimationFrame(() => {
      requestBtnRef.current?.focus();
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: InquiryErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!contact.trim()) {
      nextErrors.contact = 'Please enter an email address or phone number.';
    } else if (!isValidContact(contact)) {
      nextErrors.contact =
        'Enter a valid email address or a 10-digit phone number.';
    }

    if (nextErrors.name || nextErrors.contact) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.contact) {
        contactInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setSubmittedPreview({
      name: name.trim(),
      contact: contact.trim(),
      message: message.trim(),
    });
    requestAnimationFrame(() => {
      confirmationRef.current?.focus();
    });
  };

  const handleResetDemoForm = () => {
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
    setSubmittedPreview(null);
    requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="detail-workspace">
        <div className="detail-top-bar">
          <Link to={backUrl} className="back-link">
            <span aria-hidden="true">&larr;</span> Back to Sindhudurg listings
          </Link>
        </div>

        <div className="demo-notice" role="note">
          <strong>Illustrative listing:</strong> Property details, price,
          availability, status notes, and photos are illustrative placeholders
          for Sindhudurg — not a live property for sale or rent, and no
          verification or legal status is implied.
        </div>

        {!listing ? (
          <section className="empty-state" aria-labelledby="not-found-heading">
            <h1 id="not-found-heading" className="empty-state__title">
              Listing not found
            </h1>
            <p className="empty-state__message">
              This property is not available in the current Aalay listings.
            </p>
            <Link to={backUrl} className="btn btn-primary">
              Return to Sindhudurg listings
            </Link>
          </section>
        ) : (
          <article className="detail-layout">
            <ListingGallery
              title={listing.title}
              taluka={listing.taluka}
              gallery={listing.gallery}
            />

            <div className="detail-info-card">
              <div className="listing-card__labels">
                <span className="listing-card__tag listing-card__tag--demo">
                  Demo listing
                </span>
              </div>

              <h1 className="detail-title">{listing.title}</h1>

              <p className="detail-price num">
                {formatPrice(listing.priceInr)}{' '}
              </p>

              <dl className="detail-specs-grid">
                <div className="detail-spec-item">
                  <dt>Property type</dt>
                  <dd>{listing.propertyType}</dd>
                </div>
                <div className="detail-spec-item">
                  <dt>Taluka</dt>
                  <dd>
                    {listing.taluka} ({TALUKA_BELTS[listing.taluka]} belt)
                  </dd>
                </div>
                <div className="detail-spec-item">
                  <dt>Area</dt>
                  <dd className="num">
                    {formatArea(
                      listing.areaValue,
                      listing.areaUnit,
                      listing.areaBasis,
                    )}
                  </dd>
                </div>
                {listing.configuration && (
                  <div className="detail-spec-item">
                    <dt>Configuration</dt>
                    <dd className="num">{listing.configuration}</dd>
                  </div>
                )}
                <div className="detail-spec-item">
                  <dt>Status</dt>
                  <dd>{listing.statusNote}</dd>
                </div>
              </dl>

              <div className="detail-actions">
                <button
                  ref={requestBtnRef}
                  type="button"
                  className="btn btn-primary"
                  aria-expanded={isInquiryOpen}
                  aria-controls="inquiry-panel"
                  onClick={
                    isInquiryOpen ? handleCloseInquiry : handleOpenInquiry
                  }
                >
                  {isInquiryOpen
                    ? 'Close inquiry form'
                    : 'Request information'}
                </button>
                <button
                  type="button"
                  className={`btn btn-secondary btn-card-action${saved ? ' is-selected' : ''}`}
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
                  className={`btn btn-secondary btn-card-action${compared ? ' is-selected-sea' : ''}`}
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

              {isInquiryOpen && (
                <section
                  id="inquiry-panel"
                  className="inquiry-panel"
                  aria-labelledby="inquiry-heading"
                >
                  <div className="inquiry-panel__header">
                    <h2 id="inquiry-heading" className="inquiry-panel__title">
                      Request information
                    </h2>
                    <p className="inquiry-panel__disclaimer">
                      This is a local preview only. Submissions are{' '}
                      <strong>not sent, stored, or logged</strong>, and any
                      preview clears when you close the form or leave this page.
                    </p>
                  </div>

                  {submittedPreview ? (
                    <div
                      ref={confirmationRef}
                      tabIndex={-1}
                      className="inquiry-confirmation"
                      role="status"
                    >
                      <h3 className="inquiry-confirmation__title">
                        Request preview only
                      </h3>
                      <p className="inquiry-confirmation__body">
                        Your preview for <strong>{listing.title}</strong> was
                        validated locally. Nothing was sent, stored, or logged,
                        and this preview clears when you close the form or
                        leave this page.
                      </p>
                      <dl className="inquiry-confirmation__summary">
                        <div>
                          <dt>Name</dt>
                          <dd>{submittedPreview.name}</dd>
                        </div>
                        <div>
                          <dt>Contact</dt>
                          <dd>{submittedPreview.contact}</dd>
                        </div>
                        {submittedPreview.message && (
                          <div>
                            <dt>Message</dt>
                            <dd>{submittedPreview.message}</dd>
                          </div>
                        )}
                      </dl>
                      <div className="inquiry-form__actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleResetDemoForm}
                        >
                          Edit or try again
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={handleCloseInquiry}
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      className="inquiry-form"
                      onSubmit={handleSubmit}
                      noValidate
                    >
                      <div className="form-field">
                        <label htmlFor="inquiry-name" className="form-label">
                          Your name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={nameInputRef}
                          id="inquiry-name"
                          type="text"
                          className={`form-input${errors.name ? ' is-invalid' : ''}`}
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          aria-required="true"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? 'inquiry-name-error' : undefined
                          }
                          autoComplete="name"
                        />
                        {errors.name && (
                          <p
                            id="inquiry-name-error"
                            className="form-error"
                            role="alert"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="form-field">
                        <label
                          htmlFor="inquiry-contact"
                          className="form-label"
                        >
                          Email or phone number <span aria-hidden="true">*</span>
                        </label>
                        <input
                          ref={contactInputRef}
                          id="inquiry-contact"
                          type="text"
                          className={`form-input${errors.contact ? ' is-invalid' : ''}`}
                          value={contact}
                          onChange={(event) => {
                            setContact(event.target.value);
                            if (errors.contact) {
                              setErrors((prev) => ({
                                ...prev,
                                contact: undefined,
                              }));
                            }
                          }}
                          aria-required="true"
                          aria-invalid={Boolean(errors.contact)}
                          aria-describedby={
                            errors.contact
                              ? 'inquiry-contact-error'
                              : undefined
                          }
                          placeholder="e.g. name@example.com or 98XXXXXXXX"
                        />
                        {errors.contact && (
                          <p
                            id="inquiry-contact-error"
                            className="form-error"
                            role="alert"
                          >
                            {errors.contact}
                          </p>
                        )}
                      </div>

                      <div className="form-field">
                        <label
                          htmlFor="inquiry-message"
                          className="form-label"
                        >
                          Message (optional)
                        </label>
                        <textarea
                          id="inquiry-message"
                          className="form-textarea"
                          rows={3}
                          value={message}
                          onChange={(event) => setMessage(event.target.value)}
                          placeholder={`Questions about ${listing.title} (${listing.taluka} taluka)`}
                        />
                      </div>

                      <div className="inquiry-form__actions">
                        <button type="submit" className="btn btn-primary">
                          Preview inquiry
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleCloseInquiry}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </section>
              )}
            </div>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
