import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { GalleryImage } from '../data/listings';

interface ListingGalleryProps {
  title: string;
  taluka: string;
  gallery: GalleryImage[];
}

export function ListingGallery({
  title,
  taluka,
  gallery,
}: ListingGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const mainPhotoBtnRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement>(null);

  const total = gallery.length;
  const activeImage = gallery[activeIndex] ?? gallery[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const openLightbox = () => {
    setIsLightboxOpen(true);
    requestAnimationFrame(() => {
      lightboxCloseBtnRef.current?.focus();
    });
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    requestAnimationFrame(() => {
      mainPhotoBtnRef.current?.focus();
    });
  };

  useEffect(() => {
    setActiveIndex(0);
    setIsLightboxOpen(false);
  }, [title]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isLightboxOpen, total]);

  const handleGalleryKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <div className="detail-media-card" onKeyDown={handleGalleryKeyDown}>
      <div className="gallery-stage">
        <button
          ref={mainPhotoBtnRef}
          type="button"
          className="gallery-main-btn"
          aria-label={`Open illustrative photo ${activeIndex + 1} of ${total} in lightbox`}
          onClick={openLightbox}
        >
          <img
            src={activeImage.src}
            alt={`${activeImage.caption} — not a photograph of ${title} or ${taluka}`}
            className="detail-media-card__photo"
            style={{ objectPosition: activeImage.position }}
          />
          <span className="gallery-zoom-hint">Enlarge photo</span>
        </button>
      </div>

      <div className="gallery-bar">
        <div className="gallery-bar__nav">
          <button
            type="button"
            className="btn btn-compact btn-secondary"
            aria-label="Previous photo"
            onClick={goPrev}
          >
            &larr; Prev
          </button>
          <span className="gallery-counter num" aria-live="polite">
            {activeIndex + 1} / {total}
          </span>
          <button
            type="button"
            className="btn btn-compact btn-secondary"
            aria-label="Next photo"
            onClick={goNext}
          >
            Next &rarr;
          </button>
        </div>

        <button
          type="button"
          className="btn btn-compact btn-secondary"
          onClick={openLightbox}
        >
          Lightbox
        </button>
      </div>

      <div
        className="gallery-thumbs"
        role="group"
        aria-label="Property gallery thumbnails"
      >
        {gallery.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            className={`gallery-thumb${idx === activeIndex ? ' is-active' : ''}`}
            aria-label={`View illustrative photo ${idx + 1} of ${total}`}
            aria-pressed={idx === activeIndex}
            onClick={() => setActiveIndex(idx)}
          >
            <img
              src={img.src}
              alt=""
              className="gallery-thumb__img"
              style={{ objectPosition: img.position }}
            />
          </button>
        ))}
      </div>

      <p className="detail-media-card__caption">
        {activeImage.caption}. Not a photograph of {title} or {taluka} taluka.
      </p>

      {isLightboxOpen && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Illustrative photo lightbox for ${title}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div className="lightbox-dialog">
            <div className="lightbox-header">
              <span className="lightbox-counter num">
                Photo {activeIndex + 1} of {total} · Illustrative only
              </span>
              <button
                ref={lightboxCloseBtnRef}
                type="button"
                className="btn btn-compact btn-secondary"
                aria-label="Close lightbox"
                onClick={closeLightbox}
              >
                Close &times;
              </button>
            </div>

            <div className="lightbox-body">
              <img
                src={activeImage.src}
                alt={`${activeImage.caption} — not a photograph of ${title} or ${taluka}`}
                className="lightbox-img"
              />
            </div>

            <div className="lightbox-footer">
              <p className="lightbox-caption">
                {activeImage.caption}. Not an actual photograph of {title} or{' '}
                {taluka} taluka.
              </p>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="btn btn-compact btn-secondary"
                  aria-label="Previous photo in lightbox"
                  onClick={goPrev}
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  className="btn btn-compact btn-secondary"
                  aria-label="Next photo in lightbox"
                  onClick={goNext}
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
