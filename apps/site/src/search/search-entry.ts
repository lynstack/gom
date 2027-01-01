/** A section of a page, or a part of one, as the search finds it: the words of its heading, and its anchor. */
interface SearchSection {
  readonly anchor: string;
  readonly text: string;
}

/** A page of the docs, as the search finds it. */
interface SearchEntry {
  /** The heading of the navigation that the page is under: `Forms`. */
  readonly group: string;
  /** What the page says first, which holds the other names of a component: a dialog is "also known as a modal". It is searched, and not shown. */
  readonly lead: string;
  readonly sections: readonly SearchSection[];
  /** The page's file under `docs`, without `.md`: `components/button`. */
  readonly slug: string;
  readonly title: string;
}

/** One thing that the search found: a page, or a heading of one. */
interface SearchResult {
  /** Where it is, under a theme: `/docs/components/button#props`. */
  readonly address: string;
  /** What it is filed under, said quieter beside it: the group of a page, the page of a heading. */
  readonly under: string;
  /** Its words: the title of the page, or the heading. */
  readonly words: string;
}

/** A result with what else finds it, in words that the list does not show. */
interface Findable {
  readonly lead: string;
  readonly result: SearchResult;
}

/** The most results that the list shows for what a person typed. */
const MOST = 24;

/**
 * How well a result answers what was typed, the best first: its words
 * start with it, its words hold each word typed, its words and what it
 * is filed under hold them together, or what the page says first does.
 */
const RANK = { held: 1, heldTogether: 2, said: 3, starts: 0 } as const;

/**
 * `words` as the search compares them: in small letters, without
 * accents or points, so that `gom` finds `Gốm` and `nextjs` `Next.js`.
 */
function plain(words: string): string {
  return words
    .normalize("NFD")
    .replaceAll(/[\p{M}.]/gu, "")
    .replaceAll("đ", "d")
    .replaceAll("Đ", "D")
    .toLowerCase();
}

/** The result that is the page `entry` itself. */
function pageOf(entry: SearchEntry): Findable {
  return {
    lead: entry.lead,
    result: {
      address: `/docs/${entry.slug}`,
      under: entry.group,
      words: entry.title,
    },
  };
}

/** The results that are the headings of the page `entry`. */
function headingsOf(entry: SearchEntry): readonly Findable[] {
  return entry.sections.map((section: SearchSection) => ({
    lead: "",
    result: {
      address: `/docs/${entry.slug}#${section.anchor}`,
      under: entry.title,
      words: section.text,
    },
  }));
}

/**
 * How well `one` answers `asked`, the words a person typed, each
 * compared as `plain` leaves it: a rank, or nothing where a word typed
 * is in none of what finds it.
 */
function rankOf(one: Findable, asked: string): number | undefined {
  const { lead, result } = one;
  const words = plain(result.words);
  const all = `${words} ${plain(result.under)}`;
  const typed = asked.split(/\s+/u);
  if (!typed.every((word: string) => all.includes(word))) {
    const more = `${all} ${plain(lead)}`;
    return typed.every((word: string) => more.includes(word))
      ? RANK.said
      : undefined;
  }
  if (words.startsWith(asked)) {
    return RANK.starts;
  }
  return typed.every((word: string) => words.includes(word))
    ? RANK.held
    : RANK.heldTogether;
}

/**
 * What the search shows for `query` in `index`: with nothing typed,
 * every page, in the order of the navigation; else the pages, by their
 * title or what they say first, then the headings, that hold each word
 * typed, the best answer first, and no
 * more than the list has room to be read through.
 */
function resultsFor(
  index: readonly SearchEntry[],
  query: string,
): readonly SearchResult[] {
  const asked = plain(query).trim();
  const pages = index.map((entry: SearchEntry) => pageOf(entry));
  if (asked === "") {
    return pages.map((page: Findable) => page.result);
  }
  const headings = index.flatMap((entry: SearchEntry) => headingsOf(entry));
  return [...pages, ...headings]
    .map((one: Findable, at: number) => ({
      at,
      rank: rankOf(one, asked),
      result: one.result,
    }))
    .filter(
      (found: { readonly rank: number | undefined }) =>
        found.rank !== undefined,
    )
    .toSorted(
      (
        one: { readonly at: number; readonly rank: number | undefined },
        other: { readonly at: number; readonly rank: number | undefined },
      ) => (one.rank ?? 0) - (other.rank ?? 0) || one.at - other.at,
    )
    .slice(0, MOST)
    .map((found: { readonly result: SearchResult }) => found.result);
}

export { plain, resultsFor };
export type { SearchEntry, SearchResult, SearchSection };
