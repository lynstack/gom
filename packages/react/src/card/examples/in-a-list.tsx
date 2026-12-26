import type { ReactNode } from "react";
import { cardRecipe } from "@lynstack/gom-react/card";

/** Items of the same kind, each styled as a card with `cardRecipe`, which stays an item of its list. */
function CardInAList(): ReactNode {
  return (
    <ul className="grid w-full max-w-96 gap-2 text-sm">
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">December report</p>
        <p className="text-muted-foreground">Edited yesterday</p>
      </li>
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">Meeting notes</p>
        <p className="text-muted-foreground">Edited 2 hours ago</p>
      </li>
      <li className={cardRecipe({ padding: "sm" })}>
        <p className="font-medium">Lease agreement</p>
        <p className="text-muted-foreground">Edited last week</p>
      </li>
    </ul>
  );
}

export { CardInAList };
