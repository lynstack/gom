import { ProjectLinks } from "@/chrome/project-links.tsx";
import type { ReactNode } from "react";
import { SchemeSwitch } from "@/theme/scheme-switch.tsx";
import { Search } from "@/search/search.tsx";
import type { Theme } from "@/theme/themes.ts";
import { ThemeSwitch } from "@/theme/theme-switch.tsx";
import { addressOf } from "@/site/site.ts";

/** What the end of the header takes: the theme of the page, and whether the page is one that an address found. */
interface HeaderEndProps {
  /**
   * Whether the address of the page names no page of the site. There is
   * then no page to show in another theme, and the header has no switch
   * of theme.
   */
  readonly lost: boolean;
  readonly theme: Theme;
}

/** The end of the header: the search, what it says of the project, and the switches of theme and scheme. A phone has no room for the themes, which are in its sheet. */
function HeaderEnd(props: HeaderEndProps): ReactNode {
  return (
    <div className="ms-auto flex items-center gap-1 sm:gap-2">
      <Search index={addressOf("/search.json")} />
      <ProjectLinks theme={props.theme} />
      {props.lost ? undefined : (
        <div className="max-sm:hidden">
          <ThemeSwitch current={props.theme} />
        </div>
      )}
      <SchemeSwitch />
    </div>
  );
}

export { HeaderEnd };
export type { HeaderEndProps };
