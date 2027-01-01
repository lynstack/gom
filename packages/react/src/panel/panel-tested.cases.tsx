"use client";

import { Button } from "@lynstack/gom-react/button";
import { Panel } from "@lynstack/gom-react/panel";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A panel that is open from the start, so the server draws the page with it, and that the app holds. */
function PanelOpen(): ReactNode {
  const [open, setOpen] = useState(true);
  const [name, setName] = useState("");
  return (
    <Panel
      closeLabel="Đóng"
      description="Áp dụng từ câu kế tiếp: Ấ, Ễ, ỗ, ự."
      onOpenChange={setOpen}
      open={open}
      size="sm"
      title="CHỌN GIỌNG ĐỌC ẤM VÀ DỄ NGHE"
      trigger={<Button variant="outline">Giọng đọc</Button>}
    >
      <TextField label="Tên giọng" onValueChange={setName} value={name} />
      <p className="wrap-anywhere">
        TựĐộngChuyểnGiọngTheoNgườiKểTrongTừngChươngSách
      </p>
    </Panel>
  );
}

const LINES = Array.from(
  { length: 30 },
  (_line: unknown, at: number) => at + 1,
);

/** More than any screen holds, with no control in it. */
const tall: ReactNode = (
  <Panel
    closeLabel="Đóng"
    title="Điều khoản"
    trigger={<Button>Điều khoản</Button>}
  >
    {LINES.map((line: number) => (
      <p key={line}>Điều {line}: giọng đọc chỉ dùng cho bản ghi này.</p>
    ))}
  </Panel>
);

const openAtFirst: ReactNode = <PanelOpen />;

export { openAtFirst, tall };
