import { Content } from "@/chrome/content.tsx";
import type { ReactNode } from "react";
import { SiteFooter } from "@/chrome/site-footer.tsx";
import { SiteHeader } from "@/chrome/site-header.tsx";
import type { Theme } from "@/theme/themes.ts";

/**
 * A page under the header and over the foot, as wide as the screen lets
 * it be, with no navigation beside it: the first page of the site, and
 * the page of an address that leads nowhere, which is `lost`.
 */
function WidePage(props: {
  readonly children: ReactNode;
  readonly lost?: boolean;
  readonly theme: Theme;
}): ReactNode {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader lost={props.lost === true} theme={props.theme} />
      <Content className="flex flex-1 flex-col">{props.children}</Content>
      <SiteFooter theme={props.theme} />
    </div>
  );
}

export { WidePage };
