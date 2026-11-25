import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import EmployerFrame, { dashboardPath, useEmployerData, useOmoshipTitle } from './EmployerFrame.jsx'
import OmoshipCard from './OmoshipCard.jsx'
import { SignupsChart } from './charts.jsx'
import { omoships } from '../../courses/index.ts'
import { fill, useCopy, useLang } from '../../a11y/i18n.ts'
import {
  HIRING_GOALS,
  RECENT_DAYS,
  TOP_PICKS,
  TOP_SCORE,
  candidateFilters,
  candidatesCsv,
  fullName,
  goalLabel,
  overviewStats,
  rankCandidates,
  recentStats,
  scoreBands,
  shortStage,
  timeline,
  totalScore,
} from '../../employer/stats.js'
import { INTRO_QUESTIONS } from '../../employer/sampleData.js'

const COPY = {
  en: {
    eyebrow: 'Dashboard',
    download: 'Download leaderboard (CSV)',
    csvName: 'omoship-leaderboard.csv',
    rings: 'Where students are',
    enrolled: 'Enrolled',
    submitted: 'Submitted',
    graded: 'Graded',
    onOmoship: 'Students on the OMOship',
    ofEnrolled: '{rate}% of enrolled',
    awaiting: '{n} awaiting marks',
    allMarked: 'All marked',
    average: 'Average score',
    outOf100: 'Out of 100',
    universities: 'Universities',
    universitiesNote: 'Plus colleges and apprentices',
    subjects: 'Subjects',
    subjectsNote: 'Not only engineering',
    recent: 'In the last {days} days',
    newEnrolments: '{n} new enrolments',
    scoredTitle: 'Scored {score} or above',
    scoredBody: 'Results released in the last {days} days.',
    soonTitle: 'Finishing study by {year}',
    soonBody: 'Newly graded, ready for your next intake.',
    days: '{n}d',
    medianTitle: 'Median time to submit',
    medianBody: 'For work handed in recently.',
    chartTitle: 'Signed up and finished',
    fullAnalytics: 'Full analytics',
    lookingFor: 'What they’re looking for',
    lookingForNote: 'Chosen by each graded student at sign-up. Click one to filter the leaderboard.',
    leaderboard: 'Ranked leaderboard',
    leaderboardNote: 'Sorted by total score, with the top {n} highlighted. Click a name to see their work, feedback and profile.',
    funnel: 'Funnel',
    funnelSteps: { enrolled: 'enrolled', submitted: 'submitted', graded: 'graded', scored: 'scored {score}+' },
    filterGroup: 'Filter the leaderboard',
    all: 'All {n}',
    columns: ['Rank', 'Name', 'Studying at', 'Subject', 'Finishes', 'Quiz', 'Project /50', 'Video /50', 'Total /100'],
    empty: 'No graded candidates match this filter yet.',
    showing: 'Showing {shown} of {total} on the leaderboard',
    quizNote: 'Quiz: questions right first time on the parcel’s journey.',
    howBuilt: 'How every score is built',
    project: 'The project',
    projectBody:
      'Their GitHub repository: a planner that assigns, routes and replans a day of deliveries, run against normal and disrupted days. On-time parcels count first, then kilometres driven.',
    video: 'The video',
    videoBody: 'A two-minute video talking through what they built and why, for a non-technical audience.',
    markedBy: 'Both are marked by OMO, with written feedback on each.',
    distribution: 'Score distribution',
    distributionNote: '{n} graded submissions, total out of 100',
  },
  fr: {
    eyebrow: 'Tableau de bord',
    download: 'Télécharger le classement (CSV)',
    csvName: 'classement-omoship.csv',
    rings: 'Où en sont les étudiants',
    enrolled: 'Inscrits',
    submitted: 'Rendus',
    graded: 'Évalués',
    onOmoship: 'Étudiants inscrits à l’OMOship',
    ofEnrolled: '{rate} % des inscrits',
    awaiting: 'En attente de note : {n}',
    allMarked: 'Tous notés',
    average: 'Score moyen',
    outOf100: 'Sur 100',
    universities: 'Universités',
    universitiesNote: 'Plus des colleges et des apprentis',
    subjects: 'Disciplines',
    subjectsNote: 'Pas seulement l’ingénierie',
    recent: 'Au cours des {days} derniers jours',
    newEnrolments: 'Nouvelles inscriptions : {n}',
    scoredTitle: 'Score de {score} ou plus',
    scoredBody: 'Résultats publiés au cours des {days} derniers jours.',
    soonTitle: 'Fin d’études d’ici {year}',
    soonBody: 'Récemment évalués, prêts pour votre prochaine promotion.',
    days: '{n} j',
    medianTitle: 'Délai médian de rendu',
    medianBody: 'Pour les travaux rendus récemment.',
    chartTitle: 'Inscrits et ayant terminé',
    fullAnalytics: 'Toutes les analyses',
    lookingFor: 'Ce qu’ils recherchent',
    lookingForNote: 'Choisi par chaque étudiant évalué lors de son inscription. Cliquez sur une option pour filtrer le classement.',
    leaderboard: 'Classement',
    leaderboardNote: 'Trié par score total, les {n} premiers mis en avant. Cliquez sur un nom pour voir son travail, ses retours et son profil.',
    funnel: 'Entonnoir',
    funnelSteps: { enrolled: 'inscrits', submitted: 'rendus', graded: 'évalués', scored: 'avec {score}+' },
    filterGroup: 'Filtrer le classement',
    all: 'Tous ({n})',
    columns: ['Rang', 'Nom', 'Établissement', 'Discipline', 'Fin d’études', 'Quiz', 'Projet /50', 'Vidéo /50', 'Total /100'],
    empty: 'Aucun candidat évalué ne correspond encore à ce filtre.',
    showing: '{shown} sur {total} affichés dans le classement',
    quizNote: 'Quiz : questions réussies du premier coup sur le parcours du colis.',
    howBuilt: 'Comment chaque score est construit',
    project: 'Le projet',
    projectBody:
      'Leur dépôt GitHub : un planificateur qui attribue, organise les itinéraires et replanifie une journée de livraisons, testé sur des journées normales et perturbées. Les colis livrés à l’heure comptent d’abord, puis les kilomètres parcourus.',
    video: 'La vidéo',
    videoBody: 'Une vidéo de deux minutes qui présente ce qu’ils ont construit et pourquoi, pour un public non technique.',
    markedBy: 'Les deux sont notés par OMO, avec un retour écrit pour chacun.',
    distribution: 'Répartition des scores',
    distributionNote: 'Travaux évalués : {n}, total sur 100',
  },
  de: {
    eyebrow: 'Dashboard',
    download: 'Rangliste herunterladen (CSV)',
    csvName: 'omoship-rangliste.csv',
    rings: 'Wo die Studierenden stehen',
    enrolled: 'Angemeldet',
    submitted: 'Eingereicht',
    graded: 'Bewertet',
    onOmoship: 'Studierende im OMOship',
    ofEnrolled: '{rate} % der Angemeldeten',
    awaiting: 'Warten auf Bewertung: {n}',
    allMarked: 'Alle bewertet',
    average: 'Durchschnittliche Punktzahl',
    outOf100: 'Von 100',
    universities: 'Hochschulen',
    universitiesNote: 'Dazu Colleges und Auszubildende',
    subjects: 'Fächer',
    subjectsNote: 'Nicht nur Ingenieurwesen',
    recent: 'In den letzten {days} Tagen',
    newEnrolments: 'Neue Anmeldungen: {n}',
    scoredTitle: '{score} Punkte oder mehr',
    scoredBody: 'Ergebnisse, die in den letzten {days} Tagen veröffentlicht wurden.',
    soonTitle: 'Abschluss bis {year}',
    soonBody: 'Neu bewertet, bereit für Ihren nächsten Einstieg.',
    days: '{n} T.',
    medianTitle: 'Mittlere Zeit bis zur Abgabe',
    medianBody: 'Für kürzlich eingereichte Arbeiten.',
    chartTitle: 'Angemeldet und abgeschlossen',
    fullAnalytics: 'Alle Analysen',
    lookingFor: 'Wonach sie suchen',
    lookingForNote: 'Von jedem bewerteten Studierenden bei der Anmeldung gewählt. Klicken Sie auf einen Eintrag, um die Rangliste zu filtern.',
    leaderboard: 'Rangliste',
    leaderboardNote: 'Nach Gesamtpunktzahl sortiert, die besten {n} hervorgehoben. Klicken Sie auf einen Namen, um Arbeit, Feedback und Profil zu sehen.',
    funnel: 'Trichter',
    funnelSteps: { enrolled: 'angemeldet', submitted: 'eingereicht', graded: 'bewertet', scored: 'mit {score}+ Punkten' },
    filterGroup: 'Rangliste filtern',
    all: 'Alle ({n})',
    columns: ['Rang', 'Name', 'Studienort', 'Fach', 'Abschluss', 'Quiz', 'Projekt /50', 'Video /50', 'Gesamt /100'],
    empty: 'Noch keine bewerteten Kandidatinnen oder Kandidaten für diesen Filter.',
    showing: '{shown} von {total} in der Rangliste angezeigt',
    quizNote: 'Quiz: Fragen, die auf dem Weg des Pakets beim ersten Versuch richtig beantwortet wurden.',
    howBuilt: 'So entsteht jede Punktzahl',
    project: 'Das Projekt',
    projectBody:
      'Ihr GitHub-Repository: ein Planer, der die Lieferungen eines Tages zuteilt, Routen plant und neu plant, getestet an normalen und gestörten Tagen. Pünktliche Pakete zählen zuerst, dann die gefahrenen Kilometer.',
    video: 'Das Video',
    videoBody: 'Ein zweiminütiges Video, in dem sie erklären, was sie gebaut haben und warum, für ein nicht technisches Publikum.',
    markedBy: 'Beides wird von OMO bewertet, jeweils mit schriftlichem Feedback.',
    distribution: 'Verteilung der Punktzahlen',
    distributionNote: 'Bewertete Abgaben: {n}, Gesamtpunktzahl von 100',
  },
  ar: {
    eyebrow: 'لوحة التحكم',
    download: 'تنزيل لوحة الترتيب (CSV)',
    csvName: 'omoship-leaderboard.csv',
    rings: 'أين وصل الطلاب',
    enrolled: 'المسجلون',
    submitted: 'المُسلِّمون',
    graded: 'المُقيَّمون',
    onOmoship: 'الطلاب المسجلون في الـ OMOship',
    ofEnrolled: '{rate}% من المسجلين',
    awaiting: 'بانتظار التقييم: {n}',
    allMarked: 'تم تقييم الجميع',
    average: 'متوسط الدرجات',
    outOf100: 'من 100',
    universities: 'الجامعات',
    universitiesNote: 'إضافة إلى الكليات والمتدربين المهنيين',
    subjects: 'التخصصات',
    subjectsNote: 'ليست الهندسة فقط',
    recent: 'خلال آخر {days} يومًا',
    newEnrolments: 'تسجيلات جديدة: {n}',
    scoredTitle: 'حصلوا على {score} أو أكثر',
    scoredBody: 'نتائج صدرت خلال آخر {days} يومًا.',
    soonTitle: 'يُنهون الدراسة بحلول {year}',
    soonBody: 'قُيّموا حديثًا، وهم جاهزون لدفعتك القادمة.',
    days: '{n} ي',
    medianTitle: 'الوقت الوسيط حتى التسليم',
    medianBody: 'للأعمال التي سُلّمت مؤخرًا.',
    chartTitle: 'المسجلون ومن أنهوا',
    fullAnalytics: 'التحليلات الكاملة',
    lookingFor: 'ما الذي يبحثون عنه',
    lookingForNote: 'اختاره كل طالب مُقيَّم عند التسجيل. انقر على أحدها لتصفية لوحة الترتيب.',
    leaderboard: 'لوحة الترتيب',
    leaderboardNote: 'مرتبة حسب الدرجة الكلية، مع إبراز أفضل {n}. انقر على اسم لعرض عمله والملاحظات وملفه الشخصي.',
    funnel: 'مسار التقدم',
    funnelSteps: { enrolled: 'مسجلون', submitted: 'سلّموا', graded: 'قُيّموا', scored: 'حصلوا على {score}+' },
    filterGroup: 'تصفية لوحة الترتيب',
    all: 'الكل ({n})',
    columns: ['الترتيب', 'الاسم', 'مكان الدراسة', 'التخصص', 'سنة التخرج', 'الاختبار', 'المشروع /50', 'الفيديو /50', 'المجموع /100'],
    empty: 'لا يوجد بعد مرشحون مُقيَّمون يطابقون هذه التصفية.',
    showing: 'عرض {shown} من {total} في لوحة الترتيب',
    quizNote: 'الاختبار: الأسئلة التي أُجيب عنها بشكل صحيح من المحاولة الأولى خلال رحلة الطرد.',
    howBuilt: 'كيف تُحتسب كل درجة',
    project: 'المشروع',
    projectBody:
      'مستودعهم على GitHub: مخطِّط يوزّع توصيلات يوم كامل ويحدد مساراتها ويعيد تخطيطها، ويُختبر على أيام عادية وأيام تشهد اضطرابات. تُحتسب الطرود المسلَّمة في موعدها أولًا، ثم الكيلومترات المقطوعة.',
    video: 'الفيديو',
    videoBody: 'فيديو مدته دقيقتان يشرح ما بنوه ولماذا، لجمهور غير متخصص تقنيًا.',
    markedBy: 'تقيّم OMO كليهما، مع ملاحظات مكتوبة على كل منهما.',
    distribution: 'توزيع الدرجات',
    distributionNote: 'الأعمال المُقيَّمة: {n}، المجموع من 100',
  },
  'zh-Hans': {
    eyebrow: '仪表板',
    download: '下载排行榜（CSV）',
    csvName: 'omoship-leaderboard.csv',
    rings: '学生进度',
    enrolled: '已报名',
    submitted: '已提交',
    graded: '已评分',
    onOmoship: '参加该 OMOship 的学生',
    ofEnrolled: '占报名人数的 {rate}%',
    awaiting: '{n} 份待评分',
    allMarked: '已全部评分',
    average: '平均分',
    outOf100: '满分 100',
    universities: '大学',
    universitiesNote: '另有学院学生和学徒',
    subjects: '专业',
    subjectsNote: '不只是工程专业',
    recent: '最近 {days} 天',
    newEnrolments: '新报名 {n} 人',
    scoredTitle: '得分 {score} 分及以上',
    scoredBody: '最近 {days} 天内公布的成绩。',
    soonTitle: '{year} 年前完成学业',
    soonBody: '刚完成评分，可加入你的下一批入职计划。',
    days: '{n} 天',
    medianTitle: '提交用时中位数',
    medianBody: '针对最近提交的作品。',
    chartTitle: '报名与完成',
    fullAnalytics: '完整分析',
    lookingFor: '他们在寻找什么',
    lookingForNote: '由每位已评分学生在注册时选择。点击任一项即可筛选排行榜。',
    leaderboard: '排行榜',
    leaderboardNote: '按总分排序，前 {n} 名突出显示。点击姓名可查看其作品、反馈和个人资料。',
    funnel: '漏斗',
    funnelSteps: { enrolled: '人报名', submitted: '人提交', graded: '人已评分', scored: '人得分 {score}+' },
    filterGroup: '筛选排行榜',
    all: '全部（{n}）',
    columns: ['排名', '姓名', '就读院校', '专业', '毕业年份', '测验', '项目 /50', '视频 /50', '总分 /100'],
    empty: '暂无符合此筛选条件的已评分候选人。',
    showing: '排行榜显示 {shown} / {total} 人',
    quizNote: '测验：在包裹旅程中首次即答对的题目数。',
    howBuilt: '每个分数如何构成',
    project: '项目',
    projectBody:
      '他们的 GitHub 仓库：一个为一天的配送分配任务、规划路线并重新规划的规划器，在正常和受干扰的日子里运行测试。先看准时送达的包裹数，再看行驶公里数。',
    video: '视频',
    videoBody: '一段两分钟的视频，面向非技术受众讲解他们构建了什么以及原因。',
    markedBy: '两者均由 OMO 评分，并各附书面反馈。',
    distribution: '分数分布',
    distributionNote: '已评分作品 {n} 份，总分满分 100',
  },
}

function Stat({ label, value, note }) {
  return (
    <div className="ed-card ed-stat">
      <span className="ed-stat-label">{label}</span>
      <span className="ed-stat-value">{value ?? '–'}</span>
      {note && <span className="ed-stat-note">{note}</span>}
    </div>
  )
}

/* A share as a ring: the arc is `part` of `whole`, the number inside is `part` */
function Ring({ label, part, whole, note }) {
  const radius = 34
  const length = 2 * Math.PI * radius
  const share = whole ? Math.min(1, part / whole) : 0
  return (
    <div className="ed-ring">
      <svg viewBox="0 0 80 80" role="img" aria-label={`${label}: ${part}${note ? `, ${note}` : ''}`}>
        <circle className="ed-ring-track" cx="40" cy="40" r={radius} />
        {share > 0 && (
          <circle
            className="ed-ring-value"
            cx="40"
            cy="40"
            r={radius}
            strokeDasharray={length}
            strokeDashoffset={length * (1 - share)}
          />
        )}
        <text x="40" y="40" dominantBaseline="central" textAnchor="middle">{part}</text>
      </svg>
      <span className="ed-ring-label">{label}</span>
      {note && <span className="ed-stat-note">{note}</span>}
    </div>
  )
}

function Highlight({ value, title, children, accent }) {
  return (
    <div className="ed-card ed-highlight">
      <span className={`ed-highlight-value${accent ? ' is-accent' : ''}`}>{value}</span>
      <div>
        <span className="ed-highlight-title">{title}</span>
        <span className="ed-highlight-body">{children}</span>
      </div>
    </div>
  )
}

function ScoreDistribution({ students, graded, t }) {
  const bands = scoreBands(students)
  const max = Math.max(1, ...bands.map((b) => b.count))
  return (
    <section className="ed-card ed-side-card">
      <h2 className="ed-h2">{t.distribution}</h2>
      <p className="ed-muted">{fill(t.distributionNote, { n: graded })}</p>
      <div className="ed-bars" role="img" aria-label={bands.map((b) => `${b.label}: ${b.count}`).join(', ')}>
        {bands.map((band) => (
          <div key={band.label} className="ed-bar-col">
            <span className="ed-bar-count">{band.count}</span>
            <div className={`ed-bar${band.top ? ' is-top' : ''}`} style={{ height: `${(band.count / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="ed-bar-labels" aria-hidden="true">
        {bands.map((band) => <span key={band.label}>{band.label}</span>)}
      </div>
    </section>
  )
}

function downloadCsv(ranked, filename) {
  const blob = new Blob([`﻿${candidatesCsv(ranked)}`], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = Object.assign(document.createElement('a'), { href: url, download: filename })
  link.click()
  URL.revokeObjectURL(url)
}

export default function EmployerOverview() {
  const { slug } = useParams()
  const { omoship, students, now } = useEmployerData(slug)
  const t = useCopy(COPY)
  const lang = useLang()
  const title = useOmoshipTitle(omoship)
  const stats = useMemo(() => overviewStats(students, now), [students, now])
  const recent = useMemo(() => recentStats(students, now), [students, now])
  const ranked = useMemo(() => rankCandidates(students), [students])
  // Filter labels are in the current language, so they're rebuilt when it changes
  const filters = useMemo(() => candidateFilters(stats.soonYear), [stats.soonYear, lang])
  const [filterKey, setFilterKey] = useState('all')
  const filter = filters.find((f) => f.key === filterKey) ?? filters[0]
  const shown = ranked.filter(filter.test)
  const points = useMemo(() => timeline(students, now), [students, now])
  const course = omoships.find((c) => c.slug === omoship?.slug)

  if (!omoship) return <Navigate to="/portal" replace />

  function showFilter(key) {
    setFilterKey(key)
    document.getElementById('ed-leaderboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <EmployerFrame title={title} omoship={omoship}>
      <div className="ed-head">
        <div>
          <span className="ed-eyebrow">{t.eyebrow}</span>
          <h1 className="ed-h1">{title}</h1>
        </div>
        <button type="button" className="ed-btn ed-btn-primary" onClick={() => downloadCsv(shown, t.csvName)}>
          {t.download}
        </button>
      </div>

      <div className="ed-layout">
        <div className="ed-layout-main">
          <section className="ed-card ed-rings" aria-label={t.rings}>
            <Ring label={t.enrolled} part={stats.enrolled} whole={stats.enrolled} note={t.onOmoship} />
            <Ring
              label={t.submitted}
              part={stats.submitted}
              whole={stats.enrolled}
              note={fill(t.ofEnrolled, { rate: stats.completionRate })}
            />
            <Ring
              label={t.graded}
              part={stats.graded}
              whole={stats.submitted}
              note={stats.awaiting ? fill(t.awaiting, { n: stats.awaiting }) : t.allMarked}
            />
          </section>

          <div className="ed-stats">
            <Stat label={t.average} value={stats.average} note={t.outOf100} />
            <Stat label={t.universities} value={stats.universities} note={t.universitiesNote} />
            <Stat label={t.subjects} value={stats.subjects} note={t.subjectsNote} />
          </div>

          <section aria-labelledby="ed-recent-title" className="ed-recent">
            <div className="ed-recent-head">
              <h2 id="ed-recent-title" className="ed-label">{fill(t.recent, { days: RECENT_DAYS })}</h2>
              <span className="ed-muted">{fill(t.newEnrolments, { n: recent.enrolled })}</span>
            </div>
            <div className="ed-highlights">
              <Highlight value={recent.topScorers} title={fill(t.scoredTitle, { score: TOP_SCORE })} accent>
                {fill(t.scoredBody, { days: RECENT_DAYS })}
              </Highlight>
              <Highlight value={recent.finishingSoon} title={fill(t.soonTitle, { year: recent.soonYear })}>
                {t.soonBody}
              </Highlight>
              <Highlight
                value={recent.medianDays === null ? '–' : fill(t.days, { n: recent.medianDays })}
                title={t.medianTitle}
              >
                {t.medianBody}
              </Highlight>
            </div>
          </section>

          <section className="ed-card ed-chart-card" aria-labelledby="ed-signups-title">
            <div className="ed-card-head">
              <h2 id="ed-signups-title" className="ed-h2">{t.chartTitle}</h2>
              <Link className="ed-text-link" to={`${dashboardPath(omoship.slug)}/analytics`}>
                {t.fullAnalytics} <span className="ed-back-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <SignupsChart points={points} compact />
          </section>

          <section className="ed-card ed-pipeline" aria-labelledby="ed-pipeline-title">
            <div className="ed-pipeline-intro">
              <h2 id="ed-pipeline-title" className="ed-label">{t.lookingFor}</h2>
              <p className="ed-muted">{t.lookingForNote}</p>
            </div>
            <div className="ed-pipeline-grid">
              {HIRING_GOALS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  className={`ed-pipe${filterKey === goal ? ' is-active' : ''}`}
                  onClick={() => showFilter(goal)}
                  aria-pressed={filterKey === goal}
                >
                  <span className="ed-pipe-value">{stats.goals[goal]}</span>
                  <span className="ed-pipe-title">{goalLabel(goal)}</span>
                </button>
              ))}
            </div>
          </section>

          <section id="ed-leaderboard" className="ed-card ed-table-card" aria-labelledby="ed-leaderboard-title">
            <div className="ed-table-head">
              <h2 id="ed-leaderboard-title" className="ed-h2">{t.leaderboard}</h2>
              <p className="ed-muted">{fill(t.leaderboardNote, { n: TOP_PICKS })}</p>
              <ol className="ed-funnel" aria-label={t.funnel}>
                <li><strong>{stats.enrolled}</strong> {t.funnelSteps.enrolled}</li>
                <li><strong>{stats.submitted}</strong> {t.funnelSteps.submitted}</li>
                <li><strong>{stats.graded}</strong> {t.funnelSteps.graded}</li>
                <li>
                  <strong className="is-accent">{stats.topScorers}</strong> {fill(t.funnelSteps.scored, { score: TOP_SCORE })}
                </li>
              </ol>
              <div className="ed-chips" role="group" aria-label={t.filterGroup}>
                {filters.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    className={`ed-chip${f.key === filterKey ? ' is-active' : ''}`}
                    onClick={() => setFilterKey(f.key)}
                    aria-pressed={f.key === filterKey}
                  >
                    {f.key === 'all' ? fill(t.all, { n: ranked.length }) : f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ed-table-scroll">
              <table className="ed-table">
                <thead>
                  <tr>
                    {t.columns.map((column, index) => (
                      <th key={index} scope="col" className={index >= 4 ? 'is-num' : undefined}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shown.map((s) => (
                    <tr key={s.id} className={s.rank <= TOP_PICKS ? 'is-top' : undefined}>
                      <td className="is-num is-muted">{s.rank}</td>
                      <td>
                        <Link className="ed-name" to={`${dashboardPath(omoship.slug)}/candidates/${s.id}`}>{fullName(s)}</Link>
                      </td>
                      <td>{s.university ?? shortStage(s)}</td>
                      <td className="is-muted">{s.subject ?? '–'}</td>
                      <td className="is-num">{s.graduationYear}</td>
                      <td className="is-num">{s.introCorrect == null ? '–' : `${s.introCorrect}/${INTRO_QUESTIONS}`}</td>
                      <td className="is-num">{s.submission.projectScore}</td>
                      <td className="is-num">{s.submission.videoScore}</td>
                      <td className="is-num is-total">{totalScore(s)}</td>
                    </tr>
                  ))}
                  {!shown.length && (
                    <tr><td colSpan={9} className="ed-empty">{t.empty}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="ed-table-foot">
              <span>{fill(t.showing, { shown: shown.length, total: ranked.length })}</span>
              <span className="ed-muted">{t.quizNote}</span>
            </p>
          </section>
        </div>

        <aside className="ed-layout-side">
          {course && <OmoshipCard course={course} />}
          <section className="ed-card ed-side-card">
            <h2 className="ed-h2">{t.howBuilt}</h2>
            <div className="ed-rubric">
              <div className="ed-rubric-row"><span>{t.project}</span><span className="ed-num">50</span></div>
              <p>{t.projectBody}</p>
            </div>
            <div className="ed-rubric">
              <div className="ed-rubric-row"><span>{t.video}</span><span className="ed-num">50</span></div>
              <p>{t.videoBody}</p>
            </div>
            <p className="ed-muted ed-small">{t.markedBy}</p>
          </section>
          <ScoreDistribution students={students} graded={stats.graded} t={t} />
        </aside>
      </div>

    </EmployerFrame>
  )
}
