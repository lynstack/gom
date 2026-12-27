import type { ReactElement, ReactNode } from "react";
import {
  entriesPicture,
  serverPicture,
  typesPicture,
} from "@/home/feature-code.tsx";
import {
  themesPicture,
  touchPicture,
  vietnamesePicture,
} from "@/home/feature-pictures.tsx";
import { ThemeScopes } from "@/theme/theme-scope.tsx";

/** One thing that an app gets from the library: its name, what it means, and a picture of it. */
interface Feature {
  readonly name: string;
  readonly picture: () => ReactNode;
  readonly says: string;
}

/** What an app gets, in the order the page shows it. */
const FEATURES: readonly Feature[] = [
  {
    name: "Themes you already know",
    picture: themesPicture,
    says: "The color tokens are shadcn/ui’s, in OKLCH, for light and dark mode. A theme is one CSS file, and a test measures the contrast of every pair in it.",
  },
  {
    name: "Built for touch and keyboard",
    picture: touchPicture,
    says: "Every control is at least 44 px on a touch screen, shows a focus ring for the keyboard, and works without a pointer. axe runs on every state of every component.",
  },
  {
    name: "Vietnamese is a first language",
    picture: vietnamesePicture,
    says: "Every component is rendered and tested with Vietnamese diacritics, set in Be Vietnam Pro. No tone mark is clipped.",
  },
  {
    name: "Load only what you import",
    picture: entriesPicture,
    says: "Each component has an entry point of its own and the package has no root export, so your bundle holds the components you use.",
  },
  {
    name: "Server-first",
    picture: serverPicture,
    says: "A recipe is a plain function, so a server renders with it. A component that needs the browser says so with “use client”. Your Tailwind writes the styles: no runtime CSS.",
  },
  {
    name: "Mistakes fail to compile",
    picture: typesPicture,
    says: "A variant is a union of literals and a label is required, so a wrong prop is a type error, for you and for the coding agent that writes the call.",
  },
];

/** One feature as a card: its picture on the ground of an example, over its name and what it means. */
function cardOf(feature: Feature): ReactElement {
  return (
    <li
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card"
      key={feature.name}
    >
      <div
        aria-hidden="true"
        className="flex h-44 items-center justify-center overflow-hidden border-b border-border bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-5"
      >
        {feature.picture()}
      </div>
      <div className="p-5">
        <h3 className="font-semibold">{feature.name}</h3>
        <p className="mt-1.5 text-sm/6 text-muted-foreground">{feature.says}</p>
      </div>
    </li>
  );
}

/**
 * What an app gets from the library, each as a card with a picture of
 * its point, with the rules that let the first picture show each theme
 * beside the other.
 */
function HomeFeatures(): ReactNode {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <ThemeScopes />
      {FEATURES.map((feature: Feature) => cardOf(feature))}
    </ul>
  );
}

export { HomeFeatures };
