import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** The three sizes of an avatar, each as a group: one letter at 20 px, two above. */
function AvatarGroupSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "L" },
          { id: "duc", identity: 1, initials: "D" },
          { id: "sam", identity: 3, initials: "S" },
        ]}
        label="Linh, Duc and Sam"
        size="sm"
      />
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        label="Linh, Duc and Sam"
      />
      <AvatarGroup
        avatars={[
          { id: "linh", identity: 2, initials: "LN" },
          { id: "duc", identity: 1, initials: "DT" },
          { id: "sam", identity: 3, initials: "SW" },
        ]}
        label="Linh, Duc and Sam"
        size="lg"
      />
    </div>
  );
}

export { AvatarGroupSizes };
