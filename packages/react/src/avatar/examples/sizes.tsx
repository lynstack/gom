import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** The three sizes, each next to text of the size it is used with: one letter at 20 px, two above. */
function AvatarSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <p className="flex items-center gap-2 text-xs">
        <Avatar identity={4} initials="L" size="sm" />
        Linh is typing
      </p>
      <p className="flex items-center gap-2.5 text-sm font-medium">
        <Avatar identity={4} initials="LN" size="md" />
        Linh Nguyen
      </p>
      <p className="flex items-center gap-2.5 text-sm font-medium">
        <Avatar identity={4} initials="LN" size="lg" />
        Linh Nguyen
      </p>
    </div>
  );
}

export { AvatarSizes };
