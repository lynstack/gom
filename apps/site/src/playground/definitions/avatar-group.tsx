"use client";

import type {
  AvatarSize,
  GroupedAvatar,
} from "@lynstack/gom-react/avatar-group";
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of an avatar group that its playground sets. */
type Shown = Readonly<{
  label: string;
  max: number;
  size: AvatarSize;
}>;

const OPENS: Shown = {
  label: "The people of the project",
  max: 4,
  size: "md",
};

const AVATARS: readonly GroupedAvatar[] = [
  { id: "linh", identity: 2, initials: "LN" },
  { id: "duc", identity: 1, initials: "DT" },
  { id: "sam", identity: 3, initials: "SW" },
  { id: "jonas", identity: 4, initials: "JW" },
  { id: "chloe", identity: 5, initials: "CM" },
  { id: "emre", initials: "EK" },
];

function preview(props: PreviewProps<Shown>): ReactNode {
  const { label, max, size } = props.shown;
  return <AvatarGroup avatars={AVATARS} label={label} max={max} size={size} />;
}

/** The playground of AvatarGroup. */
function AvatarGroupPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={["avatars={avatars}"]}
      opens={OPENS}
      preview={preview}
      tag="AvatarGroup"
    />
  );
}

export { AvatarGroupPlayground };
