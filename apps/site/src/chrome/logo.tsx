import type { ReactNode } from "react";

/** The box that the mark of Gốm is drawn in. */
const LOGO_BOX = "0 0 48 48";

/**
 * The mark of Gốm, a jar with its lid, in pieces that stack as the
 * layers of the library do: the knob of the lid, then each piece under
 * it, as the path that draws it.
 */
const LOGO_KNOB = { across: 24, down: 5, radius: 2.2 } as const;
const LOGO_PIECES: readonly string[] = [
  "M17.5 10.5c0-3 2.9-4.8 6.5-4.8s6.5 1.8 6.5 4.8z",
  "M16.5 13.5h15c6.5 0 12 3 12 6.5a1 1 0 0 1-1 1h-37a1 1 0 0 1-1-1c0-3.5 5.5-6.5 12-6.5z",
  "M5.5 24h37a1 1 0 0 1 1 1c0 2.5-.8 4.9-2.2 7H6.7C5.3 29.9 4.5 27.5 4.5 25a1 1 0 0 1 1-1z",
  "M8.9 35h30.2c-2.3 5.2-5.8 9-9.6 9h-11c-3.8 0-7.3-3.8-9.6-9z",
];

/** The mark of Gốm, in the theme's color. */
function Logo(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-7 shrink-0 fill-primary"
      viewBox={LOGO_BOX}
    >
      <circle cx={LOGO_KNOB.across} cy={LOGO_KNOB.down} r={LOGO_KNOB.radius} />
      {LOGO_PIECES.map((piece: string) => (
        <path d={piece} key={piece} />
      ))}
    </svg>
  );
}

export { LOGO_BOX, LOGO_KNOB, LOGO_PIECES, Logo };
