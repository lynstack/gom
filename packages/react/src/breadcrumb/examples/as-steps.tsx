import { Breadcrumb } from "@lynstack/gom-react/breadcrumb";
import type { ReactNode } from "react";

const STEPS = [
  { href: "#cart", label: "Cart" },
  { href: "#address", label: "Address" },
];

/** What not to do: the steps of a task are not pages one above the other, and nothing says what is left. */
function BreadcrumbAsSteps(): ReactNode {
  return (
    <Breadcrumb
      currentLabel="Payment"
      items={STEPS}
      label="Checkout"
      moreLabel="More steps"
    />
  );
}

export { BreadcrumbAsSteps };
