"use client";

import { Menu, MenuItem, MenuSeparator } from "@lynstack/gom-react/menu";
import { Avatar } from "@lynstack/gom-react/avatar";
import { Badge } from "@lynstack/gom-react/badge";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { Member } from "@/home/showcase/members.ts";
import type { ReactNode } from "react";
import { moreIcon } from "@/chrome/icons.tsx";
import { toast } from "@lynstack/gom-react/toast";

/** What a row of the team takes: the member, and what asks to remove them. */
interface MemberRowProps {
  readonly member: Member;
  readonly onRemove: () => void;
}

/** What there is to do with a member, behind a button: one thing at once, and one that asks first. */
function options(props: MemberRowProps): ReactNode {
  const { name } = props.member;
  return (
    <Menu
      align="end"
      trigger={
        <IconButton label={`Options for ${name}`} size="sm">
          {moreIcon()}
        </IconButton>
      }
    >
      <MenuItem
        onSelect={() => {
          toast({ title: `Invitation sent again to ${name}` });
        }}
      >
        Send the invitation again
      </MenuItem>
      <MenuSeparator />
      <MenuItem onSelect={props.onRemove} variant="destructive">
        Remove from the team…
      </MenuItem>
    </Menu>
  );
}

/** One member of the team: their avatar, their name, their role, and what there is to do with them. */
function MemberRow(props: MemberRowProps): ReactNode {
  const { identity, initials, name, role } = props.member;
  return (
    <li className="flex items-center gap-3 py-2">
      <Avatar identity={identity} initials={initials} size="lg" />
      <span className="min-w-0 flex-1 truncate text-sm font-medium" lang="vi">
        {name}
      </span>
      <Badge variant={role === "Owner" ? "primary" : "neutral"}>{role}</Badge>
      {options(props)}
    </li>
  );
}

export { MemberRow };
export type { MemberRowProps };
