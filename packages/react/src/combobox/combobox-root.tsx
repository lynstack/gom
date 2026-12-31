"use client";

import { linksOf, rulesOf } from "./combobox-links.ts";
import { Combobox as Ark } from "@ark-ui/react/combobox";
import type { ComboboxCore } from "./combobox-state.ts";
import { ComboboxField } from "./combobox-field.tsx";
import { PartRoot } from "#src/shared/part-root.tsx";
import type { ReactNode } from "react";
import { collectionOf } from "./combobox-rows.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useComboboxView } from "./use-combobox-view.ts";
import { useFoundSaid } from "./use-found-said.ts";
import { useMemo } from "react";

/** The distance of the list from its box, in px. */
const GAP = 4;

/**
 * The body that a Combobox and a MultiCombobox share, on Ark UI's
 * Combobox, which positions the list, moves through it with the keyboard
 * and closes it. The text of the input and what it finds are held here.
 */
function ComboboxRoot(props: { readonly core: ComboboxCore }): ReactNode {
  const { core } = props;
  const view = useComboboxView(core);
  const { state } = view;
  const collection = useMemo(() => collectionOf(state.rows), [state.rows]);
  const rules = rulesOf(core, view.id);
  const links = linksOf(core, state);
  const { onOpenChange, onValueChange } = links;
  useFoundSaid(core, state);

  return (
    <Ark.Root
      aria-disabled={rules["aria-disabled"]}
      asChild
      className={view.classNames.root}
      closeOnSelect={rules.closeOnSelect}
      collection={collection}
      disabled={rules.disabled}
      ids={rules.ids}
      inputBehavior={links.inputBehavior}
      inputValue={links.inputValue}
      invalid={rules.invalid}
      lazyMount
      loading={rules.loading}
      multiple={rules.multiple}
      onOpenChange={onOpenChange}
      onValueChange={onValueChange}
      open={links.open}
      openOnClick
      positioning={{ gutter: GAP, placement: "bottom-start", sameWidth: false }}
      readOnly={rules.readOnly}
      selectionBehavior="preserve"
      translations={rules.translations}
      unmountOnExit
      value={links.value}
    >
      <PartRoot app={dataAttributesOf(core.field)}>
        <ComboboxField view={view} />
      </PartRoot>
    </Ark.Root>
  );
}

export { ComboboxRoot };
