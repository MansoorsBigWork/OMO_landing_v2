import type { Omoship } from "../courses/core/Omoship";
import { Candidate, type CandidateRecord } from "./Candidate";
import { Cohort } from "./Cohort";
import { SAMPLE_NOW, SAMPLE_RECORDS } from "./sampleData.js";

/* Where an OMOship's students come from. The dashboard only ever asks a source
   for a Cohort, so swapping sample students for real ones means adding a source
   that reads student_profiles, enrolments and submission_results and builds
   the same Candidates. */
export abstract class CohortSource {
  /* Sample figures are labelled as such on every employer page */
  abstract readonly isSample: boolean;

  /* Whether this source has students for the OMOship */
  abstract has(omoship: Omoship): boolean;

  /* The OMOship's students */
  abstract load(omoship: Omoship): Cohort;

  /* The moment the figures are measured to */
  now(): Date | string {
    return new Date();
  }
}

/* The sample students shown until real ones complete an OMOship. They were written for
   The Last Mile, so that is the only OMOship this source covers. */
export class SampleCohortSource extends CohortSource {
  readonly isSample = true;
  private readonly slug = "uk-delivery-network";
  private cohort: Cohort | null = null;

  has(omoship: Omoship): boolean {
    return omoship.slug === this.slug;
  }

  load(omoship: Omoship): Cohort {
    if (!this.has(omoship)) return new Cohort([]);
    this.cohort ??= new Cohort((SAMPLE_RECORDS as unknown as CandidateRecord[]).map((record) => new Candidate(record)));
    return this.cohort;
  }

  /* Fixed, so the last-30-days figures don't empty out as real time passes */
  override now(): string {
    return SAMPLE_NOW;
  }
}
