# OMOship courses

Student-facing course pages, mounted inside the signed-in portal at `/portal/omoships/<slug>`. Each OMOship is a class built on a shared template, with its pages in a folder here that the portal loads lazily, so adding a course never grows the bundle for students who do not open it.

## Layout

```
src/courses/
  index.ts                 the registry: one line per OMOship
  types.ts                 the plain data an OMOship is described with (its copy, its tools)
  CourseShell.tsx          the mount: loads the student's progress, then renders the course's routes
  core/                    the classes every OMOship is built from
    Omoship.ts             the template: details, copy, stages; works out paths, routes, the sidebar and Continue
    Stage.ts               one step of a course, and the six kinds of stage
    CourseProgress.ts      one student's progress in one OMOship (Supabase); PreviewProgress saves nothing
    Submission.ts          the two links, the marking status and the scores
    OmoshipRegistry.ts     the list of OMOships
    CourseContext.tsx      useCourse() and useStage(), for the pages
    CourseRoutes.tsx       the route tree, built from the OMOship's stages
  nav/                     the course sections sidebar, shared by all courses
  overview/                the course page with the enrol flow, shared by all courses
  welcome/                 post-enrolment slideshow, shared by all courses
  ai-interlude/            the AI message stage, shared by all courses
  shared/                  used by every course
    components/            Button, RouteTransition
    lib/                   analytics (PostHog), shuffle
    motion/                BlurWords, CountUp, Spotlight
    styles/                tokens.css (brand palette), app.css (base, scoped to .course)
  uk-delivery-network/     The Last Mile course
    omoship.ts             LastMileOmoship: its copy, details and stages
    pages.tsx              the page for each stage; loaded only when the course is opened
    tile/                  the artwork on its dashboard tile
    overview/              its CV preview, shown on the course page
    intro/                 guided tour: reading column, map stage, questions
    pathfinding/           task 1: simulation, walkthrough, sort phase, search engine
    build/                 the project brief, starter file tree and submission form
scripts/                   generators for map-geo.ts and city-grid.json, physics check
```

## The classes

An OMOship is an instance of a subclass of `Omoship` ([core/Omoship.ts](core/Omoship.ts)). The subclass supplies what is its own: slug, capacity, tools, copy in every language, tile artwork, and its **stages in order**. The base class works out everything that follows from that order, so none of it is written per course:

- the address of the course and of each stage (`path`, `continuePath`, `dashboardPath`);
- the route tree ([core/CourseRoutes.tsx](core/CourseRoutes.tsx));
- the sections sidebar and which stages are unlocked (`stageStates`);
- where Continue resumes (`resumePath`) and which page follows a stage (`nextPath`).

A `Stage` ([core/Stage.ts](core/Stage.ts)) knows its address, its sidebar label, whether a student has finished it and which page shows it. The kinds are:

| Stage | What it is | Finished when |
| --- | --- | --- |
| `OverviewStage` | the course page, with enrolment | the student has enrolled |
| `WelcomeStage` | the opening slideshow | watched or skipped |
| `IntroStage` | a guided tour with questions | every question answered and the end reached |
| `TaskStage` | a task worked through slide by slide | the last slide is finished |
| `InterludeStage` | the AI message; not listed in the sidebar | watched or skipped |
| `BuildStage` | the project brief and the submission form | the student has submitted |

The first, second and fifth are the same in every OMOship and need no content. The others take the course's own pages.

`CourseProgress` ([core/CourseProgress.ts](core/CourseProgress.ts)) is one student's progress in one OMOship, and the only class that talks to Supabase. Pages reach it, the OMOship and their own stage through two hooks:

```tsx
const { omoship, progress } = useCourse();
const stage = useStage(TaskStage); // typed as the kind of stage the page is written for
```

## How a course is mounted

[App.jsx](../App.jsx) has one route, `/portal/omoships/:slug/*`, inside `RequireAuth`. [CourseShell.tsx](CourseShell.tsx) finds the OMOship in the registry by its slug, loads the student's `CourseProgress` so every page can read progress synchronously, wraps the routes in `RouteTransitionProvider`, and renders `omoship.Routes` under a `.course` root that carries the course's base styles. Anyone who isn't a student gets a `PreviewProgress`: the course works the same and nothing is saved.

Pages never spell out an address. They link with `omoship.path(...)`, `stage.path(omoship)` or `omoship.nextPath(stage)`.

## Progress and submissions

`CourseProgress.load(userId, omoship)` looks the course up in `omoships` by slug, then keeps an in-memory copy of the student's rows:

- `enrolments`: one row per student per OMOship.
- `omoship_progress`: key/value rows (welcome seen, intro answers, task state, completions).
- `submissions`: one row per student per OMOship, holding the repository and video links. Students can replace the links until the deadline or until OMO starts marking. Scores and feedback are never readable from this table in the browser.
- `submission_results`: a view that shows a student their score and feedback once the status is `released`.

Reads are synchronous. Writes update the copy at once and are queued to Supabase in order; enrolment and submission are awaited so the student sees an error if they fail. The deadline is the OMOship's `deadline` column, or 14 days from enrolment when that is null. The tables, policies, the `mark_submission` function for admins and the `submissions` bucket are in [supabase/migrations/003_omoships.sql](../../supabase/migrations/003_omoships.sql).

The keys in `omoship_progress` come from the stage ids and task ids in each course's `omoship.ts` (`welcome_seen_at`, `intro/answers`, `tasks/week-1-pathfinding/state` and so on). Students already on a course have rows under those keys, so **a stage's `id`, `taskId` and `segment` must not change once the course is live.**

Analytics events go to `window.posthog` when it exists and are dropped otherwise.

## Adding a course

1. Create `src/courses/<slug>/omoship.ts` with a subclass of `Omoship`:

   ```ts
   export class MyOmoship extends Omoship {
     readonly slug = "my-omoship";            // also the slug of its row in the omoships table
     readonly capacity = 20;
     readonly status: OmoshipStatus = "open";
     readonly feedbackDays = 5;
     readonly tools = [{ name: "Excel", icon: "excel" }];

     readonly stages = [
       new OverviewStage(),
       new WelcomeStage(),
       new IntroStage({ copy: introCopy, questionCount: 5 }),
       new TaskStage({ id: "model", segment: "week-1/model", taskId: "week-1-model", copy: modelCopy }),
       new InterludeStage({ segment: "week-1/interlude" }),
       new BuildStage({ segment: "week-1/build", taskId: "week-1-build", copy: buildCopy }),
     ];

     readonly TileArt = MyTileArt;            // the artwork on the dashboard tile
     protected readonly translations = copy;  // Translations<OmoshipCopy>
     protected importPages() {
       return import("./pages");
     }
   }
   ```

   A course can have fewer stages, more than one task, or a different order; the sidebar, locking and Continue follow whatever the list says.

2. Create `src/courses/<slug>/pages.tsx`, exporting one entry per stage id. Overview, welcome and the interlude are ready-made; the rest are the course's own pages.

   ```tsx
   const pages: CoursePages = {
     overview: { Page: Overview },
     welcome: { Page: Welcome },
     intro: { Page: Intro },
     model: { Page: Model, parts: () => slides.map((s) => ({ id: s.id, label: s.name, size: s.statements.length })) },
     interlude: { Page: Interlude },
     build: { Page: Build },
   };
   export default pages;
   ```

   `parts` is optional: the slides of a task or the sections of the build page, which the sidebar then links to one by one.

3. Add `new MyOmoship()` to the registry in [index.ts](index.ts). The student dashboard, the course shell and the employer pages pick it up from there.

4. Add the course's row to the `omoships` table with the same slug.

The employer dashboard for a course is an `EmployerDashboard` ([src/employer/](../employer/)): the OMOship plus a `Cohort` of `Candidate`s from a `CohortSource`. `SampleCohortSource` only has students for The Last Mile; a new course appears on the employer side once a source has students for it.

## Translations

Course pages render in the language the student picks in the accessibility panel, opened from the top bar (English, French, German, Arabic, Simplified Chinese). The helpers are in [src/a11y/i18n.ts](../a11y/i18n.ts):

- Copy lives beside the code that shows it, as a `Translations<T>` table with one entry per language and the same keys in each. Components read it with `useCopy(table)`; code outside React uses `copyFor(table)`. `fill(template, values)` fills `{name}` placeholders. Don't mark translated tables `as const`: the type check is what catches a missing language or key.
- An OMOship's copy (title, stats, description, weeks, enrol labels, sidebar heading) is the `translations` of its class in `omoship.ts`. Read it with `useLocalizedOmoship(omoship)`, or `omoship.localized(lang)` outside React. Slug, capacity, status and tools are shared by every language. Each stage's sidebar label is passed to the stage as `copy`.
- Arabic sets `dir="rtl"` on the page, so styles use logical properties (`margin-inline-start`, `inset-inline-end`) and anything that moves left or right (slide transitions, arrow keys, the sections sidebar) flips with it.
- The copy rules below apply in every language. OMO, OMOship, Kestrel Parcels, place names, tool names and code stay as they are.
- High contrast and Dark remap the tokens in `tokens.css` (see `src/styles/themes.css`); a colour that isn't a token takes a `var(--th-*, <original>)` so the standard theme is unchanged.

## Scripts

```
npm run typecheck
node scripts/generate-map-geo.mjs                          regenerates uk-delivery-network/intro/stage/map-geo.ts
node --experimental-strip-types scripts/rasterise-city.ts  regenerates uk-delivery-network/pathfinding/assets/city-grid.json
node --experimental-strip-types scripts/test-burst.mjs     validates the interlude physics
```

## Copy and brand rules

- British English. No em dashes in copy or comments. No exclamation marks.
- Never "work simulation": say "access the experience of work remotely" or "project-based work experience". Never "recruit": say "onboard".
- Colours resolve to the tokens in `shared/styles/tokens.css` or a tint or shade of them. Amber is the single action colour, at most once per section, and never on the same element as blue. Focus rings are blue.
- Body text is ash on canvas; no pure black or pure white.
