import type { ReactNode } from "react";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { WidePage } from "@/chrome/wide-page.tsx";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** The first page of the site: under the header, as wide as the screen lets it be. */
async function HomeLayout(
  props: ThemeParams & { readonly children: ReactNode },
): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return <WidePage theme={theme}>{props.children}</WidePage>;
}

export default HomeLayout;
