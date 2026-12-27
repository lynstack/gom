"use client";

import type { SkeletonShape, SkeletonSize } from "@lynstack/gom-react/skeleton";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** The props of a skeleton that its playground sets. */
type Shown = Readonly<{ shape: SkeletonShape; size: SkeletonSize }>;

const OPENS: Shown = { shape: "box", size: "md" };

/**
 * A line takes no size: it is as tall as the line of its text. A box or
 * a pill with no size is as tall as the app's classes say, so the
 * playground gives it a height then.
 */
function preview(props: PreviewProps<Shown>): ReactNode {
  const { shape, size } = props.shown;
  return shape === "line" ? (
    <Skeleton className="w-48" />
  ) : (
    <Skeleton
      className={size === "none" ? "h-16 w-48" : "w-48"}
      shape={shape}
      size={size}
    />
  );
}

/** The playground of Skeleton. Its width is the app's to give, so the code writes one. */
function SkeletonPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={['className="w-48"']}
      opens={OPENS}
      preview={preview}
      tag="Skeleton"
    />
  );
}

export { SkeletonPlayground };
