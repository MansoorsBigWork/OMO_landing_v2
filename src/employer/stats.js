import { GOAL_LABELS, SECTOR_LABELS, STAGE_LABELS } from '../data/student-options.js'
import { copyFor, fill } from '../a11y/i18n.ts'

/* Everything the employer dashboard shows is worked out here from student records
   (see sampleData.js for the fields), so swapping sample data for Supabase rows
   only means building the same objects. */

export const TOP_SCORE = 80
export const TOP_PICKS = 3 // the highest-ranked candidates, flagged as OMO's top picks
export const RECENT_DAYS = 30
// Goals an employer can hire for, in the order the pipeline shows them
export const HIRING_GOALS = ['graduate_job', 'internship', 'placement_year', 'spring_week', 'degree_apprenticeship']

export const fullName = (s) => `${s.firstName} ${s.lastName}`
export const initials = (s) => `${s.firstName[0]}${s.lastName[0]}`
export const totalScore = (s) =>
  s.submission?.status === 'released' ? s.submission.projectScore + s.submission.videoScore : null
export const isGraded = (s) => totalScore(s) !== null

/* Onboarding answers in each language. English comes from student-options.js, so onboarding
   and the dashboard share their wording; the stored values (the keys) never change. */
const LABELS = {
  en: {
    stages: STAGE_LABELS,
    goals: GOAL_LABELS,
    sectors: SECTOR_LABELS,
    // Shorter stage names for table cells
    shortStages: {
      undergraduate: 'Undergraduate',
      sixth_form_college: 'Sixth form',
      scottish_s5_s6: 'S5/S6',
      further_education: 'FE college',
      apprenticeship: 'Apprentice',
      postgraduate_taught: 'Master’s',
      phd: 'PhD',
      graduated: 'Graduate',
      other: 'Other',
    },
    other: 'Other',
    filters: { all: 'All', top: 'Score {score}+', soon: 'Finishing by {year}', cv: 'Has a CV' },
    csv: ['Rank', 'Name', 'Studying at', 'Subject', 'Stage', 'Finishes', 'Project /50', 'Video /50', 'Total /100', 'Looking for'],
  },
  fr: {
    stages: {
      undergraduate: 'Premier cycle universitaire',
      sixth_form_college: 'Lycée ou college (A-levels, T-levels, BTEC)',
      scottish_s5_s6: 'S5 ou S6 en Écosse (Highers, Advanced Highers)',
      further_education: 'Établissement de formation continue',
      apprenticeship: 'Apprentissage',
      postgraduate_taught: 'Deuxième cycle (master)',
      phd: 'Doctorat',
      graduated: 'Récemment diplômé(e)',
      other: 'Autre',
    },
    goals: {
      work_experience: 'Expérience professionnelle',
      internship: 'Stage',
      placement_year: 'Année de stage en entreprise',
      spring_week: 'Spring week (semaine découverte)',
      graduate_job: 'Premier emploi de diplômé(e)',
      degree_apprenticeship: 'Apprentissage diplômant',
      portfolio_projects: 'De vrais projets pour mon CV',
      exploring_careers: 'Découvrir quel métier me correspond',
    },
    sectors: {
      engineering: 'Ingénierie',
      tech_software: 'Technologie et logiciels',
      finance: 'Finance',
      consulting: 'Conseil',
      energy: 'Énergie',
      healthcare: 'Santé',
      law: 'Droit',
      creative_media: 'Création et médias',
      public_sector: 'Secteur public',
      not_sure: 'Pas encore décidé',
    },
    shortStages: {
      undergraduate: 'Licence',
      sixth_form_college: 'Lycée',
      scottish_s5_s6: 'S5/S6',
      further_education: 'Formation continue',
      apprenticeship: 'Apprenti(e)',
      postgraduate_taught: 'Master',
      phd: 'Doctorat',
      graduated: 'Diplômé(e)',
      other: 'Autre',
    },
    other: 'Autre',
    filters: { all: 'Tous', top: 'Score de {score} et plus', soon: 'Fin d’études d’ici {year}', cv: 'CV fourni' },
    csv: ['Rang', 'Nom', 'Établissement', 'Discipline', 'Niveau', 'Fin d’études', 'Projet /50', 'Vidéo /50', 'Total /100', 'Recherche'],
  },
  de: {
    stages: {
      undergraduate: 'Bachelorstudium',
      sixth_form_college: 'Oberstufe oder College (A-Levels, T-Levels, BTEC)',
      scottish_s5_s6: 'Schottland S5 oder S6 (Highers, Advanced Highers)',
      further_education: 'Weiterbildungscollege',
      apprenticeship: 'Ausbildung',
      postgraduate_taught: 'Masterstudium',
      phd: 'Promotion',
      graduated: 'Kürzlich abgeschlossen',
      other: 'Sonstiges',
    },
    goals: {
      work_experience: 'Berufserfahrung',
      internship: 'Praktikum',
      placement_year: 'Praxisjahr',
      spring_week: 'Spring Week (Schnupperwoche)',
      graduate_job: 'Berufseinstieg nach dem Studium',
      degree_apprenticeship: 'Duales Studium',
      portfolio_projects: 'Echte Projekte für meinen Lebenslauf',
      exploring_careers: 'Herausfinden, welcher Beruf zu mir passt',
    },
    sectors: {
      engineering: 'Ingenieurwesen',
      tech_software: 'Technologie und Software',
      finance: 'Finanzwesen',
      consulting: 'Beratung',
      energy: 'Energie',
      healthcare: 'Gesundheitswesen',
      law: 'Recht',
      creative_media: 'Kreativwirtschaft und Medien',
      public_sector: 'Öffentlicher Sektor',
      not_sure: 'Noch unentschieden',
    },
    shortStages: {
      undergraduate: 'Bachelor',
      sixth_form_college: 'Oberstufe',
      scottish_s5_s6: 'S5/S6',
      further_education: 'Weiterbildung',
      apprenticeship: 'Ausbildung',
      postgraduate_taught: 'Master',
      phd: 'Promotion',
      graduated: 'Absolvent(in)',
      other: 'Sonstiges',
    },
    other: 'Sonstiges',
    filters: { all: 'Alle', top: 'Punktzahl ab {score}', soon: 'Abschluss bis {year}', cv: 'Mit Lebenslauf' },
    csv: ['Rang', 'Name', 'Studienort', 'Fach', 'Stufe', 'Abschluss', 'Projekt /50', 'Video /50', 'Gesamt /100', 'Sucht'],
  },
  ar: {
    stages: {
      undergraduate: 'مرحلة البكالوريوس',
      sixth_form_college: 'المرحلة الثانوية العليا أو الكلية (A-levels وT-levels وBTEC)',
      scottish_s5_s6: 'S5 أو S6 في اسكتلندا (Highers وAdvanced Highers)',
      further_education: 'كلية التعليم الإضافي',
      apprenticeship: 'تدريب مهني',
      postgraduate_taught: 'الدراسات العليا (ماجستير)',
      phd: 'دكتوراه',
      graduated: 'متخرج حديثًا',
      other: 'أخرى',
    },
    goals: {
      work_experience: 'خبرة عملية',
      internship: 'تدريب داخلي',
      placement_year: 'سنة تدريب عملي',
      spring_week: 'أسبوع الربيع التعريفي',
      graduate_job: 'وظيفة للخريجين',
      degree_apprenticeship: 'تدريب مهني بشهادة جامعية',
      portfolio_projects: 'مشاريع حقيقية لسيرتي الذاتية',
      exploring_careers: 'استكشاف المسار المهني المناسب لي',
    },
    sectors: {
      engineering: 'الهندسة',
      tech_software: 'التكنولوجيا والبرمجيات',
      finance: 'المالية',
      consulting: 'الاستشارات',
      energy: 'الطاقة',
      healthcare: 'الرعاية الصحية',
      law: 'القانون',
      creative_media: 'الإبداع والإعلام',
      public_sector: 'القطاع العام',
      not_sure: 'لم أحدد بعد',
    },
    shortStages: {
      undergraduate: 'بكالوريوس',
      sixth_form_college: 'ثانوي',
      scottish_s5_s6: 'S5/S6',
      further_education: 'تعليم إضافي',
      apprenticeship: 'متدرب مهني',
      postgraduate_taught: 'ماجستير',
      phd: 'دكتوراه',
      graduated: 'خريج',
      other: 'أخرى',
    },
    other: 'أخرى',
    filters: { all: 'الكل', top: 'درجة {score} فأكثر', soon: 'التخرج بحلول {year}', cv: 'لديه سيرة ذاتية' },
    csv: ['الترتيب', 'الاسم', 'مكان الدراسة', 'التخصص', 'المرحلة', 'سنة التخرج', 'المشروع /50', 'الفيديو /50', 'المجموع /100', 'يبحث عن'],
  },
  'zh-Hans': {
    stages: {
      undergraduate: '本科生',
      sixth_form_college: '高中或学院（A-levels、T-levels、BTEC）',
      scottish_s5_s6: '苏格兰 S5 或 S6（Highers、Advanced Highers）',
      further_education: '继续教育学院',
      apprenticeship: '学徒',
      postgraduate_taught: '研究生（硕士）',
      phd: '博士',
      graduated: '应届毕业生',
      other: '其他',
    },
    goals: {
      work_experience: '工作经验',
      internship: '实习',
      placement_year: '带薪实习年',
      spring_week: '春季体验周',
      graduate_job: '毕业生工作',
      degree_apprenticeship: '学位学徒制',
      portfolio_projects: '可写进简历的真实项目',
      exploring_careers: '探索适合我的职业',
    },
    sectors: {
      engineering: '工程',
      tech_software: '科技与软件',
      finance: '金融',
      consulting: '咨询',
      energy: '能源',
      healthcare: '医疗健康',
      law: '法律',
      creative_media: '创意与媒体',
      public_sector: '公共部门',
      not_sure: '尚未确定',
    },
    shortStages: {
      undergraduate: '本科',
      sixth_form_college: '高中',
      scottish_s5_s6: 'S5/S6',
      further_education: '继续教育',
      apprenticeship: '学徒',
      postgraduate_taught: '硕士',
      phd: '博士',
      graduated: '毕业生',
      other: '其他',
    },
    other: '其他',
    filters: { all: '全部', top: '{score} 分及以上', soon: '{year} 年前毕业', cv: '已上传简历' },
    csv: ['排名', '姓名', '就读院校', '专业', '阶段', '毕业年份', '项目 /50', '视频 /50', '总分 /100', '寻求'],
  },
}

// Read in the current language on every call, so a re-render after a language change picks them up
const labels = () => copyFor(LABELS)

// Locale for dates and numbers: British English, and Western digits in Arabic to match the scores
export const intlLocale = (lang) => ({ en: 'en-GB', ar: 'ar-u-nu-latn' })[lang] ?? lang

export const stageLabel = (s) => labels().stages[s.stage] ?? labels().other
export const goalLabel = (goal) => labels().goals[goal] ?? goal
export const sectorLabel = (sector) => labels().sectors[sector] ?? sector
export const shortStage = (s) => labels().shortStages[s.stage] ?? labels().other

// Where they study: university for degree students, otherwise the stage itself
export const studyPlace = (s) => s.university ?? stageLabel(s)

/* Graded students, best first: total, then the project score, then who submitted earlier */
export function rankCandidates(students) {
  return students
    .filter(isGraded)
    .sort(
      (a, b) =>
        totalScore(b) - totalScore(a) ||
        b.submission.projectScore - a.submission.projectScore ||
        a.submission.submittedAt.localeCompare(b.submission.submittedAt),
    )
    .map((student, index) => ({ ...student, rank: index + 1 }))
}

// The graduation year that counts as "finishing soon": this academic year or next
export function soonYear(now = new Date()) {
  return now.getMonth() >= 8 ? now.getFullYear() + 1 : now.getFullYear()
}

const daysBetween = (from, to) => Math.max(1, Math.round((new Date(to) - new Date(from)) / 86_400_000))
export const daysToSubmit = (s) => (s.submission ? daysBetween(s.enrolledAt, s.submission.submittedAt) : null)

const median = (values) => {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

export function overviewStats(students, now = new Date()) {
  const ranked = rankCandidates(students)
  const totals = ranked.map(totalScore)
  const submitted = students.filter((s) => s.submission)
  const year = soonYear(new Date(now))
  return {
    enrolled: students.length,
    submitted: submitted.length,
    graded: ranked.length,
    awaiting: submitted.length - ranked.length,
    average: totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : null,
    universities: new Set(students.map((s) => s.university).filter(Boolean)).size,
    subjects: new Set(students.map((s) => s.subject).filter(Boolean)).size,
    topScorers: ranked.filter((s) => totalScore(s) >= TOP_SCORE).length,
    soonYear: year,
    finishingSoon: ranked.filter((s) => s.graduationYear <= year).length,
    medianDays: median(submitted.map(daysToSubmit)),
    completionRate: students.length ? Math.round((submitted.length / students.length) * 100) : 0,
    goals: Object.fromEntries(HIRING_GOALS.map((g) => [g, ranked.filter((s) => s.goals.includes(g)).length])),
  }
}

/* The same headline figures, for activity in the last RECENT_DAYS days: results released,
   submissions handed in and enrolments made since then */
export function recentStats(students, now = new Date()) {
  const since = new Date(now).getTime() - RECENT_DAYS * 86_400_000
  const within = (iso) => iso && new Date(iso).getTime() >= since
  const year = soonYear(new Date(now))
  const released = rankCandidates(students).filter((s) => within(s.submission.releasedAt))
  const submitted = students.filter((s) => within(s.submission?.submittedAt))
  return {
    topScorers: released.filter((s) => totalScore(s) >= TOP_SCORE).length,
    finishingSoon: released.filter((s) => s.graduationYear <= year).length,
    medianDays: median(submitted.map(daysToSubmit)),
    enrolled: students.filter((s) => within(s.enrolledAt)).length,
    soonYear: year,
  }
}

/* Running totals by day, from the first enrolment to `now`: [{ date, enrolled, submitted }] */
export function timeline(students, now = new Date()) {
  const dayKey = (iso) => iso.slice(0, 10)
  const enrolDays = students.map((s) => dayKey(s.enrolledAt))
  const submitDays = students.filter((s) => s.submission).map((s) => dayKey(s.submission.submittedAt))
  if (!enrolDays.length) return []
  const start = new Date(`${enrolDays.reduce((a, b) => (a < b ? a : b))}T00:00:00Z`)
  const end = new Date(`${dayKey(new Date(now).toISOString())}T00:00:00Z`)
  const points = []
  for (let d = start; d <= end; d = new Date(d.getTime() + 86_400_000)) {
    const key = d.toISOString().slice(0, 10)
    points.push({
      date: key,
      enrolled: enrolDays.filter((k) => k <= key).length,
      submitted: submitDays.filter((k) => k <= key).length,
    })
  }
  return points
}

// 10-point bands from under 50 to 90+, as [label, count, isTop]
export function scoreBands(students) {
  const totals = rankCandidates(students).map(totalScore)
  const bands = [['<50', 0, 50], ['50s', 50, 60], ['60s', 60, 70], ['70s', 70, 80], ['80s', 80, 90], ['90+', 90, 101]]
  return bands.map(([label, low, high]) => ({
    label,
    count: totals.filter((t) => t >= low && t < high).length,
    top: low >= TOP_SCORE,
  }))
}

/* Counts of one answer across students, most common first: [{ label, count }] */
export function breakdown(students, pick, label = (v) => v) {
  const counts = new Map()
  for (const student of students) {
    const values = [].concat(pick(student) ?? [])
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([value, count]) => ({ value, label: label(value), count }))
    .sort((a, b) => b.count - a.count || String(a.label).localeCompare(String(b.label)))
}

/* Filters for the ranked table; each takes a student */
export function candidateFilters(year) {
  const t = labels().filters
  return [
    { key: 'all', label: t.all, test: () => true },
    { key: 'top', label: fill(t.top, { score: TOP_SCORE }), test: (s) => totalScore(s) >= TOP_SCORE },
    { key: 'soon', label: fill(t.soon, { year }), test: (s) => s.graduationYear <= year },
    ...HIRING_GOALS.map((goal) => ({ key: goal, label: goalLabel(goal), test: (s) => s.goals.includes(goal) })),
    { key: 'cv', label: t.cv, test: (s) => s.hasCv },
  ]
}

// Spreadsheet of the ranked table, for "Download CSV"
export function candidatesCsv(ranked) {
  const header = labels().csv
  const rows = ranked.map((s) => [
    s.rank, fullName(s), studyPlace(s), s.subject ?? '', stageLabel(s), s.graduationYear,
    s.submission.projectScore, s.submission.videoScore, totalScore(s), s.goals.map(goalLabel).join('; '),
  ])
  const cell = (value) => `"${String(value).replace(/"/g, '""')}"`
  return [header, ...rows].map((row) => row.map(cell).join(',')).join('\r\n')
}
