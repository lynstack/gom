"use client";

import { ContextMenu, Menu, MenuItem } from "@lynstack/gom-react/menu";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";

/** Where the second menu opens, in px from the left and from the top. */
const LEFT_PX = 40;
const TOP_PX = 200;

function nothing(): void {
  // A case does nothing with a choice.
}

/** A menu whose choice opens another at a point, while the first gives the focus to the text. */
function MenuOpensAnother(): ReactNode {
  const text = useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = useState(false);
  const finalFocus = (): HTMLElement | null => text.current;
  return (
    <div className="grid w-full max-w-72 gap-3">
      <Textarea label="Văn bản" ref={text} />
      <Menu finalFocus={finalFocus} trigger={<Button>Thêm</Button>}>
        <MenuItem
          onSelect={() => {
            setOpen(true);
          }}
        >
          Bảng
        </MenuItem>
      </Menu>
      <ContextMenu
        finalFocus={finalFocus}
        label="Bảng"
        onClose={() => {
          setOpen(false);
        }}
        point={open ? new DOMPoint(LEFT_PX, TOP_PX) : undefined}
      >
        <MenuItem onSelect={nothing}>Thêm hàng dưới</MenuItem>
      </ContextMenu>
    </div>
  );
}

export { MenuOpensAnother };
