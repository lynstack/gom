import { Accordion, AccordionItem } from "@lynstack/gom-react/accordion";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { AccordionHidesAnError } from "./examples/hides-an-error.tsx";
import { AccordionQuestions } from "./examples/questions.tsx";
import { AccordionSettings } from "./examples/settings.tsx";
import { AccordionSingle } from "./examples/single.tsx";
import { AccordionWorkshop } from "./examples/workshop.tsx";
import type { Cases } from "#src/shared/cases.ts";
import { kinds } from "./accordion-kinds.cases.tsx";
import { rows } from "./accordion-rows.cases.tsx";

const cases: Cases = [
  exampleOf("questions", <AccordionQuestions />),
  exampleOf("settings", <AccordionSettings />),
  exampleOf("workshop", <AccordionWorkshop />),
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
  caseOf("kinds-plain", kinds("plain", "7")),
  caseOf("kinds-card", kinds("card", "8")),
];

export { cases };
