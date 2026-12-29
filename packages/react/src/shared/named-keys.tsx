import type { ReactNode } from "react";

/**
 * The words of the tooltip of a control that shows only an icon: its
 * `name`, and after it, lighter and never broken over two lines, the keys
 * that do the same, where it has some. The keys are no `<kbd>`: an app may
 * draw every one of those as a key of its own, in colors that cannot be
 * read here, and the tooltip is hidden from a screen reader anyway.
 */
function namedKeys(name: string, shortcut: string | undefined): ReactNode {
  return (
    <>
      {name}
      {shortcut !== undefined && (
        <span className="ms-2 font-normal whitespace-nowrap">{shortcut}</span>
      )}
    </>
  );
}

export { namedKeys };
