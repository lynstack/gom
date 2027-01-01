"use client";

import {
  Sidebar,
  SidebarBody,
  SidebarButton,
  SidebarGroup,
} from "@lynstack/gom-react/sidebar";
import { CopyIcon } from "@lynstack/gom-react/icons/copy";
import { DownloadIcon } from "@lynstack/gom-react/icons/download";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { MenuIcon } from "@lynstack/gom-react/icons/menu";
import type { ReactNode } from "react";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";
import { useState } from "react";

/** The actions of one recording. */
function actions(): ReactNode {
  return (
    <SidebarGroup>
      <SidebarButton icon={<CopyIcon />}>Copy the link</SidebarButton>
      <SidebarButton icon={<DownloadIcon />}>Download</SidebarButton>
      <SidebarButton icon={<TrashIcon />}>Delete</SidebarButton>
    </SidebarGroup>
  );
}

/** What not to do: the actions of one page in the place of the pages of the app. */
function SidebarActions(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex h-56 w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        label="Recording"
        onOpenChange={setOpen}
        open={open}
      >
        <SidebarBody>{actions()}</SidebarBody>
      </Sidebar>
      <IconButton
        className="m-3 md:hidden"
        label="Open the actions"
        onClick={() => {
          setOpen(true);
        }}
      >
        <MenuIcon className="size-5" />
      </IconButton>
    </div>
  );
}

export { SidebarActions };
