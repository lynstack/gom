/**
 * The classes that every button that closes shares, a dialog's, a
 * sheet's and a banner's, without its measures and its color at rest,
 * which differ.
 */

/**
 * A button that closes what holds it, drawn as a ghost button: its
 * edge, transparent, which forced colors draws, its fill under the
 * pointer, its focus ring, how it gives under a press, and 44 px on a
 * coarse pointer.
 */
const CLOSES =
  "inline-flex shrink-0 cursor-pointer items-center justify-center border border-transparent [transition:color_150ms,background-color_150ms,scale_120ms_ease-out] hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:active:scale-97 pointer-coarse:size-11";

export { CLOSES };
