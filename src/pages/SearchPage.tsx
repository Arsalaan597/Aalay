import { useCallback, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { HeroCarousel } from '../components/HeroCarousel';
import { ListingCard } from '../components/ListingCard';
import { LocalityMap } from '../components/LocalityMap';
import { ResultsRegion } from '../components/ResultsRegion';
import {
  SearchBar,
  type BudgetRange,
  type MobileViewMode,
  type SortOrder,
} from '../components/SearchBar';
import {
  DEMO_LISTINGS,
  PROPERTY_TYPES,
  TALUKA_BELTS,
  TALUKA_NOTES,
  TALUKAS,
  type PropertyType,
  type Taluka,
} from '../data/listings';

const VALID_BUDGETS: BudgetRange[] = [
  'all',
  'under-40l',
  '40l-80l',
  '80l-1.5cr',
  'above-1.5cr',
];

const VALID_SORTS: SortOrder[] = ['featured', 'price-asc', 'price-desc'];

const TYPE_DESCRIPTIONS: Record<PropertyType, string> = {
  'Independent Home': 'Courtyard houses, bungalows & villas',
  Apartment: 'Low-rise 2 BHK & 3 BHK town flats',
  'NA Plot': 'Residential plots in guntha & sq ft',
  'Land / Orchard': 'Mango, coconut & hillside parcels',
};

function parseTaluka(value: string | null): Taluka | 'all' {
  if (value && (TALUKAS as readonly string[]).includes(value)) {
    return value as Taluka;
  }
  return 'all';
}

function parsePropertyType(value: string | null): PropertyType | 'all' {
  if (value && (PROPERTY_TYPES as readonly string[]).includes(value)) {
    return value as PropertyType;
  }
  return 'all';
}

function parseBudget(value: string | null): BudgetRange {
  if (value && (VALID_BUDGETS as readonly string[]).includes(value)) {
    return value as BudgetRange;
  }
  return 'all';
}

function parseSort(value: string | null): SortOrder {
  if (value && (VALID_SORTS as readonly string[]).includes(value)) {
    return value as SortOrder;
  }
  return 'featured';
}

function matchesBudget(priceInr: number, budget: BudgetRange): boolean {
  switch (budget) {
    case 'under-40l':
      return priceInr < 4_000_000;
    case '40l-80l':
      return priceInr >= 4_000_000 && priceInr < 8_000_000;
    case '80l-1.5cr':
      return priceInr >= 8_000_000 && priceInr < 15_000_000;
    case 'above-1.5cr':
      return priceInr >= 15_000_000;
    case 'all':
    default:
      return true;
  }
}

function scrollToExplore(): void {
  const target = document.getElementById('explore-properties');
  if (!target) return;
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileView, setMobileView] = useState<MobileViewMode>('list');
  const [isDesktopMapVisible, setIsDesktopMapVisible] = useState(true);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const query = searchParams.get('q') ?? '';
  const selectedTaluka = parseTaluka(searchParams.get('taluka'));
  const selectedType = parsePropertyType(searchParams.get('type'));
  const budget = parseBudget(searchParams.get('budget'));
  const sortOrder = parseSort(searchParams.get('sort'));

  const updateParam = useCallback(
    (key: string, value: string, defaultValue: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (!value || value === defaultValue) {
            next.delete(key);
          } else {
            next.set(key, value);
          }
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedTaluka !== 'all' ||
    selectedType !== 'all' ||
    budget !== 'all';

  const baseFilteredListings = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return DEMO_LISTINGS.filter((item) => {
      if (selectedType !== 'all' && item.propertyType !== selectedType) {
        return false;
      }
      if (!matchesBudget(item.priceInr, budget)) {
        return false;
      }
      if (normalized) {
        const haystack =
          `${item.title} ${item.taluka} ${item.propertyType} ${item.configuration ?? ''}`.toLowerCase();
        if (!haystack.includes(normalized)) {
          return false;
        }
      }
      return true;
    });
  }, [query, selectedType, budget]);

  const countsByTaluka = useMemo(() => {
    const counts = Object.fromEntries(
      TALUKAS.map((taluka) => [taluka, 0]),
    ) as Record<Taluka, number>;

    for (const item of baseFilteredListings) {
      counts[item.taluka] += 1;
    }
    return counts;
  }, [baseFilteredListings]);

  const totalCountsByTaluka = useMemo(() => {
    const counts = Object.fromEntries(
      TALUKAS.map((taluka) => [taluka, 0]),
    ) as Record<Taluka, number>;

    for (const item of DEMO_LISTINGS) {
      counts[item.taluka] += 1;
    }
    return counts;
  }, []);

  const totalCountsByType = useMemo(() => {
    const counts = Object.fromEntries(
      PROPERTY_TYPES.map((type) => [type, 0]),
    ) as Record<PropertyType, number>;

    for (const item of DEMO_LISTINGS) {
      counts[item.propertyType] += 1;
    }
    return counts;
  }, []);

  const featuredListings = useMemo(
    () => DEMO_LISTINGS.filter((item) => item.featured),
    [],
  );

  const filteredAndSortedListings = useMemo(() => {
    const byTaluka =
      selectedTaluka === 'all'
        ? baseFilteredListings
        : baseFilteredListings.filter(
            (item) => item.taluka === selectedTaluka,
          );

    if (sortOrder === 'price-asc') {
      return [...byTaluka].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortOrder === 'price-desc') {
      return [...byTaluka].sort((a, b) => b.priceInr - a.priceInr);
    }
    return byTaluka;
  }, [baseFilteredListings, selectedTaluka, sortOrder]);

  const homepageHighlights = hasActiveFilters
    ? filteredAndSortedListings.slice(0, 3)
    : featuredListings;

  const handleResetFilters = () => {
    setSearchParams({}, { replace: true });
    searchInputRef.current?.focus();
  };

  const handleExploreProperties = (filterType?: PropertyType) => {
    if (filterType) {
      updateParam('type', filterType, 'all');
    }
    scrollToExplore();
  };

  const handleSelectTypeCard = (type: PropertyType) => {
    updateParam('type', selectedType === type ? 'all' : type, 'all');
    scrollToExplore();
  };

  const handleSelectTalukaCard = (taluka: Taluka) => {
    updateParam('taluka', selectedTaluka === taluka ? 'all' : taluka, 'all');
    scrollToExplore();
  };

  return (
    <div className="app-shell">
      <Header />

      <HeroCarousel
        query={query}
        onQueryChange={(value) => updateParam('q', value, '')}
        onExploreProperties={handleExploreProperties}
      />

      <section
        className="discovery-section discovery-section--compact"
        aria-labelledby="property-types-heading"
      >
        <div className="discovery-inner">
          <div className="discovery-header">
            <h2 id="property-types-heading" className="discovery-heading">
              Browse by property type
            </h2>
            <p className="discovery-sub">
              Select a category to filter Sindhudurg properties
              below.
            </p>
          </div>
          <div className="type-shortcuts" role="group" aria-label="Property types">
            {PROPERTY_TYPES.map((type) => {
              const isSelected = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  className={`type-card${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTypeCard(type)}
                >
                  <span className="type-card__top">
                    <span className="type-card__name">{type}</span>
                    <span className="type-card__count num">
                      {totalCountsByType[type]} listings
                    </span>
                  </span>
                  <span className="type-card__desc">
                    {TYPE_DESCRIPTIONS[type]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div id="explore-properties" className="explore-anchor">
        <SearchBar
          query={query}
          onQueryChange={(value) => updateParam('q', value, '')}
          selectedTaluka={selectedTaluka}
          onTalukaChange={(value) => updateParam('taluka', value, 'all')}
          selectedType={selectedType}
          onTypeChange={(value) => updateParam('type', value, 'all')}
          budget={budget}
          onBudgetChange={(value) => updateParam('budget', value, 'all')}
          sortOrder={sortOrder}
          onSortOrderChange={(value) => updateParam('sort', value, 'featured')}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          mobileView={mobileView}
          onMobileViewChange={setMobileView}
          isDesktopMapVisible={isDesktopMapVisible}
          onToggleDesktopMap={() => setIsDesktopMapVisible((prev) => !prev)}
          inputRef={searchInputRef}
        />

        <main
          className={`workspace${isDesktopMapVisible ? '' : ' is-map-collapsed'}`}
        >
          <ResultsRegion
            listings={filteredAndSortedListings}
            totalCount={DEMO_LISTINGS.length}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            isMobileHidden={mobileView === 'map'}
          />
          <LocalityMap
            isDesktopVisible={isDesktopMapVisible}
            isMobileActive={mobileView === 'map'}
            selectedTaluka={selectedTaluka}
            onSelectTaluka={(value) => updateParam('taluka', value, 'all')}
            countsByTaluka={countsByTaluka}
          />
        </main>
      </div>

      <section
        className="discovery-section discovery-section--surface"
        aria-labelledby="explore-sindhudurg-heading"
      >
        <div className="discovery-inner">
          <div className="discovery-header">
            <h2 id="explore-sindhudurg-heading" className="discovery-heading">
              Explore Sindhudurg
            </h2>
            <p className="discovery-sub">
              All eight talukas from the Arabian Sea coast to the Sahyadri
              foothills. Select a taluka to filter listings above.
            </p>
          </div>

          <div className="taluka-directory">
            {TALUKAS.map((taluka) => {
              const isSelected = selectedTaluka === taluka;
              return (
                <button
                  key={taluka}
                  type="button"
                  className={`taluka-dir-card${isSelected ? ' is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTalukaCard(taluka)}
                >
                  <span className="taluka-dir-card__belt">
                    {TALUKA_BELTS[taluka]}
                  </span>
                  <span className="taluka-dir-card__name">{taluka}</span>
                  <span className="taluka-dir-card__note">
                    {TALUKA_NOTES[taluka]}
                  </span>
                  <span className="taluka-dir-card__count num">
                    {totalCountsByTaluka[taluka]} listings
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="discovery-section"
        aria-labelledby="featured-demo-heading"
      >
        <div className="discovery-inner">
          <div className="discovery-header">
            <h2 id="featured-demo-heading" className="discovery-heading">
              {hasActiveFilters ? 'Matching listings' : 'Featured listings'}
            </h2>
            <p className="discovery-sub">
              {hasActiveFilters
                ? 'A few listings that match the filters you selected above.'
                : 'Explore coastal homes, villas, and orchard land across the district.'}
            </p>
          </div>
          <div className="featured-grid">
            {homepageHighlights.map((listing) => (
              <ListingCard key={`featured-${listing.id}`} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="discovery-section discovery-section--surface"
        aria-labelledby="how-aalay-works-heading"
      >
        <div className="discovery-inner">
          <div className="discovery-header">
            <h2 id="how-aalay-works-heading" className="discovery-heading">
              How Aalay works
            </h2>
            <p className="discovery-sub">
              Three simple steps to browse, compare, and preview enquiries.
            </p>
          </div>
          <ol className="steps-grid">
            <li className="step-card">
              <span className="step-card__num num">01</span>
              <h3 className="step-card__title">Browse by taluka &amp; type</h3>
              <p className="step-card__copy">
                Filter homes, apartments, NA plots, and orchard
                land across all eight Sindhudurg talukas.
              </p>
            </li>
            <li className="step-card">
              <span className="step-card__num num">02</span>
              <h3 className="step-card__title">Save or compare up to 3</h3>
              <p className="step-card__copy">
                Shortlist listings in your browser or compare taluka, price, and
                stated area units side by side.
              </p>
            </li>
            <li className="step-card">
              <span className="step-card__num num">03</span>
              <h3 className="step-card__title">Preview an enquiry</h3>
              <p className="step-card__copy">
                Open any listing&rsquo;s photo gallery and test the local
                &ldquo;Request information&rdquo; preview form without sending
                data.
              </p>
            </li>
          </ol>

          <aside
            className="seller-callout"
            id="owner-preview"
            aria-labelledby="seller-callout-heading"
          >
            <div>
              <h3 id="seller-callout-heading" className="seller-callout__title">
                Have a home, plot, or orchard in Sindhudurg?
              </h3>
              <p className="seller-callout__copy">
                Try the local &ldquo;List your property&rdquo; form to preview
                how an owner or agent can share property details. Nothing is
                sent, stored, or published.
              </p>
            </div>
            <Link to="/list-property" className="btn btn-primary">
              List your property
            </Link>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}
