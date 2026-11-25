import { useLang, type Lang } from "../../../a11y/i18n";
import {
  slides,
  taskCopy,
  transitionCopy,
  type AlgorithmSlide,
  type PathfindingText,
  type SlideId,
  type TaskCopy,
  type TransitionCopy,
} from "./data";
import { fr } from "./data.fr";
import { de } from "./data.de";
import { ar } from "./data.ar";
import { zh } from "./data.zh";

/* The pathfinding copy in the reader's language. Translations carry only
   the text; ids, line ranges, answers and the pseudocode come from the
   English slides, so progress and scoring never depend on the language. */

export interface PathfindingCopy {
  transition: TransitionCopy;
  task: TaskCopy;
  slides: ReadonlyArray<AlgorithmSlide>;
  /* Numbers in the reader's locale (Western digits throughout, to match
     the line numbers in the pseudocode) */
  fmt: (n: number) => string;
}

const TEXT: Record<Exclude<Lang, "en">, PathfindingText> = { fr, de, ar, "zh-Hans": zh };

const NUMBER_LOCALE: Record<Lang, string> = {
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
  ar: "ar-u-nu-latn",
  "zh-Hans": "zh-Hans-CN",
};

function translateSlide(slide: AlgorithmSlide, text: PathfindingText): AlgorithmSlide {
  const t = text.slides[slide.id as SlideId];
  return {
    ...slide,
    name: t.name,
    description: t.description,
    walkthrough: slide.walkthrough.map((entry, i) => ({
      ...entry,
      explain: t.walkthrough[i].explain,
      onMap: entry.onMap ? t.walkthrough[i].onMap : undefined,
    })),
    statements: slide.statements.map((statement) => ({
      ...statement,
      text: t.statements[statement.id].text,
      explanation: statement.explanation ? t.statements[statement.id].explanation : undefined,
    })),
  };
}

const cache = new Map<Lang, PathfindingCopy>();

export function pathfindingCopyFor(lang: Lang): PathfindingCopy {
  let copy = cache.get(lang);
  if (copy) return copy;
  const format = new Intl.NumberFormat(NUMBER_LOCALE[lang]);
  const fmt = (n: number) => format.format(n);
  if (lang === "en") {
    copy = { transition: transitionCopy, task: taskCopy, slides, fmt };
  } else {
    const text = TEXT[lang];
    copy = { transition: text.transition, task: text.task, slides: slides.map((s) => translateSlide(s, text)), fmt };
  }
  cache.set(lang, copy);
  return copy;
}

export const usePathfindingCopy = (): PathfindingCopy => pathfindingCopyFor(useLang());
