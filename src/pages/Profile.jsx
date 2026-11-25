import { useEffect } from 'react'
import { Link, Navigate, useOutletContext } from 'react-router'
import PortalBar from '../components/PortalBar.jsx'
import StudentProfileCard from '../components/StudentProfileCard.jsx'
import { landingPathFor } from '../lib/auth.js'
import { useCopy } from '../a11y/i18n.ts'
import '../styles/portal.css'

const COPY = {
  en: { title: 'Your profile — OMO', back: 'Back to your OMOships' },
  fr: { title: 'Votre profil — OMO', back: 'Retour à vos OMOships' },
  de: { title: 'Ihr Profil — OMO', back: 'Zurück zu Ihren OMOships' },
  ar: { title: 'ملفك الشخصي — OMO', back: 'العودة إلى OMOships الخاصة بك' },
  'zh-Hans': { title: '你的个人资料 — OMO', back: '返回你的 OMOships' },
}

/* A student's profile page, reached from the account menu. Employers and admins
   have their details on the portal, so they are sent there. */
export default function Profile() {
  const { user, signOut, updateUser } = useOutletContext()
  const t = useCopy(COPY)

  useEffect(() => {
    document.title = t.title
  }, [t])

  if (user.role !== 'student') return <Navigate to="/portal" replace />

  return (
    <div className="portal">
      <PortalBar user={user} onSignOut={signOut} />
      <main className="portal-main profile-main">
        <p className="profile-back">
          <Link to={landingPathFor(user)}>{t.back}</Link>
        </p>
        <StudentProfileCard user={user} onSaved={updateUser} />
      </main>
    </div>
  )
}
