import { useState } from 'react'
import { fill, useCopy, useLang } from '../../a11y/i18n.ts'
import { intlLocale } from '../../employer/labels.js'

/* The employer dashboard's line chart. Series colours (validated for colour-blind separation
   and contrast) live in employer.css as --ed-enrolled and --ed-submitted. The plot keeps its
   left-to-right time axis in Arabic too. */

const SERIES = [
  { key: 'enrolled', className: 'is-enrolled' },
  { key: 'submitted', className: 'is-submitted' },
]

const COPY = {
  en: {
    series: { enrolled: 'Signed up', submitted: 'Finished' },
    // {n} figures beside each line and in the tooltip
    counts: { enrolled: '{n} signed up', submitted: '{n} finished' },
    empty: 'No sign-ups yet.',
    summary: 'By {date}: {enrolled} signed up and {submitted} finished',
    students: 'Students',
    table: 'View as a table',
    date: 'Date',
  },
  fr: {
    series: { enrolled: 'Inscrits', submitted: 'Terminé' },
    counts: { enrolled: 'Inscrits : {n}', submitted: 'Terminé : {n}' },
    empty: 'Aucune inscription pour l’instant.',
    summary: 'Au {date} : {enrolled} inscrits et {submitted} ayant terminé',
    students: 'Étudiants',
    table: 'Afficher sous forme de tableau',
    date: 'Date',
  },
  de: {
    series: { enrolled: 'Angemeldet', submitted: 'Abgeschlossen' },
    counts: { enrolled: 'Angemeldet: {n}', submitted: 'Abgeschlossen: {n}' },
    empty: 'Noch keine Anmeldungen.',
    summary: 'Bis {date}: {enrolled} angemeldet und {submitted} abgeschlossen',
    students: 'Studierende',
    table: 'Als Tabelle anzeigen',
    date: 'Datum',
  },
  ar: {
    series: { enrolled: 'المسجلون', submitted: 'أنهوا' },
    counts: { enrolled: 'المسجلون: {n}', submitted: 'أنهوا: {n}' },
    empty: 'لا توجد تسجيلات بعد.',
    summary: 'حتى {date}: {enrolled} مسجلًا و{submitted} أنهوا',
    students: 'الطلاب',
    table: 'العرض كجدول',
    date: 'التاريخ',
  },
  'zh-Hans': {
    series: { enrolled: '已报名', submitted: '已完成' },
    counts: { enrolled: '已报名 {n}', submitted: '已完成 {n}' },
    empty: '暂无报名。',
    summary: '截至 {date}：{enrolled} 人报名，{submitted} 人完成',
    students: '学生',
    table: '以表格查看',
    date: '日期',
  },
}

/* Running totals over time: everyone who has signed up, and everyone who has finished
   (handed in their project and video). Hover for any day. `compact` is the Overview's
   smaller version, without the table view. */
export function SignupsChart({ points, compact = false }) {
  const [hover, setHover] = useState(null)
  const t = useCopy(COPY)
  const lang = useLang()
  if (!points.length) return <p className="ed-muted">{t.empty}</p>

  const shortDate = (key) =>
    new Date(`${key}T00:00:00Z`).toLocaleDateString(intlLocale(lang), { day: 'numeric', month: 'short', timeZone: 'UTC' })

  const W = compact ? 760 : 1180
  const H = compact ? 230 : 320
  const pad = { top: 22, right: compact ? 104 : 120, bottom: 30, left: 40 }
  const innerW = W - pad.left - pad.right
  const innerH = H - pad.top - pad.bottom
  const max = Math.max(1, ...points.map((p) => p.enrolled))
  const niceMax = Math.max(5, Math.ceil(max / 5) * 5)
  const x = (i) => pad.left + (points.length > 1 ? (i / (points.length - 1)) * innerW : innerW / 2)
  const y = (v) => pad.top + innerH - (v / niceMax) * innerH
  const labelEvery = Math.max(1, Math.ceil(points.length / (compact ? 5 : 8)))
  const last = points[points.length - 1]

  function handleMove(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const px = ((event.clientX - box.left) / box.width) * W
    const index = Math.round(((px - pad.left) / innerW) * (points.length - 1))
    setHover(Math.max(0, Math.min(points.length - 1, index)))
  }
  const point = hover === null ? null : points[hover]

  return (
    <div className={`ed-chart${compact ? ' is-compact' : ''}`}>
      <ul className="ed-legend" aria-hidden="true">
        {SERIES.map((s) => <li key={s.key} className={s.className}>{t.series[s.key]}</li>)}
      </ul>
      <div className="ed-chart-plot">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={fill(t.summary, { date: shortDate(last.date), enrolled: last.enrolled, submitted: last.submitted })}
          onMouseMove={handleMove}
          onMouseLeave={() => setHover(null)}
        >
          {[0, niceMax / 2, niceMax].map((tick) => (
            <g key={tick}>
              <line className="ed-grid" x1={pad.left} x2={pad.left + innerW} y1={y(tick)} y2={y(tick)} />
              <text className="ed-axis" x={pad.left - 8} y={y(tick)} textAnchor="end" dominantBaseline="central">{tick}</text>
            </g>
          ))}
          <text className="ed-axis" x={pad.left - 8} y={pad.top - 10} textAnchor="end">{t.students}</text>
          {points.map((p, i) =>
            i % labelEvery === 0 || i === points.length - 1 ? (
              <text key={p.date} className="ed-axis" x={x(i)} y={H - 8} textAnchor="middle">{shortDate(p.date)}</text>
            ) : null,
          )}
          {SERIES.map((s) => (
            <g key={s.key} className={s.className}>
              <polyline className="ed-line" points={points.map((p, i) => `${x(i)},${y(p[s.key])}`).join(' ')} />
              <circle className="ed-dot" cx={x(points.length - 1)} cy={y(last[s.key])} r="4" />
              <text className="ed-direct" x={x(points.length - 1) + 10} y={y(last[s.key])} dominantBaseline="central">
                {fill(t.counts[s.key], { n: last[s.key] })}
              </text>
            </g>
          ))}
          {point && (
            <g>
              <line className="ed-crosshair" x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} />
              {SERIES.map((s) => (
                <circle key={s.key} className={`ed-dot ${s.className}`} cx={x(hover)} cy={y(point[s.key])} r="4" />
              ))}
            </g>
          )}
          <rect x={pad.left} y={pad.top} width={innerW} height={innerH} fill="transparent" />
        </svg>
        {point && (
          <div
            className="ed-tooltip"
            dir="auto"
            style={{ left: `${(x(hover) / W) * 100}%`, transform: `translateX(${hover > points.length / 2 ? '-105%' : '5%'})` }}
          >
            <strong>{shortDate(point.date)}</strong>
            <span className="is-enrolled">{fill(t.counts.enrolled, { n: point.enrolled })}</span>
            <span className="is-submitted">{fill(t.counts.submitted, { n: point.submitted })}</span>
          </div>
        )}
      </div>
      {!compact && (
        <details className="ed-table-view">
          <summary>{t.table}</summary>
          <table>
            <thead><tr><th scope="col">{t.date}</th><th scope="col">{t.series.enrolled}</th><th scope="col">{t.series.submitted}</th></tr></thead>
            <tbody>
              {points.map((p) => (
                <tr key={p.date}><td>{shortDate(p.date)}</td><td>{p.enrolled}</td><td>{p.submitted}</td></tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </div>
  )
}
