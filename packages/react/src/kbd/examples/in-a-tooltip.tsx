import { Kbd, KbdGroup } from "@lynstack/gom-react/kbd";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Tooltip } from "@lynstack/gom-react/tooltip";

/** A button whose tooltip names its shortcut: the keys take the tooltip's colors. */
function KbdInATooltip(): ReactNode {
  const words = (
    <span className="inline-flex items-center gap-2">
      Send now
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Enter</Kbd>
      </KbdGroup>
    </span>
  );
  return (
    <Tooltip content={words}>
      <Button aria-keyshortcuts="Control+Enter" variant="primary">
        Send
      </Button>
    </Tooltip>
  );
}

export { KbdInATooltip };
