"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** What a tile of motion takes: what moves, how long, and the class of the animation. */
interface MotionTileProps {
  /** How long it lasts, and on what curve, as the page states it. */
  readonly lasts: string;
  /** The class of the library's animation, which the box plays when asked: `animate-dialog-in`. */
  readonly moves: string;
  readonly name: string;
}

/**
 * One animation of the library, played on a box when the reader asks:
 * the box stands still until then, and plays the animation again at
 * each press. With reduced motion the stylesheet ends every animation
 * at once, so the box does not move.
 */
function MotionTile(props: MotionTileProps): ReactNode {
  const [played, setPlayed] = useState(0);
  const replay = (
    <Button
      className="mt-auto self-start"
      onClick={() => {
        setPlayed(played + 1);
      }}
      size="xs"
      variant="outline"
    >
      Replay<span className="sr-only">: {props.name}</span>
    </Button>
  );
  return (
    <li
      className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
      data-motion={props.moves}
    >
      <div className="flex h-24 items-center justify-center overflow-hidden border-b border-border bg-background">
        <span
          className={`h-10 w-24 rounded-lg border border-primary bg-primary/10 ${played > 0 ? props.moves : ""}`}
          data-played={played}
          key={played}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3.5">
        <p className="text-sm font-medium">{props.name}</p>
        <p className="mb-2 font-mono text-xs/5 text-muted-foreground">
          {props.lasts}
        </p>
        {replay}
      </div>
    </li>
  );
}

export { MotionTile };
export type { MotionTileProps };
