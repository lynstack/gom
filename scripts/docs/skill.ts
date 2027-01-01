/**
 * What the skill of a package holds of the docs: the rules, each entry
 * of the package with what it is for, and the pages that an app reads
 * beside those of the components.
 */
import { catalogList, pagesList } from "./lists.ts";
import { filesOf, read, readIfThere } from "../shared/files.ts";
import { leadIn, listUnder } from "./excerpts.ts";
import type { PackageEntry } from "./lists.ts";
import { entriesOfPackage } from "./entries.ts";
import { pageFileOf } from "../shared/layout.ts";

/** The page of the docs that states the rules, and the heading it lists them under. */
const RULES = {
  heading: "## The rules",
  page: "docs/start/coding-agents.md",
};

/** The folders of `docs` that an app reads beside the pages of the components, in the order it meets them. */
const GUIDES = ["start", "guides", "foundations"];

/** The rules for code that uses the library, or nothing when no page lists them. */
function rules(): string | undefined {
  return listUnder(read(RULES.page), RULES.heading);
}

/** Each module of the package `name` but its icons, which a page of their own lists, or nothing when there is no such package. */
function catalogOf(name: string): string | undefined {
  const entries = entriesOfPackage(name);
  return entries === undefined
    ? undefined
    : catalogList(
        entries
          .filter(
            (entry: PackageEntry) =>
              entry.values.length > 0 && !entry.subpath.startsWith("./icons/"),
          )
          .map((entry: PackageEntry) => {
            const module = entry.subpath.slice("./".length);
            const page = readIfThere(pageFileOf(module));
            return {
              lead: page === undefined ? undefined : leadIn(page),
              name: module,
              values: entry.values,
            };
          }),
      );
}

/** Each page of the guides with what it says first. */
function guidesList(): string {
  return pagesList(
    GUIDES.flatMap((folder: string) =>
      filesOf(`docs/${folder}`, ".md").map((file: string) => ({
        file: `${folder}/${file}`,
        lead: leadIn(read(`docs/${folder}/${file}`)),
      })),
    ),
  );
}

export { catalogOf, guidesList, rules };
