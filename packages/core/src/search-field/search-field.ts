import { INPUT, LINE, SIZES, TYPED } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { FieldSize } from "#src/parts/field-parts.ts";
import { LATE } from "#src/parts/late.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a search field. `root` holds the `icon`, a magnifying glass,
 * the native `input`, and the `spinner`, which stands at its end while
 * the results are on their way. Ark UI names the `root` and the `input`.
 */
type SearchFieldPart = "root" | "icon" | "input" | "spinner";

/** The height of a search field: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px tall. */
type SearchFieldSize = FieldSize;

/** The options of the search field recipe. */
interface SearchFieldRecipeProps {
  /**
   * The height of the field: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: SearchFieldSize | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<SearchFieldPart> | undefined;
}

/** A recipe that takes what a search field's takes, and gives each of its parts its classes. */
type SearchFieldRecipe = SlotRecipe<SearchFieldPart, SearchFieldRecipeProps>;

/**
 * The class names of each part of a search field: an input on a fill,
 * with no edge, since its icon and its placeholder say what it is. It is
 * styled as focused when the input has the focus, and as disabled when
 * the input has the `disabled` attribute.
 */
const searchFieldRecipe: SearchFieldRecipe = sva({
  base: {
    icon: "pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-muted-foreground",
    // The edge is transparent, so that forced colors draws it.
    input: `${TYPED} ${INPUT} ${LINE} w-full border-transparent bg-muted ps-9 pe-3`,
    root: "relative min-w-0 has-disabled:opacity-50",
    // Before the button that the browser draws to empty a search, on the
    // fill of the field, so that a long text ends under it.
    spinner: `pointer-events-none absolute inset-y-px end-8 flex items-center bg-muted ps-2 text-muted-foreground ${LATE}`,
  },
  defaultVariants: { size: "md" },
  slots: ["root", "icon", "input", "spinner"],
  variants: {
    size: {
      compact: { input: SIZES.compact },
      md: { input: SIZES.md },
    },
  },
});

export { searchFieldRecipe };
export type { SearchFieldPart, SearchFieldRecipeProps, SearchFieldSize };
