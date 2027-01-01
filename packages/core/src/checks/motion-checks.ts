/**
 * What a class may change over time: what the compositor draws without
 * laying the page out again, and a color. A size, a place or a shadow that
 * changes over time makes the page lay itself out or paint on every
 * frame.
 */

/** The properties a transition may name. */
const MAY_CHANGE = new Set([
  "opacity",
  "transform",
  "scale",
  "translate",
  "rotate",
  "color",
  "background-color",
  "border-color",
  "outline-color",
  "text-decoration-color",
  "fill",
  "stroke",
  // The stops of a gradient, which Tailwind names with its color utilities.
  "--tw-gradient-from",
  "--tw-gradient-via",
  "--tw-gradient-to",
]);

/** A word of the `transition` shorthand that is no property: an easing, or how a property may change. */
const NOT_A_PROPERTY = new Set([
  "allow-discrete",
  "ease",
  "ease-in",
  "ease-in-out",
  "ease-out",
  "linear",
  "normal",
  "step-end",
  "step-start",
]);

/** The items of a list written with commas, leaving those inside brackets, as in `cubic-bezier(0.3, 0, 0, 1)`. */
function itemsOf(list: string): readonly string[] {
  const items: string[] = [];
  let depth = 0;
  let item = "";
  for (const char of list) {
    if (char === "," && depth === 0) {
      items.push(item);
      item = "";
    } else {
      depth += Number(char === "(") - Number(char === ")");
      item += char;
    }
  }
  return [...items, item].map((written: string) => written.trim());
}

/**
 * The property that one item of the `transition` shorthand names: its
 * word that is no time, no easing and no function. `all` when it has
 * none, as CSS reads it.
 */
function propertyOf(item: string): string {
  const named = item
    .split(/\s+/u)
    .find(
      (word: string) =>
        /^-{0,2}[a-z]/u.test(word) &&
        !word.includes("(") &&
        !NOT_A_PROPERTY.has(word),
    );
  return named ?? "all";
}

/** Each property that a transition of `css` names, once, in its order. */
function transitionedProperties(css: string): readonly string[] {
  const named: string[] = [];
  for (const match of css.matchAll(
    /(?<![\w-])transition(?<longhand>-property)?\s*:\s*(?<value>[^;}]+)/gu,
  )) {
    const { longhand, value = "" } = match.groups ?? {};
    for (const item of itemsOf(value)) {
      named.push(longhand === undefined ? propertyOf(item) : item);
    }
  }
  return [...new Set(named)].filter((name: string) => !name.includes("("));
}

/**
 * The recipes that may change a width over time too, by name: a sidebar,
 * beside which the page must make room as it expands.
 */
const MAY_WIDEN = new Set(["sidebarRecipe"]);

/**
 * Each property that a transition of `css` names and that may not change
 * over time, empty when there is none. `all` is one: it names every
 * property.
 *
 * @param recipe The name of the recipe whose classes `css` holds, for the
 *   one that may change a width.
 */
function wrongTransitions(css: string, recipe?: string): readonly string[] {
  const widens = recipe !== undefined && MAY_WIDEN.has(recipe);
  return transitionedProperties(css).filter(
    (name: string) => !MAY_CHANGE.has(name) && !(widens && name === "width"),
  );
}

/** The properties that keyframes may set: a color would be painted again on every frame. */
const MAY_MOVE = new Set([
  "opacity",
  "transform",
  "scale",
  "translate",
  "rotate",
]);

/**
 * The keyframes that may set a height too, by name: the content of an
 * accordion, under which the page must make room as it opens.
 */
const MAY_GROW = new Set(["gom-accordion-in", "gom-accordion-out"]);

/** Whether the keyframes `name` may set `property`. */
function mayAnimate(name: string, property: string): boolean {
  return (
    MAY_MOVE.has(property) || (property === "height" && MAY_GROW.has(name))
  );
}

/**
 * Each property that the keyframes of `css` set and that may not be
 * animated, as `gom-sheet-in: height`, empty when there is none.
 */
function wrongKeyframes(css: string): readonly string[] {
  const wrong: string[] = [];
  for (const rule of css.matchAll(
    /@keyframes\s+(?<name>[\w-]+)\s*\{(?<steps>(?:[^{}]*\{[^{}]*\})*)/gu,
  )) {
    const { name = "", steps = "" } = rule.groups ?? {};
    for (const declared of steps.matchAll(
      /(?<=[{;]\s*)(?<property>-{0,2}[a-z][\w-]*)\s*:/gu,
    )) {
      const property = declared.groups?.["property"] ?? "";
      if (!mayAnimate(name, property)) {
        wrong.push(`${name}: ${property}`);
      }
    }
  }
  return [...new Set(wrong)];
}

export { transitionedProperties, wrongKeyframes, wrongTransitions };
