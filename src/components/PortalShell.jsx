import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import PortalBar from './PortalBar.jsx'
import { getCurrentUser, onSignedOut, signOut } from '../lib/auth.js'
import { useCopy } from '../a11y/i18n.ts'

const ERROR_COPY = {
  en: { title: 'Something went wrong', lead: 'We couldn’t load your account.', signOut: 'Sign out' },
  fr: { title: 'Une erreur s’est produite', lead: 'Nous n’avons pas pu charger votre compte.', signOut: 'Se déconnecter' },
  de: { title: 'Etwas ist schiefgelaufen', lead: 'Ihr Konto konnte nicht geladen werden.', signOut: 'Abmelden' },
  ar: { title: 'حدث خطأ ما', lead: 'تعذّر علينا تحميل حسابك.', signOut: 'تسجيل الخروج' },
  'zh-Hans': { title: '出了点问题', lead: '我们无法加载你的账户。', signOut: '退出登录' },
}

/* Loads the signed-in user for pages behind the login.
   user is undefined while loading and null when signed out. */
export function usePortalUser() {
  const navigate = useNavigate()
  const [user, setUser] = useState()
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let current = true
    getCurrentUser()
      .then((found) => {
        if (current) setUser(found)
      })
      .catch((error) => {
        if (current) setLoadError(error.message)
      })
    return () => {
      current = false
    }
  }, [])

  // Leave if the session ends elsewhere (signed out in another tab, expired login)
  useEffect(() => onSignedOut(() => navigate('/login', { replace: true })), [navigate])

  async function handleSignOut() {
    await signOut()
    navigate('/login', { replace: true })
  }

  return { user, loadError, handleSignOut }
}

/* Kept for the dashboard and onboarding pages, which load the user themselves.
   `profile` shows the round account menu instead of the email and Sign out button.
   The logo goes to the student's OMOships dashboard, never out to the public landing page. */
export function PortalHeader({ email, name, profile, onSignOut, homeTo = '/omoships' }) {
  return <PortalBar user={{ email, fullName: name }} menu={Boolean(profile)} homeTo={homeTo} onSignOut={onSignOut} />
}

/* Shown when the signed-in user can't be loaded. `message` is the underlying error, as given. */
export function PortalError({ message, onSignOut }) {
  const t = useCopy(ERROR_COPY)
  return (
    <div className="portal">
      <main className="portal-main">
        <h1>{t.title}</h1>
        <p className="portal-intro">{t.lead} {message}</p>
        <button type="button" className="portal-signout portal-error-action" onClick={onSignOut}>
          {t.signOut}
        </button>
      </main>
    </div>
  )
}
