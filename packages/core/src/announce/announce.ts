/**
 * How words are said to a screen reader: `polite` once it has finished
 * what it is saying, `assertive` at once, over it.
 */
type Politeness = "assertive" | "polite";

/** Marks a region of the announcer, with the politeness it says its words at. */
const REGION = "data-gom-announcer";

/** Says when a region takes its first words, in ms since the epoch. */
const READY_AT = "data-ready-at";

/**
 * How long a region is in the page before it takes words: a screen reader
 * can miss what is put in a region that it has only just met.
 */
const READY_AFTER_MS = 200;

/**
 * How long words stay in a region: long enough to be read, and not so long
 * that a person who reads the page line by line finds them at its end.
 */
const SAID_FOR_MS = 7000;

/** What hides a region from the eye and keeps it for a screen reader, as `sr-only` does. */
const HIDDEN = {
  border: "0",
  clipPath: "inset(50%)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: "0",
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

/** The page's body, when there is a page and it has one yet. */
function bodyOf(): Element | undefined {
  return "document" in globalThis
    ? (document.querySelector("body") ?? undefined)
    : undefined;
}

/**
 * A region that says what is added to it, and nothing else of what it
 * holds. It is a child of `body` that is a live region itself: what a
 * modal dialog spares when it hides the rest of the page.
 */
function regionIn(body: Element, politeness: Politeness): Element {
  const region = document.createElement("div");
  region.setAttribute(REGION, politeness);
  region.setAttribute(READY_AT, String(Date.now() + READY_AFTER_MS));
  region.setAttribute("role", "log");
  region.setAttribute("aria-live", politeness);
  region.setAttribute("aria-atomic", "false");
  region.setAttribute("aria-relevant", "additions");
  Object.assign(region.style, HIDDEN);
  body.append(region);
  return region;
}

/**
 * The region of `body` for `politeness`, made when the page has none. It
 * is found in the page, so that two copies of this module share it.
 */
function regionOf(body: Element, politeness: Politeness): Element {
  return (
    body.querySelector(`:scope > [${REGION}="${politeness}"]`) ??
    regionIn(body, politeness)
  );
}

/** Adds `words` to `region` as a line of its own, and takes the line out once it has been read. */
function say(region: Element, words: string): void {
  const line = document.createElement("div");
  line.textContent = words;
  region.append(line);
  setTimeout(() => {
    line.remove();
  }, SAID_FOR_MS);
}

/**
 * Puts the announcer's two regions in the page, one for each politeness,
 * unless they are there. Call it when the app starts in the browser, or
 * when what may announce is drawn, so that the regions are there before
 * the first words: words given to `announce` earlier wait 200 ms for
 * them. It draws nothing a person sees, and does nothing where there is
 * no page, as on a server.
 */
function mountAnnouncer(): void {
  const body = bodyOf();
  if (body !== undefined) {
    regionOf(body, "assertive");
    regionOf(body, "polite");
  }
}

/**
 * Says `words` to a screen reader, wherever the focus is, and leaves the
 * focus there. They are read also while a dialog or a sheet covers the
 * page, and read again when the same words are said again.
 *
 * @param words What is said, as plain text: markup is read out as it is
 *   written. Nothing is said of words that are empty or only spaces.
 * @param politeness `polite`, when left out, waits for the screen reader
 *   to finish what it is saying. `assertive` interrupts it: for a failure
 *   that a person must know of now.
 *
 * It does nothing where there is no page, as on a server.
 */
function announce(words: string, politeness: Politeness = "polite"): void {
  const body = bodyOf();
  if (body === undefined || words.trim() === "") {
    return;
  }
  mountAnnouncer();
  const region = regionOf(body, politeness);
  const wait = Number(region.getAttribute(READY_AT)) - Date.now();
  if (wait > 0) {
    setTimeout(() => {
      say(region, words);
    }, wait);
  } else {
    say(region, words);
  }
}

export { announce, mountAnnouncer };
export type { Politeness };
