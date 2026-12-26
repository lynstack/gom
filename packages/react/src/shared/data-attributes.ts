/**
 * Any `data-*` attribute, such as `data-testid`. It is set on the
 * component's root element (for an overlay, the element that holds its
 * content), and never replaces an attribute the component sets itself.
 */
type DataAttributes = Readonly<
  Record<`data-${string}`, boolean | number | string | undefined>
>;

/** Whether `entry` is an attribute whose name starts with `data-`. */
function isDataAttribute(
  entry: readonly [string, unknown],
): entry is readonly [`data-${string}`, boolean | number | string | undefined] {
  return entry[0].startsWith("data-");
}

/**
 * The `data-*` attributes among `props`, to spread on the root element
 * before the component's own attributes, so that an app's `data-part` or
 * `data-state` never takes the place of the component's.
 */
function dataAttributesOf(props: object): DataAttributes {
  return Object.fromEntries(
    Object.entries(props).filter((entry: readonly [string, unknown]) =>
      isDataAttribute(entry),
    ),
  );
}

export { dataAttributesOf };
export type { DataAttributes };
