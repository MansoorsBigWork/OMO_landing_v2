import type { ComponentType } from "react";
import { copyFor, type Lang, type Translations } from "../../a11y/i18n";
import type { AnswerRecord, BuildPageState, CourseProgress, SlideTaskState } from "./CourseProgress";
import type { Omoship } from "./Omoship";

/* One step of an OMOship. A stage knows its own address, how the course
   sections sidebar names it, whether the student has finished it, and which
   page shows it. An Omoship is an ordered list of these (core/Omoship.ts),
   and everything that used to repeat the order (routes, the sidebar,
   locking, Continue, the link to the next page) is worked out from that list.

   The stage types below cover what a course is made of. Overview, welcome and
   the AI interlude are the same in every OMOship; the intro, tasks and build
   take each course's own content. A new kind of stage is a new subclass. */

/* How the sidebar names a stage */
export interface StageCopy {
  label: string;
  hint: string;
}

/* A part of a stage the sidebar can link straight to: a slide of a task, a section of
   the build page. `size` is how many things there are to finish in it. */
export interface StagePart {
  id: string;
  label: string;
  size?: number;
}

/* What a course's lazily loaded pages module supplies for a stage: the page, and the
   stage's parts in the reader's language when it has any. */
export interface StageContent {
  Page: ComponentType;
  parts?: () => ReadonlyArray<StagePart>;
}

/* A part as the sidebar lists it for one student */
export interface StageSection {
  id: string;
  label: string;
  to: string;
  done: boolean;
  unlocked: boolean;
}

export interface StageOptions {
  /* Names the stage in routes, analytics and, for some types, the stored progress keys */
  id: string;
  /* Its address under the course, e.g. "week-1/build"; "" is the course's own address */
  segment: string;
  copy?: Translations<StageCopy>;
}

const NO_COPY: StageCopy = { label: "", hint: "" };

export abstract class Stage {
  readonly id: string;
  readonly segment: string;
  /* Stages that are a moment in the flow, not a section, leave the sidebar */
  readonly listedInSidebar: boolean = true;
  private readonly copy: Translations<StageCopy> | null;
  private content: StageContent | null = null;

  constructor({ id, segment, copy }: StageOptions) {
    this.id = id;
    this.segment = segment;
    this.copy = copy ?? null;
  }

  /* Whether this student has finished the stage. The next stage unlocks when this is true. */
  abstract isComplete(progress: CourseProgress): boolean;

  /* The label and hint, in the reader's language unless one is given */
  text(lang?: Lang): StageCopy {
    return this.copy ? copyFor(this.copy, lang) : NO_COPY;
  }

  path(omoship: Omoship): string {
    return omoship.path(this.segment);
  }

  /* Where Continue lands when this is the furthest stage reached */
  resumePath(omoship: Omoship, _progress: CourseProgress): string {
    return this.path(omoship);
  }

  /* The stage's own sections for the sidebar; most stages have none */
  sections(_omoship: Omoship, _progress: CourseProgress, _unlocked: boolean): StageSection[] {
    return [];
  }

  /* Called once the course's pages have loaded (Omoship.loadPages) */
  attach(content: StageContent): void {
    this.content = content;
  }

  /* The page that shows this stage. Only available once the course's pages have loaded. */
  get Page(): ComponentType {
    if (!this.content) throw new Error(`The pages for the "${this.id}" stage have not loaded.`);
    return this.content.Page;
  }

  protected parts(): ReadonlyArray<StagePart> {
    return this.content?.parts?.() ?? [];
  }
}

/* ---------- Stages every OMOship shares ---------- */

const OVERVIEW_COPY: Translations<StageCopy> = {
  en: { label: "Course overview", hint: "About the OMOship, and where you enrol" },
  fr: { label: "Présentation du cours", hint: "À propos de l’OMOship, et où vous inscrire" },
  de: { label: "Kursüberblick", hint: "Über das OMOship und wo Sie sich anmelden" },
  ar: { label: "نظرة عامة على الدورة", hint: "عن الـ OMOship وأين تسجّل" },
  "zh-Hans": { label: "课程概览", hint: "了解这个 OMOship，并在此报名" },
};

const WELCOME_COPY: Translations<StageCopy> = {
  en: { label: "Welcome", hint: "The slideshow that opens the course" },
  fr: { label: "Bienvenue", hint: "Le diaporama qui ouvre le cours" },
  de: { label: "Willkommen", hint: "Die Präsentation zum Kursbeginn" },
  ar: { label: "مرحبًا", hint: "العرض التقديمي الذي يفتتح الدورة" },
  "zh-Hans": { label: "欢迎", hint: "课程开篇的幻灯片" },
};

/* The course page, where the student enrols. Finished once they have. */
export class OverviewStage extends Stage {
  constructor(options: Partial<StageOptions> = {}) {
    super({ id: "overview", segment: "", copy: OVERVIEW_COPY, ...options });
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.isEnrolled();
  }
}

/* The slideshow shown after enrolment. Finished once it has been watched or skipped. */
export class WelcomeStage extends Stage {
  constructor(options: Partial<StageOptions> = {}) {
    super({ id: "welcome", segment: "welcome", copy: WELCOME_COPY, ...options });
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.hasSeen(this.id);
  }

  markSeen(progress: CourseProgress): void {
    progress.markSeen(this.id);
  }
}

/* The AI message: a one-off reminder between two stages, not a section, so the sidebar
   does not list it. Finished once it has been watched or skipped. */
export class InterludeStage extends Stage {
  override readonly listedInSidebar = false;

  constructor(options: Partial<StageOptions> & { segment: string }) {
    super({ id: "interlude", ...options });
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.hasSeen(this.id);
  }

  markSeen(progress: CourseProgress): void {
    progress.markSeen(this.id);
  }
}

/* ---------- Stages each OMOship fills with its own content ---------- */

/* A guided tour with a question at each step. Finished once every question is
   answered and the student has reached the end. */
export class IntroStage extends Stage {
  /* How many questions the tour asks; the employer dashboard shows results out of this */
  readonly questionCount: number;

  constructor(options: Partial<StageOptions> & { copy: Translations<StageCopy>; questionCount: number }) {
    super({ id: "intro", segment: "intro", ...options });
    this.questionCount = options.questionCount;
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.hasCompleted(this.id);
  }

  answers(progress: CourseProgress): Record<string, AnswerRecord> {
    return progress.answers(this.id);
  }

  recordAnswer(progress: CourseProgress, questionId: string, answer: AnswerRecord): void {
    progress.recordAnswer(this.id, questionId, answer);
  }

  complete(progress: CourseProgress): void {
    progress.complete(this.id);
  }
}

/* A task worked through slide by slide. Each slide is finished when all of its
   statements are locked in, and a slide opens when the one before it is finished. */
export class TaskStage extends Stage {
  /* Names the task in the stored progress; it must not change once students have started */
  readonly taskId: string;

  constructor(options: StageOptions & { copy: Translations<StageCopy>; taskId: string }) {
    super(options);
    this.taskId = options.taskId;
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.hasCompletedTask(this.taskId);
  }

  complete(progress: CourseProgress): void {
    progress.completeTask(this.taskId);
  }

  /* The saved state of every slide the student has opened, by slide id */
  slideStates(progress: CourseProgress): Record<string, SlideTaskState> {
    return progress.taskState<Record<string, SlideTaskState>>(this.taskId) ?? {};
  }

  saveSlide(progress: CourseProgress, slideId: string, state: SlideTaskState): void {
    progress.saveTaskState(this.taskId, { ...this.slideStates(progress), [slideId]: state });
  }

  /* Continue returns to the slide they were on: the first whose statements are not all locked */
  override resumePath(omoship: Omoship, progress: CourseProgress): string {
    const slides = this.parts();
    const state = this.slideStates(progress);
    const index = slides.findIndex((slide) => (state[slide.id]?.locked?.length ?? 0) < (slide.size ?? 0));
    return index > 0 ? `${this.path(omoship)}?slide=${slides[index].id}` : this.path(omoship);
  }

  override sections(omoship: Omoship, progress: CourseProgress, unlocked: boolean): StageSection[] {
    const slides = this.parts();
    const state = this.slideStates(progress);
    const taskDone = this.isComplete(progress);
    const slideDone = (i: number) => (state[slides[i].id]?.locked?.length ?? 0) >= (slides[i].size ?? 0);
    return slides.map((slide, i) => ({
      id: slide.id,
      label: slide.label,
      to: `${this.path(omoship)}?slide=${slide.id}`,
      done: slideDone(i),
      unlocked: unlocked && (taskDone || i === 0 || slideDone(i - 1) || state[slide.id] !== undefined),
    }));
  }
}

/* The project: the brief the student works from and the form they hand it in on.
   Finished once they have submitted. */
export class BuildStage extends Stage {
  /* Names the build in the stored progress; it must not change once students have started */
  readonly taskId: string;

  constructor(options: Partial<StageOptions> & { segment: string; copy: Translations<StageCopy>; taskId: string }) {
    super({ id: "build", ...options });
    this.taskId = options.taskId;
  }

  isComplete(progress: CourseProgress): boolean {
    return progress.submission() !== null;
  }

  /* Where the student is on the page: ticked prerequisites, sections read, scroll position */
  pageState(progress: CourseProgress): BuildPageState {
    return progress.taskState<BuildPageState>(this.taskId) ?? { prereqs: [], readSections: [], scroll: 0 };
  }

  savePageState(progress: CourseProgress, state: BuildPageState): void {
    progress.saveTaskState(this.taskId, state);
  }

  override sections(omoship: Omoship, progress: CourseProgress, unlocked: boolean): StageSection[] {
    const read = this.pageState(progress).readSections;
    return this.parts().map((section) => ({
      id: section.id,
      label: section.label,
      to: `${this.path(omoship)}#${section.id}`,
      done: read.includes(section.id),
      unlocked,
    }));
  }
}
