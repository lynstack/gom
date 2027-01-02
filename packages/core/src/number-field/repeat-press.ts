/** How long a button is held before its action repeats, in ms. */
const HELD_AFTER = 400;

/** How often the action of a button that is held repeats, in ms. */
const REPEATS_EVERY = 70;

/** What a button that repeats while it is held does with each event of the browser. */
interface RepeatingPress {
  /** For `click`. */
  readonly click: (event: { readonly detail: number }) => void;
  /** For `pointerdown`. */
  readonly start: (event: { readonly button: number }) => void;
  /** For `pointerup`, `pointerleave` and `pointercancel`, and for when the button leaves the page. */
  readonly stop: () => void;
}

/**
 * Runs `act` for each press on a button, and again and again while it is
 * held: after 400 ms, then every 70 ms, until it is let go, the pointer
 * leaves it, or `act` answers `false`, which says that it did nothing. A
 * press by the keyboard or by a screen reader runs it once.
 */
function repeatPress(act: () => boolean): RepeatingPress {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let repeated = false;

  function repeat(): void {
    repeated = true;
    timer = act() ? setTimeout(repeat, REPEATS_EVERY) : undefined;
  }
  function stop(): void {
    clearTimeout(timer);
  }

  return {
    click: (event: { readonly detail: number }): void => {
      // The click that ends a hold is no press of its own. That of a key
      // or of a screen reader, whose `detail` is 0, ends none.
      if (!repeated || event.detail === 0) {
        act();
      }
    },
    start: (event: { readonly button: number }): void => {
      stop();
      repeated = false;
      if (event.button === 0) {
        timer = setTimeout(repeat, HELD_AFTER);
      }
    },
    stop,
  };
}

export { repeatPress };
export type { RepeatingPress };
