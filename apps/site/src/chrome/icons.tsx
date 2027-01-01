import type { ReactElement } from "react";

/**
 * A shape drawn with a line, as every icon of the site is, in a box of
 * 16 px unless `box` says otherwise: hidden from screen readers, named
 * by what holds it.
 */
function lineIcon(
  path: string,
  className = "size-4 shrink-0",
  box = "0 0 16 16",
): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox={box}
    >
      <path d={path} />
    </svg>
  );
}

function menuIcon(): ReactElement {
  return lineIcon("M2.5 4.5h11M2.5 8h11M2.5 11.5h11");
}

/** Three dots, for what else there is to do. */
function moreIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <circle cx="3" cy="8" r="1.25" />
      <circle cx="8" cy="8" r="1.25" />
      <circle cx="13" cy="8" r="1.25" />
    </svg>
  );
}

/** A disc, half of it filled, for how the site looks: light and dark, and the color of its theme. */
function contrastIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      viewBox="0 0 16 16"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 2.25a5.75 5.75 0 0 1 0 11.5Z" fill="currentColor" />
    </svg>
  );
}

function chevronDownIcon(): ReactElement {
  return lineIcon("m4 6 4 4 4-4");
}

function searchIcon(): ReactElement {
  return lineIcon(
    "M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM13.5 13.5l-3.2-3.2",
  );
}

function copyIcon(): ReactElement {
  return lineIcon(
    "M5.5 5.5v-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M3.5 5.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z",
  );
}

function checkIcon(): ReactElement {
  return lineIcon("m3.5 8.5 3 3 6-7");
}

function arrowRightIcon(): ReactElement {
  return lineIcon("M3 8h10M9 4l4 4-4 4");
}

function arrowLeftIcon(): ReactElement {
  return lineIcon("M13 8H3M7 4 3 8l4 4");
}

/** An arrow that leaves its box, for a link that opens outside the site. */
function outIcon(): ReactElement {
  return lineIcon("M6 3.5h6.5V10M12.5 3.5 4 12", "size-3 shrink-0");
}

/** A cross, the mark of what not to do. */
function crossMarkIcon(): ReactElement {
  return lineIcon("m4 4 8 8M12 4l-8 8");
}

/** A cross, as the button that closes a dialog shows, in the classes of that part. */
function crossIcon(className: string): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className={className}
      data-part="icon"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <path d="m5.5 5.5 9 9m0-9-9 9" />
    </svg>
  );
}

/** An arrow to the side, as an item that opens a menu of more shows, in the classes of that part. */
function chevronRightIcon(className: string): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className={className}
      data-part="indicator"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="m6 4 4 4-4 4" />
    </svg>
  );
}

/** The mark of GitHub, for the link to the repository. */
function githubIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

/** A page with a corner turned, for the words of a page as a file. */
function fileIcon(): ReactElement {
  return lineIcon(
    "M9 2.5H4.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6L9 2.5ZM9 2.5V6h3.5M6 9h4M6 11h2.5",
  );
}

/** A link that is cut, for an address that leads nowhere. */
function lostIcon(): ReactElement {
  return lineIcon(
    "M9.5 6.5 11 5a4.25 4.25 0 0 1 6 6l-1.5 1.5M14.5 17.5 13 19a4.25 4.25 0 0 1-6-6l1.5-1.5M4.5 4.5l15 15",
    "size-6 shrink-0",
    "0 0 24 24",
  );
}

/** A triangle with a mark in it, for what failed. */
function failedIcon(): ReactElement {
  return lineIcon(
    "M12 4 3 19.5h18L12 4ZM12 10v4.5M12 17v.01",
    "size-6 shrink-0",
    "0 0 24 24",
  );
}

function chevronIcon(): ReactElement {
  return lineIcon(
    "m6 4 4 4-4 4",
    "size-4 shrink-0 transition-transform group-open:rotate-90",
  );
}

export {
  chevronDownIcon,
  contrastIcon,
  arrowLeftIcon,
  arrowRightIcon,
  checkIcon,
  chevronIcon,
  chevronRightIcon,
  copyIcon,
  crossIcon,
  crossMarkIcon,
  failedIcon,
  fileIcon,
  githubIcon,
  lineIcon,
  lostIcon,
  menuIcon,
  moreIcon,
  outIcon,
  searchIcon,
};
