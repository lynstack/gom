/**
 * What a Markdown file holds that is written from the sources. A page of
 * the docs holds the code of an example, in
 * `<Example name="button/sizes">`, of a module that examples import, in
 * `<Source name="data-table/words">`, the props of a component, in
 * `<Props of="ButtonProps">`, the line that imports a component, in
 * `<Import of="button">`, and the icons, in
 * `<Icons of="@lynstack/gom-react">`. A file that GitHub draws, a README, holds the
 * list of the components, between `<!-- components -->` and
 * `<!-- /components -->`, and the entries of a package, between
 * `<!-- entries of="@lynstack/gom-core" -->` and `<!-- /entries -->`: a
 * comment, which GitHub does not draw. The skill of a package holds its
 * catalog, the rules and the guides in the same way. A file holds them as text, so that
 * it reads whole on its own, and the docs checker keeps each equal to its
 * source.
 */

/** Where the text of a region comes from. */
interface Sources {
  /** The source of the example `name`, `button/sizes`, or nothing when no file is one. */
  readonly example: (name: string) => string | undefined;
  /** The table of the icons of the package `name`, or nothing when it has none. */
  readonly icons: (name: string) => string | undefined;
  /** The line that imports the components of the entry `name`, `button`, or nothing when the binding has no such entry. */
  readonly imported: (name: string) => string | undefined;
  /** The code of the module `name` that stands beside the examples and that they import, `data-table/words`, or nothing when there is none. */
  readonly module: (name: string) => string | undefined;
  /** The table of the props that a caller may give the interface `name`, or nothing when no source declares it. */
  readonly props: (name: string) => string | undefined;
  /** The components, each as a link to its page from the file that holds the list. */
  readonly components: () => string;
  /** The entries of the package `name` with what each is for, or nothing when the repository has no such package. */
  readonly catalog: (name: string) => string | undefined;
  /** The pages that an app reads beside those of the components, each with what it says first. */
  readonly guides: () => string;
  /** The rules for code that uses the library, as the page that states them lists them, or nothing when it does not. */
  readonly rules: () => string | undefined;
  /** The table of the entries of the package `name`, `@lynstack/gom-core`, or nothing when the repository has no such package. */
  readonly entries: (name: string) => string | undefined;
}

/** Code as a page holds it: the source of an example, or the line of an import. */
function fenced(source: string): string {
  return `\`\`\`tsx\n${source.trimEnd()}\n\`\`\``;
}

/** The source of a module with no JSX, as a page holds it. */
function fencedModule(source: string): string {
  return `\`\`\`ts\n${source.trimEnd()}\n\`\`\``;
}

/** What a region is written with, by its tag: the attribute that names its source, how its text is read, and what is said when there is none. */
const REGIONS: Readonly<
  Record<
    string,
    {
      readonly attribute: string;
      readonly body: (sources: Sources, named: string) => string | undefined;
      readonly missing: (named: string) => string;
    }
  >
> = {
  Example: {
    attribute: "name",
    body: (sources: Sources, named: string) =>
      sources.example(named)?.replace(/[\s\S]*/u, fenced),
    missing: (named: string) => `no example is named ${named}`,
  },
  Icons: {
    attribute: "of",
    body: (sources: Sources, named: string) => sources.icons(named),
    missing: (named: string) => `no package with icons is named ${named}`,
  },
  Import: {
    attribute: "of",
    body: (sources: Sources, named: string) =>
      sources.imported(named)?.replace(/[\s\S]*/u, fenced),
    missing: (named: string) => `no entry of the binding is named ${named}`,
  },
  Props: {
    attribute: "of",
    body: (sources: Sources, named: string) => sources.props(named),
    missing: (named: string) => `no source declares the props ${named}`,
  },
  Source: {
    attribute: "name",
    body: (sources: Sources, named: string) =>
      sources.module(named)?.replace(/[\s\S]*/u, fencedModule),
    missing: (named: string) => `no module beside an example is named ${named}`,
  },
};

/** What a list is written with, by its name in the comment that opens it: how its text is read, and what is said when there is none. */
const LISTS: Readonly<
  Record<
    string,
    {
      readonly body: (sources: Sources, named: string) => string | undefined;
      readonly missing: (named: string) => string;
    }
  >
> = {
  catalog: {
    body: (sources: Sources, named: string) => sources.catalog(named),
    missing: (named: string) => `no package is named ${named}`,
  },
  components: {
    body: (sources: Sources) => sources.components(),
    missing: () => "the components cannot be listed",
  },
  entries: {
    body: (sources: Sources, named: string) => sources.entries(named),
    missing: (named: string) => `no package is named ${named}`,
  },
  guides: {
    body: (sources: Sources) => sources.guides(),
    missing: () => "the guides cannot be listed",
  },
  rules: {
    body: (sources: Sources) => sources.rules(),
    missing: () => "no page lists the rules",
  },
};

/** A page with its regions written from the sources, and what could not be written. */
interface Written {
  readonly problems: readonly string[];
  readonly text: string;
}

const REGION =
  /<(?<tag>Example|Icons|Import|Props|Source) (?:name|of)="(?<named>[^"]+)">\n(?:(?!<\/\k<tag>>)[\s\S])*<\/\k<tag>>/gu;

const LIST =
  /<!-- (?<tag>catalog|components|entries|guides|rules)(?<attribute>(?: of="[^"]+")?) -->\n(?:(?!<!-- \/\k<tag> -->)[\s\S])*<!-- \/\k<tag> -->/gu;

/** `page` with each of its regions written from `sources`, and one line for each whose source is missing. */
function withRegions(page: string, sources: Sources): Written {
  const problems: string[] = [];
  const text = page.replaceAll(
    REGION,
    (region: string, tag: string, named: string) => {
      const kind = REGIONS[tag];
      const body = kind?.body(sources, named);
      if (kind === undefined || body === undefined) {
        problems.push(kind?.missing(named) ?? `no region is a ${tag}`);
        return region;
      }
      return `<${tag} ${kind.attribute}="${named}">\n\n${body}\n\n</${tag}>`;
    },
  );
  return { problems, text };
}

/** `page` with each of its lists written from `sources`, and one line for each whose source is missing. */
function withLists(page: string, sources: Sources): Written {
  const problems: string[] = [];
  const text = page.replaceAll(
    LIST,
    (list: string, tag: string, attribute: string) => {
      const named =
        /of="(?<named>[^"]+)"/u.exec(attribute)?.groups?.["named"] ?? "";
      const kind = LISTS[tag];
      const body = kind?.body(sources, named);
      if (kind === undefined || body === undefined) {
        problems.push(kind?.missing(named) ?? `no list is of ${tag}`);
        return list;
      }
      return `<!-- ${tag}${attribute} -->\n\n${body}\n\n<!-- /${tag} -->`;
    },
  );
  return { problems, text };
}

/**
 * The Markdown `page` with each of its regions and of its lists written
 * from `sources`, and one line for each whose source is missing, which is
 * left as it was.
 */
function written(page: string, sources: Sources): Written {
  const regions = withRegions(page, sources);
  const lists = withLists(regions.text, sources);
  return {
    problems: [...regions.problems, ...lists.problems],
    text: lists.text,
  };
}

/** Whether the Markdown `page` holds anything that is written from the sources: a region or a list. */
function holdsSources(page: string): boolean {
  return page.search(REGION) >= 0 || page.search(LIST) >= 0;
}

export { holdsSources, written };
export type { Sources, Written };
