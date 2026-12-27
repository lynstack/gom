import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_METADATA } from "@/site/metadata.ts";
import { SiteDocument } from "@/chrome/site-document.tsx";
import { THEMES } from "@/theme/themes.ts";
import type { Theme } from "@/theme/themes.ts";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** The site is built once for each theme, as a host imports one. */
function generateStaticParams(): { readonly theme: Theme }[] {
  return THEMES.map((one: Theme) => ({ theme: one }));
}

/**
 * An address under a theme that names nothing the site was built for,
 * no theme, no page of the docs, no case, has no page: it is not found.
 * It holds for every route under this layout.
 */
export const dynamicParams = false;

const metadata: Metadata = SITE_METADATA;

/** The document of every page under a theme, in the theme that the address names. */
async function ThemeLayout(
  props: ThemeParams & { readonly children: ReactNode },
): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return <SiteDocument theme={theme}>{props.children}</SiteDocument>;
}

export default ThemeLayout;
export { generateStaticParams, metadata };
