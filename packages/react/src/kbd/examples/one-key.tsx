import { Kbd } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** What not to do: a whole shortcut written as one key, which no keyboard has. */
function KbdOneKey(): ReactNode {
  return (
    <p className="text-sm/6">
      Press <Kbd>Ctrl + Shift + K</Kbd> to delete the line.
    </p>
  );
}

export { KbdOneKey };
