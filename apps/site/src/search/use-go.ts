"use client";

import { usePathname, useRouter } from "next/navigation";
import type { SearchResult } from "@/search/search-entry.ts";
import { addressOf } from "@/site/site.ts";
import { useTheme } from "@/theme/use-theme.ts";

/** How the search leads to a result, in the theme of the page a person is on. */
interface Go {
  /** Goes to `result`. */
  readonly go: (result: SearchResult) => void;
  /** The address of `result` as a link writes it, for a press that opens it in a tab of its own. */
  readonly hrefOf: (result: SearchResult) => string;
}

/**
 * How the search leads to a result, in the theme of the page a person
 * is on.
 */
function useGo(): Go {
  const theme = useTheme();
  const page = usePathname();
  const router = useRouter();
  return {
    go: (result: SearchResult): void => {
      const address = `/${theme}${result.address}`;
      const [path = "", anchor] = address.split("#");
      if (path === page && anchor !== undefined) {
        // A heading of the page a person is on: the page hears its
        // address change, and shows the view that holds the heading.
        globalThis.location.hash = anchor;
      } else {
        router.push(address);
      }
    },
    hrefOf: (result: SearchResult): string =>
      addressOf(`/${theme}${result.address}`),
  };
}

export { useGo };
export type { Go };
