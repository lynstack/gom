import { FIRST_THEME } from "@/theme/theme-names.ts";
import { HomePage } from "@/home/home-page.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_SAYS } from "@/site/site.ts";
import { metadataOf } from "@/site/metadata.ts";

const metadata: Metadata = metadataOf({ description: SITE_SAYS, path: "/" });

/** The first page of the site, at the address with no theme, in the first theme. */
function Home(): ReactNode {
  return <HomePage theme={FIRST_THEME} />;
}

export default Home;
export { metadata };
