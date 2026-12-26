"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Enough paragraphs to be taller than any viewport. */
const PARAGRAPHS = 12;

/** The text, with Vietnamese diacritics, in a body that scrolls. */
function text(): ReactNode {
  return (
    <DialogBody className="grid gap-3">
      {Array.from({ length: PARAGRAPHS }, (_paragraph: unknown, at: number) => (
        <p key={at}>
          Ễ Ỗ Ự: mỗi giọng đọc được lưu cùng tên bạn đặt, câu bạn đã đọc và ngày
          tạo. Bạn có thể đổi tên hoặc xóa giọng bất cứ lúc nào.
        </p>
      ))}
    </DialogBody>
  );
}

/** The one action, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} variant="primary">
        Tôi đồng ý
      </Button>
    </DialogFooter>
  );
}

/** Vietnamese diacritics (stacked tone marks) in every part, under a title long enough to wrap. */
function DialogStackedAccents(): ReactNode {
  const [open, setOpen] = useState(false);
  const close = (): void => {
    setOpen(false);
  };
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở: ẤỄỖỰ ấễỗự
      </Button>
      <Dialog
        closeLabel="Đóng"
        description="DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
        onOpenChange={setOpen}
        open={open}
        title="Ấn giữ để nghe lại: Ễ Ỗ Ự và những dấu chồng khác của tiếng Việt"
      >
        {text()}
        {answer(close)}
      </Dialog>
    </>
  );
}

export { DialogStackedAccents };
