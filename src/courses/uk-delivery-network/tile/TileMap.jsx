import { MAP_GEO } from '../intro/stage/map-geo.ts'
import { useCopy } from '../../../a11y/i18n.ts'

/* The Last Mile's tile artwork (LastMileOmoship.TileArt): a live window onto the course's own
   UK map, the intro page's geography cropped to the Midlands and the North. Idle, the national
   hub pulses; on hover the tile draws the trunk routes on and a parcel rides them. Styled by
   styles/omoship-tile.css. */

const COPY = {
  en: { places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'National hub', london: 'London' } },
  fr: { places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'Hub national', london: 'Londres' } },
  de: { places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'Nationales Drehkreuz', london: 'London' } },
  ar: { places: { sheffield: 'شيفيلد', 'milton-keynes': 'ميلتون كينز', rugby: 'المركز الوطني', london: 'لندن' } },
  'zh-Hans': { places: { sheffield: '谢菲尔德', 'milton-keynes': '米尔顿凯恩斯', rugby: '全国枢纽', london: '伦敦' } },
}

const VIEW = { x: 330, y: 555, w: 400, h: 330 } // the window onto the 960 by 1200 stage
const NAMED = ['sheffield', 'milton-keynes', 'rugby', 'london'] // labelled with COPY.places
const LABEL_LIFT = { rugby: -9 } // keeps the hub's label clear of the route that leaves it
const HUB = MAP_GEO.depots.find((d) => d.slug === 'rugby')

const RIDE_PATH = MAP_GEO.routes.r3 // Sheffield to the hub, the longer trunk leg

/* `ride` is a ref for the parcel's animateMotion, which the tile starts on hover; without it
   the parcel stays hidden (the employer dashboard's OMOship card). */
export default function TileMap({ ride = null }) {
  const t = useCopy(COPY)
  return (
    <svg
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
      preserveAspectRatio="xMidYMid slice"
      focusable="false"
    >
      {/* Sea: three bathymetry steps around the coast, as on the intro stage */}
      <path d={`${MAP_GEO.land} ${MAP_GEO.ireland}`} className="ot-bathy ot-bathy-1" />
      <path d={`${MAP_GEO.land} ${MAP_GEO.ireland}`} className="ot-bathy ot-bathy-2" />
      <path d={`${MAP_GEO.land} ${MAP_GEO.ireland}`} className="ot-bathy ot-bathy-3" />
      <path d={MAP_GEO.ireland} className="ot-land ot-land-ie" />
      <path d={MAP_GEO.land} className="ot-land" />
      {MAP_GEO.hills.map((h, i) => (
        <g key={i} transform={`rotate(-20 ${h.x} ${h.y})`}>
          <ellipse cx={h.x} cy={h.y} rx={h.r} ry={h.r * 0.78} className="ot-hill" />
          <ellipse cx={h.x + h.r * 0.1} cy={h.y - h.r * 0.05} rx={h.r * 0.52} ry={h.r * 0.4} className="ot-hill-2" />
        </g>
      ))}
      {MAP_GEO.motorways.map((d, i) => (
        <path key={`e${i}`} d={d} className="ot-motorway-edge" />
      ))}
      {MAP_GEO.motorways.map((d, i) => (
        <path key={`m${i}`} d={d} className="ot-motorway" />
      ))}
      <path d={MAP_GEO.land} className="ot-coast" />
      <path d={MAP_GEO.ireland} className="ot-coast ot-coast-ie" />

      {/* Trunk routes: drawn on hover, from the hub outwards */}
      <path d={MAP_GEO.routes.r3} pathLength="1" className="ot-route" />
      <path d={MAP_GEO.routes.r2} pathLength="1" className="ot-route ot-route-2" />

      {/* The hub's idle pulse */}
      {HUB && (
        <>
          <circle cx={HUB.x} cy={HUB.y} r="6" className="ot-pulse" />
          <circle cx={HUB.x} cy={HUB.y} r="6" className="ot-pulse ot-pulse-2" />
        </>
      )}

      {/* The parcel: an amber marker that rides the trunk route on hover */}
      <g className="ot-parcel">
        <circle r="5.5" />
        <animateMotion
          ref={ride}
          dur="2.4s"
          begin="indefinite"
          fill="freeze"
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.45 0 0.3 1"
          path={RIDE_PATH}
        />
      </g>

      {/* Depots, sized as the intro sizes them; the story's three are named */}
      {MAP_GEO.depots.map((d) => (
        <g key={d.slug} className={`ot-depot${NAMED.includes(d.slug) ? ' is-named' : ''}`}>
          <circle cx={d.x} cy={d.y} r={2.4 + d.size * 1.1} />
          {NAMED.includes(d.slug) && (
            <text x={d.x + (d.side === 'l' ? -9 : 9)} y={d.y + 3 + d.dy + (LABEL_LIFT[d.slug] ?? 0)} textAnchor={d.side === 'l' ? 'end' : 'start'}>
              {t.places[d.slug]}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
