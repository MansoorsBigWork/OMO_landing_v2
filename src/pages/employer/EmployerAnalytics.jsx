import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router'
import EmployerFrame, { useEmployerDashboard, useOmoshipTitle } from './EmployerFrame.jsx'
import { SignupsChart } from './charts.jsx'
import { fill, useCopy, useLang } from '../../a11y/i18n.ts'
import { goalLabel, sectorLabel, stageLabel } from '../../employer/labels.js'

const TOP_ROWS = 8

const COPY = {
  en: {
    title: 'Analytics · {omoship}',
    eyebrow: 'Everyone enrolled',
    heading: 'Analytics',
    lede: '{total} students enrolled on {omoship}, described by what they told OMO when they signed up. Counts include students who haven’t submitted yet.',
    chartTitle: 'Signed up and finished',
    chartNote:
      'Running totals since the pilot opened: everyone who has signed up, and everyone who has finished by handing in their project and video. Hover to see any day.',
    finished: 'Finished',
    median: 'Median time to finish',
    days: '{n} days',
    more: 'And {rest} more across {others} others.',
    sections: {
      studying: { title: 'Studying at', note: 'Universities, plus students at school, college or on an apprenticeship.' },
      subjects: { title: 'Subjects', note: 'Degree students only.' },
      stage: { title: 'Stage of education' },
      finishing: { title: 'Finishing study' },
      goals: { title: 'Looking for', note: 'Each student picks up to three.' },
      sectors: { title: 'Sectors of interest', note: 'Optional, up to three each.' },
    },
  },
  fr: {
    title: 'Analyses · {omoship}',
    eyebrow: 'Tous les inscrits',
    heading: 'Analyses',
    lede: 'Étudiants inscrits à {omoship} : {total}, décrits d’après ce qu’ils ont indiqué à OMO lors de leur inscription. Les chiffres incluent les étudiants qui n’ont pas encore rendu leur travail.',
    chartTitle: 'Inscrits et ayant terminé',
    chartNote:
      'Totaux cumulés depuis l’ouverture du pilote : toutes les personnes inscrites, et toutes celles qui ont terminé en rendant leur projet et leur vidéo. Survolez le graphique pour voir chaque jour.',
    finished: 'Terminé',
    median: 'Délai médian pour terminer',
    days: '{n} jours',
    more: 'Et {rest} de plus, réparties sur {others} autres.',
    sections: {
      studying: { title: 'Établissement', note: 'Universités, ainsi qu’élèves au lycée, en college ou en apprentissage.' },
      subjects: { title: 'Disciplines', note: 'Étudiants en licence ou master uniquement.' },
      stage: { title: 'Niveau d’études' },
      finishing: { title: 'Fin d’études' },
      goals: { title: 'Recherche', note: 'Chaque étudiant en choisit jusqu’à trois.' },
      sectors: { title: 'Secteurs d’intérêt', note: 'Facultatif, jusqu’à trois chacun.' },
    },
  },
  de: {
    title: 'Analysen · {omoship}',
    eyebrow: 'Alle Angemeldeten',
    heading: 'Analysen',
    lede: 'Im OMOship {omoship} angemeldete Studierende: {total}, beschrieben anhand ihrer Angaben bei der Anmeldung bei OMO. Die Zahlen umfassen auch Studierende, die noch nichts eingereicht haben.',
    chartTitle: 'Angemeldet und abgeschlossen',
    chartNote:
      'Laufende Summen seit Start des Pilotprojekts: alle, die sich angemeldet haben, und alle, die mit der Abgabe von Projekt und Video abgeschlossen haben. Bewegen Sie den Mauszeiger über einen beliebigen Tag.',
    finished: 'Abgeschlossen',
    median: 'Mittlere Zeit bis zum Abschluss',
    days: '{n} Tage',
    more: 'Dazu {rest} weitere in {others} anderen Kategorien.',
    sections: {
      studying: { title: 'Studienort', note: 'Hochschulen sowie Schülerinnen und Schüler, College-Besuchende und Auszubildende.' },
      subjects: { title: 'Fächer', note: 'Nur Studierende in einem Studiengang.' },
      stage: { title: 'Bildungsstufe' },
      finishing: { title: 'Abschluss' },
      goals: { title: 'Sucht nach', note: 'Jede und jeder wählt bis zu drei.' },
      sectors: { title: 'Interessante Branchen', note: 'Optional, jeweils bis zu drei.' },
    },
  },
  ar: {
    title: 'التحليلات · {omoship}',
    eyebrow: 'جميع المسجلين',
    heading: 'التحليلات',
    lede: 'عدد الطلاب المسجلين في {omoship}: {total}، موصوفين بحسب ما أخبروا به OMO عند التسجيل. تشمل الأعداد الطلاب الذين لم يسلّموا بعد.',
    chartTitle: 'المسجلون ومن أنهوا',
    chartNote:
      'الإجماليات التراكمية منذ إطلاق المرحلة التجريبية: كل من سجّل، وكل من أنهى بتسليم مشروعه والفيديو. مرّر المؤشر لعرض أي يوم.',
    finished: 'أنهوا',
    median: 'الوقت الوسيط حتى الإنهاء',
    days: '{n} يوم',
    more: 'و{rest} آخرون موزعون على {others} فئات أخرى.',
    sections: {
      studying: { title: 'مكان الدراسة', note: 'الجامعات، إضافة إلى طلاب المدارس والكليات والمتدربين المهنيين.' },
      subjects: { title: 'التخصصات', note: 'طلاب الدرجات الجامعية فقط.' },
      stage: { title: 'المرحلة التعليمية' },
      finishing: { title: 'سنة إنهاء الدراسة' },
      goals: { title: 'يبحثون عن', note: 'يختار كل طالب حتى ثلاثة.' },
      sectors: { title: 'القطاعات المفضلة', note: 'اختياري، حتى ثلاثة لكل طالب.' },
    },
  },
  'zh-Hans': {
    title: '分析 · {omoship}',
    eyebrow: '全部报名者',
    heading: '分析',
    lede: '共有 {total} 名学生报名 {omoship}，以下数据来自他们注册时告诉 OMO 的信息。统计包括尚未提交的学生。',
    chartTitle: '报名与完成',
    chartNote: '试点开放以来的累计人数：所有报名的人，以及提交了项目和视频、已完成的人。将鼠标悬停可查看任意一天。',
    finished: '完成率',
    median: '完成用时中位数',
    days: '{n} 天',
    more: '另有 {rest} 人分布在其他 {others} 项中。',
    sections: {
      studying: { title: '就读院校', note: '大学，以及在校、在读学院或学徒中的学生。' },
      subjects: { title: '专业', note: '仅限学位课程学生。' },
      stage: { title: '教育阶段' },
      finishing: { title: '毕业年份' },
      goals: { title: '寻求', note: '每位学生最多选择三项。' },
      sectors: { title: '感兴趣的行业', note: '选填，每人最多三项。' },
    },
  },
}

/* One answer from sign-up, counted across everyone enrolled, as labelled bars */
function Breakdown({ title, note, rows, total, moreText }) {
  const shown = rows.slice(0, TOP_ROWS)
  const rest = rows.slice(TOP_ROWS).reduce((sum, row) => sum + row.count, 0)
  const max = Math.max(1, ...shown.map((r) => r.count))
  return (
    <section className="ed-card ed-breakdown">
      <h2 className="ed-h2">{title}</h2>
      {note && <p className="ed-muted">{note}</p>}
      <ul>
        {shown.map((row) => (
          <li key={row.value}>
            <div className="ed-breakdown-row">
              <span>{row.label}</span>
              <span className="ed-num">{row.count}<span className="ed-muted"> · {Math.round((row.count / total) * 100)}%</span></span>
            </div>
            <div className="ed-meter" aria-hidden="true"><div style={{ width: `${(row.count / max) * 100}%` }} /></div>
          </li>
        ))}
      </ul>
      {rest > 0 && <p className="ed-muted ed-small">{fill(moreText, { rest, others: rows.length - TOP_ROWS })}</p>}
    </section>
  )
}

export default function EmployerAnalytics() {
  const { slug } = useParams()
  const dashboard = useEmployerDashboard(slug)
  const omoship = dashboard?.omoship
  const t = useCopy(COPY)
  const lang = useLang()
  const omoshipTitle = useOmoshipTitle(omoship)
  const stats = useMemo(() => dashboard?.overview(), [dashboard])
  const points = useMemo(() => dashboard?.timeline(), [dashboard])
  // Row labels come out in the current language, so the breakdowns are rebuilt when it changes
  const sections = useMemo(
    () =>
      dashboard && [
        { key: 'studying', rows: dashboard.breakdown((s) => s.studyPlace) },
        { key: 'subjects', rows: dashboard.breakdown((s) => s.subject) },
        { key: 'stage', rows: dashboard.breakdown((s) => s.stage, (v) => stageLabel({ stage: v })) },
        { key: 'finishing', rows: dashboard.breakdown((s) => s.graduationYear).sort((a, b) => a.value - b.value) },
        { key: 'goals', rows: dashboard.breakdown((s) => s.goals, goalLabel) },
        { key: 'sectors', rows: dashboard.breakdown((s) => s.sectors, sectorLabel) },
      ],
    [dashboard, lang],
  )

  if (!dashboard) return <Navigate to="/portal" replace />

  const total = dashboard.cohort.size

  return (
    <EmployerFrame title={fill(t.title, { omoship: omoshipTitle })} omoship={omoship}>
      <div className="ed-head">
        <div>
          <span className="ed-eyebrow">{t.eyebrow}</span>
          <h1 className="ed-h1">{t.heading}</h1>
          <p className="ed-lede">{fill(t.lede, { total, omoship: omoshipTitle })}</p>
        </div>
      </div>

      <section className="ed-card ed-growth" aria-labelledby="ed-signups-title">
        <div className="ed-growth-head">
          <div>
            <h2 id="ed-signups-title" className="ed-h2">{t.chartTitle}</h2>
            <p className="ed-muted">{t.chartNote}</p>
          </div>
          <dl className="ed-growth-figures">
            <div><dt>{t.finished}</dt><dd>{stats.completionRate}%</dd></div>
            <div><dt>{t.median}</dt><dd>{stats.medianDays === null ? '–' : fill(t.days, { n: stats.medianDays })}</dd></div>
          </dl>
        </div>
        <SignupsChart points={points} />
      </section>

      <div className="ed-breakdowns">
        {sections.map(({ key, rows }) => (
          <Breakdown key={key} {...t.sections[key]} rows={rows} total={total} moreText={t.more} />
        ))}
      </div>
    </EmployerFrame>
  )
}
