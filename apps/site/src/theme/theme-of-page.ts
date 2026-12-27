import type { Theme } from "@/theme/themes.ts";
import { isTheme } from "@/theme/themes.ts";
import { notFound } from "next/navigation";

/** What Next.js hands a page or a layout under a theme: the theme that the address names. */
interface ThemeParams {
  readonly params: Promise<{ readonly theme: string }>;
}

/**
 * The theme that the address of a page names. An address that names no
 * theme of the library has no page.
 */
async function themeOfPage(props: ThemeParams): Promise<Theme> {
  const { theme } = await props.params;
  if (!isTheme(theme)) {
    notFound();
  }
  return theme;
}

export { themeOfPage };
export type { ThemeParams };
