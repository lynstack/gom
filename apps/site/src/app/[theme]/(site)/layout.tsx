import { Content } from "@/chrome/content.tsx";
import type { ReactNode } from "react";
import { SiteFooter } from "@/chrome/site-footer.tsx";
import { SiteHeader } from "@/chrome/site-header.tsx";
import { SiteNav } from "@/chrome/site-nav.tsx";
import type { Theme } from "@/theme/themes.ts";
import type { ThemeParams } from "@/theme/theme-of-page.ts";
import { themeOfPage } from "@/theme/theme-of-page.ts";

/** The navigation as a wide screen has it: beside the page, where it stays while the page scrolls. */
function sidebarOf(theme: Theme): ReactNode {
  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 overflow-y-auto py-10 pe-2 lg:block">
      <SiteNav label="Pages" lists="the-part" theme={theme} />
    </aside>
  );
}

/** A page of the docs, or of the cases of a component: under the header, beside the navigation. */
async function DocsLayout(
  props: ThemeParams & { readonly children: ReactNode },
): Promise<ReactNode> {
  const theme = await themeOfPage(props);
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader theme={theme} />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-10 px-4 sm:px-6 xl:gap-14">
        {sidebarOf(theme)}
        <Content className="flex min-w-0 flex-1 flex-col py-10">
          {props.children}
        </Content>
      </div>
      <SiteFooter theme={theme} />
    </div>
  );
}

export default DocsLayout;
