import type { RefObject } from 'react';
import { SITE_CONFIG } from '../config';
import {
  PROPERTY_TYPES,
  TALUKAS,
  type PropertyType,
  type Taluka,
} from '../data/listings';

export type BudgetRange =
  | 'all'
  | 'under-40l'
  | '40l-80l'
  | '80l-1.5cr'
  | 'above-1.5cr';

export type SortOrder = 'featured' | 'price-asc' | 'price-desc';
export type MobileViewMode = 'list' | 'map';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedTaluka: Taluka | 'all';
  onTalukaChange: (value: Taluka | 'all') => void;
  selectedType: PropertyType | 'all';
  onTypeChange: (value: PropertyType | 'all') => void;
  budget: BudgetRange;
  onBudgetChange: (value: BudgetRange) => void;
  sortOrder: SortOrder;
  onSortOrderChange: (value: SortOrder) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  mobileView: MobileViewMode;
  onMobileViewChange: (mode: MobileViewMode) => void;
  isDesktopMapVisible: boolean;
  onToggleDesktopMap: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function SearchBar({
  query,
  onQueryChange,
  selectedTaluka,
  onTalukaChange,
  selectedType,
  onTypeChange,
  budget,
  onBudgetChange,
  sortOrder,
  onSortOrderChange,
  hasActiveFilters,
  onResetFilters,
  mobileView,
  onMobileViewChange,
  isDesktopMapVisible,
  onToggleDesktopMap,
  inputRef,
}: SearchBarProps) {
  return (
    <section
      className="search-bar-area"
      aria-label={`Search and filter ${SITE_CONFIG.region} listings`}
    >
      <div className="search-bar-area__inner">
        <div className="search-top-row">
          <div className="search-form" role="search">
            <label htmlFor="location-search" className="sr-only">
              Search by keyword, taluka, or property type in {SITE_CONFIG.region}
            </label>
            <input
              ref={inputRef}
              id="location-search"
              className="search-input"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search taluka, type, or keyword"
              autoComplete="off"
            />
            {query.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  onQueryChange('');
                  inputRef.current?.focus();
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div
            className="view-switch-mobile"
            role="group"
            aria-label="Switch between list and map view"
          >
            <button
              type="button"
              className={`view-switch-btn${mobileView === 'list' ? ' is-active' : ''}`}
              aria-pressed={mobileView === 'list'}
              onClick={() => onMobileViewChange('list')}
            >
              List view
            </button>
            <button
              type="button"
              className={`view-switch-btn${mobileView === 'map' ? ' is-active' : ''}`}
              aria-pressed={mobileView === 'map'}
              onClick={() => onMobileViewChange('map')}
            >
              Map view
            </button>
          </div>

          <button
            type="button"
            className="btn btn-secondary desktop-map-toggle"
            aria-expanded={isDesktopMapVisible}
            aria-controls="map-panel"
            onClick={onToggleDesktopMap}
          >
            {isDesktopMapVisible ? 'Hide map' : 'Show map'}
          </button>
        </div>

        <div className="filters-row">
          <div className="filter-field">
            <label htmlFor="filter-taluka" className="filter-label">
              Taluka
            </label>
            <select
              id="filter-taluka"
              className="filter-select"
              value={selectedTaluka}
              onChange={(event) =>
                onTalukaChange(event.target.value as Taluka | 'all')
              }
            >
              <option value="all">All 8 talukas</option>
              {TALUKAS.map((taluka) => (
                <option key={taluka} value={taluka}>
                  {taluka}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-type" className="filter-label">
              Property type
            </label>
            <select
              id="filter-type"
              className="filter-select"
              value={selectedType}
              onChange={(event) =>
                onTypeChange(event.target.value as PropertyType | 'all')
              }
            >
              <option value="all">All types</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-budget" className="filter-label">
              Budget
            </label>
            <select
              id="filter-budget"
              className="filter-select"
              value={budget}
              onChange={(event) =>
                onBudgetChange(event.target.value as BudgetRange)
              }
            >
              <option value="all">Any budget</option>
              <option value="under-40l">Under ₹40 L</option>
              <option value="40l-80l">₹40 L – ₹80 L</option>
              <option value="80l-1.5cr">₹80 L – ₹1.5 Cr</option>
              <option value="above-1.5cr">₹1.5 Cr+</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-sort" className="filter-label">
              Sort by
            </label>
            <select
              id="filter-sort"
              className="filter-select"
              value={sortOrder}
              onChange={(event) =>
                onSortOrderChange(event.target.value as SortOrder)
              }
            >
              <option value="featured">Default order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-reset"
              onClick={onResetFilters}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
