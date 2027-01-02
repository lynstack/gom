"use client";

import {
  Sidebar,
  SidebarBody,
  SidebarGroup,
  SidebarLink,
} from "@lynstack/gom-react/sidebar";
import { Button } from "@lynstack/gom-react/button";
import { FileIcon } from "@lynstack/gom-react/icons/file";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

/** The props of a sidebar that its playground sets. */
type Shown = Readonly<{
  collapseLabel: string;
  collapsed: boolean;
  expandLabel: string;
  label: string;
  open: boolean;
}>;

const OPENS: Shown = {
  collapseLabel: "Collapse",
  collapsed: false,
  expandLabel: "Expand",
  label: "Studio",
  open: false,
};

const INBOX = <InboxIcon />;
const GLAZES = <FileIcon />;

/** Two links, the first of them to the page that is open. */
function links(): ReactNode {
  return (
    <SidebarGroup>
      <SidebarLink current href="#inbox" icon={INBOX}>
        Inbox
      </SidebarLink>
      <SidebarLink href="#glazes" icon={GLAZES}>
        Glazes
      </SidebarLink>
    </SidebarGroup>
  );
}

function preview(props: PreviewProps<Shown>): ReactNode {
  const { shown } = props;
  function setOpen(open: boolean): void {
    props.change("open", open);
  }
  return (
    <div className="flex h-72 w-full overflow-hidden rounded-xl border border-border bg-background">
      <Sidebar
        closeLabel="Close"
        collapseLabel={shown.collapseLabel}
        collapsed={shown.collapsed}
        expandLabel={shown.expandLabel}
        label={shown.label}
        onCollapsedChange={(collapsed: boolean) => {
          props.change("collapsed", collapsed);
        }}
        onOpenChange={setOpen}
        open={shown.open}
      >
        <SidebarBody>{links()}</SidebarBody>
      </Sidebar>
      <div className="flex-1 p-4">
        <Button
          className="md:hidden"
          onClick={() => {
            setOpen(true);
          }}
        >
          Open the menu
        </Button>
      </div>
    </div>
  );
}

/** The playground of Sidebar: on a narrow screen a button opens it, as in an app. */
function SidebarPlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        'closeLabel="Close"',
        "onCollapsedChange={setCollapsed}",
        "onOpenChange={setOpen}",
      ]}
      inside="…"
      opens={OPENS}
      preview={preview}
      tag="Sidebar"
    />
  );
}

export { SidebarPlayground };
