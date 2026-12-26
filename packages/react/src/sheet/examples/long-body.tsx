"use client";

import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Enough paragraphs to be taller than any viewport. */
const PARAGRAPHS = 12;

/** The guide: text only, in a body that scrolls. */
function guide(): ReactNode {
  return (
    <SheetBody className="grid gap-3">
      {Array.from({ length: PARAGRAPHS }, (_paragraph: unknown, at: number) => (
        <p key={at}>
          Ễ Ỗ Ự: mỗi giọng đọc được lưu cùng tên bạn đặt, câu bạn đã đọc và ngày
          tạo. Bạn có thể đổi tên hoặc xóa giọng bất cứ lúc nào.
        </p>
      ))}
    </SheetBody>
  );
}

/** A body taller than the maximum height of a sheet scrolls, under a title long enough to wrap. */
function SheetLongBody(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Xem hướng dẫn
      </Button>
      <Sheet
        closeLabel="Đóng"
        description="DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        onOpenChange={setOpen}
        open={open}
        title="Ấn giữ để nghe lại: Ễ Ỗ Ự và những dấu chồng khác của tiếng Việt"
      >
        {guide()}
      </Sheet>
    </>
  );
}

export { SheetLongBody };
