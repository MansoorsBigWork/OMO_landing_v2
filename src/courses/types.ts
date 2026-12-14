/* The plain data an OMOship is described with. The Omoship class
   (core/Omoship.ts) holds it; each course fills it in its own omoship.ts. */

export type OmoshipStatus = "open" | "full" | "closed";

export interface OmoshipTool {
  name: string;
  icon: string;
}

/* The parts of an OMOship that are copy, translated per language.
   Everything else (slug, capacity, status, tools) is shared by every language. */
export interface OmoshipCopy {
  sector: string;
  eyebrow: string;
  title: string;
  strapline: string;
  partner: { name: string; anonymised: boolean };
  stats: ReadonlyArray<{ label: string; value: string }>;
  description: ReadonlyArray<string>;
  weeksHeading: string;
  weeks: ReadonlyArray<{ label: string; title: string; tasks: ReadonlyArray<string> }>;
  enrol: {
    buttonLabel: string;
    waitlistLabel: string;
    continueLabel: string;
    errorMessage: string;
  };
  /* The heading of the course sections sidebar */
  sidebar: { title: string; subtitle: string };
}

/* An OMOship in one language, as the pages read it: the shared details with that language's copy. */
export interface OmoshipDetails extends OmoshipCopy {
  slug: string;
  capacity: number;
  status: OmoshipStatus;
  /* Days until graded work is returned, shown on the build page. */
  feedbackDays: number;
  /* Tool tiles for the welcome slideshow. */
  tools: ReadonlyArray<OmoshipTool>;
}
