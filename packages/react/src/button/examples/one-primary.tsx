import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

/** One primary button beside a secondary one: the primary button is the action most users came for. */
function ButtonOnePrimary(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Button>Cancel</Button>
    </div>
  );
}

export { ButtonOnePrimary };
