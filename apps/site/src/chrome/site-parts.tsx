import { AREAS, addressesOf } from "@/docs/docs.ts";
import type { ReactElement, ReactNode } from "react";
import type { DocArea } from "@/docs/doc-page.ts";
import { HeaderLink } from "@/chrome/header-link.tsx";
import type { Theme } from "@/theme/themes.ts";

/** The link to the part `area`, which leads to its first page. */
function partLink(area: DocArea, theme: Theme): ReactElement {
  const addresses = addressesOf(area, theme);
  return (
    <HeaderLink
      href={addresses[0] ?? `/${theme}`}
      key={area.name}
      within={addresses}
    >
      {area.name}
    </HeaderLink>
  );
}

/**
 * The parts of the site that a reader comes for, which the header of a
 * wide screen has room for: the docs, then the components.
 */
function SiteParts(props: { readonly theme: Theme }): ReactNode {
  return (
    <nav aria-label="Site" className="hidden items-center md:flex">
      {AREAS.filter((area: DocArea) => !area.apart).map((area: DocArea) =>
        partLink(area, props.theme),
      )}
    </nav>
  );
}

export { SiteParts, partLink };
