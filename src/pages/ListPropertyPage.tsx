import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import {
  PROPERTY_TYPES,
  TALUKAS,
  type PropertyType,
  type Taluka,
} from '../data/listings';
import { formatPrice } from '../utils/format';

const AREA_UNIT_OPTIONS = [
  'sq ft (carpet)',
  'sq ft (built-up)',
  'sq ft (plot)',
  'guntha',
  'acre',
] as const;

type AreaUnitOption = (typeof AREA_UNIT_OPTIONS)[number];

interface FormErrors {
  ownerName?: string;
  contact?: string;
  taluka?: string;
  propertyType?: string;
  areaValue?: string;
  expectedPrice?: string;
}

interface SubmittedPropertyPreview {
  ownerName: string;
  contact: string;
  taluka: Taluka;
  propertyType: PropertyType;
  areaValue: number;
  areaUnit: AreaUnitOption;
  expectedPriceInr: number | null;
  notes: string;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const hasOnlyPhoneChars = /^[0-9\s-]+$/.test(trimmed);
  const digitsOnly = trimmed.replace(/\D/g, '');
  const isPhone = hasOnlyPhoneChars && digitsOnly.length === 10;
  return isEmail || isPhone;
}

export function ListPropertyPage() {
  const [ownerName, setOwnerName] = useState('');
  const [contact, setContact] = useState('');
  const [taluka, setTaluka] = useState<Taluka | ''>('');
  const [propertyType, setPropertyType] = useState<PropertyType | ''>('');
  const [areaValue, setAreaValue] = useState('');
  const [areaUnit, setAreaUnit] = useState<AreaUnitOption>('sq ft (carpet)');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreview, setSubmittedPreview] =
    useState<SubmittedPropertyPreview | null>(null);

  const ownerNameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const talukaRef = useRef<HTMLSelectElement>(null);
  const propertyTypeRef = useRef<HTMLSelectElement>(null);
  const areaValueRef = useRef<HTMLInputElement>(null);
  const expectedPriceRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (!ownerName.trim()) {
      nextErrors.ownerName = 'Please enter an owner or agent name.';
    }

    if (!contact.trim()) {
      nextErrors.contact = 'Please enter a contact email or 10-digit phone number.';
    } else if (!isValidContact(contact)) {
      nextErrors.contact =
        'Enter a valid email address or a 10-digit phone number (spaces or hyphens allowed).';
    }

    if (!taluka) {
      nextErrors.taluka = 'Please select one of Sindhudurg’s eight talukas.';
    }

    if (!propertyType) {
      nextErrors.propertyType = 'Please select a property type.';
    }

    const parsedArea = Number(areaValue.trim());
    if (!areaValue.trim() || Number.isNaN(parsedArea) || parsedArea <= 0) {
      nextErrors.areaValue = 'Please enter a positive approximate area.';
    }

    let parsedPriceInr: number | null = null;
    if (expectedPrice.trim()) {
      const cleanedPrice = Number(expectedPrice.replace(/,/g, '').trim());
      if (Number.isNaN(cleanedPrice) || cleanedPrice <= 0) {
        nextErrors.expectedPrice =
          'Enter a positive amount in INR (e.g. 4500000), or leave blank.';
      } else {
        parsedPriceInr = cleanedPrice;
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.ownerName) ownerNameRef.current?.focus();
      else if (nextErrors.contact) contactRef.current?.focus();
      else if (nextErrors.taluka) talukaRef.current?.focus();
      else if (nextErrors.propertyType) propertyTypeRef.current?.focus();
      else if (nextErrors.areaValue) areaValueRef.current?.focus();
      else if (nextErrors.expectedPrice) expectedPriceRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmittedPreview({
      ownerName: ownerName.trim(),
      contact: contact.trim(),
      taluka: taluka as Taluka,
      propertyType: propertyType as PropertyType,
      areaValue: parsedArea,
      areaUnit,
      expectedPriceInr: parsedPriceInr,
      notes: notes.trim(),
    });

    requestAnimationFrame(() => {
      confirmationRef.current?.focus();
    });
  };

  const handleReset = () => {
    setOwnerName('');
    setContact('');
    setTaluka('');
    setPropertyType('');
    setAreaValue('');
    setAreaUnit('sq ft (carpet)');
    setExpectedPrice('');
    setNotes('');
    setErrors({});
    setSubmittedPreview(null);
    requestAnimationFrame(() => {
      ownerNameRef.current?.focus();
    });
  };

  return (
    <div className="app-shell">
      <Header />

      <main id="main-content" className="list-property-workspace">
        <div className="detail-top-bar">
          <Link to="/" className="back-link">
            <span aria-hidden="true">&larr;</span> Back to Sindhudurg listings
          </Link>
        </div>

        <div className="demo-notice" role="note">
          <strong>Local preview only:</strong> Submissions are{' '}
          <strong>not sent, stored, or delivered to Aalay</strong>. No property
          is verified, listed, or published from this preview.
        </div>

        <section
          className="list-property-card"
          aria-labelledby="list-property-heading"
        >
          <div className="list-property-card__header">
            <span className="listing-card__tag listing-card__tag--demo">
              Local preview form
            </span>
            <h1 id="list-property-heading" className="detail-title">
              List your property in Sindhudurg
            </h1>
            <p className="discovery-sub">
              Preview how an owner or local agent can share basic details for a
              home, apartment, NA plot, or orchard across Sindhudurg&rsquo;s
              eight talukas.
            </p>
          </div>

          {submittedPreview ? (
            <div
              ref={confirmationRef}
              tabIndex={-1}
              className="inquiry-confirmation"
              role="status"
            >
              <h2 className="inquiry-confirmation__title">
              Submission preview only
              </h2>
              <p className="inquiry-confirmation__body">
                Your property submission was validated locally in this browser.{' '}
                <strong>
                  This information was not sent, stored, or delivered to Aalay
                </strong>
                , and no live listing has been created or verified.
              </p>

              <dl className="inquiry-confirmation__summary">
                <div>
                  <dt>Owner / agent</dt>
                  <dd>{submittedPreview.ownerName}</dd>
                </div>
                <div>
                  <dt>Contact</dt>
                  <dd>{submittedPreview.contact}</dd>
                </div>
                <div>
                  <dt>Taluka</dt>
                  <dd>{submittedPreview.taluka}</dd>
                </div>
                <div>
                  <dt>Property type</dt>
                  <dd>{submittedPreview.propertyType}</dd>
                </div>
                <div>
                  <dt>Approx. area</dt>
                  <dd className="num">
                    {submittedPreview.areaValue.toLocaleString('en-IN', {
                      maximumFractionDigits: 2,
                    })}{' '}
                    {submittedPreview.areaUnit}
                  </dd>
                </div>
                <div>
                  <dt>Expected price</dt>
                  <dd className="num">
                    {submittedPreview.expectedPriceInr !== null
                      ? `${formatPrice(submittedPreview.expectedPriceInr)} (illustrative)`
                      : 'Not provided'}
                  </dd>
                </div>
                {submittedPreview.notes && (
                  <div>
                    <dt>Notes</dt>
                    <dd>{submittedPreview.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="inquiry-form__actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleReset}
                >
                  Start another preview
                </button>
                <Link to="/" className="btn btn-secondary">
                  Browse listings
                </Link>
              </div>
            </div>
          ) : (
            <form
              className="inquiry-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="lp-owner-name" className="form-label">
                    Owner or agent name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={ownerNameRef}
                    id="lp-owner-name"
                    type="text"
                    className={`form-input${errors.ownerName ? ' is-invalid' : ''}`}
                    value={ownerName}
                    onChange={(event) => {
                      setOwnerName(event.target.value);
                      if (errors.ownerName) {
                        setErrors((prev) => ({ ...prev, ownerName: undefined }));
                      }
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.ownerName)}
                    aria-describedby={
                      errors.ownerName ? 'lp-owner-name-error' : undefined
                    }
                    autoComplete="name"
                  />
                  {errors.ownerName && (
                    <p
                      id="lp-owner-name-error"
                      className="form-error"
                      role="alert"
                    >
                      {errors.ownerName}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="lp-contact" className="form-label">
                    Contact email or 10-digit phone{' '}
                    <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={contactRef}
                    id="lp-contact"
                    type="text"
                    className={`form-input${errors.contact ? ' is-invalid' : ''}`}
                    value={contact}
                    onChange={(event) => {
                      setContact(event.target.value);
                      if (errors.contact) {
                        setErrors((prev) => ({ ...prev, contact: undefined }));
                      }
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={
                      errors.contact ? 'lp-contact-error' : undefined
                    }
                    placeholder="Email or 10-digit phone"
                  />
                  {errors.contact && (
                    <p
                      id="lp-contact-error"
                      className="form-error"
                      role="alert"
                    >
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="lp-taluka" className="form-label">
                    Taluka <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={talukaRef}
                    id="lp-taluka"
                    className={`filter-select${errors.taluka ? ' is-invalid' : ''}`}
                    value={taluka}
                    onChange={(event) => {
                      setTaluka(event.target.value as Taluka | '');
                      if (errors.taluka) {
                        setErrors((prev) => ({ ...prev, taluka: undefined }));
                      }
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.taluka)}
                    aria-describedby={
                      errors.taluka ? 'lp-taluka-error' : undefined
                    }
                  >
                    <option value="">Select a Sindhudurg taluka</option>
                    {TALUKAS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.taluka && (
                    <p id="lp-taluka-error" className="form-error" role="alert">
                      {errors.taluka}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="lp-type" className="form-label">
                    Property type <span aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={propertyTypeRef}
                    id="lp-type"
                    className={`filter-select${errors.propertyType ? ' is-invalid' : ''}`}
                    value={propertyType}
                    onChange={(event) => {
                      setPropertyType(event.target.value as PropertyType | '');
                      if (errors.propertyType) {
                        setErrors((prev) => ({
                          ...prev,
                          propertyType: undefined,
                        }));
                      }
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.propertyType)}
                    aria-describedby={
                      errors.propertyType ? 'lp-type-error' : undefined
                    }
                  >
                    <option value="">Select property type</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType && (
                    <p id="lp-type-error" className="form-error" role="alert">
                      {errors.propertyType}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="lp-area-value" className="form-label">
                    Approximate area &amp; unit <span aria-hidden="true">*</span>
                  </label>
                  <div className="area-input-group">
                    <input
                      ref={areaValueRef}
                      id="lp-area-value"
                      type="number"
                      min="0"
                      step="any"
                      className={`form-input num${errors.areaValue ? ' is-invalid' : ''}`}
                      value={areaValue}
                      onChange={(event) => {
                        setAreaValue(event.target.value);
                        if (errors.areaValue) {
                          setErrors((prev) => ({
                            ...prev,
                            areaValue: undefined,
                          }));
                        }
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(errors.areaValue)}
                      aria-describedby={
                        errors.areaValue ? 'lp-area-error' : undefined
                      }
                      placeholder="e.g. 1200 or 10"
                    />
                    <label htmlFor="lp-area-unit" className="sr-only">
                      Area unit
                    </label>
                    <select
                      id="lp-area-unit"
                      className="filter-select"
                      value={areaUnit}
                      onChange={(event) =>
                        setAreaUnit(event.target.value as AreaUnitOption)
                      }
                    >
                      {AREA_UNIT_OPTIONS.map((unit) => (
                        <option key={unit} value={unit}>
                          {unit}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.areaValue && (
                    <p id="lp-area-error" className="form-error" role="alert">
                      {errors.areaValue}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="lp-price" className="form-label">
                    Expected price in INR (optional)
                  </label>
                  <input
                    ref={expectedPriceRef}
                    id="lp-price"
                    type="text"
                    inputMode="numeric"
                    className={`form-input num${errors.expectedPrice ? ' is-invalid' : ''}`}
                    value={expectedPrice}
                    onChange={(event) => {
                      setExpectedPrice(event.target.value);
                      if (errors.expectedPrice) {
                        setErrors((prev) => ({
                          ...prev,
                          expectedPrice: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(errors.expectedPrice)}
                    aria-describedby={
                      errors.expectedPrice ? 'lp-price-error' : undefined
                    }
                    placeholder="e.g. 4500000"
                  />
                  {errors.expectedPrice && (
                    <p id="lp-price-error" className="form-error" role="alert">
                      {errors.expectedPrice}
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="lp-notes" className="form-label">
                  Additional notes (optional)
                </label>
                <textarea
                  id="lp-notes"
                  className="form-textarea"
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Road access, surroundings, or configuration details"
                />
              </div>

              <div className="inquiry-form__actions">
                <button type="submit" className="btn btn-primary">
                  Preview property submission
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleReset}
                >
                  Clear form
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
