"use client";

import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { CommandPaletteItem } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

/** The pages of the app. With a router, give each an `onSelect` too, which navigates: `() => router.push("/projects")`. */
const PAGES: readonly CommandPaletteItem[] = [
  { href: "#projects", label: "Projects", value: "projects" },
  { href: "#customers", label: "Customers", value: "customers" },
  {
    description: "Settings",
    href: "#billing",
    keywords: ["invoice", "card"],
    label: "Billing",
    value: "billing",
  },
  {
    description: "Settings",
    href: "#members",
    keywords: ["people", "team"],
    label: "Members",
    value: "members",
  },
];

/** The pages of an app, as links: a click with Command or Control held opens one in another tab. */
function CommandPaletteLinks(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Go to a page
      </Button>
      <CommandPalette
        closeLabel="Close"
        emptyText="No page found"
        items={PAGES}
        label="Go to a page"
        onOpenChange={setOpen}
        open={open}
        placeholder="Type the name of a page"
        resultsText={(count: number) => `${count} pages found`}
      />
    </>
  );
}

export { CommandPaletteLinks };
