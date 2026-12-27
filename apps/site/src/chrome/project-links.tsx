import { PACKAGE, REPOSITORY } from "@/site/site.ts";
import { AREAS } from "@/docs/docs.ts";
import type { DocArea } from "@/docs/doc-page.ts";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { githubIcon } from "@/chrome/icons.tsx";
import { iconButtonRecipe } from "@lynstack/gom-react/icon-button";
import { libraryVersion } from "@/site/version.ts";
import { partLink } from "@/chrome/site-parts.tsx";

/**
 * What the header of a wide screen says of the project, apart from what
 * a reader comes for: the part for who changes the library, the version
 * that the site draws, which leads to its package, and the repository.
 */
function ProjectLinks(props: { readonly theme: Theme }): ReactNode {
  const version = libraryVersion();
  return (
    <nav aria-label="Project" className="hidden items-center lg:flex">
      {AREAS.filter((area: DocArea) => area.apart).map((area: DocArea) =>
        partLink(area, props.theme),
      )}
      <a
        className="rounded-md px-2 py-1.5 font-mono text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        href={PACKAGE}
      >
        v{version}
        <span className="sr-only"> on npm</span>
      </a>
      <a
        aria-label="GitHub"
        className={iconButtonRecipe({ size: "sm" })}
        href={REPOSITORY}
      >
        {githubIcon()}
      </a>
    </nav>
  );
}

export { ProjectLinks };
