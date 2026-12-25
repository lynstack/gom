/**
 * One stop of Tab for a row of tools, as WAI-ARIA's toolbar has it: the
 * arrows move the focus among them, and Tab leaves the row.
 */
import { movedTo, nearestTo } from "./roving-moves.ts";

/** What takes part in a row: a button, and a link. */
const TOOLS = "button, a[href]";

/**
 * What of a row, when it changes, changes which tools take the focus: a
 * tool that comes or goes, and one that an attribute or a class disables
 * or hides.
 */
const WATCHED: MutationObserverInit = {
  attributeFilter: ["class", "disabled", "hidden"],
  attributes: true,
  childList: true,
  subtree: true,
};

/** What says whether an element is drawn: the browser's own word, where it has one, and the element's boxes. */
interface Drawable {
  readonly checkVisibility?: () => boolean;
  readonly getClientRects: () => { readonly length: number };
}

/** Whether `element` is drawn: no style keeps it, or what holds it, out of the page. */
function isDrawn(element: Drawable): boolean {
  // Safari has `checkVisibility` from 17.4. Before it, what is not drawn
  // is what has no box.
  return element.checkVisibility?.() ?? element.getClientRects().length > 0;
}

/** The tools of `row`, in its order. */
function toolsOf(row: Element): readonly Element[] {
  return [...row.querySelectorAll(TOOLS)];
}

/**
 * The tools of `row` that can take the focus, in its order: each is in
 * the page, is not disabled, and no style hides it at this width. In a
 * row that is not drawn itself none can, so which would is all there is
 * to say: every tool that is not disabled. A page that lays nothing out,
 * as a test outside a browser has it, is such a row.
 */
function reachedOf(row: Element): readonly Element[] {
  const laidOut = isDrawn(row);
  return toolsOf(row).filter(
    (tool: Element) =>
      tool.isConnected &&
      !tool.matches(":disabled") &&
      (!laidOut || isDrawn(tool)),
  );
}

/**
 * Moves the focus to `tool`, when there is one. The focus leaves what has
 * it first, and `tool` takes it a turn later, as the two happen by Tab:
 * one after the other, and not one inside the other. What hears both in
 * one turn can undo one with the other, as two tooltips of Ark UI do: the
 * one that closes closes the one that opens.
 */
function focus(tool: Element | undefined): void {
  const from = tool?.ownerDocument.activeElement;
  if (!(tool instanceof HTMLElement)) {
    return;
  }
  if (from instanceof HTMLElement) {
    from.blur();
  }
  queueMicrotask(() => {
    tool.focus();
  });
}

/** Whether the focus is on `tool`, or nowhere: on the body, as a browser names what had it once that can no longer. */
function focusIsWith(tool: Element): boolean {
  const { activeElement, body } = tool.ownerDocument;
  return (
    activeElement === tool || activeElement === body || activeElement === null
  );
}

/** Makes `stop` the one tool of `row` that Tab stops at. */
function stopAt(row: Element, stop: Element | undefined): void {
  for (const tool of toolsOf(row)) {
    const tabIndex = tool === stop ? "0" : "-1";
    if (tool.getAttribute("tabindex") !== tabIndex) {
      tool.setAttribute("tabindex", tabIndex);
    }
  }
}

/** Gives `tool` the `tabindex` it had before the row took it: `written`, or none. */
function giveBack(tool: Element, written: string | undefined): void {
  if (written === undefined) {
    tool.removeAttribute("tabindex");
  } else {
    tool.setAttribute("tabindex", written);
  }
}

/**
 * Gives the focus to the tool of `row` nearest `held`, one that had the
 * focus and no longer can, or to `stop` when `held` has left the row.
 */
function handOn(row: Element, held: Element, stop: Element | undefined): void {
  const tools = toolsOf(row);
  const reached = reachedOf(row);
  const next = nearestTo(
    tools.indexOf(held),
    tools.map((tool: Element) => reached.includes(tool)),
  );
  focus(next === undefined ? stop : tools[next]);
}

/** Moves the focus as `event`, the press of a key on a tool of `row`, asks. */
function moveBy(row: Element, event: KeyboardEvent): void {
  const reached = reachedOf(row);
  const tool = reached.find((one: Element) => one === event.target);
  const chorded =
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
  if (tool === undefined || chorded) {
    return;
  }
  const to = movedTo(event.key, {
    at: reached.indexOf(tool),
    count: reached.length,
    rtl: getComputedStyle(row).direction === "rtl",
  });
  if (to !== undefined) {
    event.preventDefault();
    focus(reached[to]);
  }
}

/** What happens in a row, as the page tells it: what it names is what took the focus, lost it, or took a key. */
interface Told {
  readonly target: unknown;
}

/**
 * What a row holds of its tools: the `tabindex` that the app wrote on
 * each, to give back, and a watch on the box of each.
 */
interface Hold {
  /** Takes the tools that came, and gives back those that left. */
  readonly follow: () => void;
  /** Gives every tool back, as the app wrote it. */
  readonly release: () => void;
}

/**
 * The hold of `row` on its tools, which calls `changed` when the box of
 * one changes: a style may hide a tool, or show it, by a class of what
 * holds the row, or at a width of the screen or of a panel. Whichever it
 * is, the tool's box changes.
 */
function holdOf(row: Element, changed: () => void): Hold {
  const taken = new Map<Element, string | undefined>();
  // A page that no browser draws may have no such observer.
  const boxes =
    typeof ResizeObserver === "function"
      ? new ResizeObserver(changed)
      : undefined;

  return {
    follow: (): void => {
      for (const tool of toolsOf(row)) {
        if (!taken.has(tool)) {
          taken.set(tool, tool.getAttribute("tabindex") ?? undefined);
          boxes?.observe(tool);
        }
      }
      for (const [tool, written] of taken) {
        if (!row.contains(tool)) {
          giveBack(tool, written);
          boxes?.unobserve(tool);
          taken.delete(tool);
        }
      }
    },
    release: (): void => {
      boxes?.disconnect();
      for (const [tool, written] of taken) {
        giveBack(tool, written);
      }
      taken.clear();
    },
  };
}

/** What keeps a row: each is what the row does when the page tells it something. */
interface Keeper {
  /** A tool lost the focus. */
  readonly left: (event: Told) => void;
  /** The row leaves the page: each tool has the `tabindex` it had before the row took it. */
  readonly release: () => void;
  /** The tools came, went or changed. */
  readonly settle: () => void;
  /** A tool took the focus. */
  readonly took: (event: Told) => void;
}

/**
 * What keeps `row`, with what it remembers: the tool that has the focus,
 * and the one that had it last, which Tab comes back to.
 */
function keeperOf(row: Element): Keeper {
  let held: Element | undefined;
  let last: Element | undefined;
  const hold = holdOf(row, settle);

  function settle(): void {
    hold.follow();
    const reached = reachedOf(row);
    const stop = reached.find((tool: Element) => tool === last) ?? reached[0];
    stopAt(row, stop);
    if (held !== undefined && !reached.includes(held) && focusIsWith(held)) {
      handOn(row, held, stop);
    }
  }

  return {
    left: (event: Told): void => {
      // A tool that lost the focus because it can no longer take it
      // still holds it for the row, which hands it on.
      if (
        held === event.target &&
        held !== undefined &&
        reachedOf(row).includes(held)
      ) {
        held = undefined;
      }
    },
    release: hold.release,
    settle,
    took: (event: Told): void => {
      const tool = toolsOf(row).find((one: Element) => one === event.target);
      if (tool !== undefined) {
        held = tool;
        last = tool;
        settle();
      }
    },
  };
}

/**
 * Makes the buttons and the links of `row` one stop of Tab: the arrows
 * move the focus from one to the next, around the ends of the row, by
 * the way its text runs, and Home and End to its first and its last. Tab
 * comes back to the one that had the focus last, the first until then.
 * One that is disabled, or that a style hides, is passed; one that reads
 * as disabled with `aria-disabled` is reached. When the one that has the
 * focus is disabled, hidden or taken out, the focus goes to the nearest
 * that can take it, so that the keyboard never falls out of the row. It
 * sets `tabindex` on each, over the one the app wrote, and follows the
 * tools as they come, go and change: by an attribute, by a class, or by
 * a style that hides one at some width of the screen or of a panel.
 *
 * @returns What takes all of it back, to call when the row leaves the
 *   page: each tool then has the `tabindex` the app wrote on it, or none.
 */
function roveFocus(row: Element): () => void {
  const keeper = keeperOf(row);
  const keys = (event: Told): void => {
    if (event instanceof KeyboardEvent) {
      moveBy(row, event);
    }
  };
  const watcher = new MutationObserver(keeper.settle);
  watcher.observe(row, WATCHED);
  row.addEventListener("focusin", keeper.took);
  row.addEventListener("focusout", keeper.left);
  row.addEventListener("keydown", keys);
  keeper.settle();

  return (): void => {
    watcher.disconnect();
    row.removeEventListener("focusin", keeper.took);
    row.removeEventListener("focusout", keeper.left);
    row.removeEventListener("keydown", keys);
    keeper.release();
  };
}

export { roveFocus };
