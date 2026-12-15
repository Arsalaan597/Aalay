import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SITE_CONFIG } from '../config';
import { TALUKA_BELTS, TALUKAS, type Taluka } from '../data/listings';

interface LocalityMapProps {
  isDesktopVisible: boolean;
  isMobileActive: boolean;
  selectedTaluka: Taluka | 'all';
  onSelectTaluka: (taluka: Taluka | 'all') => void;
  countsByTaluka: Record<Taluka, number>;
}

// Approximate taluka town-center coordinates for Sindhudurg (not exact property locations).
const TALUKA_COORDS: Record<Taluka, [number, number]> = {
  Devgad: [16.379, 73.382],
  Malvan: [16.06, 73.465],
  Vengurla: [15.862, 73.631],
  Vaibhavwadi: [16.494, 73.743],
  Kankavli: [16.265, 73.706],
  Kudal: [16.013, 73.688],
  Sawantwadi: [15.905, 73.821],
  Dodamarg: [15.736, 73.961],
};

type TileStatus = 'loading' | 'loaded' | 'error';

export function LocalityMap({
  isDesktopVisible,
  isMobileActive,
  selectedTaluka,
  onSelectTaluka,
  countsByTaluka,
}: LocalityMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const hasFittedVisibleRef = useRef(false);
  const markersRef = useRef<Record<string, L.CircleMarker>>({});
  const onSelectRef = useRef(onSelectTaluka);
  const selectedTalukaRef = useRef(selectedTaluka);

  const [tileStatus, setTileStatus] = useState<TileStatus>('loading');

  onSelectRef.current = onSelectTaluka;
  selectedTalukaRef.current = selectedTaluka;

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [16.1, 73.66],
      zoom: 9,
      minZoom: 7,
      maxZoom: 13,
      zoomSnap: 0.25,
      scrollWheelZoom: false,
    });

    const tileLayer = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 13,
      },
    );

    tileLayer.on('loading', () => {
      setTileStatus('loading');
    });
    tileLayer.on('load', () => {
      setTileStatus('loaded');
    });
    tileLayer.on('tileerror', () => {
      setTileStatus((prev) => (prev === 'loaded' ? prev : 'error'));
    });

    tileLayer.addTo(map);

    const bounds = L.latLngBounds([]);

    for (const taluka of TALUKAS) {
      const coords = TALUKA_COORDS[taluka];
      bounds.extend(coords);

      const marker = L.circleMarker(coords, {
        radius: 8,
        color: '#FFFFFF',
        weight: 2,
        fillColor: '#1E5C5E',
        fillOpacity: 0.92,
      });

      marker.bindTooltip(`${taluka}`, {
        direction: 'top',
        offset: [0, -6],
      });

      marker.on('click', () => {
        const next = selectedTalukaRef.current === taluka ? 'all' : taluka;
        onSelectRef.current(next);
      });

      marker.addTo(map);
      markersRef.current[taluka] = marker;
    }

    boundsRef.current = bounds;
    if (container.clientWidth > 0 && container.clientHeight > 0) {
      map.fitBounds(bounds, { padding: [28, 28], maxZoom: 10 });
      hasFittedVisibleRef.current = true;
    }
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Update marker styles and tooltips when selection or counts change.
  useEffect(() => {
    for (const taluka of TALUKAS) {
      const marker = markersRef.current[taluka];
      if (!marker) continue;

      const count = countsByTaluka[taluka] ?? 0;
      const isSelected = selectedTaluka === taluka;
      const fillColor = isSelected
        ? '#B44B2B'
        : count > 0
          ? '#1E5C5E'
          : '#8A948F';
      const radius = isSelected ? 11 : count > 0 ? 8 : 6;

      marker.setStyle({
        fillColor,
        radius,
        color: '#FFFFFF',
        weight: isSelected ? 2.5 : 2,
        fillOpacity: count === 0 && !isSelected ? 0.55 : 0.92,
      });

      marker.setTooltipContent(
        `${taluka} · ${count} ${count === 1 ? 'listing' : 'listings'}`,
      );
    }
  }, [selectedTaluka, countsByTaluka]);

  // Recalculate Leaflet container dimensions and fit bounds when panel becomes visible.
  useEffect(() => {
    const map = mapInstanceRef.current;
    const container = mapContainerRef.current;
    if (!map || !container) return;
    if (isDesktopVisible || isMobileActive) {
      requestAnimationFrame(() => {
        if (container.clientWidth > 0 && container.clientHeight > 0) {
          map.invalidateSize({ animate: false });
          if (!hasFittedVisibleRef.current && boundsRef.current) {
            map.fitBounds(boundsRef.current, {
              padding: [32, 32],
              maxZoom: 10,
              animate: false,
            });
            hasFittedVisibleRef.current = true;
          }
        }
      });
    }
  }, [isDesktopVisible, isMobileActive]);

  const handleTalukaClick = (taluka: Taluka) => {
    onSelectTaluka(selectedTaluka === taluka ? 'all' : taluka);
  };

  return (
    <aside
      id="map-panel"
      className={`map-region${isDesktopVisible ? ' is-desktop-visible' : ''}${isMobileActive ? ' is-mobile-active' : ''}`}
      aria-label={`Interactive taluka map for ${SITE_CONFIG.region}`}
    >
      <div className="map-panel-inner">
        <div className="map-panel-header">
          <div>
            <h2 className="map-panel-title">
              {SITE_CONFIG.region} taluka map
            </h2>
            <p className="map-panel-note">
              Approximate taluka centers only — not exact property locations.
              Select a marker or taluka below to filter listings.
            </p>
          </div>
          {selectedTaluka !== 'all' && (
            <button
              type="button"
              className="btn btn-secondary btn-compact"
              onClick={() => onSelectTaluka('all')}
            >
              All {TALUKAS.length} talukas
            </button>
          )}
        </div>

        <div className="leaflet-shell">
          {tileStatus === 'loading' && (
            <div className="map-status-banner" role="status">
              Loading OpenStreetMap tiles&hellip;
            </div>
          )}
          {tileStatus === 'error' && (
            <div
              className="map-status-banner map-status-banner--error"
              role="status"
            >
              Map tiles could not load right now. You can still select any
              taluka below to filter listings.
            </div>
          )}
          <div
            ref={mapContainerRef}
            className="leaflet-map-canvas"
            aria-label="OpenStreetMap view of Sindhudurg taluka centers"
          />
        </div>

        <div
          className="map-taluka-list"
          role="group"
          aria-label="Accessible taluka selector"
        >
          {TALUKAS.map((taluka) => {
            const count = countsByTaluka[taluka] ?? 0;
            const isSelected = selectedTaluka === taluka;
            const isEmpty = count === 0;

            return (
              <button
                key={taluka}
                type="button"
                className={`taluka-chip${isSelected ? ' is-selected' : ''}${isEmpty ? ' is-empty' : ''}`}
                aria-pressed={isSelected}
                onClick={() => handleTalukaClick(taluka)}
              >
                <span className="taluka-chip__name">{taluka}</span>
                <span className="taluka-chip__meta">
                  <span className="num">{count}</span> · {TALUKA_BELTS[taluka]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
