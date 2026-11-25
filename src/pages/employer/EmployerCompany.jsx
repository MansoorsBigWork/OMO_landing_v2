import { Link, useOutletContext } from 'react-router'
import EmployerFrame from './EmployerFrame.jsx'
import { useCopy } from '../../a11y/i18n.ts'

// Columns in employer_profiles, in the order shown; labels are in COPY.fields
const FIELDS = ['company_name', 'website', 'job_title']

const COPY = {
  en: {
    title: 'Company details',
    back: 'Your OMOships',
    eyebrow: 'Your account',
    lede: 'What you told us when you signed up. Email OMO to change these.',
    fields: { company_name: 'Company name', website: 'Website', job_title: 'Your job title' },
    notAdded: 'Not added yet',
    email: 'Sign-in email',
    status: 'Status',
    verified: 'Verified',
    pending: 'Pending verification',
  },
  fr: {
    title: 'Informations sur l’entreprise',
    back: 'Vos OMOships',
    eyebrow: 'Votre compte',
    lede: 'Les informations fournies lors de votre inscription. Écrivez à OMO pour les modifier.',
    fields: { company_name: 'Nom de l’entreprise', website: 'Site web', job_title: 'Votre poste' },
    notAdded: 'Pas encore renseigné',
    email: 'E-mail de connexion',
    status: 'Statut',
    verified: 'Vérifié',
    pending: 'Vérification en attente',
  },
  de: {
    title: 'Unternehmensdaten',
    back: 'Ihre OMOships',
    eyebrow: 'Ihr Konto',
    lede: 'Ihre Angaben bei der Registrierung. Schreiben Sie OMO eine E-Mail, um sie zu ändern.',
    fields: { company_name: 'Unternehmensname', website: 'Website', job_title: 'Ihre Position' },
    notAdded: 'Noch nicht angegeben',
    email: 'Anmelde-E-Mail',
    status: 'Status',
    verified: 'Verifiziert',
    pending: 'Verifizierung ausstehend',
  },
  ar: {
    title: 'بيانات الشركة',
    back: 'OMOships الخاصة بك',
    eyebrow: 'حسابك',
    lede: 'ما أخبرتنا به عند التسجيل. راسل OMO عبر البريد الإلكتروني لتغيير هذه البيانات.',
    fields: { company_name: 'اسم الشركة', website: 'الموقع الإلكتروني', job_title: 'مسماك الوظيفي' },
    notAdded: 'لم تُضف بعد',
    email: 'البريد الإلكتروني لتسجيل الدخول',
    status: 'الحالة',
    verified: 'تم التحقق',
    pending: 'بانتظار التحقق',
  },
  'zh-Hans': {
    title: '公司信息',
    back: '你的 OMOships',
    eyebrow: '你的账户',
    lede: '这是你注册时提供的信息。如需修改，请发邮件给 OMO。',
    fields: { company_name: '公司名称', website: '网站', job_title: '你的职位' },
    notAdded: '尚未填写',
    email: '登录邮箱',
    status: '状态',
    verified: '已验证',
    pending: '等待验证',
  },
}

export default function EmployerCompany() {
  const { user } = useOutletContext()
  const t = useCopy(COPY)
  return (
    <EmployerFrame title={t.title}>
      <Link className="ed-back" to="/portal">
        <span className="ed-back-arrow" aria-hidden="true">←</span> {t.back}
      </Link>
      <div className="ed-head">
        <div>
          <span className="ed-eyebrow">{t.eyebrow}</span>
          <h1 className="ed-h1">{t.title}</h1>
          <p className="ed-lede">{t.lede}</p>
        </div>
      </div>
      <section className="ed-card ed-company-card">
        <dl className="ed-facts">
          {FIELDS.map((key) => (
            <div key={key}><dt>{t.fields[key]}</dt><dd>{user.details[key] || t.notAdded}</dd></div>
          ))}
          <div><dt>{t.email}</dt><dd>{user.email}</dd></div>
          <div><dt>{t.status}</dt><dd>{user.isVerified ? t.verified : t.pending}</dd></div>
        </dl>
      </section>
    </EmployerFrame>
  )
}
