/**
 * What the page of a component holds beside its words: the line that
 * imports the component, written from its entry, and the frame that the
 * site draws the page in.
 */

import { proseLines } from "./markdown.ts";

/** The package that an app imports a component from, by the component's path. */
const PACKAGE = "@lynstack/gom-react";

/** Where the name that a module exports a value under is, when it gives it another: the last. */
const LAST = -1;

/**
 * The tags that frame the page of a component: its guide, which holds
 * the rules of its use, one of what to do with its example and one of
 * what not to, and its spec, each in a view of its own.
 */
const FRAME = [
  "<Views>",
  "<Guide>",
  "<Rules>",
  "<Do example=",
  "<Dont example=",
  "</Rules>",
  "</Guide>",
  "<Spec>",
  "</Spec>",
  "</Views>",
];

/**
 * The sections that the page of every component has, in this order, so
 * that a reader finds the same thing in the same place on each.
 */
const SECTIONS = [
  "## Usage",
  "### When to use",
  "### When not to use",
  "### Do and don't",
  "## Examples",
  "## Props",
  "## Keyboard interactions",
  "## Accessibility",
  "### Limitations",
  "## Spec",
  "### Form",
  "### Cases",
];

/**
 * The names that the module `entry` hands on as values, each as an app
 * imports it, in the order of the alphabet: its components, its
 * functions and its recipes, and none of its types.
 */
function valuesOf(entry: string): readonly string[] {
  return (entry.match(/(?<=^export \{)[^}]*(?=\})/gmu) ?? [])
    .flatMap((names: string) => names.split(","))
    .map(
      (name: string) =>
        name
          .trim()
          .split(/\s+as\s+/u)
          .at(LAST) ?? "",
    )
    .filter((name: string) => name !== "")
    .toSorted((one: string, other: string) => one.localeCompare(other, "en"));
}

/**
 * The names that the module `entry` hands on as values, but for its
 * recipe: the components that an app imports from it, in the order of
 * the alphabet.
 */
function componentsOf(entry: string): readonly string[] {
  return valuesOf(entry).filter((name: string) => !name.endsWith("Recipe"));
}

/** The line by which an app imports the components of the entry `name`, whose module is `entry`. */
function importLine(entry: string, name: string): string {
  return `import { ${componentsOf(entry).join(", ")} } from "${PACKAGE}/${name}";`;
}

/**
 * What the page of the component `name` lacks of its frame: the line of
 * its import, and each tag of the two views and of the rules, which must
 * stand in their order. None when the page is framed.
 */
function unframed(page: string, name: string): readonly string[] {
  const wanted = [`<Import of="${name}">`, ...FRAME];
  const missing = wanted.filter((tag: string) => !page.includes(tag));
  // Each tag is looked for after the one before it: found there, they stand in their order.
  let from = 0;
  for (const tag of wanted) {
    from = from < 0 ? from : page.indexOf(tag, from);
  }
  return missing.length > 0 || from >= 0
    ? missing
    : ["its tags in their order"];
}

/**
 * What the page of a component lacks of its sections: each that it does
 * not have, or their order. Code is no heading. None when it has them all.
 */
function sectionsLacking(page: string): readonly string[] {
  const headings = proseLines(page).map(([, line]) => line.trimEnd());
  const missing = SECTIONS.filter(
    (section: string) => !headings.includes(section),
  );
  const places = SECTIONS.map((section: string) => headings.indexOf(section));
  const ordered = places.every(
    (place: number, at: number) => at === 0 || place > (places[at - 1] ?? 0),
  );
  return missing.length > 0 || ordered
    ? missing.map((section: string) => `the section "${section}"`)
    : ["its sections in their order"];
}

/** One part of a component, as its page lists it: its name, what an app writes for it, its element, and what it is. */
interface ListedPart {
  /** The name of the part in its recipe: `helperText`. */
  readonly name: string;
  /** What an app writes that gives the part: a component, `<Tab>`, a prop, `label`, or nothing. */
  readonly from: string;
  /** The element that draws it, with its role when it has one. */
  readonly element: string;
  /** What it is, in a sentence or two. */
  readonly says: string;
}

/** The anatomy of a component, as its page writes it in `<Anatomy>`. */
interface Anatomy {
  /** The component it is the anatomy of, by the name of its entry. */
  readonly of: string;
  /** The example that draws every part: `tabs/sections`. */
  readonly example: string;
  readonly parts: readonly ListedPart[];
  /** How an app writes the parts, or nothing when the page shows no code. */
  readonly code: string | undefined;
}

/** The lines of a table that are its head: the names of its columns, and the rule under them. */
const HEAD = 2;

/** The words of a cell of a table, with a bar that the cell holds written as one. */
function cellOf(cell: string): string {
  return cell.trim().replaceAll(String.raw`\|`, "|");
}

/** The rows of the first table of `text`, each as its cells, without its head. */
function rowsOf(text: string): readonly (readonly string[])[] {
  return text
    .split("\n")
    .filter((line: string) => line.startsWith("|"))
    .slice(HEAD)
    .map((line: string) =>
      line
        .slice(1, line.lastIndexOf("|"))
        .split(/(?<!\\)\|/u)
        .map((cell: string) => cellOf(cell)),
    );
}

/**
 * The anatomy that `page` writes in `<Anatomy of="…" example="…">`: a
 * table of its parts, then the code that writes them. Nothing when the
 * page has none.
 */
function anatomyIn(page: string): Anatomy | undefined {
  const found =
    /<Anatomy of="(?<of>[^"]+)" example="(?<example>[^"]+)">\n(?<body>[\s\S]*?)<\/Anatomy>/u.exec(
      page,
    );
  const { body = "", example = "", of = "" } = found?.groups ?? {};
  return found === null
    ? undefined
    : {
        code: /```tsx\n(?<code>[\s\S]*?)```/u.exec(body)?.groups?.["code"],
        example,
        of,
        parts: rowsOf(body).map((cells: readonly string[]) => ({
          element: (cells[2] ?? "").replaceAll("`", ""),
          from: (cells[1] ?? "").replaceAll("`", ""),
          name: (cells[0] ?? "").replaceAll("`", ""),
          says: cells[3] ?? "",
        })),
      };
}

/** The parts that the recipe in `source` gives classes to, in its order: none for a recipe of one element. */
function partsOfRecipe(source: string): readonly string[] {
  const slots = /slots: \[(?<slots>[^\]]*)\]/u.exec(source)?.groups?.["slots"];
  return slots?.match(/(?<=")[^",]+(?=")/gu) ?? [];
}

/**
 * What is wrong with the anatomy of the page of the component `name`,
 * whose recipe is `recipe`: a component with parts lists each of them
 * once, by the name its recipe gives it, and one of a single element has
 * no anatomy. None when the page is right.
 */
function anatomyProblems(
  page: string,
  name: string,
  recipe: string,
): readonly string[] {
  const parts = partsOfRecipe(recipe);
  const anatomy = anatomyIn(page);
  const listed = anatomy?.parts.map((part: ListedPart) => part.name) ?? [];
  if (parts.length === 0 || anatomy === undefined) {
    return (parts.length === 0) === (anatomy === undefined)
      ? []
      : [
          parts.length === 0
            ? "has an anatomy, and its recipe has no parts"
            : "has no <Anatomy>, and its recipe has parts",
        ];
  }
  return [
    ...(anatomy.of === name ? [] : [`has the anatomy of ${anatomy.of}`]),
    ...parts
      .filter((part: string) => !listed.includes(part))
      .map((part: string) => `lists no part ${part}`),
    ...listed
      .filter(
        (part: string, at: number) =>
          !parts.includes(part) || listed.indexOf(part) !== at,
      )
      .map(
        (part: string) =>
          `lists ${part}, which is no part of its recipe, or is listed twice`,
      ),
  ];
}

export {
  anatomyIn,
  anatomyProblems,
  componentsOf,
  importLine,
  partsOfRecipe,
  sectionsLacking,
  unframed,
  valuesOf,
};
export type { Anatomy, ListedPart };
