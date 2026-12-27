import { PACKAGE, REPOSITORY } from "@/site/site.ts";
import { addressOfComponents, addressOfPage } from "@/docs/docs.ts";
import { arrowRightIcon, githubIcon, outIcon } from "@/chrome/icons.tsx";
import { InstallCard } from "@/home/install-card.tsx";
import Link from "next/link";
import type { ReactNode } from "react";
import { Showcase } from "@/home/showcase/showcase.tsx";
import type { Theme } from "@/theme/themes.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { libraryVersion } from "@/site/version.ts";

const LINK =
  "rounded-sm font-medium text-foreground underline decoration-input underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const OUT =
  "inline-flex items-center gap-1.5 rounded-sm py-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:py-2.5";

/** Where a reader goes first: to install it, or to see what it holds. */
function waysIn(theme: Theme): ReactNode {
  return (
    <div className="mt-9 flex flex-wrap gap-3">
      <Link
        className={buttonRecipe({ size: "lg", variant: "primary" })}
        href={addressOfPage("start/installation", theme)}
      >
        Get started
        {arrowRightIcon()}
      </Link>
      <Link
        className={buttonRecipe({ size: "lg", variant: "outline" })}
        href={addressOfComponents(theme)}
      >
        Browse components
      </Link>
    </div>
  );
}

/** What Gốm is, in a sentence, and the ways into the site. */
function pitch(theme: Theme): ReactNode {
  return (
    <div>
      <p className="text-sm font-semibold text-primary">
        The design system of the lynstack apps
      </p>
      <h1 className="mt-4 text-4xl/12 font-semibold tracking-tight text-balance sm:text-5xl/15 xl:text-6xl/18">
        Shaped once, used everywhere.
      </h1>
      <p className="mt-6 max-w-xl text-lg/8 text-muted-foreground">
        Tokens, themes, recipes and accessible React components, built on Ark UI
        and Tailwind CSS. They look and behave as one family in every app, in
        light and dark mode, in English and in Vietnamese.
      </p>
      {waysIn(theme)}
    </div>
  );
}

/** Where the project is read outside the site, and the version that the site renders. */
function project(): ReactNode {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 px-1 text-[0.8125rem]/5 text-muted-foreground">
      <a className={OUT} href={REPOSITORY}>
        {githubIcon()}
        GitHub
      </a>
      <a className={OUT} href={PACKAGE}>
        npm
        {outIcon()}
      </a>
      <span className="ms-auto font-mono text-xs">
        v{libraryVersion()} · MIT
      </span>
    </p>
  );
}

/** What the library needs of an app, and where the rest of the setup is read. */
function needs(theme: Theme): ReactNode {
  return (
    <p className="border-t border-border px-4 py-3 text-[0.8125rem]/5 text-muted-foreground">
      Needs React 19 and Tailwind CSS 4.{" "}
      <Link className={LINK} href={addressOfPage("start/installation", theme)}>
        Installation guide
      </Link>
    </p>
  );
}

/** How to install it, over where the project is read outside the site. */
function install(theme: Theme): ReactNode {
  return (
    <div>
      <InstallCard>{needs(theme)}</InstallCard>
      {project()}
    </div>
  );
}

/**
 * The top of the first page: what Gốm is and how to install it, over
 * its components at work, on a wash of the theme's own color.
 */
function HomeHero(props: { readonly theme: Theme }): ReactNode {
  const { theme } = props;
  return (
    <div className="border-b border-border bg-[radial-gradient(60%_32rem_at_85%_0%,--alpha(var(--color-primary)/10%),transparent)]">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-14 px-4 pt-12 pb-16 sm:px-6 lg:gap-16 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_26rem]">
          {pitch(theme)}
          {install(theme)}
        </div>
        <Showcase theme={theme} />
      </div>
    </div>
  );
}

export { HomeHero };
