/**
 * The layer of what floats over the page: a dialog, a sheet, the scrim
 * behind either, a menu, the list of a select, a popover and a tooltip.
 * Of two on it, the one drawn later in the page is in front, so what
 * opens from a dialog is over it. It
 * is `--z-overlay` of the stylesheet, 50 unless a host sets another, for
 * a host whose own bar must stay under it.
 */
const LAYER = "z-(--z-overlay)";

/**
 * The layer of the toasts, one step over what floats: the place they
 * stand in is drawn before what opens later, and is still in front of it,
 * a scrim too. It is `--z-toast` of the stylesheet, 60 unless a host
 * sets another, which must stay over `--z-overlay`.
 */
const TOAST_LAYER = "z-(--z-toast)";

export { LAYER, TOAST_LAYER };
