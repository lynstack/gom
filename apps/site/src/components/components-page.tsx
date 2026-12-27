import type { DocGroup, DocPage } from "@/docs/doc-page.ts";
import type {
  Filtered,
  FilteredGroup,
} from "@/components/components-filter.tsx";
import { leadOf, titleOf } from "@/docs/doc-source.ts";
import { COMPONENT_GROUPS } from "@/docs/groups/components.generated.ts";
import { ComponentCard } from "@/components/component-card.tsx";
import { ComponentsFilter } from "@/components/components-filter.tsx";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";
import { thumbnailOf } from "@/components/thumbnail.tsx";

/** What the overview says first, and of itself. */
const OVERVIEW_SAYS =
  "Every component of the library, grouped by what it is for. Each card shows the component itself, rendered in the theme and color scheme of the page.";

/** The component of `page` as the filter knows it, with its card in `theme`. */
function filteredOf(page: DocPage, theme: Theme): Filtered {
  const { slug } = page;
  return {
    card: (
      <ComponentCard slug={slug} theme={theme} thumbnail={thumbnailOf(slug)} />
    ),
    says: leadOf(slug),
    slug,
    title: titleOf(slug),
  };
}

/** The groups of the components, in the order of the navigation, each component with its card in `theme`. */
function groupsIn(theme: Theme): readonly FilteredGroup[] {
  return COMPONENT_GROUPS.map((group: DocGroup) => ({
    components: group.pages.map((page: DocPage) => filteredOf(page, theme)),
    name: group.name,
  }));
}

/**
 * The overview of the components, in `theme`: each one as a card under
 * the heading of its group, in the order of the navigation, under a
 * field that filters them.
 */
function ComponentsPage(props: { readonly theme: Theme }): ReactNode {
  return (
    <main>
      <p className="text-sm font-semibold text-primary">Components</p>
      <h1 className="mt-3 text-4xl/11 font-semibold tracking-tight">
        All components
      </h1>
      <p className="mt-4 max-w-2xl text-lg/8 text-muted-foreground">
        {OVERVIEW_SAYS}
      </p>
      <ComponentsFilter groups={groupsIn(props.theme)} />
    </main>
  );
}

export { ComponentsPage, OVERVIEW_SAYS };
