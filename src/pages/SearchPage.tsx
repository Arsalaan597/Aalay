import { useMemo, useRef, useState } from 'react';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { ResultsRegion } from '../components/ResultsRegion';
import { LocalityMap } from '../components/LocalityMap';
import { LISTINGS, LOCALITIES, type Locality } from '../data/listings';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [isMapVisible, setIsMapVisible] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredListings = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return LISTINGS;
    return LISTINGS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.locality.toLowerCase().includes(normalized),
    );
  }, [query]);

  const countsByLocality = useMemo(() => {
    const counts = Object.fromEntries(
      LOCALITIES.map((loc) => [loc, 0]),
    ) as Record<Locality, number>;

    for (const item of filteredListings) {
      counts[item.locality] += 1;
    }
    return counts;
  }, [filteredListings]);

  const handleClearSearch = () => {
    setQuery('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="app-shell">
      <Header />
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onClearSearch={handleClearSearch}
        isMapVisible={isMapVisible}
        onToggleMap={() => setIsMapVisible((prev) => !prev)}
        inputRef={searchInputRef}
      />
      <main className="workspace">
        <ResultsRegion
          listings={filteredListings}
          totalCount={LISTINGS.length}
          query={query}
          onClearSearch={handleClearSearch}
        />
        <LocalityMap
          isVisible={isMapVisible}
          countsByLocality={countsByLocality}
        />
      </main>
    </div>
  );
}
