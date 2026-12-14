/* Copy for the course sections sidebar that is the same in every OMOship.
   The sidebar's heading comes from the OMOship's own copy (`sidebar`), and each
   stage names itself (Stage.text). */

import type { Translations } from "../../a11y/i18n";

export interface CourseNavCopy {
  ribbonLabel: string;
  close: string;
  statusDone: string;
  statusOpen: string;
  statusLocked: string;
  expandTemplate: string;
  collapseTemplate: string;
  portalLink: string;
}

export const courseNavCopy: Translations<CourseNavCopy> = {
  en: {
    ribbonLabel: "Course sections",
    close: "Close",
    statusDone: "Completed",
    statusOpen: "Available",
    statusLocked: "Locked until you reach it",
    expandTemplate: "Show the sections of {label}",
    collapseTemplate: "Hide the sections of {label}",
    portalLink: "Back to your portal",
  },
  fr: {
    ribbonLabel: "Sections du cours",
    close: "Fermer",
    statusDone: "Terminé",
    statusOpen: "Disponible",
    statusLocked: "Verrouillé jusqu’à ce que vous y arriviez",
    expandTemplate: "Afficher les sections de {label}",
    collapseTemplate: "Masquer les sections de {label}",
    portalLink: "Retour à votre portail",
  },
  de: {
    ribbonLabel: "Kursabschnitte",
    close: "Schließen",
    statusDone: "Abgeschlossen",
    statusOpen: "Verfügbar",
    statusLocked: "Gesperrt, bis Sie hier ankommen",
    expandTemplate: "Abschnitte von {label} anzeigen",
    collapseTemplate: "Abschnitte von {label} ausblenden",
    portalLink: "Zurück zu Ihrem Portal",
  },
  ar: {
    ribbonLabel: "أقسام الدورة",
    close: "إغلاق",
    statusDone: "مكتمل",
    statusOpen: "متاح",
    statusLocked: "مقفل حتى تصل إليه",
    expandTemplate: "إظهار أقسام {label}",
    collapseTemplate: "إخفاء أقسام {label}",
    portalLink: "العودة إلى بوابتك",
  },
  "zh-Hans": {
    ribbonLabel: "课程章节",
    close: "关闭",
    statusDone: "已完成",
    statusOpen: "可进入",
    statusLocked: "到达此处后解锁",
    expandTemplate: "展开 {label} 的小节",
    collapseTemplate: "收起 {label} 的小节",
    portalLink: "返回你的门户",
  },
};
