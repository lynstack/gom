/**
 * Ark UI makes the panel of a combobox itself the list, which may hold
 * options alone. A component that shows more in its panel draws the list
 * inside it, as in Ark UI's next major version, and shares out what Ark UI
 * says of the one between the two.
 */
/** What Ark UI says of its panel that is said of the list inside it. */
const OF_THE_LIST: ReadonlySet<string> = new Set([
  "role",
  "aria-busy",
  "aria-labelledby",
  "aria-multiselectable",
]);

/** The attributes of `given` that are said of the list, or the others. */
function sharedOut(
  given: Readonly<Record<string, unknown>>,
  ofTheList: boolean,
): Readonly<Record<string, unknown>> {
  return Object.fromEntries(
    Object.entries(given).filter(
      ([name]: readonly [string, unknown]) =>
        OF_THE_LIST.has(name) === ofTheList,
    ),
  );
}

export { sharedOut };
