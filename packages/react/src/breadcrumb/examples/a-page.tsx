import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#orders", label: "Orders" },
];

/** The pages above an order, each a link, and the order itself. */
function BreadcrumbAPage(): ReactNode {
  return (
    <Breadcrumb
      currentLabel="Order 1024"
      items={ABOVE}
      label="Breadcrumb"
      moreLabel="More pages"
    />
  );
}

export { BreadcrumbAPage };
