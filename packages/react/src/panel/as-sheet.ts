import { isWideScreen } from "#src/shared/wide-screen.ts";
import { useState } from "react";

/** Whether a panel was open when it was last drawn, and which of its two kinds it was. */
interface Kept {
  readonly asSheet: boolean;
  readonly open: boolean;
}

/**
 * Whether a panel that is `open`, or not, is a sheet. It is asked of the
 * screen as the panel opens, whoever opens it, and kept until it opens
 * again: what is open is not drawn anew when the screen is turned, and
 * what closes leaves as what it was.
 */
function useAsSheet(open: boolean): boolean {
  const [kept, setKept] = useState<Kept>({ asSheet: false, open: false });
  if (open === kept.open) {
    return kept.asSheet;
  }
  const asSheet = open ? !isWideScreen() : kept.asSheet;
  setKept({ asSheet, open });
  return asSheet;
}

export { useAsSheet };
