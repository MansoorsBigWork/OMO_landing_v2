import { copyFor } from '../a11y/i18n.ts'

const COPY = {
  en: { invalid: 'Enter your LinkedIn profile link, like linkedin.com/in/yourname' },
  fr: { invalid: 'Saisissez le lien de votre profil LinkedIn, par exemple linkedin.com/in/votrenom' },
  de: { invalid: 'Geben Sie den Link zu Ihrem LinkedIn-Profil ein, zum Beispiel linkedin.com/in/ihrname' },
  ar: { invalid: 'أدخل رابط ملفك الشخصي على LinkedIn، مثل linkedin.com/in/yourname' },
  'zh-Hans': { invalid: '请输入你的 LinkedIn 个人主页链接，例如 linkedin.com/in/yourname' },
}

/* Turns whatever the student typed into https://www.linkedin.com/in/<handle>, dropping query strings and
   trailing slashes. Returns { value } (null when blank) or { error } with a message to show. */
export function normaliseLinkedIn(input) {
  const raw = (input ?? '').trim()
  if (!raw) return { value: null }

  let url
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    return { error: copyFor(COPY).invalid }
  }

  const host = url.hostname.toLowerCase()
  const isLinkedIn = host === 'linkedin.com' || host.endsWith('.linkedin.com')
  const match = url.pathname.match(/^\/in\/([A-Za-z0-9_%-]{3,100})\/?$/)
  if (!isLinkedIn || !match) {
    return { error: copyFor(COPY).invalid }
  }
  return { value: `https://www.linkedin.com/in/${match[1]}` }
}
