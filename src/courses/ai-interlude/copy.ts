/* Copy for the AI interlude, shared across all OMOships, in each site
   language. The robot and scene are BoltScene.tsx; timing.json beside it
   is the clock, the same in every language. */

import { useCopy, type Translations } from "../../a11y/i18n";

export interface InterludeLine {
  text: string;
  emphasis?: string;
}

export interface ProjectTransitionCopy {
  headline: string;
  subline: string;
  continueLabel: string;
  announcement: string;
}

export const projectTransitionCopyByLang: Translations<ProjectTransitionCopy> = {
  en: {
    headline: "Time for the Project",
    subline: "But before you start the task, there is a quick message.",
    continueLabel: "Continue",
    announcement: "Time for the project. A quick message before the task.",
  },
  fr: {
    headline: "Place au projet",
    subline: "Mais avant de commencer la tâche, un petit message.",
    continueLabel: "Continuer",
    announcement: "Place au projet. Un petit message avant la tâche.",
  },
  de: {
    headline: "Zeit für das Projekt",
    subline: "Doch bevor Sie mit der Aufgabe beginnen, noch eine kurze Nachricht.",
    continueLabel: "Weiter",
    announcement: "Zeit für das Projekt. Eine kurze Nachricht vor der Aufgabe.",
  },
  ar: {
    headline: "حان وقت المشروع",
    subline: "لكن قبل أن تبدأ المهمة، إليك رسالة قصيرة.",
    continueLabel: "متابعة",
    announcement: "حان وقت المشروع. رسالة قصيرة قبل المهمة.",
  },
  "zh-Hans": {
    headline: "项目时间到了",
    subline: "不过在开始任务之前，先看一条简短的提示。",
    continueLabel: "继续",
    announcement: "项目时间到了。开始任务前有一条简短的提示。",
  },
};

/* The English copy, kept for callers that don't read a language yet;
   pages should use useProjectTransitionCopy(). */
export const projectTransitionCopy = projectTransitionCopyByLang.en;

export const useProjectTransitionCopy = (): ProjectTransitionCopy => useCopy(projectTransitionCopyByLang);

export interface InterludeCopy {
  message1: ReadonlyArray<InterludeLine>;
  message2: ReadonlyArray<InterludeLine>;
  continueLabel: string;
  skipLabel: string;
  hiddenDescription: string;
  announce1: string;
  announce2: string;
  briefPlaceholder: string;
}

export const interludeCopyByLang: Translations<InterludeCopy> = {
  en: {
    message1: [{ text: "AI is ok to use." }, { text: "But don’t let it {em} for you.", emphasis: "think" }],
    message2: [{ text: "If there is anything the world needs right now," }, { text: "it’s {em}.", emphasis: "creativity" }],
    continueLabel: "Continue",
    skipLabel: "Skip",
    hiddenDescription:
      "A small robot walks on, tries to think too hard, and comes apart into gears and springs.",
    announce1: "AI is ok to use. But don’t let it think for you.",
    announce2: "If there is anything the world needs right now, it’s creativity.",
    briefPlaceholder: "Project brief opens next",
  },
  fr: {
    message1: [{ text: "Vous pouvez utiliser l’IA." }, { text: "Mais ne la laissez pas {em} à votre place.", emphasis: "réfléchir" }],
    message2: [
      { text: "S’il y a une chose dont le monde a besoin aujourd’hui," },
      { text: "c’est de {em}.", emphasis: "créativité" },
    ],
    continueLabel: "Continuer",
    skipLabel: "Passer",
    hiddenDescription:
      "Un petit robot entre en scène, essaie de trop réfléchir et se défait en engrenages et en ressorts.",
    announce1: "Vous pouvez utiliser l’IA. Mais ne la laissez pas réfléchir à votre place.",
    announce2: "S’il y a une chose dont le monde a besoin aujourd’hui, c’est de créativité.",
    briefPlaceholder: "Le cahier des charges du projet s’ouvre ensuite",
  },
  de: {
    message1: [{ text: "KI dürfen Sie nutzen." }, { text: "Aber lassen Sie sie nicht für Sie {em}.", emphasis: "denken" }],
    message2: [{ text: "Wenn die Welt gerade etwas braucht," }, { text: "dann ist es {em}.", emphasis: "Kreativität" }],
    continueLabel: "Weiter",
    skipLabel: "Überspringen",
    hiddenDescription:
      "Ein kleiner Roboter kommt herein, versucht zu angestrengt nachzudenken und zerfällt in Zahnräder und Federn.",
    announce1: "KI dürfen Sie nutzen. Aber lassen Sie sie nicht für Sie denken.",
    announce2: "Wenn die Welt gerade etwas braucht, dann ist es Kreativität.",
    briefPlaceholder: "Als Nächstes öffnet sich der Projektauftrag",
  },
  ar: {
    message1: [{ text: "لا بأس باستخدام الذكاء الاصطناعي." }, { text: "لكن لا تدعه {em} نيابةً عنك.", emphasis: "يفكّر" }],
    message2: [{ text: "إن كان هناك شيء يحتاجه العالم الآن،" }, { text: "فهو {em}.", emphasis: "الإبداع" }],
    continueLabel: "متابعة",
    skipLabel: "تخطي",
    hiddenDescription: "روبوت صغير يدخل المشهد، ويحاول التفكير بجهد زائد، ثم يتفكك إلى تروس ونوابض.",
    announce1: "لا بأس باستخدام الذكاء الاصطناعي. لكن لا تدعه يفكّر نيابةً عنك.",
    announce2: "إن كان هناك شيء يحتاجه العالم الآن، فهو الإبداع.",
    briefPlaceholder: "تُفتح مهمة المشروع بعد ذلك",
  },
  "zh-Hans": {
    message1: [{ text: "可以使用 AI。" }, { text: "但别让它替你{em}。", emphasis: "思考" }],
    message2: [{ text: "如果说当今世界最需要什么，" }, { text: "那就是{em}。", emphasis: "创造力" }],
    continueLabel: "继续",
    skipLabel: "跳过",
    hiddenDescription: "一个小机器人走上舞台，想得太用力，结果散成了齿轮和弹簧。",
    announce1: "可以使用 AI。但别让它替你思考。",
    announce2: "如果说当今世界最需要什么，那就是创造力。",
    briefPlaceholder: "接下来打开项目任务说明",
  },
};

export const useInterludeCopy = (): InterludeCopy => useCopy(interludeCopyByLang);
