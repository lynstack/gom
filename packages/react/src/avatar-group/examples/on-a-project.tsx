import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { GroupedAvatar } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** The people of a project. */
const PEOPLE: readonly GroupedAvatar[] = [
  { id: "linh", identity: 2, initials: "LN" },
  { id: "duc", identity: 1, initials: "DT" },
  { id: "sam", identity: 3, initials: "SW" },
  { id: "jonas", identity: 4, initials: "JW" },
  { id: "chloe", identity: 5, initials: "CM" },
  { id: "emre", initials: "EK" },
];

/** Who works on a project, at the end of its row: three people, and the number of the others. */
function AvatarGroupOnAProject(): ReactNode {
  return (
    <div className="flex w-full max-w-md items-center gap-4 rounded-2xl border border-border bg-card p-4">
      <div className="min-w-0 flex-1 text-sm">
        <p className="truncate font-medium">Celadon tea set</p>
        <p className="text-muted-foreground">Edited 5 minutes ago</p>
      </div>
      <AvatarGroup avatars={PEOPLE} label="Linh, Duc, Sam and 3 more" />
    </div>
  );
}

export { AvatarGroupOnAProject };
