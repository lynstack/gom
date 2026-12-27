import type { ReactNode } from "react";

/** The name of what holds the content of a page, which the link that skips the header points at. */
const CONTENT = "content";

/**
 * What holds the content of a page, under the header: where the link
 * that skips the header leads, which gives it the focus.
 */
function Content(props: {
  readonly children: ReactNode;
  readonly className: string;
}): ReactNode {
  return (
    <div
      className={`${props.className} outline-none`}
      id={CONTENT}
      tabIndex={-1}
    >
      {props.children}
    </div>
  );
}

export { CONTENT, Content };
