"use client";

import { FIRST_THEME, THEME_NAMES } from "@/theme/theme-names.ts";
import type { Theme } from "@/theme/theme-names.ts";
import { useParams } from "next/navigation";

/**
 * The theme of the page a person is on, as its address names it, for
 * what is drawn in the browser where no page hands it one. The first
 * theme where the address names none.
 */
function useTheme(): Theme {
  const named = useParams<{ readonly theme?: string }>()?.theme;
  return THEME_NAMES.find((theme: Theme) => theme === named) ?? FIRST_THEME;
}

export { useTheme };
