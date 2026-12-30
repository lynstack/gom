import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";
import { ClockIcon } from "@lynstack/gom-react/icons/clock";
import { LockIcon } from "@lynstack/gom-react/icons/lock";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { AccordionHidesAnError } from "./examples/hides-an-error.tsx";
import { AccordionQuestions } from "./examples/questions.tsx";
import { AccordionSettings } from "./examples/settings.tsx";
import { AccordionSingle } from "./examples/single.tsx";
import type { Cases } from "#src/shared/cases.ts";

/**
 * Three rows of settings: closed, open, and closed, with a detail each,
 * one of them too long for its row. `days` is in every detail, so that no
 * two accordions name a region the same on the page of every case.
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

const cases: Cases = [
  exampleOf("questions", <AccordionQuestions />),
  exampleOf("settings", <AccordionSettings />),
  exampleOf("single", <AccordionSingle />),
  exampleOf("hides-an-error", <AccordionHidesAnError />),
  caseOf(
    "plain",
    <Accordion
      className="w-full max-w-md"
      defaultValue={["thoi-han"]}
      headingLevel={2}
    >
      {rows("7")}
    </Accordion>,
  ),
  caseOf(
    "card",
    <Accordion
      className="w-full max-w-md"
      defaultValue={["thoi-han"]}
      headingLevel={2}
      variant="card"
    >
      {rows("8")}
    </Accordion>,
  ),
  caseOf(
    "card-single",
    <Accordion
      className="w-full max-w-md"
      defaultValue={["thoi-han"]}
      single
      variant="card"
    >
      {rows("9")}
    </Accordion>,
  ),
  caseOf(
    "stacked-accents",
    <Accordion className="w-full max-w-md" defaultValue={["am"]}>
      <AccordionItem detail="ẤỄỖỰ ấễỗự" title="DỄ ĐỌC, HỖ TRỢ" value="am">
        Ễnh ương kêu ở đâu, và vì sao DỄ ĐỌC?
      </AccordionItem>
    </Accordion>,
  ),
  caseOf(
    "long-title",
    <Accordion className="w-full max-w-64" defaultValue={["dai"]}>
      <AccordionItem
        title="Vì sao tiêu đề dài thế này vẫn xuống dòng mà không đẩy mũi tên ra ngoài?"
        value="dai"
      >
        Tiêu đề xuống dòng, và mũi tên đứng giữa.
      </AccordionItem>
      <AccordionItem
        detail="Đang bật"
        title="TựĐộngGửiLạiNhữngTinNhắnChưaĐếnNơiKhiMấtKếtNối"
        value="lien"
      >
        huong_dan_tu_dong_gui_lai_khong_co_khoang_trang_nao_de_xuong_dong
      </AccordionItem>
    </Accordion>,
  ),
];

export { cases };
