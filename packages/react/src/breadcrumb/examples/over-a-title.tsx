import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#orders", label: "Orders" },
];

/** Right over the title of the page, which then need not be said twice: `currentLabel` is left out. */
function BreadcrumbOverATitle(): ReactNode {
  return (
    <header className="w-full">
      <Breadcrumb
        items={ABOVE}
        label="Breadcrumb above a title"
        moreLabel="More pages"
      />
      <h2 className="text-xl font-semibold">Order 1024</h2>
    </header>
  );
}

export { BreadcrumbOverATitle };
