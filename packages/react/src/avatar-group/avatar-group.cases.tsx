import { AvatarGroup } from "@lynstack/gom-react/avatar-group";
import type { GroupedAvatar } from "@lynstack/gom-react/avatar-group";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { AvatarGroupOnAProject } from "./examples/on-a-project.tsx";
import { AvatarGroupOnePerson } from "./examples/one-person.tsx";
import { AvatarGroupSizes } from "./examples/sizes.tsx";
import { AvatarGroupSomeOfMany } from "./examples/some-of-many.tsx";
import { AvatarGroupWithNames } from "./examples/with-names.tsx";
import type { Cases } from "#src/shared/cases.ts";

/** A picture of these cases, drawn here so that they need no file: a head and shoulders on a ground. */
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23cde'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23468'/%3E%3Cpath d='M1 8a3 2.5 0 0 1 6 0' fill='%23468'/%3E%3C/svg%3E";

/** Six people: two initials that are wide, one with a stacked accent, one with a picture, and one with no color. */
const PEOPLE: readonly GroupedAvatar[] = [
  { id: "minh", identity: 1, initials: "ĐM" },
  { id: "an", identity: 3, initials: "ẤỰ" },
  { id: "lan", identity: 2, initials: "AL", src: PICTURE },
  { id: "wim", identity: 4, initials: "WM" },
  { id: "ha", identity: 5, initials: "TH" },
  { id: "khach", initials: "K" },
];

/** As many as a group shows with no number. */
const FOUR: readonly GroupedAvatar[] = PEOPLE.filter((one: GroupedAvatar) =>
  ["minh", "an", "lan", "wim"].includes(one.id),
);

/** A few of many. */
const THREE: readonly GroupedAvatar[] = PEOPLE.filter((one: GroupedAvatar) =>
  ["minh", "an", "lan"].includes(one.id),
);

/** A group on a ground of its own, `className`, to show that what is cut is clear. */
function on(className: string): ReactNode {
  return (
    <div className={`rounded-xl p-4 ${className}`}>
      <AvatarGroup avatars={PEOPLE} label="Minh, Ấn và 4 người nữa" size="lg" />
    </div>
  );
}

const cases: Cases = [
  exampleOf("on-a-project", <AvatarGroupOnAProject />),
  exampleOf("sizes", <AvatarGroupSizes />),
  exampleOf("some-of-many", <AvatarGroupSomeOfMany />),
  exampleOf("with-names", <AvatarGroupWithNames />),
  exampleOf("one-person", <AvatarGroupOnePerson />),
  caseOf(
    "size-sm",
    <AvatarGroup
      avatars={[
        { id: "minh", identity: 1, initials: "M" },
        { id: "an", identity: 3, initials: "Ấ" },
        { id: "wim", identity: 4, initials: "W" },
      ]}
      label="Minh, Ấn và Wim"
      size="sm"
    />,
  ),
  caseOf(
    "size-md",
    <AvatarGroup avatars={FOUR} label="Minh, Ấn, Lan và Wim" />,
  ),
  caseOf(
    "size-lg",
    <AvatarGroup avatars={FOUR} label="Minh, Ấn, Lan và Wim" size="lg" />,
  ),
  caseOf(
    "with-rest",
    <AvatarGroup avatars={PEOPLE} label="Minh, Ấn, Lan và 3 người nữa" />,
  ),
  caseOf(
    "of-thousands",
    <AvatarGroup
      avatars={THREE}
      count={12_403}
      label="Minh, Ấn, Lan và 12.400 người nữa"
    />,
  ),
  caseOf(
    "on-grounds",
    <div className="flex flex-wrap gap-3">
      {on("bg-background")}
      {on("bg-card")}
      {on("bg-muted")}
      {on("bg-primary/10")}
    </div>,
  ),
];

export { cases };
