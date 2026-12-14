import { Submission, type SubmissionData } from "../courses/core/Submission";
import { stageLabel } from "./labels.js";

/* One student on an OMOship, as the employer sees them: what they told OMO at
   onboarding, how far they got through the course, and their submission.
   Dates are ISO strings, as the database returns them.

   Every field maps to something OMO actually records, and nothing else:

   From onboarding (profiles, student_profiles)
     firstName, lastName        profiles.first_name, last_name
     stage                      student_profiles.education_stage
     university, subject        student_profiles.university, subject_name (degree stages only)
     graduationYear             student_profiles.graduation_year
     goals, sectors             what they're looking for (1-3) and sectors of interest (0-3)
     linkedin, bio, hasCv       student_profiles.linkedin_url, bio, cv_path
   From the OMOship (enrolments, omoship_progress, submissions / submission_results)
     enrolledAt                 enrolments.enrolled_at
     introCorrect               the intro's questions answered right first time
     taskDone                   the course's task is finished
     submission                 submitted or released (marked rows aren't visible to employers) */

export interface CandidateRecord {
  id: string;
  firstName: string;
  lastName: string;
  stage: string;
  university: string | null;
  subject: string | null;
  graduationYear: number;
  goals: string[];
  sectors: string[];
  linkedin: string | null;
  bio: string | null;
  hasCv: boolean;
  enrolledAt: string;
  introCorrect: number | null;
  taskDone: boolean;
  submission: SubmissionData<string> | null;
}

const DAY_MS = 86_400_000;

export class Candidate {
  readonly id: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly stage: string;
  readonly university: string | null;
  readonly subject: string | null;
  readonly graduationYear: number;
  readonly goals: ReadonlyArray<string>;
  readonly sectors: ReadonlyArray<string>;
  readonly linkedin: string | null;
  readonly bio: string | null;
  readonly hasCv: boolean;
  readonly enrolledAt: string;
  readonly introCorrect: number | null;
  readonly taskDone: boolean;
  readonly submission: Submission<string> | null;
  /* Place among the graded students, 1 being best; set by the Cohort, null until graded */
  rank: number | null = null;

  constructor(record: CandidateRecord) {
    this.id = record.id;
    this.firstName = record.firstName;
    this.lastName = record.lastName;
    this.stage = record.stage;
    this.university = record.university;
    this.subject = record.subject;
    this.graduationYear = record.graduationYear;
    this.goals = record.goals;
    this.sectors = record.sectors;
    this.linkedin = record.linkedin;
    this.bio = record.bio;
    this.hasCv = record.hasCv;
    this.enrolledAt = record.enrolledAt;
    this.introCorrect = record.introCorrect;
    this.taskDone = record.taskDone;
    this.submission = record.submission ? new Submission(record.submission) : null;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  get initials(): string {
    return `${this.firstName[0]}${this.lastName[0]}`;
  }

  /* Out of 100, once OMO has released the marks; null until then */
  get totalScore(): number | null {
    return this.submission?.totalScore ?? null;
  }

  get isGraded(): boolean {
    return this.totalScore !== null;
  }

  get hasSubmitted(): boolean {
    return this.submission !== null;
  }

  /* Where they study: university for degree students, otherwise the stage itself */
  get studyPlace(): string {
    return this.university ?? stageLabel(this);
  }

  /* Whole days from enrolling to handing in, at least one; null if they haven't */
  get daysToSubmit(): number | null {
    if (!this.submission) return null;
    const elapsed = new Date(this.submission.submittedAt).getTime() - new Date(this.enrolledAt).getTime();
    return Math.max(1, Math.round(elapsed / DAY_MS));
  }
}
