"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { Drawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import type { ReactNode } from "react";
import { sheetRecipe } from "@lynstack/gom-core/sheet";

import type { SheetProps } from "./sheet-props.ts";
import { SheetWindow } from "./sheet-window.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";

/**
 * Lets go of the sheet whose `id` is `content`, when a pull left it
 * where the finger did: it then slides back up. Ark UI's Drawer does so
 * itself only for a sheet that tells no one of the pull, and forgets a
 * pull when the pointer is cancelled, which is what it is told here.
 */
function letGo(content: string): void {
  const sheet = document.querySelector<HTMLElement>(`[id="${content}"]`);
  if (sheet?.dataset["dragging"] !== undefined) {
    document.dispatchEvent(new PointerEvent("pointercancel"));
  }
}

/**
 * Gives what a Sheet calls when it asks the app to close it. An app that
 * was asked and keeps `open` has the sheet whose `id` is `content` back
 * where it rests, if a pull had moved it.
 */
function useSlideBack(content: string, open: boolean): () => void {
  const [asked, setAsked] = useState(0);

  useEffect(() => {
    if (asked > 0 && open) {
      letGo(content);
    }
  }, [asked, content, open]);

  // Draws the sheet again with what the app answers.
  return useCallback(() => {
    setAsked((times: number) => times + 1);
  }, []);
}

/** What a SheetGiven takes: every prop that the app gave, as one. */
interface SheetGivenProps {
  readonly given: SheetProps;
}

/** A sheet, for a component that hands on what its app gave it, the data attributes among it. */
function SheetGiven(props: SheetGivenProps): ReactNode {
  const { given } = props;
  const { initialFocus, onEscapeKeyDown, onOpenChange } = given;
  const own = useId();
  const content = given.id ?? own;
  const asked = useSlideBack(content, given.open);
  const classNames = sheetRecipe({ classNames: { content: given.className } });

  return (
    <Drawer.Root
      closeOnInteractOutside={given.closeOnOutsideClick ?? true}
      finalFocusEl={given.finalFocus}
      ids={{ content }}
      initialFocusEl={() =>
        initialFocus?.() ??
        document.querySelector<HTMLElement>(`[id="${content}"]`)
      }
      lazyMount
      onEscapeKeyDown={onEscapeKeyDown}
      onOpenChange={(details: { readonly open: boolean }) => {
        // Ark UI's Drawer tells of a close twice: when a person asks for
        // it, and again once the sheet has left.
        if (details.open !== given.open) {
          asked();
          onOpenChange(details.open);
        }
      }}
      open={given.open}
      role={given.role ?? "dialog"}
      unmountOnExit
    >
      <Portal>
        <Drawer.Backdrop className={classNames.backdrop} />
        <SheetWindow
          app={dataAttributesOf(given)}
          classNames={classNames}
          closeLabel={given.closeLabel}
          description={given.description}
          title={given.title}
          windowRef={given.ref}
        >
          {given.children}
        </SheetWindow>
      </Portal>
    </Drawer.Root>
  );
}

export { SheetGiven };
