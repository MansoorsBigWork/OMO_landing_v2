import { Navigate, useParams } from 'react-router'
import EmployerFrame, { dashboardPath, useEmployerData } from './EmployerFrame.jsx'
import { INTRO_QUESTIONS } from '../../employer/sampleData.js'
import { fill, useCopy, useLang } from '../../a11y/i18n.ts'
import {
  daysToSubmit,
  fullName,
  goalLabel,
  initials,
  intlLocale,
  rankCandidates,
  sectorLabel,
  stageLabel,
  totalScore,
} from '../../employer/stats.js'

const COPY = {
  en: {
    sampleFile: 'Sample data: no real file',
    feedback: 'OMO feedback',
    back: 'Ranked leaderboard',
    graduated: 'Graduated {year}',
    finishes: 'Finishes {year}',
    total: 'Total score',
    rank: 'Rank',
    viewCv: 'View CV',
    noCv: 'No CV uploaded',
    linkedin: 'LinkedIn',
    noLinkedin: 'No LinkedIn',
    project: 'The project',
    repo: 'GitHub repository',
    video: 'The video',
    explanation: 'Two-minute explanation',
    watch: 'Watch on Google Drive',
    through: 'Through the OMOship',
    enrolled: 'Enrolled',
    submitted: 'Submitted',
    timeTaken: 'Time taken',
    // Keyed by Intl.PluralRules category for the number of days
    days: { one: '{n} day', other: '{n} days' },
    quiz: 'Network quiz',
    notRecorded: 'Not recorded',
    quizScore: '{n} of {total} right first time',
    pathfinding: 'Pathfinding algorithms',
    allSorted: 'All five sorted',
    notFinished: 'Not finished',
    about: 'About {name}',
    noBio: 'No bio added yet.',
    lookingFor: 'Looking for',
    interested: 'Interested in',
  },
  fr: {
    sampleFile: 'Données d’exemple : aucun vrai fichier',
    feedback: 'Retour d’OMO',
    back: 'Classement',
    graduated: 'Diplômé(e) en {year}',
    finishes: 'Fin d’études en {year}',
    total: 'Score total',
    rank: 'Rang',
    viewCv: 'Voir le CV',
    noCv: 'Aucun CV fourni',
    linkedin: 'LinkedIn',
    noLinkedin: 'Pas de LinkedIn',
    project: 'Le projet',
    repo: 'Dépôt GitHub',
    video: 'La vidéo',
    explanation: 'Explication de deux minutes',
    watch: 'Regarder sur Google Drive',
    through: 'Parcours dans l’OMOship',
    enrolled: 'Inscription',
    submitted: 'Rendu',
    timeTaken: 'Durée',
    days: { one: '{n} jour', other: '{n} jours' },
    quiz: 'Quiz sur le réseau',
    notRecorded: 'Non enregistré',
    quizScore: '{n} sur {total} réussies du premier coup',
    pathfinding: 'Algorithmes de recherche de chemin',
    allSorted: 'Les cinq classés',
    notFinished: 'Non terminé',
    about: 'À propos de {name}',
    noBio: 'Aucune biographie pour l’instant.',
    lookingFor: 'Recherche',
    interested: 'Intéressé(e) par',
  },
  de: {
    sampleFile: 'Beispieldaten: keine echte Datei',
    feedback: 'Feedback von OMO',
    back: 'Rangliste',
    graduated: 'Abschluss {year}',
    finishes: 'Abschluss voraussichtlich {year}',
    total: 'Gesamtpunktzahl',
    rank: 'Rang',
    viewCv: 'Lebenslauf ansehen',
    noCv: 'Kein Lebenslauf hochgeladen',
    linkedin: 'LinkedIn',
    noLinkedin: 'Kein LinkedIn',
    project: 'Das Projekt',
    repo: 'GitHub-Repository',
    video: 'Das Video',
    explanation: 'Zweiminütige Erklärung',
    watch: 'Auf Google Drive ansehen',
    through: 'Im OMOship',
    enrolled: 'Angemeldet',
    submitted: 'Eingereicht',
    timeTaken: 'Benötigte Zeit',
    days: { one: '{n} Tag', other: '{n} Tage' },
    quiz: 'Netzwerk-Quiz',
    notRecorded: 'Nicht erfasst',
    quizScore: '{n} von {total} beim ersten Versuch richtig',
    pathfinding: 'Wegfindungsalgorithmen',
    allSorted: 'Alle fünf eingeordnet',
    notFinished: 'Nicht abgeschlossen',
    about: 'Über {name}',
    noBio: 'Noch keine Kurzbiografie.',
    lookingFor: 'Sucht nach',
    interested: 'Interessiert an',
  },
  ar: {
    sampleFile: 'بيانات تجريبية: لا يوجد ملف حقيقي',
    feedback: 'ملاحظات OMO',
    back: 'لوحة الترتيب',
    graduated: 'تخرّج عام {year}',
    finishes: 'يُنهي الدراسة عام {year}',
    total: 'الدرجة الكلية',
    rank: 'الترتيب',
    viewCv: 'عرض السيرة الذاتية',
    noCv: 'لم تُرفع سيرة ذاتية',
    linkedin: 'LinkedIn',
    noLinkedin: 'لا يوجد حساب LinkedIn',
    project: 'المشروع',
    repo: 'مستودع GitHub',
    video: 'الفيديو',
    explanation: 'شرح مدته دقيقتان',
    watch: 'المشاهدة على Google Drive',
    through: 'خلال الـ OMOship',
    enrolled: 'التسجيل',
    submitted: 'التسليم',
    timeTaken: 'المدة المستغرقة',
    days: { zero: '{n} يوم', one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يومًا', other: '{n} يوم' },
    quiz: 'اختبار الشبكة',
    notRecorded: 'غير مسجَّل',
    quizScore: '{n} من {total} صحيحة من المحاولة الأولى',
    pathfinding: 'خوارزميات إيجاد المسار',
    allSorted: 'رُتّبت الخمس كلها',
    notFinished: 'لم يُكمل',
    about: 'نبذة عن {name}',
    noBio: 'لم تُضف نبذة بعد.',
    lookingFor: 'يبحث عن',
    interested: 'مهتم بـ',
  },
  'zh-Hans': {
    sampleFile: '示例数据：没有真实文件',
    feedback: 'OMO 反馈',
    back: '排行榜',
    graduated: '{year} 年毕业',
    finishes: '{year} 年毕业',
    total: '总分',
    rank: '排名',
    viewCv: '查看简历',
    noCv: '未上传简历',
    linkedin: 'LinkedIn',
    noLinkedin: '无 LinkedIn',
    project: '项目',
    repo: 'GitHub 仓库',
    video: '视频',
    explanation: '两分钟讲解',
    watch: '在 Google Drive 观看',
    through: '在 OMOship 中',
    enrolled: '报名',
    submitted: '提交',
    timeTaken: '用时',
    days: { other: '{n} 天' },
    quiz: '网络测验',
    notRecorded: '未记录',
    quizScore: '{total} 题中首次答对 {n} 题',
    pathfinding: '寻路算法',
    allSorted: '五种全部完成分类',
    notFinished: '未完成',
    about: '关于{name}',
    noBio: '尚未添加个人简介。',
    lookingFor: '寻求',
    interested: '感兴趣的领域',
  },
}

/* A link to the student's work. Sample data has no real files, so it shows the address without linking. */
function WorkLink({ href, children, isSample, sampleTitle }) {
  if (!href) return <span className="ed-btn is-disabled" aria-disabled="true">{children}</span>
  if (isSample) {
    return (
      <span className="ed-btn is-disabled" title={sampleTitle} aria-disabled="true">
        {children}
      </span>
    )
  }
  return (
    <a className="ed-btn" href={href.startsWith('http') ? href : `https://${href}`} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}

function ScoreCard({ title, score, feedback, feedbackLabel, children }) {
  return (
    <section className="ed-card ed-score-card">
      <div className="ed-score-head">
        <h2 className="ed-h2">{title}</h2>
        <span className="ed-score">{score}<span>/50</span></span>
      </div>
      <div className="ed-meter" aria-hidden="true"><div style={{ width: `${(score / 50) * 100}%` }} /></div>
      <div className="ed-feedback">
        <span className="ed-label">{feedbackLabel}</span>
        <p>{feedback}</p>
      </div>
      {children}
    </section>
  )
}

export default function EmployerCandidate() {
  const { slug, id } = useParams()
  const { omoship, students, isSample } = useEmployerData(slug)
  const t = useCopy(COPY)
  const lang = useLang()
  const ranked = rankCandidates(students)
  const student = ranked.find((s) => s.id === id)

  if (!omoship) return <Navigate to="/portal" replace />
  if (!student) return <Navigate to={dashboardPath(omoship.slug)} replace />

  const { submission } = student
  const days = daysToSubmit(student)
  const studying = [student.university, student.subject].filter(Boolean).join(' · ') || stageLabel(student)
  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString(intlLocale(lang), { day: 'numeric', month: 'long', year: 'numeric' })
  const dayCount = (n) => fill(t.days[new Intl.PluralRules(intlLocale(lang)).select(n)] ?? t.days.other, { n })
  const work = { isSample, sampleTitle: t.sampleFile }

  return (
    <EmployerFrame
      title={fullName(student)}
      omoship={omoship}
      back={{ to: dashboardPath(omoship.slug), label: t.back }}
    >

      <section className="ed-card ed-person">
        <div className="ed-avatar" aria-hidden="true">{initials(student)}</div>
        <div className="ed-person-main">
          <h1 className="ed-h1">{fullName(student)}</h1>
          <p className="ed-person-meta">
            {studying} · {stageLabel(student)} ·{' '}
            {fill(student.stage === 'graduated' ? t.graduated : t.finishes, { year: student.graduationYear })}
          </p>
        </div>
        <div className="ed-person-scores">
          <div>
            <span className="ed-stat-label">{t.total}</span>
            <span className="ed-big-num">{totalScore(student)}<span>/100</span></span>
          </div>
          <div className="ed-divider" aria-hidden="true" />
          <div>
            <span className="ed-stat-label">{t.rank}</span>
            <span className="ed-big-num">{student.rank}<span>/{ranked.length}</span></span>
          </div>
        </div>
        <div className="ed-person-actions">
          <WorkLink href={student.hasCv ? 'cv' : null} {...work}>{student.hasCv ? t.viewCv : t.noCv}</WorkLink>
          <WorkLink href={student.linkedin} {...work}>{student.linkedin ? t.linkedin : t.noLinkedin}</WorkLink>
        </div>
      </section>

      <div className="ed-two">
        <ScoreCard title={t.project} score={submission.projectScore} feedback={submission.projectFeedback} feedbackLabel={t.feedback}>
          <div className="ed-work-row">
            <span className="ed-muted">{t.repo}</span>
            <WorkLink href={submission.repoUrl} {...work}><bdi>{submission.repoUrl}</bdi></WorkLink>
          </div>
        </ScoreCard>
        <ScoreCard title={t.video} score={submission.videoScore} feedback={submission.videoFeedback} feedbackLabel={t.feedback}>
          <div className="ed-work-row">
            <span className="ed-muted">{t.explanation}</span>
            <WorkLink href={submission.videoUrl} {...work}>{t.watch}</WorkLink>
          </div>
        </ScoreCard>
      </div>

      <div className="ed-two">
        <section className="ed-card">
          <h2 className="ed-h2">{t.through}</h2>
          <dl className="ed-facts">
            <div><dt>{t.enrolled}</dt><dd>{formatDate(student.enrolledAt)}</dd></div>
            <div><dt>{t.submitted}</dt><dd>{formatDate(submission.submittedAt)}</dd></div>
            <div><dt>{t.timeTaken}</dt><dd>{dayCount(days)}</dd></div>
            <div>
              <dt>{t.quiz}</dt>
              <dd>
                {student.introCorrect == null
                  ? t.notRecorded
                  : fill(t.quizScore, { n: student.introCorrect, total: INTRO_QUESTIONS })}
              </dd>
            </div>
            <div><dt>{t.pathfinding}</dt><dd>{student.pathfindingDone ? t.allSorted : t.notFinished}</dd></div>
          </dl>
        </section>

        <section className="ed-card">
          <h2 className="ed-h2">{fill(t.about, { name: student.firstName })}</h2>
          {student.bio ? <p className="ed-bio" dir="auto">{student.bio}</p> : <p className="ed-muted">{t.noBio}</p>}
          <div className="ed-tag-group">
            <span className="ed-label">{t.lookingFor}</span>
            <ul className="ed-tags">{student.goals.map((g) => <li key={g} className="is-accent">{goalLabel(g)}</li>)}</ul>
          </div>
          {student.sectors.length > 0 && (
            <div className="ed-tag-group">
              <span className="ed-label">{t.interested}</span>
              <ul className="ed-tags">{student.sectors.map((s) => <li key={s}>{sectorLabel(s)}</li>)}</ul>
            </div>
          )}
        </section>
      </div>
    </EmployerFrame>
  )
}
