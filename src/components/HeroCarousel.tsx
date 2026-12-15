import { useRef, useState, type FormEvent, type KeyboardEvent, type TouchEvent } from 'react';
import { SITE_CONFIG } from '../config';
import { HERO_SLIDES, type PropertyType } from '../data/listings';

interface HeroCarouselProps {
  query: string;
  onQueryChange: (value: string) => void;
  onExploreProperties: (filterType?: PropertyType) => void;
}

export function HeroCarousel({
  query,
  onQueryChange,
  onExploreProperties,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const slide = HERO_SLIDES[activeIndex];
  const total = HERO_SLIDES.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const handleHeroSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onExploreProperties();
  };

  return (
    <section
      className="hero-section"
      aria-roledescription="carousel"
      aria-label={`${SITE_CONFIG.brand} — ${SITE_CONFIG.subtitle} featured highlights`}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">
            {SITE_CONFIG.brand} — {SITE_CONFIG.subtitle}
          </p>
          <h1 className="hero-title">{SITE_CONFIG.tagline}</h1>
          <p className="hero-description">
            Browse, save, and compare homes, apartments, NA plots,
            and orchard land across Sindhudurg&rsquo;s eight talukas.
          </p>

          <form className="hero-search" onSubmit={handleHeroSearch} role="search">
            <label htmlFor="hero-keyword-search" className="sr-only">
              Quick search by keyword or taluka
            </label>
            <input
              id="hero-keyword-search"
              type="search"
              className="hero-search__input"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search Devgad, Malvan, 2 BHK, NA plot..."
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary">
              Explore properties
            </button>
          </form>

          <div className="hero-slide-copy" aria-live="polite">
            <p className="hero-slide-copy__eyebrow">{slide.eyebrow}</p>
            <h2 className="hero-slide-copy__title">{slide.title}</h2>
            <p className="hero-slide-copy__summary">{slide.summary}</p>
            {slide.filterType && (
              <button
                type="button"
                className="btn btn-compact btn-secondary"
                onClick={() => onExploreProperties(slide.filterType)}
              >
                Filter {slide.filterType}
              </button>
            )}
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-frame">
            <img
              src={slide.src}
              alt={`Illustrative image: ${slide.title} — not a photograph of a named listing or exact location`}
              className="hero-frame__img"
              style={{ objectPosition: slide.position }}
            />
            <span className="hero-frame__badge">
              Concept image · Not an actual site photo
            </span>
          </div>

          <div className="hero-controls">
            <div className="hero-arrows">
              <button
                type="button"
                className="btn btn-compact btn-secondary"
                aria-label="Previous slide"
                onClick={goPrev}
              >
                &larr; Prev
              </button>
              <button
                type="button"
                className="btn btn-compact btn-secondary"
                aria-label="Next slide"
                onClick={goNext}
              >
                Next &rarr;
              </button>
            </div>

            <div className="hero-dots" role="group" aria-label="Slide pagination">
              {HERO_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hero-dot${idx === activeIndex ? ' is-active' : ''}`}
                  aria-label={`Slide ${idx + 1} of ${total}: ${item.eyebrow}`}
                  aria-pressed={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
