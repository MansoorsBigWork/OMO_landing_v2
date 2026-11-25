import { useCallback, useMemo, useState } from "react";
import { starter, useBuildText, type FormError } from "./data";
import { fill, useLang } from "../../../a11y/i18n";
import { ukDeliveryNetwork as course } from "../course";
import { capture } from "../../shared/lib/analytics";
import { courseDeadline, enrolledAt, readSubmission, recordSubmission, type Submission } from "../../shared/lib/progressStore";

/* The two-link submission (Build Brief B, Part 7.3). Client-side
   validation, then a reachability check on the repository through the
   GitHub API (which allows browser calls), then the row is written to
   omoship_submissions and the form waits for it. One submission per
   student; resubmitting before the deadline replaces it and keeps the
   first timestamp. Once OMO has graded it, the links are final. */

const REPO_RE = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)\/?$/;
/* The platform accepts Google Drive links only (the database enforces the same) */
const VIDEO_RE = /^https:\/\/drive\.google\.com\//;
const DEADLINE_DAYS = 14;

/* "Deadline: " with the language's colon (French spaces it, Chinese uses a full-width one) */
const punctColon = (lang: string) => (lang === "fr" ? "{label} : " : lang === "zh-Hans" ? "{label}：" : "{label}: ");

/* The OMOship's fixed deadline when it has one, otherwise 14 days from enrolment */
export function useDeadline(): { deadline: Date; closed: boolean; hoursLeft: number } {
  return useMemo(() => {
    const fixed = courseDeadline(course.slug);
    const start = enrolledAt(course.slug) ?? Date.now();
    const deadline = new Date(fixed ?? start + DEADLINE_DAYS * 24 * 3600 * 1000);
    const msLeft = deadline.getTime() - Date.now();
    return { deadline, closed: msLeft <= 0, hoursLeft: Math.floor(msLeft / 3600000) };
  }, []);
}

export default function SubmissionForm({ onSubmitted }: { onSubmitted: (s: Submission) => void }) {
  const { submission } = useBuildText();
  const lang = useLang();
  const locale = lang === "en" ? "en-GB" : lang;
  const [repoUrl, setRepoUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [ownWork, setOwnWork] = useState(false);
  /* Error keys, not messages, so a shown error follows a language change */
  const [errors, setErrors] = useState<Partial<Record<"repo" | "video" | "ownWork" | "form", FormError>>>({});
  const [checking, setChecking] = useState(false);
  const [done, setDone] = useState<Submission | null>(() => readSubmission(course.slug));
  const { deadline, closed, hoursLeft } = useDeadline();

  const deadlineText = deadline.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

  const submit = useCallback(async () => {
    const next: Partial<Record<"repo" | "video" | "ownWork", FormError>> = {};
    const repoMatch = repoUrl.trim().match(REPO_RE);
    if (!repoMatch) next.repo = "repoPattern";
    else if (repoUrl.trim().replace(/\/$/, "").toLowerCase() === starter.repoUrl.toLowerCase())
      next.repo = "repoIsStarter";
    if (!VIDEO_RE.test(videoUrl.trim())) next.video = "videoPattern";
    if (!ownWork) next.ownWork = "ownWork";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      capture("build_submission_attempted", { errors: Object.keys(next) });
      return;
    }
    setErrors({});
    setChecking(true);
    try {
      let reachable = true;
      try {
        const res = await fetch(`https://api.github.com/repos/${repoMatch![1]}/${repoMatch![2]}`);
        reachable = res.ok;
      } catch {
        /* Offline or rate limited: let it through rather than block the student. */
      }
      if (!reachable) {
        setErrors({ repo: "repoUnreachable" });
        capture("build_submission_attempted", { errors: ["repoUnreachable"] });
        return;
      }
      let row: Submission;
      try {
        row = await recordSubmission(course.slug, repoUrl.trim(), videoUrl.trim());
      } catch {
        setErrors({ form: "saveFailed" });
        capture("build_submission_attempted", { errors: ["saveFailed"] });
        return;
      }
      capture("build_submitted");
      setDone(row);
      onSubmitted(row);
    } finally {
      setChecking(false);
    }
  }, [repoUrl, videoUrl, ownWork, onSubmitted]);

  if (done) {
    return (
      <div className="bp-form bp-form-done" role="status">
        <h4>{submission.form.successTitle}</h4>
        <p className="bp-done-links">
          <a href={done.repoUrl}>{done.repoUrl}</a>
          <br />
          <a href={done.videoUrl}>{done.videoUrl}</a>
        </p>
        <p className="bp-muted">
          {new Date(done.submittedAt).toLocaleString(locale, { dateStyle: "long", timeStyle: "short" })}
        </p>
        {done.status === "released" ? (
          <div className="bp-feedback">
            <h4>{submission.form.feedbackTitle}</h4>
            {done.score !== null && <p>{fill(submission.form.scoreTemplate, { score: done.score.toLocaleString(locale) })}</p>}
            {done.feedback && <p>{done.feedback}</p>}
          </div>
        ) : (
          <p>{fill(submission.form.successBody, { n: course.feedbackDays.toLocaleString(locale) })}</p>
        )}
        {!closed && done.status === "submitted" && (
          <button type="button" className="bp-link" onClick={() => setDone(null)}>
            {submission.form.resubmitNote}
          </button>
        )}
      </div>
    );
  }

  if (closed) {
    return (
      <div className="bp-form" role="status">
        <p>{fill(submission.form.closedTemplate, { date: deadlineText })}</p>
      </div>
    );
  }

  return (
    <form
      className="bp-form"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      noValidate
    >
      <p className="bp-form-deadline">
        {fill(punctColon(lang), { label: submission.form.deadlinePrefix })}
        {deadlineText}
        {hoursLeft < 72 && (
          <strong> · {fill(submission.form.countdownTemplate, { hours: Math.max(hoursLeft, 0).toLocaleString(locale) })}</strong>
        )}
      </p>
      <div className="bp-field">
        <label htmlFor="bp-repo">{submission.form.repoLabel}</label>
        <input
          id="bp-repo"
          name="repository"
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder={submission.form.repoPlaceholder}
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          aria-invalid={errors.repo ? true : undefined}
          aria-describedby={errors.repo ? "bp-repo-error" : undefined}
        />
        {errors.repo && (
          <p className="bp-error" id="bp-repo-error">
            {submission.form.errors[errors.repo]}
          </p>
        )}
      </div>
      <div className="bp-field">
        <label htmlFor="bp-video">{submission.form.videoLabel}</label>
        <input
          id="bp-video"
          name="video"
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder={submission.form.videoPlaceholder}
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          aria-invalid={errors.video ? true : undefined}
          aria-describedby={errors.video ? "bp-video-error" : undefined}
        />
        {errors.video && (
          <p className="bp-error" id="bp-video-error">
            {submission.form.errors[errors.video]}
          </p>
        )}
      </div>
      <div className="bp-field">
        <label className="bp-ownwork">
          <input type="checkbox" checked={ownWork} onChange={(e) => setOwnWork(e.target.checked)} />
          <span>{submission.form.ownWork}</span>
        </label>
        {errors.ownWork && <p className="bp-error">{submission.form.errors[errors.ownWork]}</p>}
      </div>
      {errors.form && (
        <p className="bp-error" role="alert">
          {submission.form.errors[errors.form]}
        </p>
      )}
      <button type="submit" className="bp-btn-primary" disabled={checking}>
        {submission.form.submit}
      </button>
    </form>
  );
}
