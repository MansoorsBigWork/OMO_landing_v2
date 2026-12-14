import { createContext, useContext, type ReactNode } from "react";
import type { CourseProgress } from "./CourseProgress";
import type { Omoship } from "./Omoship";
import type { Stage } from "./Stage";

/* What every course page can ask for: the OMOship it belongs to, the student's progress
   in it, and the stage the page is showing. The course shell provides the first two once
   progress has loaded; the route tree provides the stage. */

interface Course {
  omoship: Omoship;
  progress: CourseProgress;
}

const CourseContext = createContext<Course | null>(null);
const StageContext = createContext<Stage | null>(null);

export function CourseProvider({ omoship, progress, children }: Course & { children: ReactNode }) {
  return <CourseContext.Provider value={{ omoship, progress }}>{children}</CourseContext.Provider>;
}

export function StageProvider({ stage, children }: { stage: Stage; children: ReactNode }) {
  return <StageContext.Provider value={stage}>{children}</StageContext.Provider>;
}

export function useCourse(): Course {
  const course = useContext(CourseContext);
  if (!course) throw new Error("useCourse is only available inside a course.");
  return course;
}

/* The stage the current page shows. Pass the stage type the page is written for to get
   that type's own methods: useStage(TaskStage). */
export function useStage(): Stage;
export function useStage<T extends Stage>(type: abstract new (...args: never[]) => T): T;
export function useStage(type?: abstract new (...args: never[]) => Stage): Stage {
  const stage: Stage | null = useContext(StageContext);
  if (!stage) throw new Error("useStage is only available on a course page.");
  const id = stage.id;
  if (type && !(stage instanceof type)) throw new Error(`The "${id}" stage is not a ${type.name}.`);
  return stage;
}
