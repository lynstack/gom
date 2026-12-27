import { FIRST_THEME } from "@/theme/theme-names.ts";
import { LostScreen } from "@/chrome/lost-screen.tsx";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_METADATA } from "@/site/metadata.ts";
import { SITE_NAME } from "@/site/site.ts";
import { SiteDocument } from "@/chrome/site-document.tsx";
import { WidePage } from "@/chrome/wide-page.tsx";

const metadata: Metadata = {
  ...SITE_METADATA,
  description: "This address leads to no page of the site.",
  title: { absolute: `Page not found · ${SITE_NAME}` },
};

/**
 * The page of every address that leads nowhere, whatever it names: a
 * document of its own, in the first theme, under the header of the site,
 * which is the way back. A static host serves it as `404.html`.
 */
function GlobalNotFound(): ReactNode {
  return (
    <SiteDocument theme={FIRST_THEME}>
      <WidePage lost theme={FIRST_THEME}>
        <LostScreen theme={FIRST_THEME} />
      </WidePage>
    </SiteDocument>
  );
}

export default GlobalNotFound;
export { metadata };
