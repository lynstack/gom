"use client";

import { THEME_NAMES, labelOf, lookOf } from "@/theme/theme-names.ts";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { SchemeControl } from "@/theme/scheme-control.tsx";
import { Select } from "@lynstack/gom-react/select";
import type { SelectOption } from "@lynstack/gom-react/select";
import type { Theme } from "@/theme/theme-names.ts";
import { useRouter } from "next/navigation";

/** Each theme, with a dot in its main color. */
const THEMES: readonly SelectOption<Theme>[] = THEME_NAMES.map(
  (theme: Theme) => ({
    icon: (
      <span
        aria-hidden="true"
        className={`${lookOf(theme)} size-4 rounded-full border border-transparent bg-primary`}
      />
    ),
    label: labelOf(theme),
    value: theme,
  }),
);

/**
 * Whether the theme was just changed here: the page of the other theme
 * is another address, whose showcase then takes the focus back, so that
 * a person goes on from where they were.
 */
let changedHere = false;

/**
 * The look of the page, changed from the showcase itself: the theme,
 * which is the first page at another address, opened where the reader
 * is, and the color scheme, light, dark or the system's.
 */
function LookSwitch(props: { readonly theme: Theme }): ReactNode {
  const router = useRouter();
  const themes = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (changedHere) {
      changedHere = false;
      themes.current?.focus({ preventScroll: true });
    }
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <Select
        className="w-32"
        label="Theme"
        labelHidden
        onValueChange={(theme: Theme) => {
          changedHere = true;
          router.push(`/${theme}`, { scroll: false });
        }}
        options={THEMES}
        ref={themes}
        size="compact"
        value={props.theme}
      />
      <SchemeControl labelHidden size="compact" />
    </div>
  );
}

export { LookSwitch };
