"use client";

import type { PlacedColumn, ResizeDrag } from "@lynstack/gom-core/data-table";
import { useRef, useState } from "react";
import type { RefObject } from "react";
import { startResize } from "@lynstack/gom-core/data-table";
import { useEscape } from "./use-escape.ts";

/** What an edge is told of a pointer. */
interface Press {
  readonly button: number;
  readonly clientX: number;
  readonly currentTarget: Element;
  readonly pointerId: number;
  readonly preventDefault: () => void;
}

/** The edge that is dragged, and the table it is in. */
interface Edge {
  readonly column: PlacedColumn;
  /** Every shown column. */
  readonly columns: readonly PlacedColumn[];
  /** Called once with the width, in px, when the pointer lets go. */
  readonly onResize: (width: number) => void;
  readonly table: RefObject<HTMLTableElement | null>;
}

/** A drag under way. */
interface Drag {
  /** Where the pointer was first, in px. */
  readonly from: number;
  /** Whether the pointer has moved from there: a press alone changes no width. */
  readonly moved: boolean;
  readonly resize: ResizeDrag;
}

/** What an edge does with a pointer, by the name React gives each. */
interface EdgeHandlers {
  readonly onLostPointerCapture: () => void;
  readonly onPointerCancel: () => void;
  readonly onPointerDown: (press: Press) => void;
  readonly onPointerMove: (press: Pick<Press, "clientX">) => void;
  readonly onPointerUp: () => void;
}

/** The drag that `press` starts: none for another button than the first. The pointer is the edge's own until it lets go. */
function dragFrom(press: Press, edge: Edge): Drag | undefined {
  const { current: table } = edge.table;
  if (press.button !== 0 || table === null) {
    return undefined;
  }
  press.preventDefault();
  press.currentTarget.setPointerCapture(press.pointerId);
  return {
    from: press.clientX,
    moved: false,
    resize: startResize(table, edge),
  };
}

/**
 * Drags the edge of a column. The table holds the width while the pointer
 * moves, so no row is drawn again: the app hears once, when it lets go,
 * and not at all when Escape gives the width back.
 */
function useEdgeDrag(edge: Edge): {
  readonly dragged: boolean;
  readonly handlers: EdgeHandlers;
} {
  const drag = useRef<Drag>(undefined);
  const [dragged, setDragged] = useState(false);

  /** Ends the drag, if there is one, and tells the app of its width when it is to `keep` it. */
  function stop(keep: boolean): void {
    const ended = drag.current;
    drag.current = undefined;
    setDragged(false);
    const width = ended?.resize.stop();
    if (keep && ended?.moved === true && width !== undefined) {
      edge.onResize(width);
    }
  }

  function cancel(): void {
    stop(false);
  }

  function start(press: Press): void {
    drag.current = dragFrom(press, edge);
    setDragged(drag.current !== undefined);
  }

  function move({ clientX }: Pick<Press, "clientX">): void {
    const { current } = drag;
    if (current !== undefined && (current.moved || clientX !== current.from)) {
      drag.current = { ...current, moved: true };
      current.resize.move(clientX - current.from);
    }
  }

  useEscape(dragged, cancel);

  return {
    dragged,
    handlers: {
      onLostPointerCapture: cancel,
      onPointerCancel: cancel,
      onPointerDown: start,
      onPointerMove: move,
      onPointerUp: (): void => {
        stop(true);
      },
    },
  };
}

export { useEdgeDrag };
