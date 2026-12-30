"use client";

import { Combobox as Ark } from "@ark-ui/react/combobox";
import { ComboboxList } from "./combobox-list.tsx";
import type { ComboboxView } from "./combobox-view.ts";
import { Portal } from "@ark-ui/react/portal";
import type { ReactNode } from "react";

/** The panel itself, which Ark UI hands what it says of it. */
function contentOf(view: ComboboxView): ReactNode {
  return (
    <Ark.Content asChild className={view.classNames.content}>
      <ComboboxList view={view} />
    </Ark.Content>
  );
}

/**
 * The panel of a combobox where the screen places it, at the end of the
 * page, while it is open: under its box, or above it where there is no
 * room.
 */
function ComboboxPanel(props: { readonly view: ComboboxView }): ReactNode {
  return (
    <Portal>
      <Ark.Positioner className={props.view.classNames.positioner}>
        {contentOf(props.view)}
      </Ark.Positioner>
    </Portal>
  );
}

export { ComboboxPanel };
