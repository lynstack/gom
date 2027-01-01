"use client";

import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarLink,
} from "@lynstack/gom-react/sidebar";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import { PanelIcon } from "@lynstack/gom-react/icons/panel";
import type { ReactNode } from "react";
import { useState } from "react";

/** The pages of the editor. */
function pages(): ReactNode {
  return (
    <SidebarGroup>
      <SidebarLink current href="#drafts" icon={<FileIcon />}>
        Drafts
      </SidebarLink>
      <SidebarLink href="#recent" icon={<ClockIcon />}>
        Recent
      </SidebarLink>
    </SidebarGroup>
  );
}

/** What the two buttons of the page do: one where the sidebar is a column, one where it is a sheet. */
interface Buttons {
  readonly collapsed: boolean;
  readonly handleCollapse: () => void;
  readonly handleOpen: () => void;
}

/** The header of the page, with the button that suits the width of the screen. */
function header(buttons: Buttons): ReactNode {
  return (
    <div className="p-3">
      <IconButton
        className="max-md:hidden"
        label={
          buttons.collapsed ? "Expand the sidebar" : "Collapse the sidebar"
        }
        onClick={buttons.handleCollapse}
      >
        <PanelIcon className="size-5" />
      </IconButton>
      <IconButton
        className="md:hidden"
        label="Open the sidebar"
        onClick={buttons.handleOpen}
      >
        <MenuIcon className="size-5" />
      </IconButton>
    </div>
  );
}

/** A sidebar with no button of its own: one in the header of the page collapses it. */
function SidebarOwnButton(): ReactNode {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-64 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        collapsed={collapsed}
        label="Editor"
        onOpenChange={setOpen}
        open={open}
      >
        <SidebarBody>{pages()}</SidebarBody>
      </Sidebar>
      {header({
        collapsed,
        handleCollapse: () => {
          setCollapsed(!collapsed);
        },
        handleOpen: () => {
          setOpen(true);
        },
      })}
    </div>
  );
}

export { SidebarOwnButton };
