import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { BreadcrumbItem } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { BreadcrumbAPage } from "./examples/a-page.tsx";
import { BreadcrumbAsSteps } from "./examples/as-steps.tsx";
import { BreadcrumbDeep } from "./examples/deep.tsx";
import { BreadcrumbInACard } from "./examples/in-a-card.tsx";
import { BreadcrumbOverATitle } from "./examples/over-a-title.tsx";
import type { Cases } from "#src/shared/cases.ts";

/** A path five pages deep, each of whose addresses is the page itself, so that a press leads nowhere else. */
const PATH: readonly BreadcrumbItem[] = [
  { href: "#cua-hang", label: "Cửa hàng" },
  { href: "#kho", label: "Kho miền Nam" },
  { href: "#gom", label: "Gốm gia dụng" },
  { href: "#bat", label: "Bát đĩa" },
  { href: "#lam", label: "Men lam" },
];

/** The first three pages of the path: the most that show in a wide row, with no menu. */
const THREE = PATH.filter(
  ({ label }) => !["Bát đĩa", "Men lam"].includes(label),
);

/** The path `items` to the page `current`, in a navigation named `label`. */
function crumbsOf(
  label: string,
  items: readonly BreadcrumbItem[],
  current?: string,
): ReactNode {
  return (
    <Breadcrumb
      currentLabel={current}
      items={items}
      label={label}
      moreLabel="Các cấp ở giữa"
    />
  );
}

const cases: Cases = [
  exampleOf("a-page", <BreadcrumbAPage />),
  exampleOf("deep", <BreadcrumbDeep />),
  exampleOf("in-a-card", <BreadcrumbInACard />),
  exampleOf("over-a-title", <BreadcrumbOverATitle />),
  exampleOf("as-steps", <BreadcrumbAsSteps />),
  caseOf("five-above", crumbsOf("Năm cấp trên", PATH, "Bát cơm men lam")),
  caseOf("three-above", crumbsOf("Ba cấp trên", THREE, "Bát đĩa")),
  caseOf("one-above", crumbsOf("Một cấp trên", PATH.slice(0, 1), "Đơn hàng")),
  caseOf("none-above", crumbsOf("Không có cấp trên", [], "Cửa hàng")),
  caseOf("no-current", crumbsOf("Không có trang này", PATH)),
  caseOf(
    "long-names",
    crumbsOf(
      "Tên dài",
      [
        {
          href: "#cua-hang",
          label: "Cửa hàng gốm sứ gia dụng và trang trí nội thất",
        },
        {
          href: "#bo-suu-tap",
          label: "Bộ sưu tập men lam vẽ tay của làng Bát Tràng",
        },
      ],
      "Bát cơm men lam vẽ tay hoa sen, đường kính 11 cm, bộ sáu chiếc có hộp quà tặng kèm theo",
    ),
  ),
  caseOf(
    "stacked-accents",
    crumbsOf(
      "ẤỄỖỰ",
      [{ href: "#ho-tro", label: "HỖ TRỢ ẤỄỖỰ" }],
      "NGUYỄN ĐỖ ẤỄỖỰ",
    ),
  ),
];

export { cases };
