import { FIRST_THEME } from "@/theme/theme-names.ts";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_METADATA } from "@/site/metadata.ts";
import { SiteDocument } from "@/chrome/site-document.tsx";
import { WidePage } from "@/chrome/wide-page.tsx";

const metadata: Metadata = SITE_METADATA;

/**
 * The document of the address with no theme, where the public arrives:
 * a host imports one theme, so each page is under one, and the first
 * page of the site is drawn here too, in the first.
 */
function RootLayout(props: { readonly children: ReactNode }): ReactNode {
  return (
    <SiteDocument theme={FIRST_THEME}>
      <WidePage theme={FIRST_THEME}>{props.children}</WidePage>
    </SiteDocument>
  );
}

export default RootLayout;
export { metadata };
