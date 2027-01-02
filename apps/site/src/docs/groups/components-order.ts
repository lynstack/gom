/** The components under one heading of the site's navigation, each by the name of its page. */
interface ComponentGroup {
  readonly components: readonly string[];
  readonly name: string;
}

/**
 * The components as the site's navigation lists them, each by the name
 * of its page, under the heading of what it is for: what a person
 * presses, what takes what they type or choose, what tells them
 * something, what floats over the page, what shows a thing, and what
 * leads from one view to another. The groups and their order are a
 * choice, so they are written by hand, and they are all that is: `pnpm
 * registry --update` writes the pages of the site from them, and fails
 * for a page of `docs/components` that is not here.
 */
const COMPONENT_GROUPS: readonly ComponentGroup[] = [
  {
    components: [
      "button",
      "icon-button",
      "copy-button",
      "split-button",
      "toggle-button",
      "toolbar",
    ],
    name: "Actions",
  },
  {
    components: [
      "text-field",
      "number-field",
      "password-field",
      "search-field",
      "textarea",
      "checkbox",
      "radio-group",
      "select",
      "combobox",
      "segmented-control",
      "switch",
      "slider",
      "file-upload",
    ],
    name: "Forms",
  },
  {
    components: [
      "banner",
      "toast",
      "progress-bar",
      "spinner",
      "skeleton",
      "status-screen",
    ],
    name: "Feedback",
  },
  {
    components: [
      "dialog",
      "sheet",
      "popover",
      "panel",
      "menu",
      "command-palette",
      "tooltip",
    ],
    name: "Overlays",
  },
  {
    components: [
      "accordion",
      "avatar",
      "avatar-group",
      "badge",
      "card",
      "data-table",
      "virtual-data-table",
      "kbd",
      "qr-code",
      "table",
    ],
    name: "Data display",
  },
  {
    components: ["breadcrumb", "pagination", "sidebar", "tabs"],
    name: "Navigation",
  },
];

/** Every component, in the order of the groups: what a list of them all follows. */
const COMPONENT_ORDER: readonly string[] = COMPONENT_GROUPS.flatMap(
  (group: ComponentGroup) => group.components,
);

export { COMPONENT_GROUPS, COMPONENT_ORDER };
export type { ComponentGroup };
