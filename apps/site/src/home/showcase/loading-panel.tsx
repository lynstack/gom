"use client";

import { Avatar } from "@lynstack/gom-react/avatar";
import { Panel } from "@/home/showcase/panel.tsx";
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";
import { Spinner } from "@lynstack/gom-react/spinner";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A voice that has loaded: who reads, and what. */
function loaded(): ReactNode {
  return (
    <div className="flex items-center gap-3">
      <Avatar identity={2} initials="TĐ" size="lg" />
      <div className="min-w-0 text-sm/6">
        <p className="truncate font-medium" lang="vi">
          Trần Quốc Đạt
        </p>
        <p className="truncate text-muted-foreground">Reading chapter 3</p>
      </div>
    </div>
  );
}

/** The same voice while it loads: a skeleton in the place of each thing, so that nothing moves when it arrives. */
function loading(): ReactNode {
  return (
    <div aria-busy="true" className="flex items-center gap-3">
      <span className="sr-only">Loading the voice…</span>
      <Skeleton className="size-10 shrink-0" shape="pill" />
      <div className="min-w-0 flex-1 text-sm/6">
        <Skeleton className="w-2/3" />
        <Skeleton className="w-1/2" />
      </div>
    </div>
  );
}

/**
 * A loading state as an app shows one: a switch puts the content behind
 * skeletons of its own shape, beside a spinner and its words.
 */
function LoadingPanel(props: { readonly className: string }): ReactNode {
  const [busy, setBusy] = useState(true);
  return (
    <Panel className={props.className} title="Loading">
      {busy ? loading() : loaded()}
      <p className="flex min-h-6 items-center gap-2 text-sm text-muted-foreground">
        {busy ? <Spinner /> : undefined}
        {busy ? "Fetching the voice…" : "Up to date"}
      </p>
      <Switch
        checked={busy}
        className="mt-auto"
        label="Show the loading state"
        onCheckedChange={setBusy}
      />
    </Panel>
  );
}

export { LoadingPanel };
