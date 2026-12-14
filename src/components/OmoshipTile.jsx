import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useLocalizedOmoship } from '../courses/index.ts'
import { useCopy, useLang } from '../a11y/i18n.ts'
import '../styles/omoship-tile.css'

const COPY = {
  en: {
    status: { new: 'Not started', active: 'In progress', submitted: 'Submitted', graded: 'Results out' },
    results: 'See your results',
    view: 'View OMOship',
    remote: 'Remote',
  },
  fr: {
    status: { new: 'Pas commencé', active: 'En cours', submitted: 'Rendu', graded: 'Résultats disponibles' },
    results: 'Voir vos résultats',
    view: 'Voir l’OMOship',
    remote: 'À distance',
  },
  de: {
    status: { new: 'Nicht begonnen', active: 'In Bearbeitung', submitted: 'Eingereicht', graded: 'Ergebnisse da' },
    results: 'Ihre Ergebnisse ansehen',
    view: 'OMOship ansehen',
    remote: 'Remote',
  },
  ar: {
    status: { new: 'لم يبدأ بعد', active: 'قيد التنفيذ', submitted: 'تم التسليم', graded: 'النتائج متاحة' },
    results: 'عرض نتائجك',
    view: 'عرض OMOship',
    remote: 'عن بُعد',
  },
  'zh-Hans': {
    status: { new: '未开始', active: '进行中', submitted: '已提交', graded: '结果已出' },
    results: '查看你的结果',
    view: '查看 OMOship',
    remote: '远程',
  },
}

/* The OMOship tile on the student dashboard: the OMOship's own artwork (Omoship.TileArt),
   with the title, the two facts a student weighs first, where they are up to,
   and the way in. On hover a shine sweeps once across the whole tile, corner to corner,
   and the artwork's animation starts. Reduced motion and touch get the finished artwork.
   `course` is the Omoship itself. */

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

/* Employers reuse the tile for their own OMOships: `to` and `ctaLabel` point it at the
   dashboard instead of the course, and `badge` (e.g. "Pilot") replaces the status pill. */
export default function OmoshipTile({ course: omoship, status, enrolled, to, ctaLabel, badge }) {
  const t = useCopy(COPY)
  const lang = useLang()
  const course = useLocalizedOmoship(omoship)
  const TileArt = omoship.TileArt
  const ride = useRef(null) // the artwork's SMIL animateMotion element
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
  const href = to ?? (enrolled ? omoship.continuePath : omoship.path())
  const commitment = omoship.commitment(lang)

  return (
    <article className="otile" onMouseEnter={startRide} onMouseLeave={rest}>
      <div className="otile-map" aria-hidden="true">
        <TileArt ride={ride} />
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
