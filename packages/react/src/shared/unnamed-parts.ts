/** The name of a part as the page carries it, in `data-part`: `helperText` is `helper-text`, as Ark UI writes it. */
function nameOnPage(part: string): string {
  return part.replaceAll(
    /[A-Z]/gu,
    (letter: string) => `-${letter.toLowerCase()}`,
  );
}

/**
 * The parts of `classes`, which a recipe returned, that no element of the
 * page carries by name: for each part, an element with that `data-part`
 * must wear the part's classes, with the app's own after them or none. A
 * test expects none, so that a part is found by its name, on the page and
 * in a test of an app.
 */
function unnamedParts(
  classes: Readonly<Record<string, string>>,
): readonly string[] {
  return Object.entries(classes)
    .filter(
      ([part, own]: readonly [string, string]) =>
        ![
          ...document.querySelectorAll(`[data-part="${nameOnPage(part)}"]`),
        ].some(
          (element: Element) =>
            element.getAttribute("class") === own ||
            element.getAttribute("class")?.startsWith(`${own} `) === true,
        ),
    )
    .map(([part]: readonly [string, string]) => part);
}

export { nameOnPage, unnamedParts };
