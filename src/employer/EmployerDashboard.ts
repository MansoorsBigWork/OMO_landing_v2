import type { Omoship } from "../courses/core/Omoship";
import type { Candidate } from "./Candidate";
import type { Cohort } from "./Cohort";
import type { CohortSource } from "./CohortSource";
import { HIRING_GOALS, RECENT_DAYS, TOP_SCORE } from "./labels.js";

/* One OMOship as its employer sees it: the OMOship, its students, and every
   figure the dashboard pages show, worked out from the two. The pages hold no
   sums of their own. */

const DAY_MS = 86_400_000;

const median = (values: number[]): number | null => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

/* One answer and how many students gave it */
export interface BreakdownRow<T> {
  value: T;
  label: unknown;
  count: number;
}

export class EmployerDashboard {
  readonly omoship: Omoship;
  readonly cohort: Cohort;
  /* The moment the figures are measured to */
  readonly now: Date;
  readonly isSample: boolean;

  constructor(omoship: Omoship, cohort: Cohort, now: Date | string, isSample: boolean) {
    this.omoship = omoship;
    this.cohort = cohort;
    this.now = new Date(now);
    this.isSample = isSample;
  }

  /* The dashboard for an OMOship, with its students from the given source */
  static open(omoship: Omoship, source: CohortSource): EmployerDashboard {
    return new EmployerDashboard(omoship, source.load(omoship), source.now(), source.isSample);
  }

  /* The dashboard's address, or a page under it */
  path(segment = ""): string {
    return this.omoship.dashboardPath(segment);
  }

  candidatePath(candidate: Candidate): string {
    return this.path(`candidates/${candidate.id}`);
  }

  /* How many questions the intro asks, for the quiz column */
  get quizTotal(): number {
    return this.omoship.quizTotal;
  }

  /* The graduation year that counts as "finishing soon": this academic year or next */
  get soonYear(): number {
    return this.now.getMonth() >= 8 ? this.now.getFullYear() + 1 : this.now.getFullYear();
  }

  /* The headline figures for the whole cohort */
  overview() {
    const students = this.cohort.candidates;
    const ranked = this.cohort.ranked();
    const totals = ranked.map((c) => c.totalScore!);
    const submitted = this.cohort.submitted();
    const year = this.soonYear;
    return {
      enrolled: students.length,
      submitted: submitted.length,
      graded: ranked.length,
      awaiting: submitted.length - ranked.length,
      average: totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : null,
      universities: new Set(students.map((c) => c.university).filter(Boolean)).size,
      subjects: new Set(students.map((c) => c.subject).filter(Boolean)).size,
      topScorers: ranked.filter((c) => c.totalScore! >= TOP_SCORE).length,
      soonYear: year,
      finishingSoon: ranked.filter((c) => c.graduationYear <= year).length,
      medianDays: median(submitted.map((c) => c.daysToSubmit!)),
      completionRate: students.length ? Math.round((submitted.length / students.length) * 100) : 0,
      goals: Object.fromEntries(
        HIRING_GOALS.map((goal: string) => [goal, ranked.filter((c) => c.goals.includes(goal)).length]),
      ) as Record<string, number>,
    };
  }

  /* The same headline figures, for activity in the last RECENT_DAYS days: results released,
     submissions handed in and enrolments made since then */
  recent() {
    const since = this.now.getTime() - RECENT_DAYS * DAY_MS;
    const within = (iso: string | null | undefined) => Boolean(iso) && new Date(iso!).getTime() >= since;
    const year = this.soonYear;
    const released = this.cohort.ranked().filter((c) => within(c.submission!.releasedAt));
    const submitted = this.cohort.candidates.filter((c) => within(c.submission?.submittedAt));
    return {
      topScorers: released.filter((c) => c.totalScore! >= TOP_SCORE).length,
      finishingSoon: released.filter((c) => c.graduationYear <= year).length,
      medianDays: median(submitted.map((c) => c.daysToSubmit!)),
      enrolled: this.cohort.candidates.filter((c) => within(c.enrolledAt)).length,
      soonYear: year,
    };
  }

  /* Running totals by day, from the first enrolment to now: [{ date, enrolled, submitted }] */
  timeline(): Array<{ date: string; enrolled: number; submitted: number }> {
    const dayKey = (iso: string) => iso.slice(0, 10);
    const enrolDays = this.cohort.candidates.map((c) => dayKey(c.enrolledAt));
    const submitDays = this.cohort.submitted().map((c) => dayKey(c.submission!.submittedAt));
    if (!enrolDays.length) return [];
    const start = new Date(`${enrolDays.reduce((a, b) => (a < b ? a : b))}T00:00:00Z`);
    const end = new Date(`${dayKey(this.now.toISOString())}T00:00:00Z`);
    const points = [];
    for (let d = start; d <= end; d = new Date(d.getTime() + DAY_MS)) {
      const key = d.toISOString().slice(0, 10);
      points.push({
        date: key,
        enrolled: enrolDays.filter((k) => k <= key).length,
        submitted: submitDays.filter((k) => k <= key).length,
      });
    }
    return points;
  }

  /* 10-point bands from under 50 to 90+, as { label, count, top } */
  scoreBands(): Array<{ label: string; count: number; top: boolean }> {
    const totals = this.cohort.ranked().map((c) => c.totalScore!);
    const bands: Array<[string, number, number]> = [
      ["<50", 0, 50],
      ["50s", 50, 60],
      ["60s", 60, 70],
      ["70s", 70, 80],
      ["80s", 80, 90],
      ["90+", 90, 101],
    ];
    return bands.map(([label, low, high]) => ({
      label,
      count: totals.filter((t) => t >= low && t < high).length,
      top: low >= TOP_SCORE,
    }));
  }

  /* Counts of one answer across every student, most common first. `pick` reads the answer
     (one value or several) from a student; `label` names a value for display. */
  breakdown<T>(
    pick: (candidate: Candidate) => T | ReadonlyArray<T> | null | undefined,
    label: (value: T) => unknown = (value) => value,
  ): BreakdownRow<T>[] {
    const counts = new Map<T, number>();
    for (const candidate of this.cohort.candidates) {
      const values = ([] as T[]).concat((pick(candidate) ?? []) as T | T[]);
      for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([value, count]) => ({ value, label: label(value), count }))
      .sort((a, b) => b.count - a.count || String(a.label).localeCompare(String(b.label)));
  }
}
