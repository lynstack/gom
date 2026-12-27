import { HomePage } from "@/home/home-page.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_SAYS } from "@/site/site.ts";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { metadataOf } from "@/site/metadata.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** The first page in any theme is listed at the address with no theme, where the public arrives. */
const metadata: Metadata = metadataOf({ description: SITE_SAYS, path: "/" });

/** The first page of the site, in the theme that the address names. */
async function Home(props: ThemeParams): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return <HomePage theme={theme} />;
}

export default Home;
export { metadata };
