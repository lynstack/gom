import { Avatar } from "@lynstack/gom-react/avatar";
import type { ReactNode } from "react";

/** The five identities, each next to the name it distinguishes, and an avatar with none. */
function AvatarIdentities(): ReactNode {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
      <li className="flex items-center gap-2.5">
        <Avatar identity={1} initials="A" />
        Ada
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={2} initials="B" />
        Binh
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={3} initials="C" />
        Chloe
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={4} initials="D" />
        Duc
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar identity={5} initials="E" />
        Emre
      </li>
      <li className="flex items-center gap-2.5">
        <Avatar initials="G" />
        Guest
      </li>
    </ul>
  );
}

export { AvatarIdentities };
