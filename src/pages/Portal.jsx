import { useEffect } from 'react'
import { Navigate, useOutletContext } from 'react-router'
import PortalBar from '../components/PortalBar.jsx'
import { landingPathFor } from '../lib/auth.js'
import EmployerHome from './employer/EmployerHome.jsx'
import { fill, useCopy } from '../a11y/i18n.ts'
import '../styles/portal.css'

/* Copy for the admin portal (students and employers have their own pages) */
const COPY = {
  en: {
    title: 'Portal — OMO',
    tag: '// {role} portal',
    roles: { admin: 'Admin' },
    welcomeNamed: 'Welcome, {name}',
    welcome: 'Welcome',
    intro: 'Review employers waiting for approval and manage accounts.',
    verification: ['Employer verification', 'Employers waiting for approval will be listed here.'],
    submissions: ['OMOship submissions', 'Submissions are marked with the mark_submission function in Supabase for now. A review screen will appear here.'],
    accounts: ['Accounts', 'Student and employer accounts will be listed here.'],
  },
  fr: {
    title: 'Portail — OMO',
    tag: '// Portail {role}',
    roles: { admin: 'admin' },
    welcomeNamed: 'Bienvenue, {name}',
    welcome: 'Bienvenue',
    intro: 'Examinez les employeurs en attente de validation et gérez les comptes.',
    verification: ['Vérification des employeurs', 'Les employeurs en attente de validation apparaîtront ici.'],
    submissions: ['Rendus des OMOships', 'Pour l’instant, les rendus sont notés avec la fonction mark_submission dans Supabase. Un écran d’évaluation apparaîtra ici.'],
    accounts: ['Comptes', 'Les comptes des étudiants et des employeurs apparaîtront ici.'],
  },
  de: {
    title: 'Portal — OMO',
    tag: '// {role}-Portal',
    roles: { admin: 'Admin' },
    welcomeNamed: 'Willkommen, {name}',
    welcome: 'Willkommen',
    intro: 'Prüfen Sie Arbeitgeber, die auf Freigabe warten, und verwalten Sie Konten.',
    verification: ['Arbeitgeberprüfung', 'Arbeitgeber, die auf Freigabe warten, werden hier aufgeführt.'],
    submissions: ['OMOship-Einreichungen', 'Einreichungen werden vorerst mit der Funktion mark_submission in Supabase bewertet. Hier erscheint später eine Bewertungsansicht.'],
    accounts: ['Konten', 'Konten von Studierenden und Arbeitgebern werden hier aufgeführt.'],
  },
  ar: {
    title: 'البوابة — OMO',
    tag: '// بوابة {role}',
    roles: { admin: 'المشرف' },
    welcomeNamed: 'مرحبًا يا {name}',
    welcome: 'مرحبًا',
    intro: 'راجع أصحاب العمل الذين ينتظرون الموافقة وأدر الحسابات.',
    verification: ['التحقق من أصحاب العمل', 'ستظهر هنا قائمة أصحاب العمل الذين ينتظرون الموافقة.'],
    submissions: ['تسليمات OMOship', 'تُقيَّم التسليمات حاليًا باستخدام الدالة mark_submission في Supabase. ستظهر هنا شاشة للمراجعة.'],
    accounts: ['الحسابات', 'ستظهر هنا حسابات الطلاب وأصحاب العمل.'],
  },
  'zh-Hans': {
    title: '门户 — OMO',
    tag: '// {role}门户',
    roles: { admin: '管理员' },
    welcomeNamed: '欢迎，{name}',
    welcome: '欢迎',
    intro: '审核等待批准的雇主并管理账户。',
    verification: ['雇主审核', '等待批准的雇主将在这里列出。'],
    submissions: ['OMOship 提交', '目前提交内容通过 Supabase 中的 mark_submission 函数评分。审核页面将在这里提供。'],
    accounts: ['账户', '学生和雇主账户将在这里列出。'],
  },
}

function PlaceholderCard({ title, children }) {
  return (
    <section className="portal-card portal-card-placeholder">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  )
}

export default function Portal() {
  const { user, signOut } = useOutletContext() // RequireAuth has already loaded a signed-in user
  const t = useCopy(COPY)

  useEffect(() => {
    document.title = t.title
  }, [t])

  // Students only ever see their dashboard (or onboarding); this page is for employers and admins
  if (user.role === 'student') return <Navigate to={landingPathFor(user)} replace />
  if (user.role === 'employer') return <EmployerHome />

  const firstName = user.firstName || user.fullName?.trim().split(/\s+/)[0]

  return (
    <div className="portal">
      <PortalBar user={user} onSignOut={signOut} />

      <main className="portal-main">
        <span className="portal-tag">{fill(t.tag, { role: t.roles[user.role] ?? 'OMO' })}</span>
        <h1 className="ph-no-capture">{firstName ? fill(t.welcomeNamed, { name: firstName }) : t.welcome}</h1>
        {user.role === 'admin' && <p className="portal-intro">{t.intro}</p>}

        <div className="portal-grid">
          {user.role === 'admin' && (
            <>
              {[t.verification, t.submissions, t.accounts].map(([title, body]) => (
                <PlaceholderCard key={title} title={title}>{body}</PlaceholderCard>
              ))}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
