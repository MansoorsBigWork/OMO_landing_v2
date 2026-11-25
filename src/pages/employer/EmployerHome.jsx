import { useState } from 'react'
import { useOutletContext } from 'react-router'
import EmployerFrame, { dashboardPath, useEmployerData } from './EmployerFrame.jsx'
import OmoshipTile from '../../components/OmoshipTile.jsx'
import { omoships } from '../../courses/index.ts'
import { fill, useCopy } from '../../a11y/i18n.ts'
import '../../styles/omoships.css'

const CONTACT = 'mailto:buildingomo@gmail.com?subject=Build%20our%20own%20OMOship'

const COPY = {
  en: {
    title: 'Your OMOships',
    eyebrow: 'Employer portal',
    welcome: 'Welcome',
    welcomeName: 'Welcome, {name}',
    lede: 'Open an OMOship to see its leaderboard and analytics.',
    heading: 'YOUR OMOSHIPS',
    live: '{count} live',
    cta: 'Open dashboard',
    badge: 'Pilot',
    build: 'Build your own OMOship',
    buildBody:
      'Turn a real problem from your business into a remote project. Students do the work, OMO grades it against your criteria, and you get a ranked leaderboard of who can actually do the job.',
    talk: 'Talk to OMO',
    close: 'Close',
  },
  fr: {
    title: 'Vos OMOships',
    eyebrow: 'Espace employeur',
    welcome: 'Bienvenue',
    welcomeName: 'Bienvenue, {name}',
    lede: 'Ouvrez un OMOship pour consulter son classement et ses analyses.',
    heading: 'VOS OMOSHIPS',
    live: '{count} en cours',
    cta: 'Ouvrir le tableau de bord',
    badge: 'Pilote',
    build: 'Créez votre propre OMOship',
    buildBody:
      'Transformez un vrai problème de votre entreprise en projet à distance. Les étudiants réalisent le travail, OMO l’évalue selon vos critères, et vous obtenez un classement de celles et ceux qui savent vraiment faire le métier.',
    talk: 'Parler à OMO',
    close: 'Fermer',
  },
  de: {
    title: 'Ihre OMOships',
    eyebrow: 'Arbeitgeberportal',
    welcome: 'Willkommen',
    welcomeName: 'Willkommen, {name}',
    lede: 'Öffnen Sie ein OMOship, um Rangliste und Analysen zu sehen.',
    heading: 'IHRE OMOSHIPS',
    live: '{count} aktiv',
    cta: 'Dashboard öffnen',
    badge: 'Pilot',
    build: 'Eigenes OMOship erstellen',
    buildBody:
      'Machen Sie aus einem echten Problem Ihres Unternehmens ein Remote-Projekt. Studierende erledigen die Arbeit, OMO bewertet sie nach Ihren Kriterien, und Sie erhalten eine Rangliste derer, die die Aufgabe wirklich beherrschen.',
    talk: 'Mit OMO sprechen',
    close: 'Schließen',
  },
  ar: {
    title: 'OMOships الخاصة بك',
    eyebrow: 'بوابة أصحاب العمل',
    welcome: 'مرحبًا',
    welcomeName: 'مرحبًا، {name}',
    lede: 'افتح OMOship لعرض لوحة الترتيب والتحليلات الخاصة به.',
    heading: 'OMOships الخاصة بك',
    live: '{count} نشط',
    cta: 'فتح لوحة التحكم',
    badge: 'تجريبي',
    build: 'أنشئ OMOship خاصًا بك',
    buildBody:
      'حوّل مشكلة حقيقية في عملك إلى مشروع عن بُعد. ينجز الطلاب العمل، وتقيّمه OMO وفق معاييرك، وتحصل على لوحة ترتيب تبيّن من يستطيع أداء العمل فعلًا.',
    talk: 'تحدّث إلى OMO',
    close: 'إغلاق',
  },
  'zh-Hans': {
    title: '你的 OMOships',
    eyebrow: '雇主门户',
    welcome: '欢迎',
    welcomeName: '欢迎，{name}',
    lede: '打开一个 OMOship，查看其排行榜和分析。',
    heading: '你的 OMOSHIPS',
    live: '{count} 个进行中',
    cta: '打开仪表板',
    badge: '试点',
    build: '打造你自己的 OMOship',
    buildBody:
      '把你业务中的真实问题变成一个远程项目。学生完成工作，OMO 按你的标准评分，你会得到一份排行榜，看清谁真正能胜任这份工作。',
    talk: '联系 OMO',
    close: '关闭',
  },
}

/* The empty slot beside an employer's OMOships. Click it to find out about building one. */
function BuildCard({ t }) {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <button type="button" className="ed-build" onClick={() => setOpen(true)} aria-label={t.build}>
        <span className="ed-build-plus" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28">
            <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </button>
    )
  }

  return (
    <section className="ed-build is-open" aria-labelledby="ed-build-title">
      <h3 id="ed-build-title" className="ed-build-title">{t.build}</h3>
      <p>{t.buildBody}</p>
      <div className="ed-build-actions">
        <a className="ed-btn ed-btn-primary" href={CONTACT}>{t.talk}</a>
        <button type="button" className="ed-btn" onClick={() => setOpen(false)}>{t.close}</button>
      </div>
    </section>
  )
}

export default function EmployerHome() {
  const { user } = useOutletContext()
  const { omoship } = useEmployerData()
  const t = useCopy(COPY)
  const firstName = user.firstName || user.fullName?.trim().split(/\s+/)[0]
  // The employer's OMOships, from the course registry: the pilot for now
  const mine = omoships.filter((course) => course.slug === omoship.slug)

  return (
    <EmployerFrame title={t.title}>
      <div className="ed-head">
        <div>
          <span className="ed-eyebrow">{t.eyebrow}</span>
          <h1 className="ed-h1 ph-no-capture">{firstName ? fill(t.welcomeName, { name: firstName }) : t.welcome}</h1>
          <p className="ed-lede">{t.lede}</p>
        </div>
      </div>

      <section aria-labelledby="ed-omoships-title">
        <div className="om-section-head">
          <h2 id="ed-omoships-title">{t.heading}</h2>
          <span className="om-count">{fill(t.live, { count: mine.length })}</span>
        </div>
        <div className="om-grid">
          {mine.map((course) => (
            <OmoshipTile
              key={course.slug}
              course={course}
              to={dashboardPath(course.slug)}
              ctaLabel={t.cta}
              badge={t.badge}
            />
          ))}
          <BuildCard t={t} />
        </div>
      </section>
    </EmployerFrame>
  )
}
