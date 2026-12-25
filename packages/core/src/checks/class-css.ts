/**
 * What the CSS that Tailwind writes holds of one class: its variants, its
 * rules, and what they declare.
 */

/**
 * The variants of a class, `sm:hover` of `sm:hover:bg-accent`: what is
 * before its last colon outside brackets.
 */
function conditionOf(className: string): string {
  let depth = 0;
  let last = 0;
  for (let at = 0; at < className.length; at += 1) {
    const char = className[at];
    if (char === "[") {
      depth += 1;
    } else if (char === "]") {
      depth -= 1;
    } else if (char === ":" && depth === 0) {
      last = at;
    }
  }
  return className.slice(0, last);
}

/** The block that opens at the brace `open` of `css`, to its closing brace. */
function blockAt(css: string, open: number): string {
  let depth = 0;
  for (let at = open; at < css.length; at += 1) {
    if (css[at] === "{") {
      depth += 1;
    } else if (css[at] === "}") {
      depth -= 1;
      if (depth === 0) {
        return css.slice(open, at + 1);
      }
    }
  }
  return css.slice(open);
}

/** Where each rule of `className` starts in `css`. A longer class that starts with it is another class. */
function rulesOf(css: string, className: string): readonly number[] {
  const selector = `.${className.replaceAll(/[^\w-]/gu, String.raw`\$&`)}`;
  const found: number[] = [];
  for (
    let at = css.indexOf(selector);
    at >= 0;
    at = css.indexOf(selector, at + 1)
  ) {
    if (!/[\w\\-]/u.test(css.charAt(at + selector.length))) {
      found.push(at);
    }
  }
  return found;
}

/** What the rules of `className` declare in `css`. A property declared twice keeps its last value. */
function declaredBy(
  css: string,
  className: string,
): ReadonlyMap<string, string> {
  const found = new Map<string, string>();
  for (const rule of rulesOf(css, className)) {
    const block = blockAt(css, css.indexOf("{", rule));
    for (const match of block.matchAll(
      /^\s*(?<name>[a-z-]+)\s*:\s*(?<value>[^;{}]+);/gmu,
    )) {
      const { name = "", value = "" } = match.groups ?? {};
      found.set(name, value.trim());
    }
  }
  return found;
}

/** The rules of each of `classes` in `css`, and no other rule. */
function rulesIn(css: string, classes: readonly string[]): string {
  return classes
    .flatMap((className: string) =>
      rulesOf(css, className).map((rule: number) => {
        const open = css.indexOf("{", rule);
        return css.slice(rule, open) + blockAt(css, open);
      }),
    )
    .join("\n");
}

export { conditionOf, declaredBy, rulesIn };
