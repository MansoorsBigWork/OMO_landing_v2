import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { MAP_GEO } from '../courses/uk-delivery-network/intro/stage/map-geo.ts'
import { coursePath, findOmoship, useLocalizedOmoship } from '../courses/index.ts'
import { useCopy } from '../a11y/i18n.ts'
import '../styles/omoship-tile.css'

const COPY = {
  en: {
    status: { new: 'Not started', active: 'In progress', submitted: 'Submitted', graded: 'Results out' },
    results: 'See your results',
    view: 'View OMOship',
    remote: 'Remote',
    places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'National hub', london: 'London' },
  },
  fr: {
    status: { new: 'Pas commencé', active: 'En cours', submitted: 'Rendu', graded: 'Résultats disponibles' },
    results: 'Voir vos résultats',
    view: 'Voir l’OMOship',
    remote: 'À distance',
    places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'Hub national', london: 'Londres' },
  },
  de: {
    status: { new: 'Nicht begonnen', active: 'In Bearbeitung', submitted: 'Eingereicht', graded: 'Ergebnisse da' },
    results: 'Ihre Ergebnisse ansehen',
    view: 'OMOship ansehen',
    remote: 'Remote',
    places: { sheffield: 'Sheffield', 'milton-keynes': 'Milton Keynes', rugby: 'Nationales Drehkreuz', london: 'London' },
  },
  ar: {
    status: { new: 'لم يبدأ بعد', active: 'قيد التنفيذ', submitted: 'تم التسليم', graded: 'النتائج متاحة' },
    results: 'عرض نتائجك',
    view: 'عرض OMOship',
    remote: 'عن بُعد',
    places: { sheffield: 'شيفيلد', 'milton-keynes': 'ميلتون كينز', rugby: 'المركز الوطني', london: 'لندن' },
  },
  'zh-Hans': {
    status: { new: '未开始', active: '进行中', submitted: '已提交', graded: '结果已出' },
    results: '查看你的结果',
    view: '查看 OMOship',
    remote: '远程',
    places: { sheffield: '谢菲尔德', 'milton-keynes': '米尔顿凯恩斯', rugby: '全国枢纽', london: '伦敦' },
  },
}

/* The OMOship tile on the student portal: a live window onto the course's own
   UK map (the intro page's geography, cropped to the Midlands and the North),
   with the title, the two facts a student weighs first, where they are up to,
   and the way in. Idle, the national hub pulses. On hover a shine sweeps once
   across the whole tile, corner to corner, the trunk routes draw on and a parcel rides
   them. Reduced motion and touch get the finished map. */

const VIEW = { x: 330, y: 555, w: 400, h: 330 } // the window onto the 960 by 1200 stage
const NAMED = ['sheffield', 'milton-keynes', 'rugby', 'london'] // labelled with COPY.places
const LABEL_LIFT = { rugby: -9 } // keeps the hub's label clear of the route that leaves it
const HUB = MAP_GEO.depots.find((d) => d.slug === 'rugby')

const RIDE_PATH = MAP_GEO.routes.r3 // Sheffield to the hub, the longer trunk leg

/* Where the student is with a course, from its enrolment and submission rows.
   The tile shows the key's label in the current language. */
export function courseStatus(summary) {
  if (!summary?.enrolledAt) return { key: 'new' }
  if (summary.submission?.status === 'released') return { key: 'graded' }
  if (summary.submission) return { key: 'submitted' }
  return { key: 'active' }
}

const PARCEL_DELAY_MS = 350 // the routes start drawing first
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* The tile's window onto the course map. `ride` is a ref for the parcel's animateMotion,
   which the tile starts on hover; without it the parcel stays hidden. Also used by the
   employer dashboard's OMOship card. */
export function OmoshipMap({ ride = null }) {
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

/* Employers reuse the tile for their own OMOships: `to` and `ctaLabel` point it at the
   dashboard instead of the course, and `badge` (e.g. "Pilot") replaces the status pill. */
export default function OmoshipTile({ course: source, status, enrolled, to, ctaLabel, badge }) {
  const t = useCopy(COPY)
  const course = useLocalizedOmoship(source)
  const ride = useRef(null) // the SMIL animateMotion element
  const rideTimer = useRef(0)

  useEffect(() => () => window.clearTimeout(rideTimer.current), [])

  function startRide() {
    if (reducedMotion()) return
    window.clearTimeout(rideTimer.current)
    rideTimer.current = window.setTimeout(() => ride.current?.beginElement?.(), PARCEL_DELAY_MS)
  }

  function rest() {
    window.clearTimeout(rideTimer.current)
  }

  const cta = ctaLabel ?? (status?.key === 'graded' ? t.results : enrolled ? course.enrol.continueLabel : t.view)
  const href = to ?? (enrolled ? `${coursePath(course.slug)}/continue` : coursePath(course.slug))
  // Stats are in the same order in every language; the English labels find the commitment
  const english = findOmoship(course.slug)?.course ?? source
  const commitment = course.stats[english.stats.findIndex((s) => s.label === 'Commitment')]?.value

  return (
    <article className="otile" onMouseEnter={startRide} onMouseLeave={rest}>
      <div className="otile-map" aria-hidden="true">
        <OmoshipMap ride={ride} />
        {badge ? (
          <span className="otile-status is-badge">{badge}</span>
        ) : (
          status && <span className={`otile-status is-${status.key}`}>{t.status[status.key]}</span>
        )}
      </div>

      <div className="otile-body">
        <h3 className="otile-title">{course.title}</h3>
        <p className="otile-strap">{course.strapline}</p>
        <div className="otile-foot">
          <ul className="otile-meta">
            <li>{course.sector}</li>
            {commitment && <li>{commitment}</li>}
            <li>{t.remote}</li>
          </ul>
          <Link className="otile-cta" to={href}>
            {cta}
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
      <span className="ot-glare" aria-hidden="true" />
    </article>
  )
}
