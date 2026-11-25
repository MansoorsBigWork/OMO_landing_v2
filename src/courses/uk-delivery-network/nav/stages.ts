/* Copy and structure for the course sections sidebar. Stage paths
   carry a {slug} placeholder the component fills in. Stages unlock in
   order: a stage opens when the one before it is complete. The AI
   interlude is not listed; it is a one-off reminder in the flow, not a
   section. Labels and hints are in courseNavCopy, per language. */

import type { Translations } from "../../../a11y/i18n";

export type NavStageId = "overview" | "welcome" | "intro" | "pathfinding" | "build";

export interface NavStage {
  id: NavStageId;
  path: string;
}

export interface CourseNavCopy {
  ribbonLabel: string;
  title: string;
  subtitle: string;
  close: string;
  statusDone: string;
  statusOpen: string;
  statusLocked: string;
  expandTemplate: string;
  collapseTemplate: string;
  portalLink: string;
  stages: Record<NavStageId, { label: string; hint: string }>;
}

export const courseNavCopy: Translations<CourseNavCopy> = {
  en: {
    ribbonLabel: "Course sections",
    title: "The Last Mile",
    subtitle: "Inside the UK Delivery Network",
    close: "Close",
    statusDone: "Completed",
    statusOpen: "Available",
    statusLocked: "Locked until you reach it",
    expandTemplate: "Show the sections of {label}",
    collapseTemplate: "Hide the sections of {label}",
    portalLink: "Back to your portal",
    stages: {
      overview: { label: "Course overview", hint: "About the OMOship, and where you enrol" },
      welcome: { label: "Welcome", hint: "The slideshow that opens the course" },
      intro: { label: "The delivery network", hint: "The guided tour of a delivery day" },
      pathfinding: { label: "Task: pathfinding", hint: "Watch, explain and sort the algorithms" },
      build: { label: "Build: the project", hint: "The brief, the starter and your submission" },
    },
  },
  fr: {
    ribbonLabel: "Sections du cours",
    title: "The Last Mile",
    subtitle: "Au cœur du réseau de livraison britannique",
    close: "Fermer",
    statusDone: "Terminé",
    statusOpen: "Disponible",
    statusLocked: "Verrouillé jusqu’à ce que vous y arriviez",
    expandTemplate: "Afficher les sections de {label}",
    collapseTemplate: "Masquer les sections de {label}",
    portalLink: "Retour à votre portail",
    stages: {
      overview: { label: "Présentation du cours", hint: "À propos de l’OMOship, et où vous inscrire" },
      welcome: { label: "Bienvenue", hint: "Le diaporama qui ouvre le cours" },
      intro: { label: "Le réseau de livraison", hint: "La visite guidée d’une journée de livraison" },
      pathfinding: { label: "Tâche : recherche de chemin", hint: "Observer, expliquer et classer les algorithmes" },
      build: { label: "Construire : le projet", hint: "Le cahier des charges, le projet de départ et votre rendu" },
    },
  },
  de: {
    ribbonLabel: "Kursabschnitte",
    title: "The Last Mile",
    subtitle: "Einblick in das britische Liefernetz",
    close: "Schließen",
    statusDone: "Abgeschlossen",
    statusOpen: "Verfügbar",
    statusLocked: "Gesperrt, bis Sie hier ankommen",
    expandTemplate: "Abschnitte von {label} anzeigen",
    collapseTemplate: "Abschnitte von {label} ausblenden",
    portalLink: "Zurück zu Ihrem Portal",
    stages: {
      overview: { label: "Kursüberblick", hint: "Über das OMOship und wo Sie sich anmelden" },
      welcome: { label: "Willkommen", hint: "Die Präsentation zum Kursbeginn" },
      intro: { label: "Das Liefernetz", hint: "Die geführte Tour durch einen Liefertag" },
      pathfinding: { label: "Aufgabe: Wegfindung", hint: "Algorithmen beobachten, erklären und einordnen" },
      build: { label: "Bauen: das Projekt", hint: "Der Auftrag, das Startprojekt und Ihre Abgabe" },
    },
  },
  ar: {
    ribbonLabel: "أقسام الدورة",
    title: "The Last Mile",
    subtitle: "داخل شبكة التوصيل في المملكة المتحدة",
    close: "إغلاق",
    statusDone: "مكتمل",
    statusOpen: "متاح",
    statusLocked: "مقفل حتى تصل إليه",
    expandTemplate: "إظهار أقسام {label}",
    collapseTemplate: "إخفاء أقسام {label}",
    portalLink: "العودة إلى بوابتك",
    stages: {
      overview: { label: "نظرة عامة على الدورة", hint: "عن الـ OMOship وأين تسجّل" },
      welcome: { label: "مرحبًا", hint: "العرض التقديمي الذي يفتتح الدورة" },
      intro: { label: "شبكة التوصيل", hint: "جولة إرشادية في يوم توصيل" },
      pathfinding: { label: "مهمة: إيجاد المسار", hint: "شاهد الخوارزميات واشرحها وصنّفها" },
      build: { label: "البناء: المشروع", hint: "المهمة والمشروع الأولي وتسليمك" },
    },
  },
  "zh-Hans": {
    ribbonLabel: "课程章节",
    title: "The Last Mile",
    subtitle: "走进英国配送网络",
    close: "关闭",
    statusDone: "已完成",
    statusOpen: "可进入",
    statusLocked: "到达此处后解锁",
    expandTemplate: "展开 {label} 的小节",
    collapseTemplate: "收起 {label} 的小节",
    portalLink: "返回你的门户",
    stages: {
      overview: { label: "课程概览", hint: "了解这个 OMOship，并在此报名" },
      welcome: { label: "欢迎", hint: "课程开篇的幻灯片" },
      intro: { label: "配送网络", hint: "配送一日的导览" },
      pathfinding: { label: "任务：寻路", hint: "观看、讲解并归类各种算法" },
      build: { label: "构建：项目", hint: "任务说明、起步项目和你的提交" },
    },
  },
};

export const navStages: ReadonlyArray<NavStage> = [
  { id: "overview", path: "/portal/omoships/{slug}" },
  { id: "welcome", path: "/portal/omoships/{slug}/welcome" },
  { id: "intro", path: "/portal/omoships/{slug}/intro" },
  { id: "pathfinding", path: "/portal/omoships/{slug}/week-1/pathfinding" },
  { id: "build", path: "/portal/omoships/{slug}/week-1/build" },
];
