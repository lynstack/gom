/**
 * The icons as their page lists them, each by the name of its module,
 * under the heading of what it is for. The groups and their order are a
 * choice, so they are written by hand: `pnpm registry` fails for an icon
 * that is not here.
 */
const ICON_GROUPS = [
  {
    icons: [
      "plus",
      "minus",
      "check",
      "x",
      "search",
      "copy",
      "share",
      "download",
      "upload",
      "trash",
      "undo",
      "redo",
      "refresh",
      "eye",
      "eye-off",
    ],
    name: "Actions",
  },
  {
    icons: [
      "menu",
      "panel",
      "more",
      "chevron-down",
      "chevron-right",
      "sliders",
    ],
    name: "Menus and navigation",
  },
  {
    icons: ["info", "help", "alert", "clock", "renew", "lock", "flag", "flame"],
    name: "Status",
  },
  {
    icons: [
      "bold",
      "italic",
      "strikethrough",
      "heading",
      "quote",
      "link",
      "unlink",
      "list",
      "list-ordered",
      "list-todo",
      "indent",
      "outdent",
      "code",
      "code-block",
      "table",
      "markdown",
    ],
    name: "Text editing",
  },
  {
    icons: ["file", "paperclip", "mail", "inbox", "transfer", "qr-code"],
    name: "Files and sharing",
  },
  {
    icons: ["sun", "moon", "monitor", "keyboard-hide"],
    name: "Device and display",
  },
] as const;

/** The name of an icon that a group holds. */
type IconName = (typeof ICON_GROUPS)[number]["icons"][number];

/** Other words that a person may look for an icon by, where neither its name nor what it says holds them. */
const ALSO_CALLED: ReadonlyMap<string, string> = new Map<IconName, string>([
  ["alert", "error warning danger"],
  ["check", "tick confirm success"],
  ["chevron-down", "arrow expand dropdown"],
  ["chevron-right", "arrow next forward"],
  ["clock", "history schedule"],
  ["copy", "duplicate clipboard"],
  ["download", "export"],
  ["eye", "visible preview password"],
  ["eye-off", "invisible password"],
  ["file", "page"],
  ["flame", "fire burn"],
  ["help", "support"],
  ["inbox", "receive"],
  ["list-ordered", "ol numbers"],
  ["list-todo", "checklist tasks"],
  ["list", "bullets ul"],
  ["lock", "secure password"],
  ["mail", "message"],
  ["menu", "hamburger"],
  ["minus", "subtract less decrease"],
  ["monitor", "desktop"],
  ["moon", "night theme"],
  ["more", "ellipsis overflow options"],
  ["panel", "layout drawer"],
  ["plus", "create more increase"],
  ["refresh", "reload sync"],
  ["renew", "repeat loop recurring"],
  ["search", "find"],
  ["share", "export"],
  ["sliders", "preferences options filter gear"],
  ["strikethrough", "strike"],
  ["sun", "day theme"],
  ["transfer", "swap exchange"],
  ["trash", "remove bin"],
  ["x", "cancel dismiss remove"],
]);

export { ALSO_CALLED, ICON_GROUPS };
export type { IconName };
