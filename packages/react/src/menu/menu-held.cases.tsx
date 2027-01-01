"use client";

import {
  ContextMenu,
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuLinkItem,
  MenuSub,
} from "@lynstack/gom-react/menu";
import type { MouseEvent, ReactNode } from "react";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Textarea } from "@lynstack/gom-react/textarea";

function nothing(): void {
  // A case does nothing with a choice.
}

/** What the page says of the links that were followed, and the items that hold it. */
function useItems(): readonly [ReactNode, ReactNode] {
  const [followed, setFollowed] = useState<readonly string[]>([]);
  const [grid, setGrid] = useState(false);
  const follow = (href: string): void => {
    setFollowed((before: readonly string[]) => [...before, href]);
  };
  const items = (
    <>
      <MenuCheckboxItem
        checked={grid}
        onCheckedChange={setGrid}
        shortcut={["⌘", "⇧", "K"]}
      >
        Hiện KÍCH THƯỚC THẬT của từng món sau khi nung: Ễ Ỗ Ự
      </MenuCheckboxItem>
      <MenuCheckboxItem checked disabled onCheckedChange={nothing}>
        Hiện ghi chú
      </MenuCheckboxItem>
      <MenuLinkItem href="#lich-su" onFollow={follow} shortcut={["G", "H"]}>
        Lịch sử thay đổi
      </MenuLinkItem>
      <MenuItem onSelect={nothing} shortcut={["⌫"]} variant="destructive">
        Xóa bản vẽ
      </MenuItem>
    </>
  );
  return [items, <output key="followed">{followed.join(" ")}</output>];
}

/**
 * The same items in a menu, in a menu of more, and in one that a right
 * click opens: the menu gives the focus to the text after a choice.
 */
function MenuHeld(): ReactNode {
  const text = useRef<HTMLTextAreaElement>(null);
  const [point, setPoint] = useState<DOMPoint>();
  const [items, followed] = useItems();
  return (
    <div className="grid w-full max-w-72 justify-items-start gap-3">
      <Textarea label="Văn bản" ref={text} />
      <Menu
        finalFocus={() => text.current}
        trigger={<Button variant="outline">Xem</Button>}
      >
        {items}
        <MenuSub label="Thêm">{items}</MenuSub>
      </Menu>
      <div
        className="h-24 w-full rounded-lg border border-border p-3 text-sm"
        onContextMenu={(event: MouseEvent) => {
          event.preventDefault();
          setPoint(new DOMPoint(event.clientX, event.clientY));
        }}
      >
        Bảng
      </div>
      <ContextMenu
        label="Bảng"
        onClose={() => {
          setPoint(undefined);
        }}
        point={point}
      >
        {items}
      </ContextMenu>
      {followed}
    </div>
  );
}

export { MenuHeld };
