import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** The keys of the list, named for the eye: a screen reader meets them as those of a combobox. */
function keys(): ReactNode {
  return (
    <p
      aria-hidden="true"
      className="flex items-center gap-1.5 pointer-coarse:hidden"
    >
      <KbdGroup>
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
      </KbdGroup>
      to move
      <Kbd className="ms-2">Enter</Kbd>
      to open
    </p>
  );
}

/**
 * The last row of the search: `count`, how many results there are, which
 * the palette says to a screen reader itself, and the keys of the list.
 */
function searchFoot(count: string): ReactNode {
  return (
    <>
      <span className="flex-auto">{count}</span>
      {keys()}
    </>
  );
}

export { searchFoot };
