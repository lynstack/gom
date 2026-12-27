import {
  ComponentsPage,
  OVERVIEW_SAYS,
} from "@/components/components-page.tsx";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { addressOfComponents } from "@/docs/docs.ts";
import { metadataOf } from "@/site/metadata.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

const metadata: Metadata = metadataOf({
  description: OVERVIEW_SAYS,
  path: addressOfComponents(FIRST_THEME),
  title: "Components",
});

/** The overview of the components, in the theme that the address names. */
async function Components(props: ThemeParams): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return <ComponentsPage theme={theme} />;
}

export default Components;
export { metadata };
