"use client";

import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import type { CommandPaletteProps } from "./command-palette-props.ts";
import { PaletteWindow } from "./palette-window.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import { Portal } from "@ark-ui/react/portal";
import type { ReactNode } from "react";
import { commandPaletteRecipe } from "@lynstack/gom-core/command-palette";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useControlId } from "#src/shared/field-ids.ts";

/** The classes of each part, which no prop changes. */
const CLASS_NAMES = commandPaletteRecipe();

/** The window itself, with the app's data attributes under Ark UI's own. */
function contentOf(props: CommandPaletteProps, id: string): ReactNode {
  return (
    <ArkDialog.Content asChild className={CLASS_NAMES.content}>
      <PartRoot app={dataAttributesOf(props)}>
        <PaletteWindow classNames={CLASS_NAMES} id={id} props={props} />
      </PartRoot>
    </ArkDialog.Content>
  );
}

/**
 * A command palette: a modal window with an input, where the user types a
 * few letters of a command or of a page, and Enter runs it or goes there.
 * While it is open, the page behind it cannot be clicked, scrolled or
 * reached with the keyboard. When it closes, what was typed is dropped,
 * and focus returns to the element that had it. It is in the DOM only
 * while it is open.
 */
function CommandPalette(props: CommandPaletteProps): ReactNode {
  const id = useControlId(props.id);
  return (
    <ArkDialog.Root
      aria-label={props.label}
      finalFocusEl={props.finalFocus}
      initialFocusEl={() => document.querySelector<HTMLElement>(`[id="${id}"]`)}
      lazyMount
      onOpenChange={(details: { readonly open: boolean }) => {
        props.onOpenChange(details.open);
      }}
      open={props.open}
      unmountOnExit
    >
      <Portal>
        <ArkDialog.Backdrop className={CLASS_NAMES.backdrop} />
        <ArkDialog.Positioner className={CLASS_NAMES.positioner}>
          {contentOf(props, id)}
        </ArkDialog.Positioner>
      </Portal>
    </ArkDialog.Root>
  );
}

export { CommandPalette };
