"use client";

import { ROOMY, pinRoomIn, watchSides } from "@lynstack/gom-core/data-table";
import { useEffect, useState } from "react";
import type { PinRoom } from "@lynstack/gom-core/data-table";
import type { RefObject } from "react";
import type { TableInput } from "./data-table-props.ts";

/** Tells of the width of `box`, in px, now and each time it changes. It gives what stops it. */
function watchWidth(box: Element, tell: (width: number) => void): () => void {
  const sizes = new ResizeObserver(() => {
    tell(box.clientWidth);
  });
  sizes.observe(box);
  tell(box.clientWidth);
  return (): void => {
    sizes.disconnect();
  };
}

/**
 * How many pinned columns stay at each side: as many as leave room to
 * scroll the others. All do until the box is measured, so that the rows
 * are drawn again only where it is found too narrow.
 */
function usePinRoom<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  viewport: RefObject<HTMLDivElement | null>,
): PinRoom {
  const { columns, layout } = props;
  const [room, setRoom] = useState(ROOMY);

  useEffect(
    () =>
      viewport.current === null ? undefined : watchSides(viewport.current),
    [viewport],
  );

  useEffect(() => {
    const measure = (width: number): void => {
      const next = pinRoomIn(width, columns, layout ?? {});
      setRoom((last: PinRoom) =>
        last.end === next.end && last.start === next.start ? last : next,
      );
    };
    return viewport.current === null
      ? undefined
      : watchWidth(viewport.current, measure);
  }, [columns, layout, viewport]);

  return room;
}

export { usePinRoom };
