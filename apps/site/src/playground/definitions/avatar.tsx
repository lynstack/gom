"use client";

import { Avatar } from "@lynstack/gom-react/avatar";
import type { AvatarSize } from "@lynstack/gom-react/avatar";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of an avatar that its playground sets. */
type Shown = Readonly<{ initials: string; size: AvatarSize }>;

const OPENS: Shown = { initials: "LN", size: "lg" };

/** Which of the five colors that tell people apart rings the avatar of the playground. */
const IDENTITY = 2;

function preview(props: PreviewProps<Shown>): ReactNode {
  const { initials, size } = props.shown;
  return <Avatar identity={IDENTITY} initials={initials} size={size} />;
}

/** The playground of Avatar. Its identity is a number, which no control sets. */
function AvatarPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[`identity={${IDENTITY}}`]}
      opens={OPENS}
      preview={preview}
      tag="Avatar"
    />
  );
}

export { AvatarPlayground };
