import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** A few of many people, as a server sends them: the first three, and how many there are. */
function AvatarGroupSomeOfMany(): ReactNode {
  return (
    <p className="flex items-center gap-3 text-sm">
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        count={128}
        label="Linh, Duc, Sam and 125 more"
      />
      listened this week
    </p>
  );
}

export { AvatarGroupSomeOfMany };
