import { copyFor } from '../a11y/i18n.ts'

/* Time-of-day greetings from the device's own clock and time zone, in the signed-in language.
   Each band runs until the hour in `until`; every language has the same bands. */
const PHRASES = {
  en: [
    { until: 5, lines: ['Burning the midnight oil, {n}?', 'Still going, {n}?', 'Night shift, {n}?', 'Late one tonight, {n}?'] },
    { until: 8, lines: ['Early start, {n}', 'Up before the rest, {n}', 'Early bird, {n}', 'Good morning, {n}'] },
    { until: 12, lines: ['Good morning, {n}', 'Morning, {n}', 'Fresh start, {n}', 'Let’s get going, {n}'] },
    { until: 17, lines: ['Good afternoon, {n}', 'Welcome back, {n}', 'Afternoon, {n}', 'Back at it, {n}'] },
    { until: 22, lines: ['Good evening, {n}', 'Evening, {n}', 'Welcome back, {n}', 'Evening session, {n}?'] },
    { until: 24, lines: ['Late one tonight, {n}?', 'Still going, {n}?', 'Good evening, {n}', 'One more push, {n}?'] },
  ],
  fr: [
    { until: 5, lines: ['Encore debout, {n} ?', 'Toujours au travail, {n} ?', 'Nuit studieuse, {n} ?', 'Une longue soirée, {n} ?'] },
    { until: 8, lines: ['Debout de bonne heure, {n}', 'Une longueur d’avance, {n}', 'Tôt ce matin, {n}', 'Bonjour, {n}'] },
    { until: 12, lines: ['Bonjour, {n}', 'Bonne matinée, {n}', 'Un nouveau départ, {n}', 'C’est parti, {n}'] },
    { until: 17, lines: ['Bon après-midi, {n}', 'Bon retour, {n}', 'Bonjour, {n}', 'On s’y remet, {n}'] },
    { until: 22, lines: ['Bonsoir, {n}', 'Bonne soirée, {n}', 'Bon retour, {n}', 'Une séance ce soir, {n} ?'] },
    { until: 24, lines: ['Une longue soirée, {n} ?', 'Toujours au travail, {n} ?', 'Bonsoir, {n}', 'Un dernier effort, {n} ?'] },
  ],
  de: [
    { until: 5, lines: ['Noch so spät wach, {n}?', 'Immer noch dabei, {n}?', 'Nachtschicht, {n}?', 'Lange Nacht heute, {n}?'] },
    { until: 8, lines: ['Früh dran, {n}', 'Vor allen anderen wach, {n}', 'Schon so früh wach, {n}', 'Guten Morgen, {n}'] },
    { until: 12, lines: ['Guten Morgen, {n}', 'Morgen, {n}', 'Neuer Tag, neuer Start, {n}', 'Dann mal los, {n}'] },
    { until: 17, lines: ['Guten Tag, {n}', 'Willkommen zurück, {n}', 'Hallo, {n}', 'Weiter geht’s, {n}'] },
    { until: 22, lines: ['Guten Abend, {n}', 'Abend, {n}', 'Willkommen zurück, {n}', 'Abendschicht, {n}?'] },
    { until: 24, lines: ['Lange Nacht heute, {n}?', 'Immer noch dabei, {n}?', 'Guten Abend, {n}', 'Noch ein letzter Schritt, {n}?'] },
  ],
  ar: [
    { until: 5, lines: ['ما زلت مستيقظًا يا {n}؟', 'ما زلت تعمل يا {n}؟', 'نوبة ليلية يا {n}؟', 'سهرة طويلة الليلة يا {n}؟'] },
    { until: 8, lines: ['بداية مبكرة يا {n}', 'استيقظت قبل الجميع يا {n}', 'صباح باكر يا {n}', 'صباح الخير يا {n}'] },
    { until: 12, lines: ['صباح الخير يا {n}', 'صباح النور يا {n}', 'بداية جديدة يا {n}', 'هيا بنا يا {n}'] },
    { until: 17, lines: ['مساء الخير يا {n}', 'أهلًا بعودتك يا {n}', 'طاب يومك يا {n}', 'نعود إلى العمل يا {n}'] },
    { until: 22, lines: ['مساء الخير يا {n}', 'مساء النور يا {n}', 'أهلًا بعودتك يا {n}', 'جلسة مسائية يا {n}؟'] },
    { until: 24, lines: ['سهرة طويلة الليلة يا {n}؟', 'ما زلت تعمل يا {n}؟', 'مساء الخير يا {n}', 'جهد أخير يا {n}؟'] },
  ],
  'zh-Hans': [
    { until: 5, lines: ['{n}，还在熬夜吗？', '{n}，还在忙吗？', '{n}，夜班吗？', '{n}，今晚很晚了吧？'] },
    { until: 8, lines: ['{n}，起得真早', '{n}，比别人先一步', '{n}，早起的鸟儿', '{n}，早上好'] },
    { until: 12, lines: ['{n}，早上好', '{n}，上午好', '{n}，新的开始', '{n}，开始吧'] },
    { until: 17, lines: ['{n}，下午好', '{n}，欢迎回来', '{n}，午后好', '{n}，继续加油'] },
    { until: 22, lines: ['{n}，晚上好', '{n}，晚上好呀', '{n}，欢迎回来', '{n}，晚间学习时间？'] },
    { until: 24, lines: ['{n}，今晚很晚了吧？', '{n}，还在忙吗？', '{n}，晚上好', '{n}，再坚持一下？'] },
  ],
}

const FIRST_VISIT = {
  en: { named: 'Welcome to OMO, {n}', plain: 'Welcome to OMO' },
  fr: { named: 'Bienvenue sur OMO, {n}', plain: 'Bienvenue sur OMO' },
  de: { named: 'Willkommen bei OMO, {n}', plain: 'Willkommen bei OMO' },
  ar: { named: 'مرحبًا بك في OMO يا {n}', plain: 'مرحبًا بك في OMO' },
  'zh-Hans': { named: '{n}，欢迎来到 OMO', plain: '欢迎来到 OMO' },
}

// Drops the name and the punctuation that joins it, for a student with no first name saved
function withoutName(line) {
  return line
    .replace(/,\s*\{n\}/, '')
    .replace(/\s*يا \{n\}/, '')
    .replace(/\{n\}，/, '')
    .trim()
}

export function greeting(firstName) {
  const name = firstName?.trim()
  const hour = new Date().getHours()
  const lines = copyFor(PHRASES).find((p) => hour < p.until).lines
  const line = lines[Math.floor(Math.random() * lines.length)]
  return name ? line.replace('{n}', name) : withoutName(line)
}

export function firstVisitGreeting(firstName) {
  const name = firstName?.trim()
  const copy = copyFor(FIRST_VISIT)
  return name ? copy.named.replace('{n}', name) : copy.plain
}
