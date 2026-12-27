"use client";

import { bellIcon, shareIcon, trashIcon } from "@/home/home-icons.tsx";
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import { Panel } from "@/home/showcase/panel.tsx";
import type { ReactNode } from "react";
import { toast } from "@lynstack/gom-react/toast";
import { useState } from "react";

/** The toasts that the panel shows, one after another: one of each kind. */
const TOASTS = [
  { title: "Link copied" },
  { title: "Voice shared with 3 people", variant: "success" },
  {
    description: "Free some space to keep recording.",
    title: "Storage is almost full",
    variant: "warning",
  },
  {
    description: "Check the connection, then try again.",
    title: "Couldn’t save the voice",
    variant: "destructive",
  },
] as const;

/** Three actions that are an icon alone: each has a name, which its tooltip shows. */
function quickActions(): ReactNode {
  return (
    <span className="ms-auto flex gap-1">
      <IconButton label="Notifications" size="sm" variant="ghost">
        {bellIcon()}
      </IconButton>
      <IconButton label="Share" size="sm" variant="ghost">
        {shareIcon()}
      </IconButton>
      <IconButton label="Delete" size="sm" variant="ghost">
        {trashIcon()}
      </IconButton>
    </span>
  );
}

/**
 * What an app says to its user: a banner that stays in the page until
 * it is closed, a toast of each kind, and icon buttons whose names show
 * in a tooltip.
 */
function FeedbackPanel(props: { readonly className: string }): ReactNode {
  const [warned, setWarned] = useState(true);
  const [sent, setSent] = useState(0);
  const banner = warned ? (
    <Banner
      closeLabel="Close"
      onClose={() => {
        setWarned(false);
      }}
      title="Storage is almost full"
      variant="warning"
    >
      You have used 9 of 10 GB.
    </Banner>
  ) : (
    <Button
      className="self-start"
      onClick={() => {
        setWarned(true);
      }}
      variant="outline"
    >
      Show the banner again
    </Button>
  );
  return (
    <Panel className={props.className} title="Feedback">
      {banner}
      <div className="mt-auto flex flex-wrap items-center gap-2">
        <Button
          onClick={() => {
            toast(TOASTS[sent % TOASTS.length] ?? TOASTS[0]);
            setSent(sent + 1);
          }}
        >
          Show a toast
        </Button>
        {quickActions()}
      </div>
    </Panel>
  );
}

export { FeedbackPanel };
