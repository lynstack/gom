import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** A key alone, and the keys of two shortcuts: a Kbd for each key. */
function KbdKeys(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Kbd>Esc</Kbd>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>B</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>
  );
}

export { KbdKeys };
