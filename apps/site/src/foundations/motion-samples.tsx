import { Figure } from "@/foundations/figure.tsx";
import { MotionTile } from "@/foundations/motion-tile.tsx";
import type { MotionTileProps } from "@/foundations/motion-tile.tsx";
import type { ReactNode } from "react";

/** The animations of what appears and leaves, each with what the page states of it. */
const SAMPLES: readonly MotionTileProps[] = [
  {
    lasts: "140 ms · ease-out · scale from 0.97",
    moves: "animate-dialog-in",
    name: "An overlay appears",
  },
  {
    lasts: "140 ms · ease-in · scale to 0.97",
    moves: "animate-dialog-out",
    name: "An overlay leaves",
  },
  {
    lasts: "280 ms · cubic-bezier(0.32, 0.72, 0, 1)",
    moves: "animate-sheet-in",
    name: "A sheet slides in",
  },
  {
    lasts: "200 ms · ease-in",
    moves: "animate-sheet-out",
    name: "A sheet slides out",
  },
  {
    lasts: "200 ms · ease-out",
    moves: "animate-status-screen-in",
    name: "A status screen fades in",
  },
  {
    lasts: "800 ms a turn · linear",
    moves: "animate-spinner",
    name: "A spinner turns",
  },
];

/**
 * The animations of the library, each on a box that plays it when the
 * reader presses its button. The classes are the library's own, so a
 * duration that changes in its stylesheet changes here.
 */
function MotionSamples(): ReactNode {
  return (
    <Figure
      caption="Each animation is the library’s own class. Press Replay to play one; with reduced motion nothing moves."
      name="motion-samples"
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLES.map((sample: MotionTileProps) => (
          <MotionTile
            key={sample.moves}
            lasts={sample.lasts}
            moves={sample.moves}
            name={sample.name}
          />
        ))}
      </ul>
    </Figure>
  );
}

export { MotionSamples };
