import type { ReactNode } from "react";
import { buttonRecipe } from "@lynstack/gom-react/button";

/** A link that must look like a button: the button recipe on an `<a>`, which stays a link. */
function ButtonAsLink(): ReactNode {
  return (
    <a className={buttonRecipe({ variant: "outline" })} href="#props">
      See the props
    </a>
  );
}

export { ButtonAsLink };
