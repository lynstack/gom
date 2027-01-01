import type { Names } from "./control-ark-names.ts";
import { accordionAnatomy } from "@ark-ui/react/accordion";
import { avatarAnatomy } from "@ark-ui/react/avatar";
import { qrCodeAnatomy } from "@ark-ui/react/qr-code";

/** Ark UI has no name for what stands in the row of an accordion, nor for what holds its content, nor for a row that is a switch. */
const ACCORDION_NAMES: Names = {
  ark: accordionAnatomy.keys(),
  own: ["icon", "title", "detail", "body", "switchRow"],
};

/** Ark UI has no name for where the app's own sign stands in an avatar. */
const AVATAR_NAMES: Names = { ark: avatarAnatomy.keys(), own: ["mark"] };

/** A group of avatars is a row of them, which Ark UI has no part for. */
const AVATAR_GROUP_NAMES: Names = {
  ark: avatarAnatomy.keys(),
  own: ["label", "item", "rest"],
};

/** A QR code takes the names of Ark UI's. */
const QR_CODE_NAMES: Names = { ark: qrCodeAnatomy.keys(), own: [] };

/** A table is built on no part of Ark UI, which has none. Its parts are named for the elements that HTML has for them, but for `root`, the box that scrolls. */
const TABLE_NAMES: Names = {
  ark: ["root"],
  own: [
    "table",
    "caption",
    "label",
    "header",
    "body",
    "footer",
    "head",
    "cell",
  ],
};

/** A data table is built on no part of Ark UI either. It takes the names of a table for its elements, and that of a checkbox for its inputs. */
const DATA_TABLE_NAMES: Names = {
  ark: ["root", "hiddenInput"],
  own: [
    "toolbar",
    "search",
    "narrowSort",
    "columnsText",
    "count",
    "columnsReset",
    "banner",
    "frame",
    "busyLine",
    "viewport",
    "table",
    "header",
    "body",
    "head",
    "headContent",
    "sortTrigger",
    "headText",
    "sortIcon",
    "columnTrigger",
    "resizeHandle",
    "row",
    "cell",
    "check",
    "bone",
    "filler",
    "noticeCell",
    "notice",
    "noticeTitle",
    "spacer",
    "more",
    "footer",
    "range",
    "rangeBusy",
    "pageSize",
    "pages",
    "cursorPages",
    "selection",
    "selectionText",
    "selectionPage",
    "selectionActions",
  ],
};

export {
  ACCORDION_NAMES,
  AVATAR_GROUP_NAMES,
  AVATAR_NAMES,
  DATA_TABLE_NAMES,
  QR_CODE_NAMES,
  TABLE_NAMES,
};
