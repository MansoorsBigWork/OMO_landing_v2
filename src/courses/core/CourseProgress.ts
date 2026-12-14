import { supabase } from "../../lib/supabase.js";
import { copyFor, fill, type Translations } from "../../a11y/i18n";
import { Submission, type SubmissionStatus } from "./Submission";
import type { Omoship } from "./Omoship";

/* The class's own error messages, which the course pages show. Errors from
   Supabase itself pass through as they come. */
const ERRORS: Translations<{ notSetUp: string; missingCourse: string; notLoaded: string }> = {
  en: {
    notSetUp: "Sign-in is not set up, so course progress cannot be saved.",
    missingCourse: "This OMOship ({slug}) is not set up in the database yet.",
    notLoaded: "Course progress has not loaded.",
  },
  fr: {
    notSetUp: "La connexion n’est pas configurée, la progression du cours ne peut donc pas être enregistrée.",
    missingCourse: "Cet OMOship ({slug}) n’est pas encore configuré dans la base de données.",
    notLoaded: "La progression du cours n’a pas été chargée.",
  },
  de: {
    notSetUp: "Die Anmeldung ist nicht eingerichtet, daher kann der Kursfortschritt nicht gespeichert werden.",
    missingCourse: "Dieses OMOship ({slug}) ist noch nicht in der Datenbank eingerichtet.",
    notLoaded: "Der Kursfortschritt wurde nicht geladen.",
  },
  ar: {
    notSetUp: "لم يتم إعداد تسجيل الدخول، لذا لا يمكن حفظ تقدّمك في الدورة.",
    missingCourse: "لم يتم إعداد هذا الـ OMOship ({slug}) في قاعدة البيانات بعد.",
    notLoaded: "لم يتم تحميل تقدّمك في الدورة.",
  },
  "zh-Hans": {
    notSetUp: "登录尚未配置，因此无法保存课程进度。",
    missingCourse: "此 OMOship（{slug}）尚未在数据库中配置。",
    notLoaded: "课程进度尚未加载。",
  },
};

/* One student's progress in one OMOship, backed by the tables from
   supabase/migrations/003_omoships.sql:

     omoships             one row per course; the slug matches the Omoship's
     enrolments           one row per student per course
     omoship_progress     key/value rows: welcome seen, intro answers, task state
     submissions          one row per student per course; links only from the browser
     submission_results   scores and feedback, visible once OMO releases them

   The course shell calls CourseProgress.load() once before any course page
   renders, so every read below is synchronous against an in-memory copy.
   Writes update that copy at once and are sent to Supabase afterwards;
   writes to the same key are queued so they land in order. Enrolment and
   submission are the two writes a page waits on, because the student
   must know if they failed.

   The keys are part of what is stored for every student already on a
   course, so they must not change: "<stage>_seen_at", "<stage>/answers",
   "<stage>/completed_at", "tasks/<task>/state", "tasks/<task>/completed_at". */

export interface AnswerRecord {
  chosen: string;
  correct: boolean;
  answeredAt: number;
}

export interface SlideTaskState {
  walkthroughDone: boolean;
  /* Decision per statement id, in the order they were made. */
  decisions: Record<string, "strength" | "weakness" | "na">;
  decidedOrder: string[];
  checksUsed: number;
  firstCheckScore: number | null;
  revealed: boolean;
  locked: string[];
}

export interface BuildPageState {
  prereqs: string[];
  readSections: string[];
  scroll: number;
}

/* What the dashboard shows per course before the student opens it. */
export interface CourseSummary {
  enrolledAt: number | null;
  submission: { status: SubmissionStatus; submittedAt: number } | null;
}

interface SubmissionRow {
  repo_url: string | null;
  video_url: string;
  status: SubmissionStatus;
  submitted_at: string;
  updated_at: string;
}

interface ResultRow {
  total_score: number | null;
  project_feedback: string | null;
  video_feedback: string | null;
}

/* What a CourseProgress starts from: the course's row and the student's own rows */
interface ProgressRows {
  omoshipId: string;
  deadline: number | null;
  enrolledAt: number | null;
  values: Record<string, unknown>;
  submission: Submission | null;
}

const SUBMISSION_COLUMNS = "repo_url, video_url, status, submitted_at, updated_at";
const RESULT_COLUMNS = "total_score, project_feedback, video_feedback";

function client() {
  if (!supabase) throw new Error(copyFor(ERRORS).notSetUp);
  return supabase;
}

function toSubmission(row: SubmissionRow, result: ResultRow | null): Submission {
  return new Submission({
    repoUrl: row.repo_url ?? "",
    videoUrl: row.video_url,
    submittedAt: Date.parse(row.updated_at),
    firstSubmittedAt: Date.parse(row.submitted_at),
    status: row.status,
    total: result?.total_score ?? null,
    projectFeedback: result?.project_feedback ?? null,
    videoFeedback: result?.video_feedback ?? null,
  });
}

/* Writes to one key wait for the previous write to that key, so a burst
   of saves (the build page's scroll position, a run of sort decisions)
   reaches the table in order. Failures are logged and never block the
   page: the in-memory copy is already updated. */
const queues = new Map<string, Promise<void>>();

function enqueue(key: string, job: () => Promise<void>): Promise<void> {
  const next = (queues.get(key) ?? Promise.resolve()).then(job).catch((error: Error) => {
    console.warn("[progress] could not save", key, error.message);
  });
  queues.set(key, next);
  return next;
}

export class CourseProgress {
  readonly omoship: Omoship;
  /* The signed-in student's id; also seeds per-student option orders */
  readonly userId: string;
  protected readonly omoshipId: string;
  private readonly fixedDeadline: number | null;
  private enrolled: number | null;
  private readonly values: Record<string, unknown>;
  private current: Submission | null;

  protected constructor(omoship: Omoship, userId: string, rows: ProgressRows) {
    this.omoship = omoship;
    this.userId = userId;
    this.omoshipId = rows.omoshipId;
    this.fixedDeadline = rows.deadline;
    this.enrolled = rows.enrolledAt;
    this.values = rows.values;
    this.current = rows.submission;
  }

  /* Loads the signed-in student's rows for one course. */
  static async load(userId: string, omoship: Omoship): Promise<CourseProgress> {
    const db = client();
    const slug = omoship.slug;
    const course = await db.from("omoships").select("id, deadline").eq("slug", slug).maybeSingle();
    if (course.error) throw new Error(course.error.message);
    if (!course.data) throw new Error(fill(copyFor(ERRORS).missingCourse, { slug }));
    const omoshipId: string = course.data.id;

    const [enrolment, progress, submission, result] = await Promise.all([
      db.from("enrolments").select("enrolled_at").eq("omoship_id", omoshipId).eq("student_id", userId).maybeSingle(),
      db.from("omoship_progress").select("key, value").eq("omoship_id", omoshipId).eq("student_id", userId),
      db.from("submissions").select(SUBMISSION_COLUMNS).eq("omoship_id", omoshipId).eq("student_id", userId).maybeSingle(),
      db.from("submission_results").select(RESULT_COLUMNS).eq("omoship_id", omoshipId).eq("student_id", userId).maybeSingle(),
    ]);
    const failed = enrolment.error ?? progress.error ?? submission.error ?? result.error;
    if (failed) throw new Error(failed.message);

    return new CourseProgress(omoship, userId, {
      omoshipId,
      deadline: course.data.deadline ? Date.parse(course.data.deadline) : null,
      enrolledAt: enrolment.data ? Date.parse(enrolment.data.enrolled_at) : null,
      values: Object.fromEntries((progress.data ?? []).map((row) => [row.key, row.value])),
      submission: submission.data ? toSubmission(submission.data as SubmissionRow, result.data as ResultRow | null) : null,
    });
  }

  /* Enrolment and submission status for every course, by slug, for the dashboard tiles. */
  static async summaries(userId: string): Promise<Record<string, CourseSummary>> {
    const db = client();
    const [enrolments, submissions] = await Promise.all([
      db.from("enrolments").select("enrolled_at, omoships!inner(slug)").eq("student_id", userId),
      db.from("submissions").select("status, updated_at, omoships!inner(slug)").eq("student_id", userId),
    ]);
    const failed = enrolments.error ?? submissions.error;
    if (failed) throw new Error(failed.message);

    /* PostgREST returns the embedded parent as an object for a many-to-one join */
    const slugOf = (row: { omoships: unknown }) => (row.omoships as { slug: string }).slug;

    const summaries: Record<string, CourseSummary> = {};
    for (const row of enrolments.data ?? []) {
      summaries[slugOf(row)] = { enrolledAt: Date.parse(row.enrolled_at), submission: null };
    }
    for (const row of submissions.data ?? []) {
      const slug = slugOf(row);
      const summary = summaries[slug] ?? { enrolledAt: null, submission: null };
      summary.submission = { status: row.status as SubmissionStatus, submittedAt: Date.parse(row.updated_at) };
      summaries[slug] = summary;
    }
    return summaries;
  }

  /* A preview keeps everything in memory (PreviewProgress) */
  get isPreview(): boolean {
    return false;
  }

  /* ---- The in-memory copy ---- */

  private read<T>(key: string): T | null {
    const value = this.values[key];
    return value === undefined || value === null ? null : (value as T);
  }

  private write(key: string, value: unknown): void {
    this.values[key] = value;
    this.save(key, value);
  }

  /* Sends one key to the table, after any earlier write to the same key. Fire and forget. */
  protected save(key: string, value: unknown): void {
    const { userId, omoshipId } = this;
    void enqueue(`${this.omoship.slug}/${key}`, async () => {
      const { error } = await client()
        .from("omoship_progress")
        .upsert({ omoship_id: omoshipId, student_id: userId, key, value }, { onConflict: "omoship_id,student_id,key" });
      if (error) throw new Error(error.message);
    });
  }

  /* ---- Enrolment ---- */

  isEnrolled(): boolean {
    return this.enrolled != null;
  }

  enrolledAt(): number | null {
    return this.enrolled;
  }

  /* The course's fixed deadline, or null when it is counted from enrolment */
  deadline(): number | null {
    return this.fixedDeadline;
  }

  /* Waited on: the overview page shows an error if the row is not saved. */
  async enrol(): Promise<void> {
    if (this.enrolled != null) return;
    this.enrolled = await this.saveEnrolment();
  }

  protected async saveEnrolment(): Promise<number> {
    const { data, error } = await client()
      .from("enrolments")
      .insert({ omoship_id: this.omoshipId, student_id: this.userId })
      .select("enrolled_at")
      .single();
    if (error) throw new Error(error.message);
    return Date.parse(data.enrolled_at);
  }

  /* ---- Stages that are simply seen (welcome, interlude) ---- */

  hasSeen(stageId: string): boolean {
    return this.read<number>(`${stageId}_seen_at`) !== null;
  }

  /* Fire and forget: navigation never waits on this write. */
  markSeen(stageId: string): void {
    this.write(`${stageId}_seen_at`, Date.now());
  }

  /* ---- Stages with questions (the intro) ---- */

  answers(stageId: string): Record<string, AnswerRecord> {
    return this.read<Record<string, AnswerRecord>>(`${stageId}/answers`) ?? {};
  }

  recordAnswer(stageId: string, questionId: string, answer: AnswerRecord): void {
    this.write(`${stageId}/answers`, { ...this.answers(stageId), [questionId]: answer });
  }

  hasCompleted(stageId: string): boolean {
    return this.read<number>(`${stageId}/completed_at`) !== null;
  }

  /* Kept as first recorded: finishing again does not move the date */
  complete(stageId: string): void {
    if (!this.hasCompleted(stageId)) this.write(`${stageId}/completed_at`, Date.now());
  }

  /* ---- Tasks ---- */

  taskState<T>(taskId: string): T | null {
    return this.read<T>(`tasks/${taskId}/state`);
  }

  saveTaskState(taskId: string, state: unknown): void {
    this.write(`tasks/${taskId}/state`, state);
  }

  hasCompletedTask(taskId: string): boolean {
    return this.read<number>(`tasks/${taskId}/completed_at`) !== null;
  }

  completeTask(taskId: string): void {
    this.write(`tasks/${taskId}/completed_at`, Date.now());
  }

  /* ---- Submission ---- */

  submission(): Submission | null {
    return this.current;
  }

  /* Waited on: the form shows an error if the row is not saved. One row per
     student per course; a resubmission replaces the links and keeps
     submitted_at. Scores, feedback and status are only ever set by OMO, and
     the database refuses a student's change to them or to a marked row. */
  async submit(repoUrl: string, videoUrl: string): Promise<Submission> {
    this.current = await this.saveSubmission(repoUrl, videoUrl, this.current);
    return this.current;
  }

  protected async saveSubmission(repoUrl: string, videoUrl: string, previous: Submission | null): Promise<Submission> {
    const db = client();
    const { data, error } = previous
      ? await db
          .from("submissions")
          .update({ repo_url: repoUrl, video_url: videoUrl })
          .eq("omoship_id", this.omoshipId)
          .eq("student_id", this.userId)
          .select(SUBMISSION_COLUMNS)
          .single()
      : await db
          .from("submissions")
          .insert({ omoship_id: this.omoshipId, student_id: this.userId, repo_url: repoUrl, video_url: videoUrl })
          .select(SUBMISSION_COLUMNS)
          .single();
    if (error) throw new Error(error.message);
    return toSubmission(data as SubmissionRow, null);
  }
}

/* A course opened by someone who isn't a student, such as an employer previewing their
   OMOship. Everything works as for a student, but answers, enrolment and submission stay in
   this tab and are gone when they leave: nothing touches the database. */
export class PreviewProgress extends CourseProgress {
  constructor(omoship: Omoship, userId: string) {
    super(omoship, userId, { omoshipId: "", deadline: null, enrolledAt: null, values: {}, submission: null });
  }

  override get isPreview(): boolean {
    return true;
  }

  protected override save(): void {}

  protected override async saveEnrolment(): Promise<number> {
    return Date.now();
  }

  protected override async saveSubmission(repoUrl: string, videoUrl: string, previous: Submission | null): Promise<Submission> {
    const now = Date.now();
    return new Submission({
      repoUrl,
      videoUrl,
      submittedAt: now,
      firstSubmittedAt: previous?.firstSubmittedAt ?? now,
      status: "submitted",
    });
  }
}
