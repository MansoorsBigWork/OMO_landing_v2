/* A student's submitted project: the two links, where OMO is with marking it, and the
   scores once they are out. Used by the course (the student's own submission) and by the
   employer dashboard (each candidate's).

   status follows the platform: submitted, marked (scores entered, not yet visible) or
   released (the student and the employer can see scores and feedback). */

export type SubmissionStatus = "submitted" | "marked" | "released";

/* T is how the dates are held: milliseconds in the course, ISO strings on the dashboard. */
export interface SubmissionData<T extends number | string = number> {
  repoUrl: string;
  videoUrl: string;
  status: SubmissionStatus;
  submittedAt: T;
  /* When it was first handed in; a resubmission moves submittedAt and keeps this */
  firstSubmittedAt?: T;
  releasedAt?: T | null;
  /* Out of 50 each */
  projectScore?: number | null;
  videoScore?: number | null;
  /* The total as the platform reports it, when the two parts are not available */
  total?: number | null;
  projectFeedback?: string | null;
  videoFeedback?: string | null;
}

export class Submission<T extends number | string = number> {
  readonly repoUrl: string;
  readonly videoUrl: string;
  readonly status: SubmissionStatus;
  readonly submittedAt: T;
  readonly firstSubmittedAt: T;
  readonly releasedAt: T | null;
  readonly projectScore: number | null;
  readonly videoScore: number | null;
  readonly projectFeedback: string | null;
  readonly videoFeedback: string | null;
  private readonly total: number | null;

  constructor(data: SubmissionData<T>) {
    this.repoUrl = data.repoUrl;
    this.videoUrl = data.videoUrl;
    this.status = data.status;
    this.submittedAt = data.submittedAt;
    this.firstSubmittedAt = data.firstSubmittedAt ?? data.submittedAt;
    this.releasedAt = data.releasedAt ?? null;
    this.projectScore = data.projectScore ?? null;
    this.videoScore = data.videoScore ?? null;
    this.total = data.total ?? null;
    this.projectFeedback = data.projectFeedback ?? null;
    this.videoFeedback = data.videoFeedback ?? null;
  }

  get isReleased(): boolean {
    return this.status === "released";
  }

  /* Out of 100, once it can be seen; null until then */
  get totalScore(): number | null {
    if (this.total !== null) return this.total;
    if (!this.isReleased || this.projectScore === null || this.videoScore === null) return null;
    return this.projectScore + this.videoScore;
  }

  get isGraded(): boolean {
    return this.totalScore !== null;
  }

  /* Both pieces of feedback as one text, for the student's own results */
  get feedback(): string | null {
    return [this.projectFeedback, this.videoFeedback].filter(Boolean).join("\n\n") || null;
  }
}
