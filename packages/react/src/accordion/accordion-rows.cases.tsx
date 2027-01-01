import { AccordionItem } from "@lynstack/gom-react/accordion";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

/**
 * Three rows of settings: closed, open, and closed, with a detail each,
 * one of them too long for its row. `days` is in every detail, so that no
 * two accordions name a region the same on the page of its cases.
 */
function rows(days: string): ReactNode {
  return (
    <>
      <AccordionItem
        detail={`Tắt từ ${days} ngày trước`}
        icon={<LockIcon />}
        title="Mã hóa"
        value="ma-hoa"
      >
        Chọn cách mã hóa trước khi gửi link.
      </AccordionItem>
      <AccordionItem
        detail={`Còn ${days} ngày`}
        icon={<ClockIcon />}
        title="Thời hạn"
        value="thoi-han"
      >
        <TextField label="Số ngày" />
      </AccordionItem>
      <AccordionItem
        detail={`MacBook của Hằng, iPhone của Bưởi và máy khác, từ ${days} ngày trước`}
        title="Thiết bị"
        value="thiet-bi"
      >
        Năm thiết bị đang mở bản ghi này.
      </AccordionItem>
    </>
  );
}

export { rows };
