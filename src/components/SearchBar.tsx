import type { RefObject } from 'react';
import { SITE_CONFIG } from '../config';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onClearSearch: () => void;
  isMapVisible: boolean;
  onToggleMap: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function SearchBar({
  query,
  onQueryChange,
  onClearSearch,
  isMapVisible,
  onToggleMap,
  inputRef,
}: SearchBarProps) {
  return (
    <section className="search-bar-area" aria-label="Search apartments">
      <div className="search-bar-area__inner">
        <div className="search-form" role="search">
          <label htmlFor="location-search" className="sr-only">
            Filter by title or locality in {SITE_CONFIG.city}
          </label>
          <input
            ref={inputRef}
            id="location-search"
            className="search-input"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={`Filter by apartment title or locality in ${SITE_CONFIG.city}`}
            autoComplete="off"
          />
          {query.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClearSearch}
            >
              Clear
            </button>
          )}
        </div>

        <button
          type="button"
          className="btn btn-secondary map-toggle-btn"
          aria-expanded={isMapVisible}
          aria-controls="map-panel"
          onClick={onToggleMap}
        >
          {isMapVisible ? 'Hide map' : 'Show map'}
        </button>
      </div>
    </section>
  );
}
