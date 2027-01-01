"use client";

import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import type { AccordionVariant } from "@lynstack/gom-react/accordion";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Switches } from "./accordion-switches.cases.tsx";
import { TrashIcon } from "@lynstack/gom-react/icons/trash";
import { useState } from "react";

/** A row that is open at first, and one that deletes, each `disabled` or not, with `count` in their details. */
function lockable(disabled: boolean, count: string): ReactNode {
  return (
    <>
      <AccordionItem
        detail={`Đã xuất ${count}`}
        disabled={disabled}
        title="Xuất hóa đơn"
        value="hoa-don"
      >
        Mỗi đơn có một hóa đơn.
      </AccordionItem>
      <AccordionItem
        detail={`${count} đơn đang chờ`}
        disabled={disabled}
        icon={<TrashIcon />}
        title="Xóa xưởng"
        value="xoa"
        variant="destructive"
      >
        Không lấy lại được.
      </AccordionItem>
    </>
  );
}

/** Each kind of row, in `variant`. The button under them locks the last row and the one before it, while the page is open. */
function AccordionKinds(props: {
  readonly count: string;
  readonly variant: AccordionVariant;
}): ReactNode {
  const [locked, setLocked] = useState(false);
  return (
    <div className="grid w-full max-w-md justify-items-start gap-3">
      <Accordion
        className="w-full"
        defaultValue={["hoa-don"]}
        variant={props.variant}
      >
        <AccordionItem
          detail={`Từ ${props.count} giờ`}
          title="Giờ mở cửa"
          value="gio"
        >
          Mở từ tám giờ.
        </AccordionItem>
        <AccordionItem
          detail={`Còn thiếu ${props.count} số`}
          disabled
          title="Mã số thuế"
          value="ma-so"
        >
          Chưa nhập mã số thuế.
        </AccordionItem>
        <Switches />
        {lockable(locked, props.count)}
      </Accordion>
      <Button
        onClick={() => {
          setLocked(!locked);
        }}
        size="sm"
      >
        Khóa hai hàng cuối
      </Button>
    </div>
  );
}

/**
 * What the cases of every kind of row draw, in `variant`. `count` is in
 * every detail, so that no two accordions name a region the same on the
 * page of its cases.
 */
function kinds(variant: AccordionVariant, count: string): ReactNode {
  return <AccordionKinds count={count} variant={variant} />;
}

export { kinds };
