import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** Two primary buttons side by side, which a view should avoid: neither tells the user which action is the main one. */
function ButtonTwoPrimary(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Button variant="primary">Export</Button>
    </div>
  );
}

export { ButtonTwoPrimary };
