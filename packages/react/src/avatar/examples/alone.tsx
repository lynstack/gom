import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** What not to do: an avatar with no name. Two letters and a color identify nobody, and a screen reader reads nothing. */
function AvatarAlone(): ReactNode {
  return <Avatar identity={2} initials="LN" />;
}

export { AvatarAlone };
