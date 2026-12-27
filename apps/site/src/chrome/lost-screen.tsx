import Link from "next/link";
import type { ReactNode } from "react";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import type { Theme } from "@/theme/themes.ts";
import { addressOfComponents } from "@/docs/docs.ts";
import { buttonRecipe } from "@lynstack/gom-react/button";
import { lostIcon } from "@/chrome/icons.tsx";

/** The ways back into the site, in `theme`: links that look like buttons, the main one first. */
function waysBack(theme: Theme): ReactNode {
  return (
    <>
      <Link className={buttonRecipe({ variant: "primary" })} href={`/${theme}`}>
        Go to the first page
      </Link>
      <Link
        className={buttonRecipe({ variant: "secondary" })}
        href={addressOfComponents(theme)}
      >
        Browse the components
      </Link>
    </>
  );
}

/**
 * What stands in the place of a page that an address does not find: what
 * happened, and the ways back into the site, in `theme`.
 */
function LostScreen(props: { readonly theme: Theme }): ReactNode {
  return (
    <main className="flex flex-1 flex-col">
      <StatusScreen
        actions={waysBack(props.theme)}
        description="This address leads to no page of the site. Check the link, search the docs, or start from the first page."
        icon={lostIcon()}
        title="Page not found"
      />
    </main>
  );
}

export { LostScreen };
