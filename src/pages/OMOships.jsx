import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router'
import { PortalError, PortalHeader, usePortalUser } from '../components/PortalShell.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { omoships } from '../courses/index.ts'
import OmoshipTile, { courseStatus } from '../components/OmoshipTile.jsx'
import { loadCourseSummaries } from '../courses/shared/lib/progressStore.ts'
import { markWelcomed } from '../lib/auth.js'
import { firstVisitGreeting, greeting } from '../lib/greeting.js'
import { fill, useCopy, useLang } from '../a11y/i18n.ts'
import '../styles/portal.css'
import '../styles/omoships.css'

/* Live OMOships come from the course registry in src/courses; each renders as an OmoshipTile */

const COPY = {
  en: {
    title: 'OMOships — OMO',
    soon: {
      'green-grid': { title: 'The Green Grid: Forecasting Britain’s Energy Demand', skills: ['Data analysis', 'Python', 'Forecasting'] },
      'high-street': { title: 'Back to the High Street: Rethinking Local Retail', skills: ['Market research', 'UX design', 'Presenting'] },
    },
    milestones: ['Not started', 'In progress', 'Submitted', 'Results out'],
    progress: 'Progress',
    progressText: '{label}, {done} of {total} steps',
    skills: 'Skills gained',
    comingSoon: 'OMOship coming soon',
    count: '{live} live · {soon} coming soon',
    footer: { contact: 'Contact Us', privacy: 'Privacy Policy', home: 'OMO Home' },
  },
  fr: {
    title: 'OMOships — OMO',
    soon: {
      'green-grid': { title: 'The Green Grid : prévoir la demande énergétique du Royaume-Uni', skills: ['Analyse de données', 'Python', 'Prévision'] },
      'high-street': { title: 'Back to the High Street : repenser le commerce de proximité', skills: ['Études de marché', 'Design UX', 'Prise de parole'] },
    },
    milestones: ['Pas commencé', 'En cours', 'Rendu', 'Résultats disponibles'],
    progress: 'Progression',
    progressText: '{label}, étape {done} sur {total}',
    skills: 'Compétences acquises',
    comingSoon: 'OMOship bientôt disponible',
    count: '{live} en cours · {soon} bientôt disponibles',
    footer: { contact: 'Nous contacter', privacy: 'Politique de confidentialité', home: 'Accueil OMO' },
  },
  de: {
    title: 'OMOships — OMO',
    soon: {
      'green-grid': { title: 'The Green Grid: Den Energiebedarf Großbritanniens vorhersagen', skills: ['Datenanalyse', 'Python', 'Prognosen'] },
      'high-street': { title: 'Back to the High Street: Den lokalen Einzelhandel neu denken', skills: ['Marktforschung', 'UX-Design', 'Präsentieren'] },
    },
    milestones: ['Nicht begonnen', 'In Bearbeitung', 'Eingereicht', 'Ergebnisse da'],
    progress: 'Fortschritt',
    progressText: '{label}, Schritt {done} von {total}',
    skills: 'Erworbene Kompetenzen',
    comingSoon: 'OMOship demnächst verfügbar',
    count: '{live} aktiv · {soon} demnächst',
    footer: { contact: 'Kontakt', privacy: 'Datenschutzerklärung', home: 'OMO Startseite' },
  },
  ar: {
    title: 'OMOships — OMO',
    soon: {
      'green-grid': { title: 'The Green Grid: التنبؤ بالطلب على الطاقة في بريطانيا', skills: ['تحليل البيانات', 'Python', 'التنبؤ'] },
      'high-street': { title: 'Back to the High Street: إعادة التفكير في متاجر التجزئة المحلية', skills: ['أبحاث السوق', 'تصميم تجربة المستخدم', 'العرض والتقديم'] },
    },
    milestones: ['لم يبدأ بعد', 'قيد التنفيذ', 'تم التسليم', 'النتائج متاحة'],
    progress: 'التقدم',
    progressText: '{label}، الخطوة {done} من {total}',
    skills: 'المهارات المكتسبة',
    comingSoon: 'OMOship قريبًا',
    count: 'متاحة الآن: {live} · قريبًا: {soon}',
    footer: { contact: 'تواصل معنا', privacy: 'سياسة الخصوصية', home: 'الصفحة الرئيسية لـ OMO' },
  },
  'zh-Hans': {
    title: 'OMOships — OMO',
    soon: {
      'green-grid': { title: 'The Green Grid：预测英国的能源需求', skills: ['数据分析', 'Python', '预测'] },
      'high-street': { title: 'Back to the High Street：重新思考本地零售', skills: ['市场调研', '用户体验设计', '演示表达'] },
    },
    milestones: ['未开始', '进行中', '已提交', '结果已出'],
    progress: '进度',
    progressText: '{label}，已完成 {done}/{total} 步',
    skills: '可获得的技能',
    comingSoon: 'OMOship 即将推出',
    count: '{live} 个进行中 · {soon} 个即将推出',
    footer: { contact: '联系我们', privacy: '隐私政策', home: 'OMO 首页' },
  },
}

// Teasers shown blurred behind a wrench until they're announced (titles and skills in COPY.soon);
// the images are random placeholders
const COMING_SOON = [
  { id: 'green-grid', image: 'https://picsum.photos/seed/omo-green-grid/800/480' },
  { id: 'high-street', image: 'https://picsum.photos/seed/omo-high-street/800/480' },
]

function Spanner() {
  return (
    <svg className="om-spanner" viewBox="-1 -1 26 26" aria-hidden="true">
      <path
        d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"
        fill="#fff" stroke="#1A1A1A" strokeWidth="1.1" strokeLinejoin="round"
      />
    </svg>
  )
}

const RING_RADIUS = 20
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

/* Milestones the database records for each course: enrolled, submitted, results released.
   The count of milestones reached also picks the label from COPY.milestones. */
const MILESTONES = 3
function courseMilestone(summary) {
  if (summary?.submission?.status === 'released') return 3
  if (summary?.submission) return 2
  if (summary?.enrolledAt) return 1
  return 0
}

function ProgressRing({ summary }) {
  const t = useCopy(COPY)
  const done = courseMilestone(summary)
  const label = t.milestones[done]
  const percent = (done / MILESTONES) * 100
  return (
    <div className="om-progress">
      <svg
        className="om-ring"
        viewBox="0 0 48 48"
        role="progressbar"
        aria-label={t.progress}
        aria-valuemin={0}
        aria-valuemax={MILESTONES}
        aria-valuenow={done}
        aria-valuetext={fill(t.progressText, { label, done, total: MILESTONES })}
      >
        <circle className="om-ring-track" cx="24" cy="24" r={RING_RADIUS} />
        <circle
          className={`om-ring-value${percent === 0 ? ' is-empty' : ''}`}
          cx="24"
          cy="24"
          r={RING_RADIUS}
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - percent / 100)}
        />
        <text x="24" y="24" dominantBaseline="central" textAnchor="middle">{done}/{MILESTONES}</text>
      </svg>
      <span className="om-progress-label">{label}</span>
    </div>
  )
}

function CardBody({ title, skills, summary, media }) {
  const t = useCopy(COPY)
  return (
    <>
      <div className="om-media">
        {media}
        <div className="om-skills">
          <span className="om-skills-label">{t.skills}</span>
          <ul>
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      </div>
      <div className="om-body">
        <h3 className="om-title">{title}</h3>
        <ProgressRing summary={summary} />
      </div>
    </>
  )
}

function ComingSoonCard({ id, image }) {
  const t = useCopy(COPY)
  return (
    <article className="om-card om-card-soon" aria-label={t.comingSoon}>
      <div className="om-soon-blur" aria-hidden="true">
        <CardBody {...t.soon[id]} media={<img className="om-photo" src={image} alt="" />} />
      </div>
      <div className="om-soon-overlay">
        <Spanner />
      </div>
    </article>
  )
}

const footerLinks = (labels) => [
  { href: 'mailto:buildingomo@gmail.com', label: labels.contact },
  { to: '/privacypolicies', label: labels.privacy },
  { to: '/', label: labels.home },
]

function today(lang) {
  return new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { weekday: 'long', day: 'numeric', month: 'long' })
}

export default function OMOships() {
  const { user, loadError, handleSignOut } = usePortalUser()
  const t = useCopy(COPY)
  const lang = useLang()

  useEffect(() => {
    document.title = t.title
  }, [t])

  // No rubber-band bounce past the footer (trackpads, phones); other pages keep the default
  useEffect(() => {
    document.documentElement.classList.add('no-overscroll')
    return () => document.documentElement.classList.remove('no-overscroll')
  }, [])

  // Students still onboarding are about to be redirected, so their first visit hasn't happened yet
  const needsOnboarding = user?.role === 'student' && !user.onboardingCompleted
  const firstVisit = Boolean(user) && !user.welcomedAt && !needsOnboarding

  // Picked once per page load (and again on a language change), so it doesn't change on re-render
  const heading = useMemo(
    () => (user === undefined ? '' : firstVisit ? firstVisitGreeting(user.firstName) : greeting(user?.firstName)),
    [user, firstVisit, lang], // lang isn't read here, but the helpers use it to pick the language
  )

  useEffect(() => {
    if (firstVisit) markWelcomed().catch(() => {})
  }, [firstVisit])

  // Where the student is with each course; tiles show "Not started" until this loads or if it fails
  const [summaries, setSummaries] = useState({})
  useEffect(() => {
    if (!user?.id) return
    let current = true
    loadCourseSummaries(user.id)
      .then((found) => {
        if (current) setSummaries(found)
      })
      .catch(() => {})
    return () => {
      current = false
    }
  }, [user?.id])

  if (loadError && !import.meta.env.DEV) return <PortalError message={loadError} onSignOut={handleSignOut} />
  if (user === undefined && !loadError) return <div className="portal" aria-busy="true" />
  // Local dev only: preview the page without signing in. Production still requires login.
  if (user === null && !import.meta.env.DEV) return <Navigate to="/login" replace />
  if (needsOnboarding) return <Navigate to="/onboarding" replace />

  return (
    <div className="portal om">
      <PortalHeader
        profile
        name={user ? user.fullName || user.firstName : 'Preview Student'}
        email={user?.email}
        onSignOut={handleSignOut}
      />

      <main className="portal-main om-main">
        <div className="om-intro">
          <p className="om-date">{today(lang)}</p>
          <h1 className="om-greeting ph-no-capture">{heading || '\u00A0'}</h1>
        </div>

        <section aria-labelledby="om-section-title">
          <div className="om-section-head">
            <h2 id="om-section-title">OMOSHIPS</h2>
            <span className="om-count">{fill(t.count, { live: omoships.length, soon: COMING_SOON.length })}</span>
          </div>
          <div className="om-grid">
            {omoships.map((course) => (
              <OmoshipTile
                key={course.slug}
                course={course}
                status={courseStatus(summaries[course.slug])}
                enrolled={Boolean(summaries[course.slug]?.enrolledAt)}
              />
            ))}
            {COMING_SOON.map(({ id, image }) => <ComingSoonCard key={id} id={id} image={image} />)}
          </div>
        </section>
      </main>

      <footer className="om-footer">
        <SiteFooter links={footerLinks(t.footer)} />
      </footer>
    </div>
  )
}
