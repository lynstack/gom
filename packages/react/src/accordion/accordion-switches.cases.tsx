"use client";

import { AccordionSwitch } from "@lynstack/gom-react/accordion";
import { InboxIcon } from "@lynstack/gom-react/icons/inbox";
import type { ReactNode } from "react";
import { useState } from "react";

function nothing(): void {
  // A case holds no change of what is disabled or being saved.
}

/** The rows that are switches: one that works, one that is saved, and one that is not available. */
function Switches(): ReactNode {
  const [takes, setTakes] = useState(false);
  return (
    <>
      <AccordionSwitch
        checked={takes}
        description="Tắt thì khách vẫn xem được mọi món, chỉ KHÔNG ĐẶT ĐƯỢC: ẤỄỖỰ."
        icon={<InboxIcon />}
        label="Ẩn những mẻ ỄẤỖ đã nung từ nhiều năm trước khỏi trang bán"
        onCheckedChange={setTakes}
      />
      <AccordionSwitch
        busy
        checked
        label="Nghỉ cuối tuần"
        onCheckedChange={nothing}
      />
      <AccordionSwitch
        checked={false}
        disabled
        label="Nhận thẻ"
        onCheckedChange={nothing}
      />
    </>
  );
}

export { Switches };
