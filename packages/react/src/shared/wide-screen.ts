/** A screen of 640 px or more, `sm` in Tailwind. */
const WIDE = "(min-width: 40rem)";

/**
 * Whether the screen is wide now. It asks the browser, so it is called
 * in what only the browser runs, as what floats is about to appear.
 */
function isWideScreen(): boolean {
  return matchMedia(WIDE).matches;
}

export { isWideScreen };
