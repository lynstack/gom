import { describe, expect, it, vi } from "vitest";

import { isWideScreen } from "./wide-screen.ts";

describe(isWideScreen, () => {
  it.each([[true], [false]])(
    "says %s, as the browser answers of a screen of 640 px or more",
    (matches: boolean) => {
      const ask = vi.fn<(query: string) => Partial<MediaQueryList>>(() => ({
        matches,
      }));
      vi.stubGlobal("matchMedia", ask);

      expect(isWideScreen()).toBe(matches);
      expect(ask).toHaveBeenCalledExactlyOnceWith("(min-width: 40rem)");
    },
  );
});
