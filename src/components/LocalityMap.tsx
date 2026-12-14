import { SITE_CONFIG } from '../config';
import { LOCALITIES, type Locality } from '../data/listings';

interface LocalityMapProps {
  isVisible: boolean;
  countsByLocality: Record<Locality, number>;
}

const LOCALITY_NODES: Record<
  Locality,
  { x: number; y: number; w: number; h: number }
> = {
  'Baner': { x: 24, y: 28, w: 156, h: 120 },
  'Kalyani Nagar': { x: 220, y: 28, w: 156, h: 120 },
  'Bavdhan': { x: 24, y: 196, w: 156, h: 120 },
  'Viman Nagar': { x: 220, y: 196, w: 156, h: 120 },
};

export function LocalityMap({ isVisible, countsByLocality }: LocalityMapProps) {
  return (
    <aside
      id="map-panel"
      className={`map-region${isVisible ? ' is-visible' : ''}`}
      aria-label={`Localities in ${SITE_CONFIG.city}`}
    >
      <div className="map-panel-inner">
        <div className="map-panel-header">
          <h2 className="map-panel-title">{SITE_CONFIG.city} localities</h2>
        </div>

        <div className="map-diagram-wrap">
          <svg
            className="locality-diagram"
            viewBox="0 0 400 344"
            role="img"
            aria-label={`Schematic map of ${LOCALITIES.length} localities in ${SITE_CONFIG.city}`}
          >
            <rect x="0" y="0" width="400" height="344" fill="#FFFFFF" />

            {/* Arterial grid lines */}
            <line x1="200" y1="0" x2="200" y2="344" stroke="#C5CDCA" strokeWidth="2" />
            <line x1="0" y1="172" x2="400" y2="172" stroke="#C5CDCA" strokeWidth="2" />
            <line x1="102" y1="148" x2="102" y2="196" stroke="#C5CDCA" strokeWidth="1.5" />
            <line x1="298" y1="148" x2="298" y2="196" stroke="#C5CDCA" strokeWidth="1.5" />
            <line x1="180" y1="88" x2="220" y2="88" stroke="#C5CDCA" strokeWidth="1.5" />
            <line x1="180" y1="256" x2="220" y2="256" stroke="#C5CDCA" strokeWidth="1.5" />

            {LOCALITIES.map((locality) => {
              const node = LOCALITY_NODES[locality];
              const count = countsByLocality[locality] ?? 0;
              const hasListings = count > 0;

              return (
                <g key={locality}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="2"
                    fill={hasListings ? '#F3F5F4' : '#FFFFFF'}
                    stroke={hasListings ? '#17211F' : '#C5CDCA'}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={node.x + 18}
                    cy={node.y + 24}
                    r="5"
                    fill={hasListings ? '#F2C230' : '#C5CDCA'}
                  />
                  <text
                    x={node.x + 30}
                    y={node.y + 25}
                    dominantBaseline="middle"
                    className="diagram-locality-name"
                  >
                    {locality}
                  </text>
                  <text
                    x={node.x + 16}
                    y={node.y + 72}
                    className="diagram-locality-count"
                  >
                    {count}
                  </text>
                  <text
                    x={node.x + 16}
                    y={node.y + 94}
                    className="diagram-locality-unit"
                  >
                    {count === 1 ? 'listing' : 'listings'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </aside>
  );
}
