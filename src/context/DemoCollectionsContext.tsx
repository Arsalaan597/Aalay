import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEMO_LISTINGS, type DemoListing } from '../data/listings';

const SAVED_STORAGE_KEY = 'aalay_demo_saved_ids';
const COMPARE_STORAGE_KEY = 'aalay_demo_compare_ids';
export const MAX_COMPARE_ITEMS = 3;

const VALID_LISTING_IDS = new Set(DEMO_LISTINGS.map((item) => item.id));

function readStoredIds(key: string, maxItems?: number): string[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return [];
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const valid: string[] = [];

    for (const entry of parsed) {
      if (
        typeof entry === 'string' &&
        VALID_LISTING_IDS.has(entry) &&
        !seen.has(entry)
      ) {
        seen.add(entry);
        valid.push(entry);
        if (maxItems !== undefined && valid.length >= maxItems) {
          break;
        }
      }
    }
    return valid;
  } catch {
    return [];
  }
}

function writeStoredIds(key: string, ids: string[]): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage errors (private mode, quota exceeded, or disabled storage).
  }
}

interface DemoCollectionsContextValue {
  savedIds: string[];
  savedListings: DemoListing[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  removeSaved: (id: string) => void;
  clearSaved: () => void;
  compareIds: string[];
  compareListings: DemoListing[];
  isCompared: (id: string) => boolean;
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  compareLimitMessage: string | null;
  dismissCompareLimitMessage: () => void;
}

const DemoCollectionsContext =
  createContext<DemoCollectionsContextValue | null>(null);

export function DemoCollectionsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStoredIds(SAVED_STORAGE_KEY),
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStoredIds(COMPARE_STORAGE_KEY, MAX_COMPARE_ITEMS),
  );
  const [compareLimitMessage, setCompareLimitMessage] = useState<string | null>(
    null,
  );

  useEffect(() => {
    writeStoredIds(SAVED_STORAGE_KEY, savedIds);
  }, [savedIds]);

  useEffect(() => {
    writeStoredIds(COMPARE_STORAGE_KEY, compareIds);
  }, [compareIds]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);
  const compareSet = useMemo(() => new Set(compareIds), [compareIds]);

  const savedListings = useMemo(
    () =>
      savedIds
        .map((id) => DEMO_LISTINGS.find((item) => item.id === id))
        .filter((item): item is DemoListing => Boolean(item)),
    [savedIds],
  );

  const compareListings = useMemo(
    () =>
      compareIds
        .map((id) => DEMO_LISTINGS.find((item) => item.id === id))
        .filter((item): item is DemoListing => Boolean(item)),
    [compareIds],
  );

  const isSaved = useCallback((id: string) => savedSet.has(id), [savedSet]);
  const isCompared = useCallback(
    (id: string) => compareSet.has(id),
    [compareSet],
  );

  const toggleSaved = useCallback((id: string) => {
    if (!VALID_LISTING_IDS.has(id)) return;
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearSaved = useCallback(() => {
    setSavedIds([]);
  }, []);

  const toggleCompare = useCallback(
    (id: string) => {
      if (!VALID_LISTING_IDS.has(id)) return;

      if (compareIds.includes(id)) {
        setCompareLimitMessage(null);
        setCompareIds((prev) => prev.filter((item) => item !== id));
        return;
      }

      if (compareIds.length >= MAX_COMPARE_ITEMS) {
        setCompareLimitMessage(
          `You can compare up to ${MAX_COMPARE_ITEMS} listings at a time. Remove one to add another.`,
        );
        return;
      }

      setCompareLimitMessage(null);
      setCompareIds((prev) =>
        prev.includes(id) || prev.length >= MAX_COMPARE_ITEMS
          ? prev
          : [...prev, id],
      );
    },
    [compareIds],
  );

  const removeCompare = useCallback((id: string) => {
    setCompareLimitMessage(null);
    setCompareIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareLimitMessage(null);
    setCompareIds([]);
  }, []);

  const dismissCompareLimitMessage = useCallback(() => {
    setCompareLimitMessage(null);
  }, []);

  const value = useMemo<DemoCollectionsContextValue>(
    () => ({
      savedIds,
      savedListings,
      isSaved,
      toggleSaved,
      removeSaved,
      clearSaved,
      compareIds,
      compareListings,
      isCompared,
      toggleCompare,
      removeCompare,
      clearCompare,
      compareLimitMessage,
      dismissCompareLimitMessage,
    }),
    [
      savedIds,
      savedListings,
      isSaved,
      toggleSaved,
      removeSaved,
      clearSaved,
      compareIds,
      compareListings,
      isCompared,
      toggleCompare,
      removeCompare,
      clearCompare,
      compareLimitMessage,
      dismissCompareLimitMessage,
    ],
  );

  return (
    <DemoCollectionsContext.Provider value={value}>
      {children}
    </DemoCollectionsContext.Provider>
  );
}

export function useDemoCollections(): DemoCollectionsContextValue {
  const ctx = useContext(DemoCollectionsContext);
  if (!ctx) {
    throw new Error(
      'useDemoCollections must be used within DemoCollectionsProvider',
    );
  }
  return ctx;
}
