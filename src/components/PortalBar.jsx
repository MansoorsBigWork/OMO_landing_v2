import { Link } from 'react-router'
import logo from '../assets/omo-logo.png'
import ProfileMenu, { EMPLOYER_MENU, STUDENT_MENU } from './ProfileMenu.jsx'
import AccessibilityWidget from '../a11y/AccessibilityWidget.jsx'
import LanguageMenu from '../a11y/LanguageMenu.jsx'
import { useCopy } from '../a11y/i18n.ts'
import { landingPathFor } from '../lib/auth.js'
import '../styles/portal.css'

const COPY = {
  en: { home: 'OMO home', signOut: 'Sign out' },
  fr: { home: 'Accueil OMO', signOut: 'Se déconnecter' },
  de: { home: 'OMO Startseite', signOut: 'Abmelden' },
  ar: { home: 'الصفحة الرئيسية لـ OMO', signOut: 'تسجيل الخروج' },
  'zh-Hans': { home: 'OMO 首页', signOut: '退出登录' },
}

/* The signed-in top bar, shared by the dashboard, the portal, onboarding and
   every course page so the student never loses the way back. Students and
   employers get the round account menu (employers' holds Company details);
   admins get their email and a Sign out button. The language button and the
   floating accessibility widget ride along, so every signed-in page has them.
   Its height is --portal-bar-h; course pages offset their sticky and
   fixed parts by it. */
export default function PortalBar({ user, onSignOut, homeTo = null, menu = null }) {
  const t = useCopy(COPY)
  const showMenu = menu ?? (user?.role === 'student' || user?.role === 'employer')
  const home = homeTo ?? landingPathFor(user)

  return (
    <header className="portal-bar">
      <Link to={home} className="portal-bar-home" aria-label={t.home}>
        <img className="portal-logo" src={logo} alt="OMO" />
      </Link>
      <div className="portal-bar-end">
        <LanguageMenu />
        {showMenu ? (
          <ProfileMenu
            name={user?.fullName || user?.firstName}
            email={user?.email}
            onSignOut={onSignOut}
            items={user?.role === 'employer' ? EMPLOYER_MENU : STUDENT_MENU}
          />
        ) : (
          <div className="portal-user">
            <span className="portal-email ph-no-capture">{user?.email}</span>
            <button type="button" className="portal-signout" onClick={onSignOut}>{t.signOut}</button>
          </div>
        )}
      </div>
      <AccessibilityWidget />
    </header>
  )
}
