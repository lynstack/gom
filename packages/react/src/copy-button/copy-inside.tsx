import type { ReactElement, ReactNode } from "react";
import { AlertIcon } from "#src/icons/alert.tsx";
import { CheckIcon } from "#src/icons/check.tsx";
import { CopyIcon } from "#src/icons/copy.tsx";
import type { Result } from "./use-copied.ts";

/** What a copy button may show: what it does, or what came of its last press. */
type Shown = Result | "idle";

/** What a CopyInside takes: what the button shows, and the words of each thing it may show. */
interface CopyInsideProps {
  readonly classNames: Readonly<Record<"content" | "indicator", string>>;
  /** The icon of what the button does. */
  readonly icon: Readonly<ReactElement> | undefined;
  readonly labelHidden: boolean;
  readonly shown: Shown;
  readonly words: Readonly<Record<Shown, string>>;
}

/**
 * What is drawn in the button, one over the other. The words that it
 * copied keep their room from the start, so that the button is as wide
 * before a press as after it. Those of a failure, which is rare, are
 * drawn only then, and may make it wider.
 */
function drawnIn(shown: Shown, labelHidden: boolean): readonly Shown[] {
  if (labelHidden) {
    return [shown];
  }
  return shown === "failed" ? ["idle", "copied", "failed"] : ["idle", "copied"];
}

/** What stands in a copy button: an icon, with its words unless they are hidden, for what it shows now. */
function CopyInside(props: CopyInsideProps): ReactNode {
  const { classNames, icon, labelHidden, shown, words } = props;
  const icons = {
    copied: <CheckIcon />,
    failed: <AlertIcon />,
    idle: icon ?? <CopyIcon />,
  };
  return (
    <span className={classNames.content} data-part="content">
      {drawnIn(shown, labelHidden).map((look: Shown) => (
        <span
          className={classNames.indicator}
          data-hidden={look === shown ? undefined : ""}
          data-part="indicator"
          key={look}
        >
          {icons[look]}
          {labelHidden ? undefined : words[look]}
        </span>
      ))}
    </span>
  );
}

export { CopyInside };
