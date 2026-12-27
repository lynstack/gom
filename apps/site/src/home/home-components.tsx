import { ComponentCard } from "@/components/component-card.tsx";
import { OnSight } from "@/lazy/on-sight.tsx";
import type { ReactNode } from "react";
import { SeenCase } from "@/home/seen-case.tsx";
import { Skeleton } from "@lynstack/gom-react/skeleton";
import type { Theme } from "@/theme/themes.ts";
import { thumbnailOf } from "@/components/thumbnail.tsx";

/**
 * The components that the first page shows a card of: one of each group
 * of the navigation, in its order. One that is rendered live is named
 * in `SEEN` (`seen-case.tsx`), which loads its code.
 */
const SELECTED: readonly string[] = [
  "button",
  "text-field",
  "banner",
  "dialog",
  "avatar",
  "tabs",
];

/** A case that loads when its card is about to be seen, in the place of a skeleton that stands there until then. */
function onSight(component: string, name: string): ReactNode {
  return (
    <OnSight
      className="flex w-full flex-wrap items-center justify-center gap-3"
      fallback={<Skeleton className="w-40" shape="box" size="md" />}
    >
      <SeenCase component={component} name={name} />
    </OnSight>
  );
}

/** A card for each of the selected components, in `theme`. */
function HomeComponents(props: { readonly theme: Theme }): ReactNode {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SELECTED.map((name: string) => (
        <li className="min-w-0" key={name}>
          <ComponentCard
            slug={`components/${name}`}
            theme={props.theme}
            thumbnail={thumbnailOf(`components/${name}`, onSight)}
          />
        </li>
      ))}
    </ul>
  );
}

export { HomeComponents };
