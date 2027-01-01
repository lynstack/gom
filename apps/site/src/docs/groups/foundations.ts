import Checklist from "@docs/foundations/checklist.md";
import Color from "@docs/foundations/color.md";
import DesignPrinciples from "@docs/foundations/design-principles.md";
import type { DocGroup } from "@/docs/doc-page.ts";
import Elevation from "@docs/foundations/elevation.md";
import Language from "@docs/foundations/language.md";
import Motion from "@docs/foundations/motion.md";
import SizeAndShape from "@docs/foundations/size-and-shape.md";
import States from "@docs/foundations/states.md";
import Typography from "@docs/foundations/typography.md";

/** The pages of the docs under "Foundations", in their order. */
const FOUNDATIONS: DocGroup = {
  name: "Foundations",
  pages: [
    { Content: DesignPrinciples, slug: "foundations/design-principles" },
    { Content: Color, slug: "foundations/color" },
    { Content: Typography, slug: "foundations/typography" },
    { Content: SizeAndShape, slug: "foundations/size-and-shape" },
    { Content: Elevation, slug: "foundations/elevation" },
    { Content: Motion, slug: "foundations/motion" },
    { Content: States, slug: "foundations/states" },
    { Content: Language, slug: "foundations/language" },
    { Content: Checklist, slug: "foundations/checklist" },
  ],
};

export { FOUNDATIONS };
