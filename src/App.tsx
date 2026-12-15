import { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { CompareTray } from './components/CompareTray';
import { SITE_CONFIG } from './config';
import {
  DemoCollectionsProvider,
  useDemoCollections,
} from './context/DemoCollectionsContext';
import { ComparePage } from './pages/ComparePage';
import { ListingDetailPage } from './pages/ListingDetailPage';
import { ListPropertyPage } from './pages/ListPropertyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SavedPage } from './pages/SavedPage';
import { SearchPage } from './pages/SearchPage';
import { DEMO_LISTINGS } from './data/listings';

function getPageTitle(pathname: string): string {
  const base = `${SITE_CONFIG.brand} ${SITE_CONFIG.region}`;
  if (pathname === '/') return `${SITE_CONFIG.brand} — ${SITE_CONFIG.subtitle}`;
  if (pathname === '/saved') return `Saved properties — ${base}`;
  if (pathname === '/compare') return `Compare properties — ${base}`;
  if (pathname === '/list-property') return `List your property — ${base}`;

  const listingMatch = pathname.match(/^\/listings\/([^/]+)$/);
  if (listingMatch) {
    const listing = DEMO_LISTINGS.find((item) => item.id === listingMatch[1]);
    return listing
      ? `${listing.title} — ${base}`
      : `Listing not found — ${base}`;
  }

  return `Page not found — ${base}`;
}

function AppRoutes() {
  const { pathname } = useLocation();
  const { compareIds } = useDemoCollections();
  const showCompareTray = compareIds.length > 0 && pathname !== '/compare';
  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <div className={showCompareTray ? 'has-compare-tray' : undefined}>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/listings/:id" element={<ListingDetailPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/list-property" element={<ListPropertyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <CompareTray />
    </div>
  );
}

export function App() {
  return (
    <DemoCollectionsProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </DemoCollectionsProvider>
  );
}

export default App;
