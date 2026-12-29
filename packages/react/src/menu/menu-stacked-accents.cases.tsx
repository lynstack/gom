"use client";

import {
  Menu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

function replay(): void {
  // Your app replays what the voice has read here.
}

function improve(): void {
  // Your app makes the voice easier to read here.
}

function remove(): void {
  // Your app deletes the voice here, after a confirmation.
}

/** Items under a label, with Vietnamese diacritics (stacked tone marks), one of them long enough to wrap. */
function MenuStackedAccents(): ReactNode {
  return (
    <Menu trigger={<Button variant="outline">Mở: ẤỄỖỰ ấễỗự</Button>}>
      <MenuGroup label="ẤỄỖỰ ấễỗự">
        <MenuItem onSelect={replay}>
          Ấn giữ để nghe lại những đoạn đã đọc bằng giọng này: Ễ Ỗ Ự
        </MenuItem>
        <MenuItem onSelect={improve}>DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG</MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem onSelect={remove} variant="destructive">
        Xóa giọng đọc
      </MenuItem>
    </Menu>
  );
}

export { MenuStackedAccents };
