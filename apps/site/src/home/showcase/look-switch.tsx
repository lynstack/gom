"use client";

import { choiceOf, choose, useSchemeChoice } from "@/theme/scheme-choice.ts";
import { useEffect, useRef } from "react";
import type { Choice } from "@/theme/scheme-choice.ts";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import type { Theme } from "@/theme/theme-names.ts";
import { useRouter } from "next/navigation";

const THEMES: readonly { readonly label: string; readonly value: Theme }[] = [
  { label: "Teal", value: "teal" },
  { label: "Jade", value: "jade" },
  { label: "Violet", value: "violet" },
];

const SCHEMES: readonly { readonly label: string; readonly value: Choice }[] = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "System", value: "system" },
];

/**
 * Whether the theme was just changed here: the page of the other theme
 * is another address, whose showcase then takes the focus back, so that
 * the arrow keys go on from where they were.
 */
let changedHere = false;

/**
 * The look of the page, changed from the showcase itself: the theme,
 * which is the first page at another address, opened where the reader
 * is, and the color scheme, light, dark or the system's.
 */
function LookSwitch(props: { readonly theme: Theme }): ReactNode {
  const router = useRouter();
  const scheme = useSchemeChoice();
  const themes = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (changedHere) {
      changedHere = false;
      themes.current
        ?.closest("fieldset")
        ?.querySelector<HTMLElement>("input:checked")
        ?.focus();
    }
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <SegmentedControl
        label="Theme"
        labelHidden
        onValueChange={(theme: Theme) => {
          changedHere = true;
          router.push(`/${theme}`, { scroll: false });
        }}
        options={THEMES}
        ref={themes}
        size="sm"
        value={props.theme}
      />
      <SegmentedControl
        label="Color scheme"
        labelHidden
        onValueChange={(value: Choice) => {
          choose(choiceOf(value));
        }}
        options={SCHEMES}
        size="sm"
        value={scheme}
      />
    </div>
  );
}

export { LookSwitch };
