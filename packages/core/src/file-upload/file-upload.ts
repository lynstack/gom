import { COLUMN, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a file upload, under the name Ark UI gives it where it has
 * one. `root` is the column: the `label`, the `dropzone`, the `errorText`
 * and the `itemGroup` of the files. The `dropzone` holds the native
 * input, `hiddenInput`, its dashed `edge`, an `icon` whose `arrow` rises,
 * and the `text`: the `trigger`, which is the words to press, the
 * `dropText`, and the `helperText` with the limits.
 *
 * An `item` is one file: its `itemPreview`, and its `itemContent`, with
 * the `itemName`, cut where `itemNameStart` ends and never in
 * `itemNameEnd`, over the `itemText`, a line with an `itemIndicator` once
 * it is done and the `itemDetail`, or the `itemErrorText`. `itemActions` holds its buttons.
 */
type FileUploadPart =
  | "root"
  | "label"
  | "dropzone"
  | "hiddenInput"
  | "edge"
  | "icon"
  | "arrow"
  | "text"
  | "trigger"
  | "dropText"
  | "helperText"
  | "errorText"
  | "itemGroup"
  | "item"
  | "itemPreview"
  | "itemContent"
  | "itemName"
  | "itemNameStart"
  | "itemNameEnd"
  | "itemText"
  | "itemIndicator"
  | "itemDetail"
  | "itemErrorText"
  | "itemActions";

/** The size of the area: `md` is a column, `sm` one row, 64 px tall. */
type FileUploadSize = "sm" | "md";

/** The options of the file upload recipe. */
interface FileUploadRecipeProps {
  /**
   * The size of the area: `md` is a column, and `sm` one row, 64 px tall.
   *
   * @default "md"
   */
  readonly size?: FileUploadSize | undefined;
  /**
   * Hides the label visually: it stays available to screen readers.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Whether the area takes no file. It is dimmed with the label, and the
   * files are not: one can still be removed.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /**
   * Whether an error stands under the area: its edge is in `destructive`.
   *
   * @default false
   */
  readonly invalid?: boolean | undefined;
  /**
   * Whether the upload of an item failed: its preview is in
   * `destructive`.
   *
   * @default false
   */
  readonly failed?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on `root`
   * and on `item`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<FileUploadPart> | undefined;
}

/** What a part is as opaque as while the area takes no file. */
const DIM = "opacity-50";

/**
 * The class names of each part of a file upload: a label, an area to
 * press and to drop files on, and the files under it. The area is a
 * `<label>` that holds a native `<input type="file">`. Set
 * `data-dragging` on it while files are dragged over it. Its edge is an
 * `<svg>` with a `<rect>`, since each browser dashes a border in its own
 * way: its corner is that of the area less its line.
 */
const fileUploadRecipe: SlotRecipe<FileUploadPart, FileUploadRecipeProps> = sva(
  {
    base: {
      arrow:
        "size-5 [transition:translate_150ms_ease-out] motion-safe:group-data-dragging:-translate-y-0.5",
      dropText: "pointer-coarse:hidden",
      dropzone:
        "group relative flex items-center rounded-2xl bg-card text-card-foreground [transition:background-color_150ms] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring data-dragging:bg-primary/10",
      edge: "pointer-events-none absolute inset-px size-[calc(100%-2px)] overflow-visible [stroke-dasharray:5_5] [stroke-linecap:round] [transition:color_150ms] group-hover:text-primary group-data-dragging:text-primary group-data-dragging:[stroke-dasharray:none]",
      errorText: WORDS.errorText,
      helperText: "text-xs/4.5 text-balance text-muted-foreground",
      hiddenInput: "sr-only",
      icon: "flex shrink-0 items-center justify-center bg-primary/10 text-primary [transition:background-color_150ms,color_150ms] group-data-dragging:bg-primary group-data-dragging:text-primary-foreground",
      item: "flex items-center gap-3 border-t border-border p-3 first:border-t-0",
      itemActions: "-me-1 flex shrink-0 items-center",
      // Its width is what the row leaves it: a long name never makes the
      // column of an app wider, as its own width would in a grid.
      itemContent: "flex w-0 flex-1 flex-col gap-0.5",
      itemDetail: "min-w-0 truncate",
      itemErrorText: "text-xs/4.5 wrap-anywhere text-destructive",
      // A list that holds no file draws no card.
      itemGroup:
        "mt-1.5 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground empty:hidden",
      itemIndicator: "size-3.5 shrink-0 stroke-[2.5] text-success-foreground",
      // The whole name, which no eye sees, is placed in it.
      itemName: "relative flex min-w-0 font-medium whitespace-pre",
      itemNameEnd: "shrink-0 select-none",
      itemNameStart: "truncate select-none",
      itemPreview:
        "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg",
      // As tall with a bar alone as with words, so that the name stays in its place.
      itemText:
        "flex min-h-4.5 items-center gap-1 text-xs/4.5 text-muted-foreground tabular-nums",
      root: COLUMN,
      text: "flex min-w-0 flex-col gap-0.5 wrap-anywhere",
      trigger:
        "font-medium text-primary underline-offset-4 group-hover:underline",
    },
    defaultVariants: {
      disabled: false,
      failed: false,
      invalid: false,
      labelHidden: false,
      size: "md",
    },
    slots: [
      "root",
      "label",
      "dropzone",
      "hiddenInput",
      "edge",
      "icon",
      "arrow",
      "text",
      "trigger",
      "dropText",
      "helperText",
      "errorText",
      "itemGroup",
      "item",
      "itemPreview",
      "itemContent",
      "itemName",
      "itemNameStart",
      "itemNameEnd",
      "itemText",
      "itemIndicator",
      "itemDetail",
      "itemErrorText",
      "itemActions",
    ],
    variants: {
      disabled: {
        false: { dropzone: "cursor-pointer" },
        // The pointer passes it by: what is dropped there falls beside it.
        true: { dropzone: `pointer-events-none ${DIM}`, label: DIM },
      },
      failed: {
        false: { itemPreview: "bg-muted text-muted-foreground" },
        true: { itemPreview: "bg-destructive/10 text-destructive" },
      },
      invalid: {
        false: { edge: "text-input" },
        true: { edge: "text-destructive" },
      },
      labelHidden: {
        false: { label: WORDS.label },
        true: { label: HIDDEN_LABEL.label },
      },
      size: {
        md: {
          dropzone: "flex-col gap-3 px-6 py-7 text-center",
          icon: "size-11 rounded-xl",
        },
        sm: { dropzone: "gap-3 p-3", icon: "size-10 rounded-lg" },
      },
    },
  },
);

export { fileUploadRecipe };
export type { FileUploadPart, FileUploadRecipeProps, FileUploadSize };
