import { fill } from "../a11y/i18n";
import { Candidate } from "./Candidate";
import { HIRING_GOALS, TOP_PICKS, TOP_SCORE, goalLabel, labels, stageLabel } from "./labels.js";

/* The students on one OMOship. Ranks the graded ones once, when it is made, and
   answers the questions the dashboard asks of the group: who has submitted,
   who is graded, who are the top picks, and the table as a spreadsheet. */

/* A filter over the ranked table, as a chip the employer can pick */
export interface CandidateFilter {
  key: string;
  label: string;
  test: (candidate: Candidate) => boolean;
}

export class Cohort {
  readonly candidates: ReadonlyArray<Candidate>;
  private readonly order: ReadonlyArray<Candidate>;

  constructor(candidates: ReadonlyArray<Candidate>) {
    this.candidates = candidates;
    /* Graded students, best first: total, then the project score, then who submitted earlier */
    this.order = candidates
      .filter((candidate) => candidate.isGraded)
      .sort(
        (a, b) =>
          b.totalScore! - a.totalScore! ||
          b.submission!.projectScore! - a.submission!.projectScore! ||
          a.submission!.submittedAt.localeCompare(b.submission!.submittedAt),
      );
    this.order.forEach((candidate, index) => {
      candidate.rank = index + 1;
    });
  }

  get size(): number {
    return this.candidates.length;
  }

  /* Graded students in rank order; each carries its rank */
  ranked(): ReadonlyArray<Candidate> {
    return this.order;
  }

  /* A graded student by id. Students without released marks have no page of their own. */
  find(id: string | undefined): Candidate | undefined {
    return this.order.find((candidate) => candidate.id === id);
  }

  submitted(): Candidate[] {
    return this.candidates.filter((candidate) => candidate.hasSubmitted);
  }

  /* The highest-ranked few, flagged as OMO's top picks */
  topPicks(): ReadonlyArray<Candidate> {
    return this.order.slice(0, TOP_PICKS);
  }

  /* The chips above the ranked table, labelled in the reader's language. `year` is the
     graduation year that counts as finishing soon. */
  filters(year: number): CandidateFilter[] {
    const t = labels().filters;
    return [
      { key: "all", label: t.all, test: () => true },
      { key: "top", label: fill(t.top, { score: TOP_SCORE }), test: (c) => c.totalScore! >= TOP_SCORE },
      { key: "soon", label: fill(t.soon, { year }), test: (c) => c.graduationYear <= year },
      ...HIRING_GOALS.map((goal: string) => ({
        key: goal,
        label: goalLabel(goal) as string,
        test: (c: Candidate) => c.goals.includes(goal),
      })),
      { key: "cv", label: t.cv, test: (c) => c.hasCv },
    ];
  }

  /* Spreadsheet of the ranked table, or of the rows of it given, for "Download CSV" */
  toCsv(candidates: ReadonlyArray<Candidate> = this.order): string {
    const header: string[] = labels().csv;
    const rows = candidates.map((c) => [
      c.rank,
      c.fullName,
      c.studyPlace,
      c.subject ?? "",
      stageLabel(c),
      c.graduationYear,
      c.submission!.projectScore,
      c.submission!.videoScore,
      c.totalScore,
      c.goals.map(goalLabel).join("; "),
    ]);
    const cell = (value: unknown) => `"${String(value).replace(/"/g, '""')}"`;
    return [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  }
}
