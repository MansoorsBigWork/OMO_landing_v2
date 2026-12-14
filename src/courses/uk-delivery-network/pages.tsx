import type { CoursePages } from "../core/Omoship";
import { copyFor, getLang } from "../../a11y/i18n";
import Welcome from "../welcome/Welcome";
import Interlude from "../ai-interlude/Interlude";
import Overview from "../overview/Overview";
import CvPreview from "./overview/CvPreview";
import Intro from "./intro/Intro";
import Pathfinding from "./pathfinding/Pathfinding";
import { pathfindingCopyFor } from "./pathfinding/copy";
import Build from "./build/Build";
import { buildText, sections as buildSections } from "./build/data";

/* The Last Mile's pages, one per stage of LastMileOmoship (omoship.ts), by stage id.
   This module and everything it imports load only when a student opens the course.
   `parts` are what the sections sidebar lists under a stage, in the reader's language. */

function LastMileOverview() {
  return <Overview aside={<CvPreview />} />;
}

const pages: CoursePages = {
  overview: { Page: LastMileOverview },
  welcome: { Page: Welcome },
  intro: { Page: Intro },
  pathfinding: {
    Page: Pathfinding,
    /* One per algorithm; a slide is finished when all its statements are locked in */
    parts: () =>
      pathfindingCopyFor(getLang()).slides.map((slide) => ({
        id: slide.id,
        label: slide.name,
        size: slide.statements.length,
      })),
  },
  interlude: { Page: Interlude },
  build: {
    Page: Build,
    parts: () => {
      const text = copyFor(buildText).sections;
      return buildSections.map((section) => ({ id: section.id, label: text[section.id]?.navLabel ?? section.navLabel }));
    },
  },
};

export default pages;
