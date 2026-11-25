import { useCallback, useState } from "react";
import { useNavigate } from "react-router";
import Button from "../../shared/components/Button";
import CvPreview from "./CvPreview";
import { ukDeliveryNetwork } from "../course";
import { useLocalizedOmoship } from "../../index";
import { isEnrolled, recordEnrolment } from "../../shared/lib/progressStore";
import { resumePath } from "../resume";
import "./overview.css";

/* Course page for The Last Mile OMOship. Five sections: header, stat strip,
   description, timeline, enrol block. All copy comes from the
   course data file. */

type EnrolState = "idle" | "loading" | "error";

const course = ukDeliveryNetwork;

function useEnrolment() {
  const navigate = useNavigate();
  const [enrolled, setEnrolled] = useState(() => isEnrolled(course.slug));
  const [state, setState] = useState<EnrolState>("idle");

  const submit = useCallback(async () => {
    if (enrolled) {
      navigate(resumePath()); // the furthest stage reached
      return;
    }
    setState("loading");
    try {
      /* Waits for the enrolment row: the student must know if it failed */
      await recordEnrolment(course.slug);
      setEnrolled(true);
      navigate(resumePath());
    } catch {
      setState("error");
    }
  }, [enrolled, navigate]);

  return { enrolled, state, submit };
}

function EnrolButton({
  enrolled,
  state,
  onEnrol,
  errorId,
}: {
  enrolled: boolean;
  state: EnrolState;
  onEnrol: () => void;
  errorId: string;
}) {
  const course = useLocalizedOmoship(ukDeliveryNetwork);
  /* A full or closed cohort takes no new enrolments; the waitlist itself
     is not built yet, so the button says so and stays disabled. */
  const open = course.status === "open";
  const label = enrolled
    ? course.enrol.continueLabel
    : open
      ? course.enrol.buttonLabel
      : course.enrol.waitlistLabel;
  const loading = state === "loading";

  return (
    <div className="enrol-action">
      <Button
        onClick={onEnrol}
        disabled={loading || (!enrolled && !open)}
        busy={loading}
        aria-describedby={state === "error" ? errorId : undefined}
      >
        {label}
      </Button>
      {state === "error" && (
        <p className="enrol-error" id={errorId} role="alert">
          {course.enrol.errorMessage}
        </p>
      )}
    </div>
  );
}

export default function UkDeliveryNetwork() {
  const course = useLocalizedOmoship(ukDeliveryNetwork);
  const { enrolled, state, submit } = useEnrolment();

  return (
    <article className="omoship">
      <header className="omoship-header">
        <p className="omoship-eyebrow">
          {course.eyebrow}
          <span aria-hidden="true"> &middot; </span>
          <span className="sector-chip">{course.sector}</span>
        </p>
        <h1>{course.title}</h1>
        <p className="omoship-strapline">{course.strapline}</p>
        <EnrolButton enrolled={enrolled} state={state} onEnrol={submit} errorId="enrol-error-header" />
      </header>

      <dl className="stat-strip">
        {course.stats.map((stat, index) => (
          <div className="stat" key={index}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section className="omoship-description">
        {course.description.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </section>

      <section className="omoship-weeks" aria-labelledby="weeks-heading">
        <h2 id="weeks-heading">{course.weeksHeading}</h2>
        <ol className="timeline">
          {course.weeks.map((week, index) => (
            <li className="timeline-week" key={index}>
              <div className="timeline-rail">
                <span className="timeline-marker" aria-hidden="true">
                  {index + 1}
                </span>
                {index < course.weeks.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-body">
                <h3>
                  <span className="timeline-week-label">{week.label}</span>
                  {week.title}
                </h3>
                <ul className="timeline-tasks">
                  {week.tasks.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="enrol-block" aria-label={course.enrol.buttonLabel}>
        <div className="enrol-row">
          <EnrolButton enrolled={enrolled} state={state} onEnrol={submit} errorId="enrol-error-block" />
          <CvPreview />
        </div>
      </section>
    </article>
  );
}
