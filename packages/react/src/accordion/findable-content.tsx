import type { ReactNode, RefObject } from "react";
import { useEffect, useLayoutEffect } from "react";

/** What FindableContent takes: its element, what opens it, and what Ark UI hands the part. */
type FindableContentProps = Readonly<Record<string, unknown>> & {
  readonly content: RefObject<HTMLDivElement | null>;
  /** Whether the browser may search it while it is closed. */
  readonly findable: boolean;
  readonly hidden?: boolean | undefined;
  /** Called when the browser found a word inside while it was closed, or was led there by a link. */
  readonly onFound: () => void;
};

/**
 * The element of the content of an item, which the browser's find in
 * page searches while it is closed, and opens. Ark UI hides it with
 * `hidden`, which is not searched. `hidden="until-found"` is, and React
 * writes `hidden` as a boolean alone, so it is set on the element. A
 * browser that does not know the value hides the element as before.
 */
function FindableContent(props: FindableContentProps): ReactNode {
  const { content, findable, onFound, ...given } = props;
  const { hidden } = given;

  useLayoutEffect(() => {
    if (hidden === true) {
      content.current?.setAttribute("hidden", findable ? "until-found" : "");
    }
  }, [content, findable, hidden]);

  useEffect(() => {
    const element = content.current;
    element?.addEventListener("beforematch", onFound);
    return (): void => {
      element?.removeEventListener("beforematch", onFound);
    };
  }, [content, onFound]);

  return <div {...given} />;
}

export { FindableContent };
