import { Kbd } from "#src/kbd/kbd.tsx";
import { KbdGroup } from "#src/kbd/kbd-group.tsx";
import type { ReactNode } from "react";

/** The keys of a shortcut, each as a key of its own. */
function shortcutKeys(shortcut: readonly string[]): ReactNode {
  return (
    <KbdGroup>
      {shortcut.map((name: string) => (
        <Kbd key={name}>{name}</Kbd>
      ))}
    </KbdGroup>
  );
}

/**
 * The words of the tooltip of a control that shows only an icon: its
 * `name`, and after it the keys that do the same, where it has some. The
 * keys go to a line of their own where the name leaves them no room.
 */
function namedKeys(
  name: string,
  shortcut: readonly string[] | undefined,
): ReactNode {
  return shortcut === undefined ? (
    name
  ) : (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
      {name}
      {shortcutKeys(shortcut)}
    </span>
  );
}

export { namedKeys, shortcutKeys };
