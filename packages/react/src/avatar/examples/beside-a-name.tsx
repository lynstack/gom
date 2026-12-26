import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** An avatar before the name it represents. The name is what a screen reader reads. */
function AvatarBesideAName(): ReactNode {
  return (
    <p className="flex items-center gap-2.5 text-sm font-medium">
      <Avatar identity={2} initials="LN" />
      Linh Nguyen
    </p>
  );
}

export { AvatarBesideAName };
