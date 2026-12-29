"use client";

import { ContextMenu, MenuItem, MenuSub } from "@lynstack/gom-react/menu";
import type { MouseEvent, ReactNode } from "react";
import { useRef, useState } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";

function nothing(): void {
  // A case does nothing with a choice.
}

/** What the menu of more holds: things to do with a row. */
function rows(): ReactNode {
  return (
    <MenuSub label="Hàng">
      <MenuItem onSelect={nothing}>Thêm hàng dưới</MenuItem>
      <MenuItem onSelect={nothing}>Xóa hàng</MenuItem>
    </MenuSub>
  );
}

/** A text and a place whose menu opens where it is right-clicked, with a menu of more. The focus goes to the text when it closes. */
function MenuContext(): ReactNode {
  const text = useRef<HTMLTextAreaElement>(null);
  const [point, setPoint] = useState<DOMPoint>();
  return (
    <div className="grid w-full max-w-72 gap-3">
      <Textarea label="Văn bản" ref={text} />
      <div
        className="h-40 rounded-lg border border-border p-3 text-sm"
        onContextMenu={(event: MouseEvent) => {
          event.preventDefault();
          setPoint(new DOMPoint(event.clientX, event.clientY));
        }}
      >
        Bảng
      </div>
      <ContextMenu
        finalFocus={() => text.current}
        label="Bảng"
        onClose={() => {
          setPoint(undefined);
        }}
        point={point}
      >
        {rows()}
        <MenuItem onSelect={nothing}>Sắp xếp A đến Ỹ</MenuItem>
      </ContextMenu>
    </div>
  );
}

export { MenuContext };
