import { Appearance } from "@/theme/appearance.tsx";
import { ProjectLinks } from "@/chrome/project-links.tsx";
import type { ReactNode } from "react";
import { Search } from "@/search/search.tsx";
import type { Theme } from "@/theme/themes.ts";
import { ThemeLooks } from "@/theme/theme-looks.tsx";
import { addressOf } from "@/site/site.ts";

/** What the end of the header takes: the theme of the page, and whether the page is one that an address found. */
interface HeaderEndProps {
  /**
   * Whether the address of the page names no page of the site. There is
   * then no page to show in another theme, and the header offers the
   * color scheme alone.
   */
  readonly lost: boolean;
  readonly theme: Theme;
}

/** The end of the header: the search, what it says of the project, and how the site looks. */
function HeaderEnd(props: HeaderEndProps): ReactNode {
  return (
    <div className="ms-auto flex items-center gap-1 sm:gap-2">
      <Search index={addressOf("/search.json")} />
      <ProjectLinks theme={props.theme} />
      <ThemeLooks />
      <Appearance theme={props.lost ? undefined : props.theme} />
    </div>
  );
}

export { HeaderEnd };
export type { HeaderEndProps };
