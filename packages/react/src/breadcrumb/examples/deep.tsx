import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const ABOVE = [
  { href: "#shop", label: "Shop" },
  { href: "#kitchen", label: "Kitchen" },
  { href: "#ceramics", label: "Ceramics" },
  { href: "#bowls", label: "Bowls and plates" },
  { href: "#celadon", label: "Celadon glaze" },
];

/** Five pages above: those in the middle are in a menu. */
function BreadcrumbDeep(): ReactNode {
  return (
    <Breadcrumb
      currentLabel="Hand-painted rice bowl"
      items={ABOVE}
      label="Product breadcrumb"
      moreLabel="More pages"
    />
  );
}

export { BreadcrumbDeep };
