import type { ReactElement } from "react";
import { lineIcon } from "@/chrome/icons.tsx";

/** The icons that the playgrounds give a component which takes one: an app brings its own. */
function plusIcon(): ReactElement {
  return lineIcon("M8 3.5v9M3.5 8h9");
}

function boldIcon(): ReactElement {
  return lineIcon(
    "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z",
  );
}

export { boldIcon, plusIcon };
