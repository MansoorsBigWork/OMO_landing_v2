import { useLang } from "../a11y/i18n";
import type { Omoship } from "./core/Omoship";
import { OmoshipRegistry } from "./core/OmoshipRegistry";
import type { OmoshipDetails } from "./types";
import { LastMileOmoship } from "./uk-delivery-network/omoship";

/* The OMOships on the site. The dashboards read each one's details
   eagerly (they are small) to list them; each course's pages, styles and
   assets stay in their own lazily loaded chunk, so adding a course never
   grows the bundle for students who do not open it.

   To add a course: create src/courses/<slug>/ with an omoship.ts holding a
   subclass of Omoship and a pages.tsx (see uk-delivery-network), then add
   one line here. */

export const registry = new OmoshipRegistry([new LastMileOmoship()]);

export const omoships: ReadonlyArray<Omoship> = registry.all();

export const findOmoship = (slug: string | undefined): Omoship | undefined => registry.find(slug);

export { COURSE_BASE, DASHBOARD_BASE, Omoship } from "./core/Omoship";

/* The OMOship's details with its copy in the signed-in user's chosen language; re-renders when it changes. */
export function useLocalizedOmoship(omoship: Omoship): OmoshipDetails {
  return omoship.localized(useLang());
}
