import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

/** What not to do: one person as a group, with no name that the eye can read. */
function AvatarGroupOnePerson(): ReactNode {
  return (
    <p className="flex items-center gap-2.5 text-sm">
      Owner
      <AvatarGroup
        avatars={[{ id: "linh", identity: 2, initials: "LN" }]}
        label="Linh Nguyen"
      />
    </p>
  );
}

export { AvatarGroupOnePerson };
