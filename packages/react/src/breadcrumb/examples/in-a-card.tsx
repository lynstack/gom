import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#ceramics", label: "Ceramics" },
];

/** In a narrow place, the page just above and the current one show, and the others are in the menu. */
function BreadcrumbInACard(): ReactNode {
  return (
    <div className="w-full max-w-72 rounded-2xl border border-border px-4 py-2">
      <Breadcrumb
        currentLabel="Hand-painted rice bowl"
        items={ABOVE}
        label="Breadcrumb in a card"
        moreLabel="More pages"
      />
    </div>
  );
}

export { BreadcrumbInACard };
