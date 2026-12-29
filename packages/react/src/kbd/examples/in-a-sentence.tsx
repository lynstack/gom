import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** A sentence that tells the user what to press. The keys stand on its line. */
function KbdInASentence(): ReactNode {
  return (
    <p className="max-w-80 text-sm/6">
      Press{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Enter</Kbd>
      </KbdGroup>{" "}
      to send, or <Kbd>Esc</Kbd> to go back to the list.
    </p>
  );
}

export { KbdInASentence };
