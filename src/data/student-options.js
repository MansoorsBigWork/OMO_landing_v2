import { copyFor } from '../a11y/i18n.ts'

/* The answers a student picks during onboarding: [value stored in Supabase, label].
   Shared by onboarding and the employer dashboard so both use the same wording.
   The English lists below are the canonical order; localizedOptions() gives the same
   lists with labels in the signed-in language. The stored values never change. */

export const STAGES = [
  ['undergraduate', 'Undergraduate'],
  ['sixth_form_college', 'Sixth form or college (A-levels, T-levels, BTEC)'],
  ['scottish_s5_s6', 'Scottish S5 or S6 (Highers, Advanced Highers)'],
  ['further_education', 'Further education college'],
  ['apprenticeship', 'Apprenticeship'],
  ['postgraduate_taught', 'Postgraduate (Master’s)'],
  ['phd', 'PhD'],
  ['graduated', 'Recently graduated'],
  ['other', 'Other'],
]
export const DEGREE_STAGES = ['undergraduate', 'postgraduate_taught', 'phd', 'graduated']

export const GOALS = [
  ['work_experience', 'Work experience'],
  ['internship', 'Internship'],
  ['placement_year', 'Placement year'],
  ['spring_week', 'Spring week'],
  ['graduate_job', 'Graduate job'],
  ['degree_apprenticeship', 'Degree apprenticeship'],
  ['portfolio_projects', 'Real projects for my CV'],
  ['exploring_careers', 'Exploring which career fits me'],
]

export const SECTORS = [
  ['engineering', 'Engineering'],
  ['tech_software', 'Tech and software'],
  ['finance', 'Finance'],
  ['consulting', 'Consulting'],
  ['energy', 'Energy'],
  ['healthcare', 'Healthcare'],
  ['law', 'Law'],
  ['creative_media', 'Creative and media'],
  ['public_sector', 'Public sector'],
  ['not_sure', 'Not sure yet'],
]

// value → label lookups, for showing stored answers
export const STAGE_LABELS = Object.fromEntries(STAGES)
export const GOAL_LABELS = Object.fromEntries(GOALS)
export const SECTOR_LABELS = Object.fromEntries(SECTORS)

// Labels in the other languages, keyed by stored value
const TRANSLATED = {
  fr: {
    stages: {
      undergraduate: 'Licence (premier cycle)',
      sixth_form_college: 'Lycée ou college (A-levels, T-levels, BTEC)',
      scottish_s5_s6: 'S5 ou S6 en Écosse (Highers, Advanced Highers)',
      further_education: 'Établissement de formation continue (further education college)',
      apprenticeship: 'Apprentissage',
      postgraduate_taught: 'Master',
      phd: 'Doctorat',
      graduated: 'Diplôme obtenu récemment',
      other: 'Autre',
    },
    goals: {
      work_experience: 'Expérience professionnelle',
      internship: 'Stage',
      placement_year: 'Année de stage en entreprise',
      spring_week: 'Spring week (programme de découverte)',
      graduate_job: 'Premier emploi après le diplôme',
      degree_apprenticeship: 'Apprentissage diplômant',
      portfolio_projects: 'De vrais projets pour mon CV',
      exploring_careers: 'Découvrir le métier qui me correspond',
    },
    sectors: {
      engineering: 'Ingénierie',
      tech_software: 'Tech et logiciels',
      finance: 'Finance',
      consulting: 'Conseil',
      energy: 'Énergie',
      healthcare: 'Santé',
      law: 'Droit',
      creative_media: 'Création et médias',
      public_sector: 'Secteur public',
      not_sure: 'Je ne sais pas encore',
    },
  },
  de: {
    stages: {
      undergraduate: 'Bachelorstudium',
      sixth_form_college: 'Oberstufe oder College (A-Levels, T-Levels, BTEC)',
      scottish_s5_s6: 'S5 oder S6 in Schottland (Highers, Advanced Highers)',
      further_education: 'Weiterbildungscollege (Further Education)',
      apprenticeship: 'Ausbildung',
      postgraduate_taught: 'Masterstudium',
      phd: 'Promotion (PhD)',
      graduated: 'Kürzlich abgeschlossen',
      other: 'Sonstiges',
    },
    goals: {
      work_experience: 'Berufserfahrung',
      internship: 'Praktikum',
      placement_year: 'Praxisjahr',
      spring_week: 'Spring Week (Schnupperprogramm)',
      graduate_job: 'Berufseinstieg nach dem Abschluss',
      degree_apprenticeship: 'Duales Studium',
      portfolio_projects: 'Echte Projekte für meinen Lebenslauf',
      exploring_careers: 'Herausfinden, welcher Beruf zu mir passt',
    },
    sectors: {
      engineering: 'Ingenieurwesen',
      tech_software: 'Technologie und Software',
      finance: 'Finanzen',
      consulting: 'Beratung',
      energy: 'Energie',
      healthcare: 'Gesundheitswesen',
      law: 'Recht',
      creative_media: 'Kreativwirtschaft und Medien',
      public_sector: 'Öffentlicher Sektor',
      not_sure: 'Noch nicht sicher',
    },
  },
  ar: {
    stages: {
      undergraduate: 'المرحلة الجامعية الأولى (البكالوريوس)',
      sixth_form_college: 'المرحلة الثانوية العليا أو الكلية (A-levels وT-levels وBTEC)',
      scottish_s5_s6: 'S5 أو S6 في اسكتلندا (Highers وAdvanced Highers)',
      further_education: 'كلية التعليم الإضافي',
      apprenticeship: 'تدريب مهني',
      postgraduate_taught: 'الدراسات العليا (الماجستير)',
      phd: 'الدكتوراه',
      graduated: 'متخرج حديثًا',
      other: 'أخرى',
    },
    goals: {
      work_experience: 'خبرة عملية',
      internship: 'تدريب داخلي',
      placement_year: 'سنة تدريب عملي',
      spring_week: 'أسبوع الربيع (برنامج تعريفي)',
      graduate_job: 'وظيفة للخريجين',
      degree_apprenticeship: 'تدريب مهني بشهادة جامعية',
      portfolio_projects: 'مشاريع حقيقية لسيرتي الذاتية',
      exploring_careers: 'استكشاف المسار المهني الذي يناسبني',
    },
    sectors: {
      engineering: 'الهندسة',
      tech_software: 'التقنية والبرمجيات',
      finance: 'المالية',
      consulting: 'الاستشارات',
      energy: 'الطاقة',
      healthcare: 'الرعاية الصحية',
      law: 'القانون',
      creative_media: 'الإبداع والإعلام',
      public_sector: 'القطاع العام',
      not_sure: 'لست متأكدًا بعد',
    },
  },
  'zh-Hans': {
    stages: {
      undergraduate: '本科',
      sixth_form_college: '高中或学院（A-levels、T-levels、BTEC）',
      scottish_s5_s6: '苏格兰 S5 或 S6（Highers、Advanced Highers）',
      further_education: '继续教育学院',
      apprenticeship: '学徒制',
      postgraduate_taught: '研究生（硕士）',
      phd: '博士',
      graduated: '应届毕业生',
      other: '其他',
    },
    goals: {
      work_experience: '工作经验',
      internship: '实习',
      placement_year: '带薪实习年',
      spring_week: '春季周（职场体验项目）',
      graduate_job: '毕业生工作',
      degree_apprenticeship: '学位学徒制',
      portfolio_projects: '可以写进简历的真实项目',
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
      not_sure: '还不确定',
    },
  },
}

const ENGLISH = { stages: STAGE_LABELS, goals: GOAL_LABELS, sectors: SECTOR_LABELS }
const LABELS = { en: ENGLISH, ...TRANSLATED }

/* The same lists and lookups with labels in `lang` (the signed-in language by default) */
export function localizedOptions(lang) {
  const labels = copyFor(LABELS, lang)
  const relabel = (list, table) => list.map(([value, label]) => [value, table[value] ?? label])
  const stages = relabel(STAGES, labels.stages)
  const goals = relabel(GOALS, labels.goals)
  const sectors = relabel(SECTORS, labels.sectors)
  return {
    STAGES: stages,
    GOALS: goals,
    SECTORS: sectors,
    STAGE_LABELS: Object.fromEntries(stages),
    GOAL_LABELS: Object.fromEntries(goals),
    SECTOR_LABELS: Object.fromEntries(sectors),
  }
}
