import type { ReactNode } from "react";
import { badgeRecipe } from "@lynstack/gom-react/badge";

/** A list item styled as a badge: it takes the classes of `badgeRecipe`, and stays an item of its list. */
function BadgeAsListItem(): ReactNode {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li className={badgeRecipe({ variant: "neutral" })}>Audio</li>
      <li className={badgeRecipe({ variant: "neutral" })}>Vietnamese</li>
      <li className={badgeRecipe({ variant: "primary" })}>New</li>
    </ul>
  );
}

export { BadgeAsListItem };
