import type { ReactElement } from "react";
import { lineIcon } from "@/chrome/icons.tsx";

/** The icons of the first page's own controls, each drawn with a line in a box of 16 px. */
function boldIcon(): ReactElement {
  return lineIcon(
    "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z",
  );
}

function italicIcon(): ReactElement {
  return lineIcon("M7 3h5M4 13h5M9.5 3l-3 10");
}

function underlineIcon(): ReactElement {
  return lineIcon("M4.5 3v4.5a3.5 3.5 0 0 0 7 0V3M3.5 13.5h9");
}

function bellIcon(): ReactElement {
  return lineIcon("M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3L4 11ZM6.5 14h3");
}

function shareIcon(): ReactElement {
  return lineIcon("M8 10V2.5M8 2.5 5.5 5M8 2.5 10.5 5M3.5 8.5v4h9v-4");
}

function trashIcon(): ReactElement {
  return lineIcon(
    "M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.5 8.5h6l.5-8.5M6.75 7v3.5M9.25 7v3.5",
  );
}

function warningIcon(): ReactElement {
  return lineIcon("M8 2.5 1.75 13.25h12.5L8 2.5ZM8 6.5v3M8 11.25v.01");
}

export {
  bellIcon,
  boldIcon,
  italicIcon,
  shareIcon,
  trashIcon,
  underlineIcon,
  warningIcon,
};
