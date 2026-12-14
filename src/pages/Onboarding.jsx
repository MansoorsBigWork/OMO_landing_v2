import { useEffect, useId, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { PortalError, PortalHeader, usePortalUser } from '../components/PortalShell.jsx'
import Typeahead from '../components/onboarding/Typeahead.jsx'
import { completeOnboarding, landingPathFor } from '../lib/auth.js'
import { normaliseLinkedIn } from '../lib/linkedin.js'
import { DEGREE_STAGES, localizedOptions } from '../data/student-options.js'
import { fill, useCopy, useLang } from '../a11y/i18n.ts'
import '../styles/portal.css'
import '../styles/onboarding.css'

const MAX_PICKS = 3

const COPY = {
  en: {
    title: 'Get set up — OMO',
    questions: {
      name: 'What’s your name?',
      stage: 'Where are you right now?',
      study: 'Where do you study, and what?',
      yearGraduated: 'When did you graduate?',
      yearFinish: 'When do you finish?',
      goals: 'What are you looking for?',
      sectors: 'Which sectors interest you?',
      linkedin: 'Add your LinkedIn',
    },
    pickMax: 'You can pick up to 3',
    pick: 'Pick up to 3',
    sectorsNote: 'Optional. Pick up to 3',
    linkedinNote: 'Optional. Paste the link to your profile.',
    step: 'Step {n} of {total}',
    progress: 'Onboarding progress',
    firstName: 'First name',
    lastName: 'Last name',
    nameTooLong: '{label} must be 50 characters or fewer',
    nameChars: 'Use letters, spaces, hyphens and apostrophes only',
    university: 'University',
    subject: 'Subject',
    studyHint: 'Start typing, then pick from the list. Not listed? Just type it in full.',
    linkedinLabel: 'LinkedIn profile (optional)',
    back: 'Back',
    skip: 'Skip',
    saving: 'Saving...',
    finish: 'Finish',
    continue: 'Continue',
  },
  fr: {
    title: 'Configuration — OMO',
    questions: {
      name: 'Comment vous appelez-vous ?',
      stage: 'Où en êtes-vous actuellement ?',
      study: 'Où étudiez-vous, et quelle matière ?',
      yearGraduated: 'En quelle année avez-vous obtenu votre diplôme ?',
      yearFinish: 'Quand terminez-vous vos études ?',
      goals: 'Que recherchez-vous ?',
      sectors: 'Quels secteurs vous intéressent ?',
      linkedin: 'Ajoutez votre LinkedIn',
    },
    pickMax: 'Vous pouvez en choisir jusqu’à 3',
    pick: 'Choisissez-en jusqu’à 3',
    sectorsNote: 'Facultatif. Choisissez-en jusqu’à 3',
    linkedinNote: 'Facultatif. Collez le lien vers votre profil.',
    step: 'Étape {n} sur {total}',
    progress: 'Progression de la configuration',
    firstName: 'Prénom',
    lastName: 'Nom',
    nameTooLong: '{label} : 50 caractères maximum',
    nameChars: 'Utilisez uniquement des lettres, des espaces, des traits d’union et des apostrophes',
    university: 'Université',
    subject: 'Matière',
    studyHint: 'Commencez à taper, puis choisissez dans la liste. Absent de la liste ? Saisissez-le en entier.',
    linkedinLabel: 'Profil LinkedIn (facultatif)',
    back: 'Retour',
    skip: 'Passer',
    saving: 'Enregistrement…',
    finish: 'Terminer',
    continue: 'Continuer',
  },
  de: {
    title: 'Einrichtung — OMO',
    questions: {
      name: 'Wie heißen Sie?',
      stage: 'Wo stehen Sie gerade?',
      study: 'Wo und was studieren Sie?',
      yearGraduated: 'Wann haben Sie Ihren Abschluss gemacht?',
      yearFinish: 'Wann schließen Sie ab?',
      goals: 'Wonach suchen Sie?',
      sectors: 'Welche Branchen interessieren Sie?',
      linkedin: 'LinkedIn hinzufügen',
    },
    pickMax: 'Sie können bis zu 3 auswählen',
    pick: 'Wählen Sie bis zu 3 aus',
    sectorsNote: 'Optional. Wählen Sie bis zu 3 aus',
    linkedinNote: 'Optional. Fügen Sie den Link zu Ihrem Profil ein.',
    step: 'Schritt {n} von {total}',
    progress: 'Fortschritt der Einrichtung',
    firstName: 'Vorname',
    lastName: 'Nachname',
    nameTooLong: '{label} darf höchstens 50 Zeichen lang sein',
    nameChars: 'Verwenden Sie nur Buchstaben, Leerzeichen, Bindestriche und Apostrophe',
    university: 'Hochschule',
    subject: 'Studienfach',
    studyHint: 'Beginnen Sie zu tippen und wählen Sie aus der Liste. Nicht dabei? Geben Sie den vollständigen Namen ein.',
    linkedinLabel: 'LinkedIn-Profil (optional)',
    back: 'Zurück',
    skip: 'Überspringen',
    saving: 'Wird gespeichert…',
    finish: 'Fertig',
    continue: 'Weiter',
  },
  ar: {
    title: 'الإعداد — OMO',
    questions: {
      name: 'ما اسمك؟',
      stage: 'في أي مرحلة أنت الآن؟',
      study: 'أين تدرس، وما تخصصك؟',
      yearGraduated: 'متى تخرجت؟',
      yearFinish: 'متى تُنهي دراستك؟',
      goals: 'عمّ تبحث؟',
      sectors: 'ما القطاعات التي تهمك؟',
      linkedin: 'أضف حسابك على LinkedIn',
    },
    pickMax: 'يمكنك اختيار 3 خيارات كحد أقصى',
    pick: 'اختر حتى 3 خيارات',
    sectorsNote: 'اختياري. اختر حتى 3 خيارات',
    linkedinNote: 'اختياري. الصق رابط ملفك الشخصي.',
    step: 'الخطوة {n} من {total}',
    progress: 'تقدّم الإعداد',
    firstName: 'الاسم الأول',
    lastName: 'اسم العائلة',
    nameTooLong: 'يجب ألا يتجاوز {label} 50 حرفًا',
    nameChars: 'استخدم الحروف والمسافات والشرطات والفواصل العليا فقط',
    university: 'الجامعة',
    subject: 'التخصص',
    studyHint: 'ابدأ بالكتابة ثم اختر من القائمة. غير موجود في القائمة؟ اكتبه كاملًا.',
    linkedinLabel: 'ملف LinkedIn الشخصي (اختياري)',
    back: 'رجوع',
    skip: 'تخطي',
    saving: 'جارٍ الحفظ…',
    finish: 'إنهاء',
    continue: 'متابعة',
  },
  'zh-Hans': {
    title: '设置 — OMO',
    questions: {
      name: '你叫什么名字？',
      stage: '你目前处于哪个阶段？',
      study: '你在哪里读书，学什么专业？',
      yearGraduated: '你哪一年毕业的？',
      yearFinish: '你什么时候毕业？',
      goals: '你在寻找什么？',
      sectors: '你对哪些行业感兴趣？',
      linkedin: '添加你的 LinkedIn',
    },
    pickMax: '最多可选 3 项',
    pick: '最多选择 3 项',
    sectorsNote: '可选。最多选择 3 项',
    linkedinNote: '可选。粘贴你的个人主页链接。',
    step: '第 {n} 步，共 {total} 步',
    progress: '设置进度',
    firstName: '名',
    lastName: '姓',
    nameTooLong: '{label}不能超过 50 个字符',
    nameChars: '只能使用字母、空格、连字符和撇号',
    university: '大学',
    subject: '专业',
    studyHint: '开始输入，然后从列表中选择。列表中没有？直接输入全称即可。',
    linkedinLabel: 'LinkedIn 个人主页（可选）',
    back: '返回',
    skip: '跳过',
    saving: '正在保存…',
    finish: '完成',
    continue: '继续',
  },
}

// Letters in any language (with accents), spaces, hyphens and apostrophes; must contain a letter
const NAME_PATTERN = /^[\p{L}\p{M} '’-]*\p{L}[\p{L}\p{M} '’-]*$/u

function nameError(value, label, t) {
  const trimmed = value.trim()
  if (!trimmed) return ''
  if (trimmed.length > 50) return fill(t.nameTooLong, { label })
  if (!NAME_PATTERN.test(trimmed)) return t.nameChars
  return ''
}

function yearOptions(stage) {
  const now = new Date().getFullYear()
  const years = stage === 'graduated' ? [now - 3, now - 2, now - 1, now] : Array.from({ length: 7 }, (_, i) => now + i)
  return years.filter((year) => year >= 2020 && year <= 2040) // the range the database accepts
}

function track(event, properties) {
  // Step numbers only: never names, links or answers
  window.posthog?.capture?.(event, properties)
}

const EMPTY = {
  firstName: '',
  lastName: '',
  stage: '',
  university: { name: '', code: null },
  subject: { name: '', code: null },
  year: null,
  goals: [],
  sectors: [],
  linkedin: '',
}

function TextField({ label, error, ...inputProps }) {
  const id = useId()
  return (
    <div className="ob-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && <p className="ob-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

function Choices({ type, name, options, isChecked, isDisabled, onToggle, labelledBy, describedBy }) {
  return (
    <fieldset className="ob-choices" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      {options.map(([value, label]) => (
        <label key={value} className="ob-choice">
          <input
            type={type}
            name={name}
            value={value}
            checked={isChecked(value)}
            disabled={isDisabled?.(value)}
            onChange={() => onToggle(value)}
          />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  )
}

export default function Onboarding() {
  const navigate = useNavigate()
  const { user, loadError, handleSignOut } = usePortalUser()
  const t = useCopy(COPY)
  const lang = useLang()
  const { STAGES, GOALS, SECTORS } = localizedOptions(lang)
  const [answers, setAnswers] = useState(EMPTY)
  const [stepIndex, setStepIndex] = useState(0)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [linkedinTouched, setLinkedinTouched] = useState(false)
  const [reference, setReference] = useState({ providers: null, subjects: null })
  const headingRef = useRef(null)
  const headingId = useId()
  const noteId = useId()

  const isDegree = DEGREE_STAGES.includes(answers.stage)
  const steps = ['name', 'stage', ...(answers.stage && !isDegree ? [] : ['study']), 'year', 'goals', 'sectors', 'linkedin']
  const step = steps[stepIndex]
  const isLast = stepIndex === steps.length - 1

  useEffect(() => {
    document.title = t.title
  }, [t])

  // The search lists ship with the app but only load here
  useEffect(() => {
    let current = true
    Promise.all([import('../data/uk-providers.json'), import('../data/hecos.json')]).then(([providers, subjects]) => {
      if (!current) return
      setReference({
        providers: providers.default.map(({ ukprn, name }) => ({ code: ukprn, name })),
        subjects: subjects.default,
      })
    })
    return () => {
      current = false
    }
  }, [])

  // Each new screen: move focus to its question and record the step number
  const ready = user !== undefined
  useEffect(() => {
    if (!ready) return
    headingRef.current?.focus()
    track('onboarding_step_viewed', { step: stepIndex + 1 })
  }, [stepIndex, ready])

  function update(changes) {
    setAnswers((previous) => ({ ...previous, ...changes }))
    setSaveError('')
  }

  function toggle(key, value) {
    const picked = answers[key]
    if (picked.includes(value)) update({ [key]: picked.filter((v) => v !== value) })
    else if (key === 'sectors' && value === 'not_sure') update({ sectors: ['not_sure'] })
    else if (picked.length < MAX_PICKS) update({ [key]: [...picked, value] })
  }

  const firstNameError = nameError(answers.firstName, t.firstName, t)
  const lastNameError = nameError(answers.lastName, t.lastName, t)
  const years = yearOptions(answers.stage)
  const linkedin = normaliseLinkedIn(answers.linkedin)

  const valid = {
    name: answers.firstName.trim() && answers.lastName.trim() && !firstNameError && !lastNameError,
    stage: Boolean(answers.stage),
    study: [answers.university.name, answers.subject.name].every((v) => v.trim().length >= 2 && v.trim().length <= 150),
    year: years.includes(answers.year),
    goals: answers.goals.length >= 1 && answers.goals.length <= MAX_PICKS,
    sectors: answers.sectors.length <= MAX_PICKS,
    linkedin: !linkedin.error,
  }[step]

  async function save(linkedinUrl) {
    setSaving(true)
    setSaveError('')
    try {
      await completeOnboarding({
        p_first_name: answers.firstName.trim(),
        p_last_name: answers.lastName.trim(),
        p_education_stage: answers.stage,
        p_university: isDegree ? answers.university.name.trim() : null,
        p_university_ukprn: isDegree ? answers.university.code : null,
        p_subject_name: isDegree ? answers.subject.name.trim() : null,
        p_subject_code: isDegree ? answers.subject.code : null,
        p_graduation_year: answers.year,
        p_goals: answers.goals,
        p_sectors: answers.sectors.length ? answers.sectors : null,
        p_linkedin_url: linkedinUrl,
      })
      track('onboarding_completed')
      navigate('/omoships', { replace: true })
    } catch (error) {
      setSaveError(error.message)
      setSaving(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!valid || saving) return
    if (isLast) save(linkedin.value)
    else setStepIndex((index) => index + 1)
  }

  function skip() {
    if (step === 'sectors') {
      update({ sectors: [] })
      setStepIndex((index) => index + 1)
    } else {
      update({ linkedin: '' })
      save(null)
    }
  }

  if (loadError && !import.meta.env.DEV) return <PortalError message={loadError} onSignOut={handleSignOut} />
  if (user === undefined && !loadError) return <div className="portal" aria-busy="true" />
  // Local dev only: preview the flow without signing in. Production still requires login.
  if (user === null && !import.meta.env.DEV) return <Navigate to="/login" replace />
  if (user && (user.role !== 'student' || user.onboardingCompleted)) return <Navigate to={landingPathFor(user)} replace />

  const questions = {
    ...t.questions,
    year: answers.stage === 'graduated' ? t.questions.yearGraduated : t.questions.yearFinish,
  }
  const notes = {
    goals: answers.goals.length >= MAX_PICKS ? t.pickMax : t.pick,
    sectors: answers.sectors.length >= MAX_PICKS ? t.pickMax : t.sectorsNote,
    linkedin: t.linkedinNote,
  }

  return (
    <div className="portal">
      {/* The dashboard would only send them straight back here, so the logo stays on this page */}
      <PortalHeader email={user?.email ?? 'Preview'} homeTo="/onboarding" onSignOut={handleSignOut} />

      <main className="ob-main">
        <form className="ob-card" onSubmit={handleSubmit} noValidate>
          <div className="ob-progress">
            <p>{fill(t.step, { n: stepIndex + 1, total: steps.length })}</p>
            <div
              className="ob-progress-bar"
              role="progressbar"
              aria-label={t.progress}
              aria-valuemin={1}
              aria-valuemax={steps.length}
              aria-valuenow={stepIndex + 1}
            >
              <span style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} />
            </div>
          </div>

          <h1 id={headingId} ref={headingRef} tabIndex={-1}>{questions[step]}</h1>
          {notes[step] && <p className="ob-note" id={noteId} aria-live="polite">{notes[step]}</p>}

          {/* answers stay out of session recordings */}
          <div className="ob-body ph-no-capture">
            {step === 'name' && (
              <>
                <TextField
                  label={t.firstName}
                  autoComplete="given-name"
                  maxLength={60}
                  value={answers.firstName}
                  onChange={(e) => update({ firstName: e.target.value })}
                  error={firstNameError}
                />
                <TextField
                  label={t.lastName}
                  autoComplete="family-name"
                  maxLength={60}
                  value={answers.lastName}
                  onChange={(e) => update({ lastName: e.target.value })}
                  error={lastNameError}
                />
              </>
            )}

            {step === 'stage' && (
              <Choices
                type="radio"
                name="stage"
                options={STAGES}
                labelledBy={headingId}
                isChecked={(value) => answers.stage === value}
                onToggle={(value) => update({ stage: value })}
              />
            )}

            {step === 'study' && (
              <>
                <Typeahead
                  label={t.university}
                  hint={t.studyHint}
                  options={reference.providers}
                  loading={!reference.providers}
                  value={answers.university}
                  onChange={(university) => update({ university })}
                />
                <Typeahead
                  label={t.subject}
                  hint={t.studyHint}
                  options={reference.subjects}
                  loading={!reference.subjects}
                  value={answers.subject}
                  onChange={(subject) => update({ subject })}
                />
              </>
            )}

            {step === 'year' && (
              <Choices
                type="radio"
                name="year"
                options={years.map((year) => [year, String(year)])}
                labelledBy={headingId}
                isChecked={(value) => answers.year === value}
                onToggle={(value) => update({ year: value })}
              />
            )}

            {step === 'goals' && (
              <Choices
                type="checkbox"
                name="goals"
                options={GOALS}
                labelledBy={headingId}
                describedBy={noteId}
                isChecked={(value) => answers.goals.includes(value)}
                isDisabled={(value) => answers.goals.length >= MAX_PICKS && !answers.goals.includes(value)}
                onToggle={(value) => toggle('goals', value)}
              />
            )}

            {step === 'sectors' && (
              <Choices
                type="checkbox"
                name="sectors"
                options={SECTORS}
                labelledBy={headingId}
                describedBy={noteId}
                isChecked={(value) => answers.sectors.includes(value)}
                isDisabled={(value) =>
                  !answers.sectors.includes(value) &&
                  (answers.sectors.includes('not_sure') || answers.sectors.length >= MAX_PICKS)
                }
                onToggle={(value) => toggle('sectors', value)}
              />
            )}

            {step === 'linkedin' && (
              <TextField
                label={t.linkedinLabel}
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="linkedin.com/in/yourname"
                value={answers.linkedin}
                onChange={(e) => update({ linkedin: e.target.value })}
                onBlur={() => setLinkedinTouched(true)}
                error={linkedinTouched ? linkedin.error : ''}
              />
            )}
          </div>

          {saveError && <p className="ob-save-error" role="alert">{saveError}</p>}

          <div className="ob-actions">
            {stepIndex > 0 && (
              <button type="button" className="ob-btn ob-btn-secondary" onClick={() => setStepIndex((i) => i - 1)} disabled={saving}>
                {t.back}
              </button>
            )}
            {(step === 'sectors' || step === 'linkedin') && (
              <button type="button" className="ob-btn ob-btn-ghost" onClick={skip} disabled={saving}>
                {t.skip}
              </button>
            )}
            <button type="submit" className="ob-btn ob-btn-primary" disabled={!valid || saving}>
              {isLast ? (saving ? t.saving : t.finish) : t.continue}
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
