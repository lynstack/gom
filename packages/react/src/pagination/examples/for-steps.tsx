import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";

/** What not to do: a number says nothing of a step, and lets the user skip one. */
function PaginationForSteps(): ReactNode {
  return (
    <div className="grid w-full justify-items-center gap-3">
      <p className="text-sm font-medium">Create your account</p>
      <Pagination
        className="justify-center"
        label="Steps"
        nextLabel="Next step"
        page={2}
        pageCount={4}
        pageHref={(one) => `?step=${one}`}
        pageLabel={(one) => `Step ${one}`}
        previousLabel="Previous step"
      />
    </div>
  );
}

export { PaginationForSteps };
