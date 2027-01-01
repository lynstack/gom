import { Avatar } from "@lynstack/gom-react/avatar";
import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** The people of a project, each with a name. */
const PEOPLE = [
  { id: "linh", identity: 2, initials: "LN", name: "Linh Nguyen" },
  { id: "duc", identity: 1, initials: "DT", name: "Duc Tran" },
  { id: "sam", identity: 3, initials: "SW", name: "Sam Wilson" },
  { id: "jonas", identity: 4, initials: "JW", name: "Jonas Weber" },
  { id: "chloe", identity: 5, initials: "CM", name: "Chloe Martin" },
] as const;

/** One person, by name. */
function person(one: (typeof PEOPLE)[number]): ReactNode {
  return (
    <li className="flex items-center gap-2.5 text-sm font-medium" key={one.id}>
      <Avatar identity={one.identity} initials={one.initials} />
      {one.name}
    </li>
  );
}

/** A group in a button, which opens the names of everyone in it. */
function AvatarGroupWithNames(): ReactNode {
  return (
    <Popover
      label="People on this project"
      size="sm"
      trigger={
        <Button variant="ghost">
          <AvatarGroup avatars={PEOPLE} label="Linh, Duc, Sam and 2 more" />
        </Button>
      }
    >
      <ul className="space-y-2.5">
        {PEOPLE.map((one): ReactNode => person(one))}
      </ul>
    </Popover>
  );
}

export { AvatarGroupWithNames };
