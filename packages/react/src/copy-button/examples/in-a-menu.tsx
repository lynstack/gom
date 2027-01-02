"use client";

import { Menu, MenuItem } from "@lynstack/gom-react/menu";
import { useState, useTransition } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { announce } from "@lynstack/gom-react/announce";
import { copyText } from "@lynstack/gom-react/clipboard";

/** An item of a menu that copies calls `copyText`, and the app says what came of it: the menu is gone by then. */
function CopyButtonInAMenu(): ReactNode {
  const [told, setTold] = useState("Nothing copied yet.");
  const [, startCopying] = useTransition();

  function copyLink(): void {
    startCopying(async () => {
      const copied = await copyText("https://example.com/orders/1024");
      const result = copied ? "Link copied." : "Could not copy the link.";
      setTold(result);
      announce(result);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menu trigger={<Button>Share</Button>}>
        <MenuItem onSelect={copyLink}>Copy link</MenuItem>
        <MenuItem
          onSelect={() => {
            setTold("Your app sends the email here.");
          }}
        >
          Send by email
        </MenuItem>
      </Menu>
      <p className="text-sm text-muted-foreground">{told}</p>
    </div>
  );
}

export { CopyButtonInAMenu };
