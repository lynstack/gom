import type { DocArea, DocGroup, DocPage } from "@/docs/doc-page.ts";
import { COMPONENT_GROUPS } from "@/docs/groups/components.generated.ts";
import { CONTRIBUTING } from "@/docs/groups/contributing.ts";
import { FOUNDATIONS } from "@/docs/groups/foundations.ts";
import { GUIDES } from "@/docs/groups/guides.ts";
import { START } from "@/docs/groups/start.ts";

/**
 * The parts of the site, in the order of its header: what the library
 * is, how an app does each thing with it and how its design is meant,
 * then its components, each group under
 * its heading, then, apart, what whoever changes the library reads: how
 * it is built, and every case that the tests drive. A page of `docs` is
 * drawn once a group names it: the docs checker fails for one that is
 * left out.
 */
const AREAS: readonly DocArea[] = [
  {
    apart: false,
    cases: false,
    groups: [START, GUIDES, FOUNDATIONS],
    name: "Docs",
    overview: false,
  },
  {
    apart: false,
    cases: false,
    groups: COMPONENT_GROUPS,
    name: "Components",
    overview: true,
  },
  {
    apart: true,
    cases: true,
    groups: [CONTRIBUTING],
    name: "Develop",
    overview: false,
  },
];

/** The pages of the part `area`, in the order of its navigation. */
function pagesOf(area: DocArea): readonly DocPage[] {
  return area.groups.flatMap((group: DocGroup) => group.pages);
}

/** Every group, in the order of the parts. */
const GROUPS: readonly DocGroup[] = AREAS.flatMap(
  (area: DocArea) => area.groups,
);

/** Every page, in the order of the parts. */
const PAGES: readonly DocPage[] = AREAS.flatMap((area: DocArea) =>
  pagesOf(area),
);

/** The page whose file is `slug`, or nothing when the site draws none. */
function pageOf(slug: string): DocPage | undefined {
  return PAGES.find((page: DocPage) => page.slug === slug);
}

/** The heading of the navigation that the page `slug` is under. */
function groupNameOf(slug: string): string {
  return (
    GROUPS.find((group: DocGroup) =>
      group.pages.some((page: DocPage) => page.slug === slug),
    )?.name ?? ""
  );
}

/** The pages of the part that the page `slug` is in, in the order of its navigation. */
function pagesBeside(slug: string): readonly DocPage[] {
  return (
    AREAS.map((area: DocArea) => pagesOf(area)).find(
      (pages: readonly DocPage[]) =>
        pages.some((page: DocPage) => page.slug === slug),
    ) ?? []
  );
}

/** The address of the page of the docs `slug` in `theme`. */
function addressOfPage(slug: string, theme: string): string {
  return `/${theme}/docs/${slug}`;
}

/** The address of the page that leads to every case in `theme`. */
function addressOfCases(theme: string): string {
  return `/${theme}/cases`;
}

/** The address of the page of the cases of `component` in `theme`, which stands under it. */
function addressOfCasesOf(component: string, theme: string): string {
  return `${addressOfCases(theme)}/${component}`;
}

/** The address of the overview of the components in `theme`. */
function addressOfComponents(theme: string): string {
  return `/${theme}/components`;
}

/**
 * Every address of the part `area` in `theme`: the overview of the
 * components when the part starts with it, its pages, in the order of
 * its navigation, then the page that leads to every case when the part
 * lists it. What stands under one of them is in the part too (`isAt`).
 */
function addressesOf(area: DocArea, theme: string): readonly string[] {
  return [
    ...(area.overview ? [addressOfComponents(theme)] : []),
    ...pagesOf(area).map((page: DocPage) => addressOfPage(page.slug, theme)),
    ...(area.cases ? [addressOfCases(theme)] : []),
  ];
}

export {
  AREAS,
  PAGES,
  addressOfCases,
  addressOfCasesOf,
  addressOfComponents,
  addressOfPage,
  addressesOf,
  groupNameOf,
  pageOf,
  pagesBeside,
  pagesOf,
};
