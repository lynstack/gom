import { ColorContrast } from "@/foundations/color-contrast.tsx";
import { ColorTokens } from "@/foundations/color-tokens.tsx";
import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { ThemesCompared } from "@/foundations/themes-compared.tsx";

/**
 * What draws each tag that the page of the colors writes beside its
 * Markdown: `<ColorTokens />` and `<ColorContrast />`, in `theme`, the
 * page's, and `<ThemesCompared />`.
 */
function colorTags(theme: Theme): MDXComponents {
  function colorTokens(): ReactNode {
    return <ColorTokens theme={theme} />;
  }
  function colorContrast(): ReactNode {
    return <ColorContrast theme={theme} />;
  }
  return {
    ColorContrast: colorContrast,
    ColorTokens: colorTokens,
    ThemesCompared,
  };
}

export { colorTags };
