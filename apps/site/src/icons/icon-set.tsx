import { ALSO_CALLED, ICON_GROUPS } from "@/icons/icon-groups.ts";
import type {
  FilterLook,
  FilterWords,
  Filtered,
} from "@/filter/group-filter.tsx";
import { GroupFilter } from "@/filter/group-filter.tsx";
import { ICONS } from "@/icons/icons.generated.ts";
import type { IconName } from "@/icons/icon-groups.ts";
import { IconTile } from "@/icons/icon-tile.tsx";
import type { ListedIcon } from "@scripts/docs/lists.ts";
import type { ReactNode } from "react";
import { iconsOf } from "@/docs/doc-source.ts";

/** What the filter of the icons says. */
const WORDS: FilterWords = {
  hint: "Try another word, or bring an icon of your own: see Other icons.",
  many: "icons",
  one: "icon",
  placeholder: "Filter by name or by meaning",
};

/** How the page draws a group of icons: a part of its section, over tiles. */
const LOOK: FilterLook = {
  heading: "h3",
  headingClass: "text-base/7",
  listClass:
    "mt-3 grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(13rem,1fr))]",
  sectionClass: "mt-9",
};

/** What the icon stands for, without what it looks like, which its tile shows: `shows` has the two, on each side of a colon. */
function meansOf(shows: string): string {
  const means = shows.slice(shows.indexOf(": ") + ": ".length);
  return `${means.charAt(0).toUpperCase()}${means.slice(1)}`;
}

/** The icon `name` as the filter knows it, with its tile. `icon` is its row of the page's table. */
function filteredOf(name: IconName, icon: ListedIcon): Filtered {
  const [, Icon] =
    ICONS.find(([one]: (typeof ICONS)[number]) => one === name) ?? [];
  return {
    key: name,
    shown: (
      <IconTile
        component={icon.component}
        means={meansOf(icon.shows)}
        name={name}
      >
        {Icon === undefined ? undefined : <Icon className="size-6 shrink-0" />}
      </IconTile>
    ),
    words: `${name.replaceAll("-", " ")} ${name} ${icon.component} ${icon.shows} ${ALSO_CALLED.get(name) ?? ""}`,
  };
}

/**
 * What the tag `<Icons>` of the page `slug` draws: every icon of the set
 * under the heading of what it is for, with a field that filters them.
 * It stands in the place of the table that the page holds, which says
 * the same to a reader of the Markdown, and which it is drawn from.
 */
function IconSet(props: { readonly slug: string }): ReactNode {
  const listed = iconsOf(props.slug);
  const groups = ICON_GROUPS.map((group: (typeof ICON_GROUPS)[number]) => ({
    items: group.icons.flatMap((name: IconName) =>
      listed
        .filter((icon: ListedIcon) => icon.name === name)
        .map((icon: ListedIcon) => filteredOf(name, icon)),
    ),
    name: group.name,
  }));
  return (
    <div data-icon-set="">
      <p className="mt-5 leading-7">
        Select an icon to copy the line that imports it.
      </p>
      <GroupFilter groups={groups} look={LOOK} words={WORDS} />
    </div>
  );
}

export { IconSet };
