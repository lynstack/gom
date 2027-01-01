/**
 * What an app imports as `@lynstack/gom-react/color`: the color math of
 * the core, which is plain TypeScript and needs no component. An app
 * checks with it a color that its user or its settings give, before the
 * color takes the place of a token.
 */
export {
  alphaOf,
  contrast,
  inSrgbGamut,
  isColor,
  over,
  sameColor,
} from "@lynstack/gom-core/color";
