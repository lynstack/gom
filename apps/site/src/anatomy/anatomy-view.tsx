"use client";

import type { DrawnPart, LitLine } from "@/anatomy/anatomy-lights.ts";
import { useMemo, useState } from "react";
import { AnatomyCaption } from "@/anatomy/anatomy-caption.tsx";
import { AnatomyCode } from "@/anatomy/anatomy-code.tsx";
import { AnatomyParts } from "@/anatomy/anatomy-parts.tsx";
import { AnatomyStage } from "@/anatomy/anatomy-stage.tsx";
import type { ReactNode } from "react";
import { useAnatomyPlaces } from "@/anatomy/use-anatomy-places.ts";

/** What the anatomy takes: the component, drawn; its parts; and the code that writes them. */
interface AnatomyViewProps {
  readonly children: ReactNode;
  readonly parts: readonly DrawnPart[];
  readonly lines: readonly LitLine[];
}

/**
 * The anatomy of a component: a picture of it, with a number beside each
 * part, over the list of its parts and the code that writes them. One
 * part is lit at a time, in all three: the one that is pointed at or that
 * the keyboard is on, or else the one that a press holds.
 */
function AnatomyView(props: AnatomyViewProps): ReactNode {
  const [held, setHeld] = useState(0);
  const [shown, setShown] = useState(0);
  const lit = shown === 0 ? held : shown;
  const names = useMemo(
    () => props.parts.map((part: DrawnPart) => part.name),
    [props.parts],
  );
  const { marks, stage } = useAnatomyPlaces(names);
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-border">
      <AnatomyStage
        held={held}
        lit={lit}
        marks={marks}
        onHold={setHeld}
        onShow={setShown}
        stage={stage}
      >
        {props.children}
      </AnatomyStage>
      <AnatomyCaption count={names.length} part={props.parts[lit - 1]} />
      <div className="grid border-t border-border md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <AnatomyParts
          held={held}
          lit={lit}
          marks={marks}
          onHold={setHeld}
          onShow={setShown}
          parts={props.parts}
        />
        <AnatomyCode lines={props.lines} lit={lit} />
      </div>
    </div>
  );
}

export { AnatomyView };
