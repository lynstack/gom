"use client";

import type {
  CommandPaletteItem,
  CommandPaletteItemGroup,
} from "@lynstack/gom-react/command-palette";
import { Button } from "@lynstack/gom-react/button";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { ReactNode } from "react";
import { useState } from "react";

/** What a palette of the cases takes: its items and its state. */
interface HeldProps {
  readonly footer?: ReactNode;
  readonly items: readonly (CommandPaletteItem | CommandPaletteItemGroup)[];
  readonly loadingText?: string;
}

/** A palette that a button opens, in Vietnamese. */
function Held(props: HeldProps): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở bảng lệnh
      </Button>
      <CommandPalette
        closeLabel="Đóng"
        emptyText="Không có lệnh nào khớp"
        footer={props.footer}
        items={props.items}
        label="Tìm hoặc chạy lệnh"
        loadingText={props.loadingText}
        onOpenChange={setOpen}
        open={open}
        placeholder="Gõ một lệnh hoặc tên trang"
        resultsText={(count: number) => `${count} lệnh`}
      />
    </>
  );
}

export { Held };
