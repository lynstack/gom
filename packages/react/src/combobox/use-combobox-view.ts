"use client";

import type { ComboboxCore } from "./combobox-state.ts";
import type { ComboboxView } from "./combobox-view.ts";
import { comboboxRecipe } from "@lynstack/gom-core/combobox";
import { useComboboxState } from "./combobox-state.ts";
import { useControlId } from "#src/shared/field-ids.ts";
import { useRef } from "react";
import { useWholeText } from "./whole-text.ts";

/** What a combobox is drawn from: its state, its classes and its ids. */
function useComboboxView(core: ComboboxCore): ComboboxView {
  const { field } = core;
  const id = useControlId(field.id);
  const input = useRef<HTMLInputElement>(null);
  const whole = useWholeText(input);
  const state = useComboboxState(core, whole);
  const classNames = comboboxRecipe({
    classNames: { root: field.className },
    labelHidden: field.labelHidden,
    multiple: core.removeLabel !== undefined,
    size: field.size,
  });
  return { classNames, core, id, input, state, whole };
}

export { useComboboxView };
