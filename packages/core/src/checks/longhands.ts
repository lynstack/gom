/**
 * The CSS properties that one declaration sets, so that a shorthand and a
 * longhand, or a physical name and a logical one, are seen to set one
 * property.
 */

/** The four sides of a box, as CSS names them by the direction of the text. */
const SIDES = ["block-start", "inline-end", "block-end", "inline-start"];

/** Each side by its physical name, as text that runs left to right places it. */
const PHYSICAL_SIDES: readonly (readonly [string, string])[] = [
  ["top", "block-start"],
  ["right", "inline-end"],
  ["bottom", "block-end"],
  ["left", "inline-start"],
];

/** Each corner by its physical name, with the logical one. */
const CORNERS: readonly (readonly [string, string])[] = [
  ["top-left", "start-start"],
  ["top-right", "start-end"],
  ["bottom-right", "end-end"],
  ["bottom-left", "end-start"],
];

/**
 * The names by which a property of a box's sides is set, each with the
 * logical longhands it sets: `padding`, `padding-inline` and
 * `padding-left` for `box("padding")`, `border-width` and
 * `border-top-width` for `box("border", "-width")`.
 */
function box(
  prefix: string,
  suffix = "",
): readonly (readonly [string, readonly string[]])[] {
  const side = (name: string): string => `${prefix}-${name}${suffix}`;
  return [
    [`${prefix}${suffix}`, SIDES.map((name: string) => side(name))],
    [side("block"), [side("block-start"), side("block-end")]],
    [side("inline"), [side("inline-start"), side("inline-end")]],
    ...PHYSICAL_SIDES.map(
      ([physical, logical]: readonly [string, string]) =>
        [side(physical), [side(logical)]] as const,
    ),
  ];
}

/**
 * The shorthands and the physical names that Tailwind writes, each as the
 * logical longhands it sets, so that `p-4` and `ps-2`, or `px-4` and
 * `pl-2`, are seen to set one side.
 */
const LONGHANDS: ReadonlyMap<string, readonly string[]> = new Map([
  ...box("padding"),
  ...box("margin"),
  ...box("inset"),
  ...box("border", "-width"),
  ...box("border", "-style"),
  ...box("border", "-color"),
  ...PHYSICAL_SIDES.map(
    ([physical, logical]: readonly [string, string]) =>
      [physical, [`inset-${logical}`]] as const,
  ),
  [
    "border-radius",
    CORNERS.map(
      ([, logical]: readonly [string, string]) => `border-${logical}-radius`,
    ),
  ],
  [
    "transition",
    ["property", "duration", "timing-function", "delay", "behavior"].map(
      (part: string) => `transition-${part}`,
    ),
  ],
  ...CORNERS.map(
    ([physical, logical]: readonly [string, string]) =>
      [`border-${physical}-radius`, [`border-${logical}-radius`]] as const,
  ),
]);

/** The longhands that a declaration of the property `name` sets: itself, when it is one. */
function longhandsOf(name: string): readonly string[] {
  return LONGHANDS.get(name) ?? [name];
}

export { longhandsOf };
