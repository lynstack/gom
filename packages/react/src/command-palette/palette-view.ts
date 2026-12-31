import type { CommandPaletteItem } from "./command-palette-item.ts";
import type { CommandPalettePart } from "@lynstack/gom-core/command-palette";
import type { CommandPaletteProps } from "./command-palette-props.ts";
import type { PaletteState } from "./palette-state.ts";

/** What each part of a command palette is drawn from. */
interface PaletteView {
  readonly classNames: Readonly<Record<CommandPalettePart, string>>;
  /** The id of the input, which that of the list is made from. */
  readonly id: string;
  readonly props: CommandPaletteProps;
  readonly state: PaletteState;
}

/** The id of the list of the palette whose input has `id`. */
function listId(id: string): string {
  return `${id}-list`;
}

/** The items that can be selected, in the order they are shown. */
function enabledIn(state: PaletteState): readonly CommandPaletteItem[] {
  return state.items.filter(
    (item: CommandPaletteItem) => item.disabled !== true,
  );
}

export { enabledIn, listId };
export type { PaletteView };
