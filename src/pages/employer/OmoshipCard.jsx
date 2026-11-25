import { Link } from 'react-router'
import { OmoshipMap } from '../../components/OmoshipTile.jsx'
import { coursePath, useLocalizedOmoship } from '../../courses/index.ts'
import { useCopy } from '../../a11y/i18n.ts'
import '../../styles/omoship-tile.css'

const COPY = {
  en: {
    pilot: 'Pilot',
    label: 'The OMOship',
    remote: 'Remote',
    tools: 'Tools students use',
    cta: 'Try the OMOship',
    preview: 'Preview only: nothing is saved or scored.',
  },
  fr: {
    pilot: 'Pilote',
    label: 'L’OMOship',
    remote: 'À distance',
    tools: 'Outils utilisés par les étudiants',
    cta: 'Essayer l’OMOship',
    preview: 'Aperçu uniquement : rien n’est enregistré ni noté.',
  },
  de: {
    pilot: 'Pilot',
    label: 'Das OMOship',
    remote: 'Remote',
    tools: 'Tools, die Studierende nutzen',
    cta: 'OMOship ausprobieren',
    preview: 'Nur Vorschau: Nichts wird gespeichert oder bewertet.',
  },
  ar: {
    pilot: 'تجريبي',
    label: 'الـ OMOship',
    remote: 'عن بُعد',
    tools: 'الأدوات التي يستخدمها الطلاب',
    cta: 'جرّب الـ OMOship',
    preview: 'معاينة فقط: لا يُحفظ أي شيء ولا يُقيَّم.',
  },
  'zh-Hans': {
    pilot: '试点',
    label: '这个 OMOship',
    remote: '远程',
    tools: '学生使用的工具',
    cta: '试用 OMOship',
    preview: '仅供预览：所有操作都不会保存或评分。',
  },
}

/* The OMOship students see, as a card beside the dashboard: the course map, what it is and
   what students do in it. The whole card opens the course as a preview (CourseShell): the
   employer can try everything, but nothing they do is saved or scored. */
export default function OmoshipCard({ course: source }) {
  const t = useCopy(COPY)
  const course = useLocalizedOmoship(source)
  // Found by its English label, then read in the current language
  const commitmentIndex = source.stats.findIndex((s) => s.label === 'Commitment')
  const commitment = commitmentIndex >= 0 ? course.stats[commitmentIndex]?.value : null

  return (
    <section className="otile ed-omo-card" aria-labelledby="ed-omo-card-title">
      <div className="otile-map" aria-hidden="true">
        <OmoshipMap />
        <span className="otile-status is-badge">{t.pilot}</span>
      </div>
      <div className="ed-omo-body">
        <span className="ed-label">{t.label}</span>
        <h2 id="ed-omo-card-title" className="otile-title">{course.title}</h2>
        <p className="otile-strap">{course.strapline}</p>
        <ul className="otile-meta">
          <li>{course.sector}</li>
          {commitment && <li>{commitment}</li>}
          <li>{t.remote}</li>
        </ul>
        <ol className="ed-omo-weeks">
          {course.weeks.map((week, index) => (
            <li key={index}>
              <span className="ed-omo-week-label">{week.label}</span>
              <span className="ed-omo-week-title">{week.title}</span>
            </li>
          ))}
        </ol>
        <ul className="ed-omo-tools" aria-label={t.tools}>
          {course.tools.map((tool) => <li key={tool.name}>{tool.name}</li>)}
        </ul>
        <div className="ed-omo-foot">
          <Link className="otile-cta" to={coursePath(course.slug)}>
            {t.cta}
            <svg className="ed-flip-rtl" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <span className="ed-muted ed-small">{t.preview}</span>
        </div>
      </div>
      <span className="ot-glare" aria-hidden="true" />
    </section>
  )
}
