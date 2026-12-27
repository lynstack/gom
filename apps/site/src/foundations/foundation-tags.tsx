import { ControlSizes } from "@/foundations/control-sizes.tsx";
import { ControlStates } from "@/foundations/control-states.tsx";
import { Corners } from "@/foundations/corners.tsx";
import type { MDXComponents } from "mdx/types";
import { MotionSamples } from "@/foundations/motion-samples.tsx";
import type { Theme } from "@/theme/themes.ts";
import { TouchTarget } from "@/foundations/touch-target.tsx";
import { TypeScale } from "@/foundations/type-scale.tsx";
import { TypeSpecimen } from "@/foundations/type-specimen.tsx";
import { colorTags } from "@/foundations/color-tags.tsx";

/**
 * What draws each tag that a page of the foundations writes beside its
 * Markdown, a picture of what the page states: those of the colors
 * (`colorTags`), `<TypeSpecimen />` and `<TypeScale />` on Typography,
 * `<ControlSizes />`, `<TouchTarget />` and `<Corners />` on Size and
 * shape, `<MotionSamples />` on Motion, and `<ControlStates />` on
 * States. The pictures of the colors are drawn in `theme`, the page's.
 */
function foundationTags(theme: Theme): MDXComponents {
  return {
    ...colorTags(theme),
    ControlSizes,
    ControlStates,
    Corners,
    MotionSamples,
    TouchTarget,
    TypeScale,
    TypeSpecimen,
  };
}

export { foundationTags };
