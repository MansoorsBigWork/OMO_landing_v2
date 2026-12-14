import { useEffect, useMemo } from 'react'
import { Link, Navigate, NavLink, useOutletContext } from 'react-router'
import PortalBar from '../../components/PortalBar.jsx'
import SiteFooter from '../../components/SiteFooter.jsx'
import { landingPathFor } from '../../lib/auth.js'
import { useCopy, useLang } from '../../a11y/i18n.ts'
import { omoships } from '../../courses/index.ts'
import { SampleCohortSource } from '../../employer/CohortSource.ts'
import { EmployerDashboard } from '../../employer/EmployerDashboard.ts'
import '../../styles/portal.css'
import '../../styles/omoships.css'
import '../../styles/employer.css'

const COPY = {
  en: {
    overview: 'Overview',
    analytics: 'Analytics',
    sample: 'Sample data',
    demoTitle: 'Demo account.',
    demoBody: 'You’re seeing sample students. Real candidates appear here once your OMOship is running with OMO.',
    back: 'Your OMOships',
    footer: { contact: 'Contact Us', privacy: 'Privacy Policy', home: 'OMO Home' },
  },
  fr: {
    overview: 'Vue d’ensemble',
    analytics: 'Analyses',
    sample: 'Données d’exemple',
    demoTitle: 'Compte de démonstration.',
    demoBody: 'Vous voyez des étudiants fictifs. Les vrais candidats apparaîtront ici dès que votre OMOship sera lancé avec OMO.',
    back: 'Vos OMOships',
    footer: { contact: 'Nous contacter', privacy: 'Politique de confidentialité', home: 'Accueil OMO' },
  },
  de: {
    overview: 'Übersicht',
    analytics: 'Analysen',
    sample: 'Beispieldaten',
    demoTitle: 'Demokonto.',
    demoBody: 'Sie sehen Beispielstudierende. Echte Kandidatinnen und Kandidaten erscheinen hier, sobald Ihr OMOship mit OMO läuft.',
    back: 'Ihre OMOships',
    footer: { contact: 'Kontakt', privacy: 'Datenschutzerklärung', home: 'OMO Startseite' },
  },
  ar: {
    overview: 'نظرة عامة',
    analytics: 'التحليلات',
    sample: 'بيانات تجريبية',
    demoTitle: 'حساب تجريبي.',
    demoBody: 'أنت ترى طلابًا تجريبيين. سيظهر المرشحون الحقيقيون هنا بمجرد تشغيل OMOship الخاص بك مع OMO.',
    back: 'OMOships الخاصة بك',
    footer: { contact: 'تواصل معنا', privacy: 'سياسة الخصوصية', home: 'الصفحة الرئيسية لـ OMO' },
  },
  'zh-Hans': {
    overview: '概览',
    analytics: '分析',
    sample: '示例数据',
    demoTitle: '演示账户。',
    demoBody: '你看到的是示例学生。你的 OMOship 与 OMO 正式开展后，真实候选人会显示在这里。',
    back: '你的 OMOships',
    footer: { contact: '联系我们', privacy: '隐私政策', home: 'OMO 首页' },
  },
}

/* Where the employer pages get their students. Sample students for now; real ones will come
   from a CohortSource that reads student_profiles, enrolments and submission_results. */
const source = new SampleCohortSource()

/* The employer's OMOships, from the course registry: those the source has students for */
export function useEmployerOmoships() {
  return omoships.filter((omoship) => source.has(omoship))
}

/* The dashboard for one of the employer's OMOships (an EmployerDashboard), or null when the
   slug isn't one of theirs. */
export function useEmployerDashboard(slug) {
  const omoship = useEmployerOmoships().find((mine) => mine.slug === slug)
  return useMemo(() => (omoship ? EmployerDashboard.open(omoship, source) : null), [omoship])
}

/* The OMOship's title in the current language */
export function useOmoshipTitle(omoship) {
  const lang = useLang()
  return omoship?.copy(lang).title
}

/* Top bar and notices shared by every employer page; company details and log out are in the
   account menu. Inside an OMOship (`omoship`) the bar below holds its Overview / Analytics
   tabs, a back link sits above the page (to the OMOships unless `back` says otherwise) and
   the OMO footer closes it. `omoship` is the Omoship itself. Only employers get in. */
export default function EmployerFrame({ title, omoship, back, children }) {
  const { user, signOut } = useOutletContext() // RequireAuth has already loaded a signed-in user
  const isSample = source.isSample
  const t = useCopy(COPY)
  const omoshipTitle = useOmoshipTitle(omoship)
  const footerLinks = [
    { href: 'mailto:buildingomo@gmail.com', label: t.footer.contact },
    { to: '/privacypolicies', label: t.footer.privacy },
    { to: '/', label: t.footer.home },
  ]

  useEffect(() => {
    document.title = `${title} — OMO`
  }, [title])

  // No rubber-band pull past the top or bottom of the page (trackpads, phones)
  useEffect(() => {
    document.documentElement.classList.add('no-overscroll')
    return () => document.documentElement.classList.remove('no-overscroll')
  }, [])

  if (user.role !== 'employer') return <Navigate to={landingPathFor(user)} replace />

  const base = omoship?.dashboardPath()

  return (
    <div className="portal ed">
      <PortalBar user={user} onSignOut={signOut} />
      {omoship && (
        <nav className="ed-tabs" aria-label={omoshipTitle}>
          <div className="ed-tabs-inner">
            <NavLink to={base} end className="ed-tab">{t.overview}</NavLink>
            <NavLink to={`${base}/analytics`} className="ed-tab">{t.analytics}</NavLink>
            {isSample && <span className="ed-sample-tag">{t.sample}</span>}
          </div>
        </nav>
      )}

      <main className="ed-main">
        {!user.isVerified && (
          <p className="ed-notice" role="status">
            <strong>{t.demoTitle}</strong> {t.demoBody}
          </p>
        )}
        {omoship && (
          <Link className="ed-back" to={back?.to ?? '/portal'}>
            <span className="ed-back-arrow" aria-hidden="true">←</span> {back?.label ?? t.back}
          </Link>
        )}
        {children}
      </main>

      {omoship && (
        <footer className="om-footer">
          <SiteFooter links={footerLinks} />
        </footer>
      )}
    </div>
  )
}
