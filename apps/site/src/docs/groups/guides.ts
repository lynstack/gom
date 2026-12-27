import Accessibility from "@docs/guides/accessibility.md";
import BrowserSupport from "@docs/guides/browser-support.md";
import DarkMode from "@docs/guides/dark-mode.md";
import type { DocGroup } from "@/docs/doc-page.ts";
import Forms from "@docs/guides/forms.md";
import Icons from "@docs/guides/icons.md";
import Patterns from "@docs/guides/patterns.md";
import ServerRendering from "@docs/guides/server-rendering.md";
import Styling from "@docs/guides/styling.md";
import Theming from "@docs/guides/theming.md";

/** The pages of the docs under "Guides", in their order: how an app does one thing with the library. */
const GUIDES: DocGroup = {
  name: "Guides",
  pages: [
    { Content: Theming, slug: "guides/theming" },
    { Content: DarkMode, slug: "guides/dark-mode" },
    { Content: Forms, slug: "guides/forms" },
    { Content: Styling, slug: "guides/styling" },
    { Content: Icons, slug: "guides/icons" },
    { Content: Accessibility, slug: "guides/accessibility" },
    { Content: BrowserSupport, slug: "guides/browser-support" },
    { Content: ServerRendering, slug: "guides/server-rendering" },
    { Content: Patterns, slug: "guides/patterns" },
  ],
};

export { GUIDES };
