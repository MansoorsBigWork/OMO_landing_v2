import { useEffect } from 'react'
import { Link, Navigate, NavLink, useOutletContext } from 'react-router'
import PortalBar from '../../components/PortalBar.jsx'
import SiteFooter from '../../components/SiteFooter.jsx'
import { landingPathFor } from '../../lib/auth.js'
import { useCopy } from '../../a11y/i18n.ts'
import { omoships, useLocalizedOmoship } from '../../courses/index.ts'
import { SAMPLE_NOW, SAMPLE_OMOSHIP, SAMPLE_STUDENTS } from '../../employer/sampleData.js'
import '../../styles/portal.css'
import '../../styles/omoships.css'
import '../../styles/employer.css'

export const dashboardPath = (slug) => `/portal/dashboard/${slug}`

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

/* The employer's OMOships and their students. Sample data for now; real students will come
   from student_profiles, enrolments and submission_results, built into the same shape.
   `now` is the date the figures are measured to (fixed for the sample). */
export function useEmployerData(slug) {
  const omoship = slug && slug !== SAMPLE_OMOSHIP.slug ? null : SAMPLE_OMOSHIP
  return { omoship, students: SAMPLE_STUDENTS, now: SAMPLE_NOW, isSample: true }
}

/* The OMOship's title in the current language, from the course registry when it has the course */
export function useOmoshipTitle(omoship) {
  const course = omoships.find((c) => c.slug === omoship?.slug)
  const localized = useLocalizedOmoship(course ?? omoships[0])
  return course ? localized.title : omoship?.title
}

/* Top bar and notices shared by every employer page; company details and log out are in the
   account menu. Inside an OMOship (`omoship`) the bar below holds its Overview / Analytics
   tabs, a back link sits above the page (to the OMOships unless `back` says otherwise) and
   the OMO footer closes it. Only employers get in. */
export default function EmployerFrame({ title, omoship, back, children }) {
  const { user, signOut } = useOutletContext() // RequireAuth has already loaded a signed-in user
  const { isSample } = useEmployerData()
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

  const base = omoship && dashboardPath(omoship.slug)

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
