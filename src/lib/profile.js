import { supabase } from './supabase.js'
import { copyFor, getLang } from '../a11y/i18n.ts'

/* Student profile edits and CV storage. The CV file itself lives in the private
   `cvs` bucket at <user_id>/<filename>; only that path goes in the database.
   Errors are thrown with a message that's safe to show on screen. */

export const BIO_MAX = 1000
export const CV_MAX_BYTES = 5 * 1024 * 1024
export const GRADUATION_YEARS = Array.from({ length: 21 }, (_, i) => 2020 + i) // matches the database check

const BUCKET = 'cvs'

const COPY = {
  en: {
    notSetUp: 'Sign-in isn’t set up yet, so your profile can’t be saved.',
    name: 'Your name could not be saved.',
    profile: 'Your profile could not be saved.',
    cvUpload: 'Your CV could not be uploaded.',
    cvRecord: 'Your CV was uploaded but could not be saved to your profile.',
    cvRemove: 'Your CV could not be removed.',
    cvOpen: 'Your CV could not be opened.',
  },
  fr: {
    notSetUp: 'La connexion n’est pas encore configurée : votre profil ne peut pas être enregistré.',
    name: 'Votre nom n’a pas pu être enregistré.',
    profile: 'Votre profil n’a pas pu être enregistré.',
    cvUpload: 'Votre CV n’a pas pu être téléversé.',
    cvRecord: 'Votre CV a été téléversé, mais n’a pas pu être ajouté à votre profil.',
    cvRemove: 'Votre CV n’a pas pu être supprimé.',
    cvOpen: 'Votre CV n’a pas pu être ouvert.',
  },
  de: {
    notSetUp: 'Die Anmeldung ist noch nicht eingerichtet, daher kann Ihr Profil nicht gespeichert werden.',
    name: 'Ihr Name konnte nicht gespeichert werden.',
    profile: 'Ihr Profil konnte nicht gespeichert werden.',
    cvUpload: 'Ihr Lebenslauf konnte nicht hochgeladen werden.',
    cvRecord: 'Ihr Lebenslauf wurde hochgeladen, konnte aber nicht in Ihrem Profil gespeichert werden.',
    cvRemove: 'Ihr Lebenslauf konnte nicht entfernt werden.',
    cvOpen: 'Ihr Lebenslauf konnte nicht geöffnet werden.',
  },
  ar: {
    notSetUp: 'لم يتم إعداد تسجيل الدخول بعد، لذا لا يمكن حفظ ملفك الشخصي.',
    name: 'تعذّر حفظ اسمك.',
    profile: 'تعذّر حفظ ملفك الشخصي.',
    cvUpload: 'تعذّر رفع سيرتك الذاتية.',
    cvRecord: 'تم رفع سيرتك الذاتية لكن تعذّر حفظها في ملفك الشخصي.',
    cvRemove: 'تعذّرت إزالة سيرتك الذاتية.',
    cvOpen: 'تعذّر فتح سيرتك الذاتية.',
  },
  'zh-Hans': {
    notSetUp: '登录功能尚未设置，因此无法保存你的个人资料。',
    name: '无法保存你的姓名。',
    profile: '无法保存你的个人资料。',
    cvUpload: '无法上传你的简历。',
    cvRecord: '你的简历已上传，但无法保存到个人资料中。',
    cvRemove: '无法删除你的简历。',
    cvOpen: '无法打开你的简历。',
  },
}

function client() {
  if (!supabase) throw new Error(copyFor(COPY).notSetUp)
  return supabase
}

/* `key` names the message in COPY. Supabase's own messages are in English, so other
   languages always get the translated message. */
function fail(error, key) {
  if (import.meta.env.DEV) console.warn('[profile]', error)
  const fallback = copyFor(COPY)[key]
  throw new Error(getLang() === 'en' ? error?.message || fallback : fallback)
}

/* Saves the editable fields. Empty optional values are stored as null. */
export async function saveStudentProfile(userId, { fullName, university, subject, graduationYear, bio, linkedinUrl }) {
  const db = client()
  const firstName = fullName.split(/\s+/)[0]
  const profile = await db.from('profiles').update({ full_name: fullName, first_name: firstName }).eq('id', userId)
  if (profile.error) fail(profile.error, 'name')

  const details = await db
    .from('student_profiles')
    .update({
      university,
      subject_name: subject,
      graduation_year: graduationYear,
      bio: bio || null,
      linkedin_url: linkedinUrl || null,
    })
    .eq('id', userId)
  if (details.error) fail(details.error, 'profile')
}

/* Keeps a file name readable but safe as an object key */
function safeFileName(name) {
  const trimmed = name.trim().replace(/[^\w.() -]+/g, '-').replace(/\s+/g, ' ')
  return trimmed.toLowerCase().endsWith('.pdf') ? trimmed : `${trimmed}.pdf`
}

/* Uploads a CV, replacing the previous file, and records its path. Resolves to the new path. */
export async function uploadCv(userId, file, previousPath) {
  const db = client()
  const path = `${userId}/${safeFileName(file.name)}`

  const upload = await db.storage.from(BUCKET).upload(path, file, { upsert: true, contentType: 'application/pdf' })
  if (upload.error) fail(upload.error, 'cvUpload')

  const record = await db.from('student_profiles').update({ cv_path: path }).eq('id', userId)
  if (record.error) fail(record.error, 'cvRecord')

  // One file per student: drop the old object once the new one is recorded
  if (previousPath && previousPath !== path) await db.storage.from(BUCKET).remove([previousPath])
  return path
}

export async function removeCv(userId, path) {
  const db = client()
  const record = await db.from('student_profiles').update({ cv_path: null }).eq('id', userId)
  if (record.error) fail(record.error, 'cvRemove')
  if (path) await db.storage.from(BUCKET).remove([path])
}

/* A short-lived link to view the CV; files are never public */
export async function cvViewUrl(path) {
  const { data, error } = await client().storage.from(BUCKET).createSignedUrl(path, 60)
  if (error) fail(error, 'cvOpen')
  return data.signedUrl
}

export const cvFileName = (path) => (path ? path.slice(path.indexOf('/') + 1) : '')
