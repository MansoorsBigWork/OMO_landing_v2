import { useCallback } from "react";
import { useRouteTransition } from "../shared/components/RouteTransition";
import Slideshow from "./Slideshow";
import { capture } from "../shared/lib/analytics";
import { useCourse, useStage } from "../core/CourseContext";
import { WelcomeStage } from "../core/Stage";
import { useLocalizedOmoship } from "../index";
import "./welcome.css";

/* Shown once after enrolment: what the student will get out of finishing.
   Deep links render normally even when it has been seen before. The page of
   every OMOship's WelcomeStage; it leads on to whichever stage comes next. */

export default function Welcome() {
  const { transitionTo } = useRouteTransition();
  const { omoship, progress } = useCourse();
  const stage = useStage(WelcomeStage);
  const localized = useLocalizedOmoship(omoship);

  const onExit = useCallback(
    (kind: "completed" | "skipped", fromSlide: number) => {
      /* Fire and forget: the write never blocks navigation. */
      stage.markSeen(progress);
      if (kind === "completed") capture("welcome_completed");
      else capture("welcome_skipped", { slide: fromSlide });
      transitionTo(omoship.nextPath(stage));
    },
    [omoship, progress, stage, transitionTo],
  );

  return <Slideshow omoship={localized} onExit={onExit} />;
}
