"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import type { ReactElement, ReactNode } from "react";
import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLink,
  SidebarSubmenu,
} from "@lynstack/gom-react/sidebar";
import { Avatar } from "@lynstack/gom-react/avatar";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { FlameIcon } from "@lynstack/gom-react/icons/flame";
import { HelpIcon } from "@lynstack/gom-react/icons/help";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import { useState } from "react";

/** A page of the app, as the sidebar lists it. */
interface Page {
  readonly count?: number;
  readonly href: string;
  readonly icon?: Readonly<ReactElement>;
  readonly name: string;
}

const INBOX: Page = {
  count: 12,
  href: "/inbox",
  icon: <InboxIcon />,
  name: "Inbox",
};
const GLAZES: readonly Page[] = [
  { href: "/glazes/celadon", name: "Celadon" },
  { href: "/glazes/crackle", name: "Crackle" },
];
const KILNS: Page = { href: "/kilns", icon: <FlameIcon />, name: "Kilns" };
const HELP: Page = { href: "/help", icon: <HelpIcon />, name: "Help" };

/** Where the user is: the address of the page that is open, and what opens another. */
interface Place {
  readonly handleFollow: (href: string) => void;
  readonly open: string;
}

/** The link to a page. */
function linkTo(page: Page, place: Place): ReactNode {
  return (
    <SidebarLink
      count={page.count}
      current={page.href === place.open}
      href={page.href}
      icon={page.icon}
      key={page.href}
      onFollow={place.handleFollow}
    >
      {page.name}
    </SidebarLink>
  );
}

/** The pages of the workshop, one of them a row that opens its own. */
function workshop(place: Place): ReactNode {
  return (
    <SidebarGroup label="Workshop">
      <SidebarSubmenu defaultOpen icon={<FileIcon />} label="Glazes">
        {GLAZES.map((glaze: Page): ReactNode => linkTo(glaze, place))}
      </SidebarSubmenu>
      {linkTo(KILNS, place)}
    </SidebarGroup>
  );
}

/** The account of the user, whose menu opens from a row. */
function account(place: Place): ReactNode {
  return (
    <Menu
      trigger={
        <SidebarButton icon={<Avatar identity={2} initials="LN" />}>
          Linh Nguyen
        </SidebarButton>
      }
    >
      <MenuItem
        onSelect={() => {
          place.handleFollow("/settings");
        }}
      >
        Settings
      </MenuItem>
      <MenuItem
        onSelect={() => {
          place.handleFollow("/signed-out");
        }}
      >
        Sign out
      </MenuItem>
    </Menu>
  );
}

/** What the sidebar holds. */
function parts(place: Place): ReactNode {
  return (
    <>
      <SidebarHeader icon={<FlameIcon className="size-6 text-primary" />}>
        Studio
      </SidebarHeader>
      <SidebarBody>
        <SidebarGroup>{linkTo(INBOX, place)}</SidebarGroup>
        {workshop(place)}
      </SidebarBody>
      <SidebarFooter>
        {linkTo(HELP, place)}
        {account(place)}
      </SidebarFooter>
    </>
  );
}

/** The page, with the button that opens the sidebar where there is no room for a column. */
function content(at: string, handleOpen: () => void): ReactNode {
  return (
    <div className="flex min-w-0 flex-1 items-start gap-2 p-4">
      <IconButton
        className="md:hidden"
        label="Open the menu"
        onClick={handleOpen}
      >
        <MenuIcon className="size-5" />
      </IconButton>
      <p className="min-w-0 py-2.5 text-sm text-muted-foreground">
        The page at {at}
      </p>
    </div>
  );
}

/** The sidebar of an app beside its page: groups, a submenu, the help and the account. */
function SidebarApp(): ReactNode {
  const [at, setAt] = useState(INBOX.href);
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  // A link closes the sheet of a phone by itself, and an item of the account's menu does not.
  const handleFollow = (href: string): void => {
    setAt(href);
    setOpen(false);
  };
  return (
    <div className="flex h-130 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        collapseLabel="Collapse"
        collapsed={collapsed}
        expandLabel="Expand"
        label="Studio"
        onCollapsedChange={setCollapsed}
        onOpenChange={setOpen}
        open={open}
      >
        {parts({ handleFollow, open: at })}
      </Sidebar>
      {content(at, () => {
        setOpen(true);
      })}
    </div>
  );
}

export { SidebarApp };
