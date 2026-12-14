import { GOAL_LABELS, SECTOR_LABELS, STAGE_LABELS } from '../data/student-options.js'
import { copyFor } from '../a11y/i18n.ts'

/* The employer dashboard's thresholds and the wording of students' onboarding answers.
   The figures themselves are worked out by the classes beside this file: Candidate, Cohort
   and EmployerDashboard. */

export const TOP_SCORE = 80
export const TOP_PICKS = 3 // the highest-ranked candidates, flagged as OMO's top picks
export const RECENT_DAYS = 30
// Goals an employer can hire for, in the order the pipeline shows them
export const HIRING_GOALS = ['graduate_job', 'internship', 'placement_year', 'spring_week', 'degree_apprenticeship']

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
export const labels = () => copyFor(LABELS)

// Locale for dates and numbers: British English, and Western digits in Arabic to match the scores
export const intlLocale = (lang) => ({ en: 'en-GB', ar: 'ar-u-nu-latn' })[lang] ?? lang

export const stageLabel = (s) => labels().stages[s.stage] ?? labels().other
export const goalLabel = (goal) => labels().goals[goal] ?? goal
export const sectorLabel = (sector) => labels().sectors[sector] ?? sector
export const shortStage = (s) => labels().shortStages[s.stage] ?? labels().other
