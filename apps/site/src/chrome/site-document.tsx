import "@/globals.css";

import { KeptMarks } from "@/chrome/kept-marks.tsx";
import { PLATFORM_SCRIPT } from "@/search/shortcut.ts";
import type { ReactNode } from "react";
import { ReadyMark } from "@/chrome/ready-mark.tsx";
import { SCHEME_SCRIPT } from "@/theme/scheme.ts";
import type { Theme } from "@/theme/themes.ts";
import { Toaster } from "@lynstack/gom-react/toast";
import { preload } from "react-dom";
import { themeStylesheet } from "@/theme/themes.ts";

/**
 * The files of the typeface that the first view of every page draws
 * its words in, the Latin letters at each weight, as the stylesheet
 * names them: the document asks for them at once, before the browser
 * has read the stylesheet and laid the page out, so that the first paint
 * of a page is in its own typeface. The letters that only Vietnamese has
 * are a file of their own for each weight, fetched when a page has them.
 */
const FIRST_FONTS: readonly string[] = [
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-400-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-500-normal.woff2",
    import.meta.url,
  ).pathname,
  new URL(
    "../../node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-600-normal.woff2",
    import.meta.url,
  ).pathname,
];

/**
 * The document of every page of the site, in `theme`: the library's
 * stylesheet, the theme's file as the library ships it, and the scheme,
 * which a script sets before the first paint, so that the server's
 * markup is the same in both, as a second sets the kind of machine. It
 * draws the one `Toaster` of the site, as an app's layout does: every
 * case and example of Toast shows its toasts there, and none draws one
 * of its own.
 */
function SiteDocument(props: {
  readonly children: ReactNode;
  readonly theme: Theme;
}): ReactNode {
  const { theme } = props;
  for (const font of FIRST_FONTS) {
    preload(font, { as: "font", crossOrigin: "anonymous", type: "font/woff2" });
  }
  return (
    <html data-theme={theme} lang="en" suppressHydrationWarning>
      <head>
        {/* A plain element of the head, which the document of another
            theme writes over: a sheet that the browser were left to keep
            would stay under the next one, and win over the first again. */}
        <style data-theme-sheet={theme}>{themeStylesheet(theme)}</style>
        <script>{SCHEME_SCRIPT}</script>
        <script>{PLATFORM_SCRIPT}</script>
      </head>
      <body>
        <KeptMarks />
        {props.children}
        <ReadyMark />
        <Toaster
          clearLabel="Clear all"
          closeLabel="Close"
          label="Notifications"
        />
      </body>
    </html>
  );
}

export { SiteDocument };
