import { lazy, type ComponentType, type LazyExoticComponent, type Ref } from "react";
import { copyFor, type Lang, type Translations } from "../../a11y/i18n";
import type { OmoshipCopy, OmoshipDetails, OmoshipStatus, OmoshipTool } from "../types";
import type { CourseProgress } from "./CourseProgress";
import { IntroStage, type Stage, type StageContent, type StageSection } from "./Stage";

/* The template every OMOship is made from. A course is a subclass that
   supplies its details, its copy in every language, its stages in order,
   its tile artwork and where its pages are; this class works out the rest:
   addresses, routes, the sections sidebar, locking, where Continue resumes
   and which page comes next.

   To make a new OMOship, copy uk-delivery-network/omoship.ts as a starting
   point, then add the new class to the registry in courses/index.ts. */

/* Every course mounts under this path; the employer's view of one mounts under the other. */
export const COURSE_BASE = "/portal/omoships";
export const DASHBOARD_BASE = "/portal/dashboard";

/* The artwork on an OMOship's dashboard tile. `ride` is a ref the tile uses to start the
   artwork's hover animation, for artwork that has one. */
export interface TileArtProps {
  ride?: Ref<SVGAnimateMotionElement> | null;
}

/* A course's lazily loaded pages module: what each stage shows, by stage id */
export type CoursePages = Record<string, StageContent>;

/* A stage as the sidebar lists it for one student */
export interface StageState {
  stage: Stage;
  to: string;
  done: boolean;
  /* Open to the student: the first stage, or the one before it is done */
  unlocked: boolean;
  sections: StageSection[];
}

export abstract class Omoship {
  /* Names the course in its address and in the database's omoships table */
  abstract readonly slug: string;
  abstract readonly capacity: number;
  abstract readonly status: OmoshipStatus;
  /* Days until graded work is returned, shown on the build page */
  abstract readonly feedbackDays: number;
  /* Tool tiles for the welcome slideshow and the employer's card */
  abstract readonly tools: ReadonlyArray<OmoshipTool>;
  /* The course from start to finish, in the order a student meets it */
  abstract readonly stages: ReadonlyArray<Stage>;
  /* The artwork on the dashboard tile */
  abstract readonly TileArt: ComponentType<TileArtProps>;
  /* The course's copy in every site language */
  protected abstract readonly translations: Translations<OmoshipCopy>;
  /* The module holding the course's pages, so they load only when the course is opened */
  protected abstract importPages(): Promise<{ default: CoursePages }>;

  private pagesLoading: Promise<void> | null = null;
  private routes: LazyExoticComponent<ComponentType> | null = null;

  /* ---- Copy ---- */

  /* The course's copy, in the reader's language unless one is given */
  copy(lang?: Lang): OmoshipCopy {
    return copyFor(this.translations, lang);
  }

  /* The details and copy together, as the pages read them */
  localized(lang?: Lang): OmoshipDetails {
    return {
      ...this.copy(lang),
      slug: this.slug,
      capacity: this.capacity,
      status: this.status,
      feedbackDays: this.feedbackDays,
      tools: this.tools,
    };
  }

  /* The time commitment for the tile, e.g. "5 to 7 hours". Stats are in the same order in
     every language, so the English label finds it. */
  commitment(lang?: Lang): string | null {
    const index = this.translations.en.stats.findIndex((stat) => stat.label === "Commitment");
    return this.copy(lang).stats[index]?.value ?? null;
  }

  /* ---- Addresses ---- */

  /* The course's own address, or a page under it */
  path(segment = ""): string {
    return segment ? `${COURSE_BASE}/${this.slug}/${segment}` : `${COURSE_BASE}/${this.slug}`;
  }

  /* "Continue" on the dashboard: sent on to where the student left off */
  get continuePath(): string {
    return this.path("continue");
  }

  /* The employer's dashboard for this OMOship, or a page under it */
  dashboardPath(segment = ""): string {
    return segment ? `${DASHBOARD_BASE}/${this.slug}/${segment}` : `${DASHBOARD_BASE}/${this.slug}`;
  }

  /* ---- Stages ---- */

  stage(id: string): Stage {
    const found = this.stages.find((stage) => stage.id === id);
    if (!found) throw new Error(`${this.slug} has no "${id}" stage.`);
    return found;
  }

  /* The page a student moves on to from a stage; the course page after the last one */
  nextPath(stage: Stage): string {
    const next = this.stages[this.stages.indexOf(stage) + 1];
    return next ? next.path(this) : this.path();
  }

  /* Where "Continue" takes a student: the furthest stage they have reached */
  resumePath(progress: CourseProgress): string {
    const reached = this.stages.find((stage) => !stage.isComplete(progress)) ?? this.stages[this.stages.length - 1];
    return reached.resumePath(this, progress);
  }

  /* The sidebar's list for one student. A stage unlocks when the one listed before it is done. */
  stageStates(progress: CourseProgress): StageState[] {
    const listed = this.stages.filter((stage) => stage.listedInSidebar);
    const done = listed.map((stage) => stage.isComplete(progress));
    return listed.map((stage, i) => {
      const unlocked = i === 0 || done[i - 1];
      return {
        stage,
        to: stage.path(this),
        done: done[i],
        unlocked,
        sections: stage.sections(this, progress, unlocked),
      };
    });
  }

  /* How many questions the intro asks, for the employer's quiz column */
  get quizTotal(): number {
    return this.stages.reduce((sum, stage) => sum + (stage instanceof IntroStage ? stage.questionCount : 0), 0);
  }

  /* ---- Pages ---- */

  /* Loads the course's pages and hands each stage its own. Safe to call again. */
  loadPages(): Promise<void> {
    this.pagesLoading ??= this.importPages().then(({ default: pages }) => {
      for (const stage of this.stages) {
        const content = pages[stage.id];
        if (!content) throw new Error(`${this.slug} has no page for its "${stage.id}" stage.`);
        stage.attach(content);
      }
    });
    return this.pagesLoading;
  }

  /* The course's route tree, loaded with its pages the first time it renders */
  get Routes(): LazyExoticComponent<ComponentType> {
    this.routes ??= lazy(async () => {
      const [routes] = await Promise.all([import("./CourseRoutes"), this.loadPages()]);
      return routes;
    });
    return this.routes;
  }
}
