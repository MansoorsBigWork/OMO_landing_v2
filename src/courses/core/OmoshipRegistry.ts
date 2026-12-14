import type { Omoship } from "./Omoship";

/* The OMOships the site knows about. The dashboards list them from here and the course
   shell finds the one being opened by its slug. Each OMOship's details are small and load
   with the site; its pages stay in their own lazily loaded chunk. */
export class OmoshipRegistry {
  private readonly omoships: ReadonlyArray<Omoship>;

  constructor(omoships: ReadonlyArray<Omoship>) {
    const slugs = new Set(omoships.map((omoship) => omoship.slug));
    if (slugs.size !== omoships.length) throw new Error("Two OMOships share a slug.");
    this.omoships = omoships;
  }

  all(): ReadonlyArray<Omoship> {
    return this.omoships;
  }

  find(slug: string | undefined): Omoship | undefined {
    return this.omoships.find((omoship) => omoship.slug === slug);
  }
}
