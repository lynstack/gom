import type { ReactNode } from "react";
import { shortcutKeys } from "#src/shared/named-keys.tsx";

/** What a MenuShortcut takes: the keys, when the item has some, and the class of the part. */
interface MenuShortcutProps {
  readonly className: string;
  readonly keys: readonly string[] | undefined;
}

/** The keys that do what an item does, at its end, which a screen reader does not read. */
function MenuShortcut(props: MenuShortcutProps): ReactNode {
  return (
    props.keys !== undefined && (
      <span aria-hidden="true" className={props.className} data-part="shortcut">
        {shortcutKeys(props.keys)}
      </span>
    )
  );
}

export { MenuShortcut };
