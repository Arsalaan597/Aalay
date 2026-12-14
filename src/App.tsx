import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SITE_CONFIG } from './config';
import { SearchPage } from './pages/SearchPage';

export function App() {
  useEffect(() => {
    document.title = `${SITE_CONFIG.brand} — ${SITE_CONFIG.city}`;
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
