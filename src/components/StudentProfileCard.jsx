import { useEffect, useId, useRef, useState } from 'react'
import { UK_UNIVERSITIES } from '../data/universities.js'
import { DEGREE_SUBJECTS, subjectLabel } from '../data/degree-subjects.js'
import {
  BIO_MAX,
  CV_MAX_BYTES,
  GRADUATION_YEARS,
  cvFileName,
  cvViewUrl,
  removeCv,
  saveStudentProfile,
  uploadCv,
} from '../lib/profile.js'
import { normaliseLinkedIn } from '../lib/linkedin.js'
import { fill, useCopy, useLang } from '../a11y/i18n.ts'

/* The student's profile card: what employers will see, and the form to fill it in.
   Name, university, course and graduation year are required. Bio, LinkedIn and CV
   are optional but recommended, since verified employers browse these profiles. */

const OTHER = '__other__'

/* Each language's copy: `ui` for the card and form, `labels` for the fields, `errors` for
   validation, `placeholders` for the inputs. */
const COPY = {
  en: {
    ui: {
      title: 'Your profile',
      employers: 'Verified employers can see this profile when they look for students.',
      incomplete: 'A few details are missing. Employers only see complete profiles.',
      edit: 'Edit profile',
      complete: 'Complete your profile',
      save: 'Save profile',
      saving: 'Saving…',
      cancel: 'Cancel',
      recommended: 'Recommended',
      empty: 'Not added yet',
      select: 'Select…',
      other: 'Other (type it in)',
      typedIn: '{label}, typed in',
      view: 'View',
      replace: 'Replace CV',
      upload: 'Upload CV (PDF, up to 5 MB)',
      remove: 'Remove',
      chosen: 'Ready to upload:',
      removing: 'Will be removed when you save',
      saved: 'Profile saved.',
    },
    labels: {
      name: 'Name',
      fullName: 'Full name',
      university: 'University',
      subject: 'Course',
      graduationYear: 'Graduation year',
      bio: 'Bio',
      linkedinUrl: 'LinkedIn',
      cv: 'CV',
    },
    errors: {
      fullName: 'Enter your name.',
      university: 'Choose your university, or pick Other and type it in.',
      subject: 'Choose your course, or pick Other and type it in.',
      graduationYear: 'Choose the year you graduate.',
      bio: 'Keep your bio to {max} characters.',
      cvType: 'Your CV needs to be a PDF.',
      cvSize: 'Your CV needs to be 5 MB or smaller.',
    },
    placeholders: {
      university: 'Your university',
      subject: 'Your course',
      bio: 'A few lines on what you’re studying, what you’ve built, and what you want to work on.',
    },
  },
  fr: {
    ui: {
      title: 'Votre profil',
      employers: 'Les employeurs vérifiés peuvent voir ce profil lorsqu’ils recherchent des étudiants.',
      incomplete: 'Il manque quelques informations. Les employeurs ne voient que les profils complets.',
      edit: 'Modifier le profil',
      complete: 'Compléter votre profil',
      save: 'Enregistrer le profil',
      saving: 'Enregistrement…',
      cancel: 'Annuler',
      recommended: 'Recommandé',
      empty: 'Pas encore renseigné',
      select: 'Sélectionner…',
      other: 'Autre (à saisir)',
      typedIn: '{label}, saisie manuelle',
      view: 'Voir',
      replace: 'Remplacer le CV',
      upload: 'Téléverser un CV (PDF, 5 Mo maximum)',
      remove: 'Supprimer',
      chosen: 'Prêt à téléverser :',
      removing: 'Sera supprimé à l’enregistrement',
      saved: 'Profil enregistré.',
    },
    labels: {
      name: 'Nom',
      fullName: 'Nom complet',
      university: 'Université',
      subject: 'Formation',
      graduationYear: 'Année d’obtention du diplôme',
      bio: 'Présentation',
      linkedinUrl: 'LinkedIn',
      cv: 'CV',
    },
    errors: {
      fullName: 'Saisissez votre nom.',
      university: 'Choisissez votre université, ou sélectionnez Autre et saisissez-la.',
      subject: 'Choisissez votre formation, ou sélectionnez Autre et saisissez-la.',
      graduationYear: 'Choisissez votre année d’obtention du diplôme.',
      bio: 'Votre présentation doit faire {max} caractères maximum.',
      cvType: 'Votre CV doit être au format PDF.',
      cvSize: 'Votre CV ne doit pas dépasser 5 Mo.',
    },
    placeholders: {
      university: 'Votre université',
      subject: 'Votre formation',
      bio: 'Quelques lignes sur ce que vous étudiez, ce que vous avez réalisé et ce sur quoi vous voulez travailler.',
    },
  },
  de: {
    ui: {
      title: 'Ihr Profil',
      employers: 'Verifizierte Arbeitgeber können dieses Profil sehen, wenn sie nach Studierenden suchen.',
      incomplete: 'Es fehlen noch einige Angaben. Arbeitgeber sehen nur vollständige Profile.',
      edit: 'Profil bearbeiten',
      complete: 'Profil vervollständigen',
      save: 'Profil speichern',
      saving: 'Wird gespeichert…',
      cancel: 'Abbrechen',
      recommended: 'Empfohlen',
      empty: 'Noch nicht angegeben',
      select: 'Auswählen…',
      other: 'Sonstiges (selbst eingeben)',
      typedIn: '{label}, selbst eingegeben',
      view: 'Ansehen',
      replace: 'Lebenslauf ersetzen',
      upload: 'Lebenslauf hochladen (PDF, bis 5 MB)',
      remove: 'Entfernen',
      chosen: 'Bereit zum Hochladen:',
      removing: 'Wird beim Speichern entfernt',
      saved: 'Profil gespeichert.',
    },
    labels: {
      name: 'Name',
      fullName: 'Vollständiger Name',
      university: 'Hochschule',
      subject: 'Studiengang',
      graduationYear: 'Abschlussjahr',
      bio: 'Kurzprofil',
      linkedinUrl: 'LinkedIn',
      cv: 'Lebenslauf',
    },
    errors: {
      fullName: 'Geben Sie Ihren Namen ein.',
      university: 'Wählen Sie Ihre Hochschule aus oder wählen Sie Sonstiges und geben Sie sie ein.',
      subject: 'Wählen Sie Ihren Studiengang aus oder wählen Sie Sonstiges und geben Sie ihn ein.',
      graduationYear: 'Wählen Sie Ihr Abschlussjahr aus.',
      bio: 'Ihr Kurzprofil darf höchstens {max} Zeichen lang sein.',
      cvType: 'Ihr Lebenslauf muss eine PDF-Datei sein.',
      cvSize: 'Ihr Lebenslauf darf höchstens 5 MB groß sein.',
    },
    placeholders: {
      university: 'Ihre Hochschule',
      subject: 'Ihr Studiengang',
      bio: 'Ein paar Zeilen dazu, was Sie studieren, was Sie gebaut haben und woran Sie arbeiten möchten.',
    },
  },
  ar: {
    ui: {
      title: 'ملفك الشخصي',
      employers: 'يمكن لأصحاب العمل الموثَّقين رؤية هذا الملف عند البحث عن طلاب.',
      incomplete: 'تنقص بعض التفاصيل. لا يرى أصحاب العمل إلا الملفات المكتملة.',
      edit: 'تعديل الملف الشخصي',
      complete: 'أكمل ملفك الشخصي',
      save: 'حفظ الملف الشخصي',
      saving: 'جارٍ الحفظ…',
      cancel: 'إلغاء',
      recommended: 'موصى به',
      empty: 'لم تتم الإضافة بعد',
      select: 'اختر…',
      other: 'أخرى (اكتبها بنفسك)',
      typedIn: '{label}، مكتوب يدويًا',
      view: 'عرض',
      replace: 'استبدال السيرة الذاتية',
      upload: 'رفع السيرة الذاتية (PDF، حتى 5 ميغابايت)',
      remove: 'إزالة',
      chosen: 'جاهزة للرفع:',
      removing: 'ستتم إزالتها عند الحفظ',
      saved: 'تم حفظ الملف الشخصي.',
    },
    labels: {
      name: 'الاسم',
      fullName: 'الاسم الكامل',
      university: 'الجامعة',
      subject: 'التخصص',
      graduationYear: 'سنة التخرج',
      bio: 'نبذة تعريفية',
      linkedinUrl: 'LinkedIn',
      cv: 'السيرة الذاتية',
    },
    errors: {
      fullName: 'أدخل اسمك.',
      university: 'اختر جامعتك، أو اختر «أخرى» واكتب اسمها.',
      subject: 'اختر تخصصك، أو اختر «أخرى» واكتبه.',
      graduationYear: 'اختر سنة تخرجك.',
      bio: 'يجب ألا تتجاوز نبذتك التعريفية {max} حرف.',
      cvType: 'يجب أن تكون سيرتك الذاتية بصيغة PDF.',
      cvSize: 'يجب ألا يتجاوز حجم سيرتك الذاتية 5 ميغابايت.',
    },
    placeholders: {
      university: 'جامعتك',
      subject: 'تخصصك',
      bio: 'بضعة أسطر عمّا تدرسه، وما أنجزته، وما تريد العمل عليه.',
    },
  },
  'zh-Hans': {
    ui: {
      title: '你的个人资料',
      employers: '经过验证的雇主在寻找学生时可以看到此资料。',
      incomplete: '还缺少一些信息。雇主只能看到完整的资料。',
      edit: '编辑资料',
      complete: '完善你的资料',
      save: '保存资料',
      saving: '正在保存…',
      cancel: '取消',
      recommended: '推荐',
      empty: '尚未添加',
      select: '请选择…',
      other: '其他（手动输入）',
      typedIn: '{label}，手动输入',
      view: '查看',
      replace: '替换简历',
      upload: '上传简历（PDF，不超过 5 MB）',
      remove: '删除',
      chosen: '待上传：',
      removing: '保存时将删除',
      saved: '资料已保存。',
    },
    labels: {
      name: '姓名',
      fullName: '全名',
      university: '大学',
      subject: '专业',
      graduationYear: '毕业年份',
      bio: '个人简介',
      linkedinUrl: 'LinkedIn',
      cv: '简历',
    },
    errors: {
      fullName: '请输入你的姓名。',
      university: '请选择你的大学，或选择“其他”并手动输入。',
      subject: '请选择你的专业，或选择“其他”并手动输入。',
      graduationYear: '请选择你的毕业年份。',
      bio: '个人简介不能超过 {max} 个字符。',
      cvType: '简历必须是 PDF 文件。',
      cvSize: '简历不能超过 5 MB。',
    },
    placeholders: {
      university: '你的大学',
      subject: '你的专业',
      bio: '用几句话介绍你在学什么、做过什么，以及想从事什么工作。',
    },
  },
}

/* Turns the stored row into form values */
function fromDetails(user) {
  const d = user.details ?? {}
  return {
    fullName: user.fullName ?? '',
    university: d.university ?? '',
    subject: d.subject_name ?? '',
    graduationYear: d.graduation_year ? String(d.graduation_year) : '',
    bio: d.bio ?? '',
    linkedinUrl: d.linkedin_url ?? '',
  }
}

const missingRequired = (values) => ['fullName', 'university', 'subject', 'graduationYear'].filter((k) => !values[k].trim())

/* A select backed by a preloaded list, with Other revealing a text box. Options are the
   stored values; `labelFor` shows each one in the current language. */
function ChoiceField({ label, options, labelFor = (o) => o, value, onChange, error, placeholder }) {
  const id = useId()
  const { ui } = useCopy(COPY)
  const known = options.includes(value)
  const [other, setOther] = useState(() => Boolean(value) && !known)
  const selectValue = other ? OTHER : known ? value : ''

  return (
    <div className="pf-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={selectValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => {
          if (e.target.value === OTHER) {
            setOther(true)
            onChange('')
          } else {
            setOther(false)
            onChange(e.target.value)
          }
        }}
      >
        <option value="">{ui.select}</option>
        {options.map((o) => (
          <option key={o} value={o}>{labelFor(o)}</option>
        ))}
        <option value={OTHER}>{ui.other}</option>
      </select>
      {other && (
        <input
          type="text"
          className="pf-other"
          aria-label={fill(ui.typedIn, { label })}
          placeholder={placeholder}
          value={value}
          autoFocus
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && <p className="pf-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

function Field({ label, tag, hint, error, children }) {
  return (
    <div className="pf-field">
      <div className="pf-label-row">
        <label htmlFor={children.props.id}>{label}</label>
        {tag && <span className="pf-tag">{tag}</span>}
      </div>
      {children}
      {hint && !error && <p className="pf-hint">{hint}</p>}
      {error && <p className="pf-error" id={`${children.props.id}-error`}>{error}</p>}
    </div>
  )
}

function ProfileForm({ user, onSaved, onCancel }) {
  const { ui, labels, errors, placeholders } = useCopy(COPY)
  const lang = useLang()
  // Subjects in the current language's alphabetical order; the English name is what's saved
  const subjectOrder = [...DEGREE_SUBJECTS].sort((a, b) =>
    subjectLabel(a, lang).localeCompare(subjectLabel(b, lang), lang),
  )
  const ids = { name: useId(), year: useId(), bio: useId(), linkedin: useId(), cv: useId() }
  const [values, setValues] = useState(() => fromDetails(user))
  const [cvFile, setCvFile] = useState(null) // a File waiting to upload
  const [cvRemove, setCvRemove] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const fileInput = useRef(null)
  const currentCv = user.details?.cv_path ?? null

  const set = (key) => (next) => setValues((v) => ({ ...v, [key]: typeof next === 'string' ? next : next.target.value }))

  function chooseFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
    if (!isPdf) return setFieldErrors((f) => ({ ...f, cv: errors.cvType }))
    if (file.size > CV_MAX_BYTES) return setFieldErrors((f) => ({ ...f, cv: errors.cvSize }))
    setFieldErrors((f) => ({ ...f, cv: '' }))
    setCvFile(file)
    setCvRemove(false)
  }

  async function submit(e) {
    e.preventDefault()
    const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]))
    const linkedinResult = normaliseLinkedIn(trimmed.linkedinUrl)
    const linkedin = linkedinResult.value ?? ''

    const found = {}
    for (const key of missingRequired(trimmed)) found[key] = errors[key]
    if (trimmed.bio.length > BIO_MAX) found.bio = fill(errors.bio, { max: BIO_MAX })
    if (linkedinResult.error) found.linkedinUrl = linkedinResult.error
    if (fieldErrors.cv) found.cv = fieldErrors.cv
    setFieldErrors(found)
    setFormError('')
    if (Object.keys(found).length) return

    setSaving(true)
    try {
      const graduationYear = Number(trimmed.graduationYear)
      await saveStudentProfile(user.id, { ...trimmed, linkedinUrl: linkedin, graduationYear })
      let cvPath = currentCv
      if (cvFile) cvPath = await uploadCv(user.id, cvFile, currentCv)
      else if (cvRemove && currentCv) {
        await removeCv(user.id, currentCv)
        cvPath = null
      }
      onSaved({
        fullName: trimmed.fullName,
        details: {
          ...user.details,
          university: trimmed.university,
          subject_name: trimmed.subject,
          graduation_year: graduationYear,
          bio: trimmed.bio || null,
          linkedin_url: linkedin || null,
          cv_path: cvPath,
        },
      })
    } catch (err) {
      setFormError(err.message)
      setSaving(false)
    }
  }

  const cvStatus = cvFile
    ? `${ui.chosen} ${cvFile.name}`
    : cvRemove
      ? ui.removing
      : currentCv
        ? cvFileName(currentCv)
        : null

  return (
    <form className="pf-form" onSubmit={submit} noValidate>
      {formError && <p className="pf-form-error" role="alert">{formError}</p>}

      <Field label={labels.fullName} error={fieldErrors.fullName}>
        <input id={ids.name} type="text" autoComplete="name" value={values.fullName} onChange={set('fullName')} aria-invalid={fieldErrors.fullName ? true : undefined} />
      </Field>

      <ChoiceField label={labels.university} options={UK_UNIVERSITIES} value={values.university} onChange={set('university')} error={fieldErrors.university} placeholder={placeholders.university} />
      <ChoiceField label={labels.subject} options={subjectOrder} labelFor={(o) => subjectLabel(o, lang)} value={values.subject} onChange={set('subject')} error={fieldErrors.subject} placeholder={placeholders.subject} />

      <Field label={labels.graduationYear} error={fieldErrors.graduationYear}>
        <select id={ids.year} value={values.graduationYear} onChange={set('graduationYear')} aria-invalid={fieldErrors.graduationYear ? true : undefined}>
          <option value="">{ui.select}</option>
          {GRADUATION_YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </Field>

      <p className="pf-divider">{ui.employers}</p>

      <Field label={labels.bio} tag={ui.recommended} error={fieldErrors.bio} hint={`${values.bio.length} / ${BIO_MAX}`}>
        <textarea id={ids.bio} rows={4} maxLength={BIO_MAX + 50} value={values.bio} onChange={set('bio')} placeholder={placeholders.bio} aria-invalid={fieldErrors.bio ? true : undefined} />
      </Field>

      <Field label={labels.linkedinUrl} tag={ui.recommended} error={fieldErrors.linkedinUrl}>
        <input id={ids.linkedin} type="url" inputMode="url" autoComplete="url" placeholder="linkedin.com/in/your-name" value={values.linkedinUrl} onChange={set('linkedinUrl')} aria-invalid={fieldErrors.linkedinUrl ? true : undefined} />
      </Field>

      <div className="pf-field">
        <div className="pf-label-row">
          <label htmlFor={ids.cv}>{labels.cv}</label>
          <span className="pf-tag">{ui.recommended}</span>
        </div>
        <div className="pf-cv">
          <input ref={fileInput} id={ids.cv} type="file" accept="application/pdf,.pdf" className="pf-file" onChange={chooseFile} />
          <button type="button" className="portal-btn" onClick={() => fileInput.current?.click()}>
            {currentCv || cvFile ? ui.replace : ui.upload}
          </button>
          {cvStatus && <span className={`pf-cv-name${cvRemove ? ' is-muted' : ''}`}>{cvStatus}</span>}
          {(currentCv || cvFile) && !cvRemove && (
            <button
              type="button"
              className="pf-link"
              onClick={() => {
                if (cvFile) {
                  setCvFile(null)
                  if (fileInput.current) fileInput.current.value = ''
                } else setCvRemove(true)
              }}
            >
              {ui.remove}
            </button>
          )}
        </div>
        {fieldErrors.cv && <p className="pf-error">{fieldErrors.cv}</p>}
      </div>

      <div className="pf-actions">
        <button type="submit" className="portal-btn portal-btn-primary" disabled={saving}>
          {saving ? ui.saving : ui.save}
        </button>
        <button type="button" className="portal-btn" onClick={onCancel} disabled={saving}>
          {ui.cancel}
        </button>
      </div>
    </form>
  )
}

export default function StudentProfileCard({ user, onSaved }) {
  const { ui, labels } = useCopy(COPY)
  const lang = useLang()
  const [editing, setEditing] = useState(false)
  const [notice, setNotice] = useState('')
  const [cvError, setCvError] = useState('')
  const d = user.details ?? {}
  const missing = missingRequired(fromDetails(user))

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(''), 2500)
    return () => clearTimeout(t)
  }, [notice])

  async function openCv() {
    try {
      setCvError('')
      const url = await cvViewUrl(d.cv_path)
      window.open(url, '_blank', 'noopener')
    } catch (err) {
      setCvError(err.message)
    }
  }

  // [field, value, optional]
  const rows = [
    ['name', user.fullName],
    ['university', d.university],
    ['subject', d.subject_name && subjectLabel(d.subject_name, lang)],
    ['graduationYear', d.graduation_year],
    ['bio', d.bio, true],
    ['linkedinUrl', d.linkedin_url, true],
  ]

  return (
    <section className="portal-card" aria-labelledby="profile-title">
      <div className="pf-head">
        <h2 id="profile-title">{ui.title}</h2>
        {!editing && (
          <button type="button" className={`portal-btn${missing.length ? ' portal-btn-primary' : ''}`} onClick={() => setEditing(true)}>
            {missing.length ? ui.complete : ui.edit}
          </button>
        )}
      </div>

      {editing ? (
        <ProfileForm
          user={user}
          onCancel={() => setEditing(false)}
          onSaved={(patch) => {
            onSaved(patch)
            setEditing(false)
            setNotice(ui.saved)
          }}
        />
      ) : (
        <>
          <p className={`pf-note${missing.length ? ' is-warning' : ''}`}>{missing.length ? ui.incomplete : ui.employers}</p>
          {notice && <p className="pf-saved" role="status">{notice}</p>}
          <dl className="portal-details">
            {rows.map(([field, value, optional]) => {
              const has = value !== null && value !== undefined && value !== ''
              return (
                <div key={field}>
                  <dt>
                    {labels[field]}
                    {optional && !has && <span className="pf-tag">{ui.recommended}</span>}
                  </dt>
                  <dd className={has ? undefined : 'is-empty'}>
                    {has ? (
                      field === 'linkedinUrl' ? (
                        <a href={value} target="_blank" rel="noreferrer">{value.replace(/^https?:\/\/(www\.)?/, '')}</a>
                      ) : (
                        value
                      )
                    ) : (
                      ui.empty
                    )}
                  </dd>
                </div>
              )
            })}
            <div>
              <dt>
                {labels.cv}
                {!d.cv_path && <span className="pf-tag">{ui.recommended}</span>}
              </dt>
              <dd className={d.cv_path ? undefined : 'is-empty'}>
                {d.cv_path ? (
                  <button type="button" className="pf-link" onClick={openCv}>
                    {cvFileName(d.cv_path)} · {ui.view}
                  </button>
                ) : (
                  ui.empty
                )}
              </dd>
            </div>
          </dl>
          {cvError && <p className="pf-error">{cvError}</p>}
        </>
      )}
    </section>
  )
}
