import { addressOfComponents, addressOfPage } from "@/docs/docs.ts";
import { COMPONENT_PAGES } from "@/docs/groups/components.ts";
import { HomeComponents } from "@/home/home-components.tsx";
import { HomeFeatures } from "@/home/home-features.tsx";
import { HomeHero } from "@/home/home-hero.tsx";
import { HomeName } from "@/home/home-name.tsx";
import { HomePart } from "@/home/home-part.tsx";
import { HomeSample } from "@/home/home-sample.tsx";
import type { ReactNode } from "react";
import type { Theme } from "@/theme/themes.ts";

/** A form as an app writes it, and what an app gets from the library. */
function reasons(theme: Theme): ReactNode {
  return (
    <>
      <HomePart
        heading="Write the form, not the plumbing"
        more={{
          href: addressOfPage("start/installation", theme),
          words: "Install it",
        }}
        says="This is the whole file, running beside its own code. The label, the error and the colors come with the components."
      >
        <HomeSample />
      </HomePart>
      <HomePart
        heading="What you get"
        more={{
          href: addressOfPage("start/introduction", theme),
          words: "Read the introduction",
        }}
        says="The decisions that an app would otherwise make screen by screen, made once and tested."
      >
        <HomeFeatures />
      </HomePart>
    </>
  );
}

/** A few of the components, and what the name means. */
function rest(theme: Theme): ReactNode {
  return (
    <>
      <HomePart
        heading={`${COMPONENT_PAGES.length} components, one family`}
        more={{ href: addressOfComponents(theme), words: "All components" }}
        says="Actions, forms, feedback, overlays, data display and navigation. Here is one of each."
      >
        <HomeComponents theme={theme} />
      </HomePart>
      <HomePart
        heading="Why it is called Gốm"
        says="A Vietnamese word, and a second one inside it."
      >
        <HomeName />
      </HomePart>
    </>
  );
}

/**
 * Where a reader starts, in `theme`: what Gốm is and how to install it,
 * over its components at work, then a form as an app writes it, what an
 * app gets, a few of the components, and what the name means.
 */
function HomePage(props: { readonly theme: Theme }): ReactNode {
  const { theme } = props;
  return (
    <main>
      <HomeHero theme={theme} />
      {reasons(theme)}
      {rest(theme)}
    </main>
  );
}

export { HomePage };
