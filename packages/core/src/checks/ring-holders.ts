import type { Holders } from "./ring-checks.ts";

/**
 * For each recipe of several parts, each part that draws the focus ring
 * with the parts that hold it on the page, the nearest first: what the
 * classes of a recipe cannot say, and the ring's ground depends on. The
 * recipes' test reads it with the classes (`ring-checks.ts`), and fails
 * for a ring that is not here, and for a name that is no part.
 */
const RING_HOLDERS: Readonly<Record<string, Holders>> = {
  accordionRecipe: { itemTrigger: ["item", "root"] },
  bannerRecipe: { closeTrigger: ["root"] },
  breadcrumbRecipe: { link: ["item", "list", "root"] },
  checkboxRecipe: { control: ["root"] },
  comboboxRecipe: {
    chipDeleteTrigger: ["chip", "control"],
    clearTrigger: ["control"],
    control: ["root"],
    item: ["content"],
    trigger: ["control"],
  },
  commandPaletteRecipe: {
    closeTrigger: ["control", "content"],
    item: ["body", "content"],
  },
  dataTableRecipe: {
    columnTrigger: ["headContent", "head", "viewport"],
    sortTrigger: ["headContent", "head", "viewport"],
    viewport: ["frame", "root"],
  },
  dialogRecipe: { body: ["content"], closeTrigger: ["header", "content"] },
  fileUploadRecipe: { dropzone: ["root"] },
  menuRecipe: { item: ["content"] },
  numberFieldRecipe: {
    control: ["root"],
    decrementTrigger: ["control", "root"],
    incrementTrigger: ["control", "root"],
  },
  paginationRecipe: {
    item: ["list", "body", "root"],
    nextTrigger: ["body", "root"],
    prevTrigger: ["body", "root"],
  },
  passwordFieldRecipe: {
    input: ["root"],
    visibilityTrigger: ["input", "root"],
  },
  popoverRecipe: { body: ["content"] },
  radioGroupRecipe: {
    item: ["list", "root"],
    itemControl: ["item", "list", "root"],
  },
  searchFieldRecipe: { input: ["root"] },
  segmentedControlRecipe: { list: ["root"] },
  selectRecipe: { item: ["content"], trigger: ["root"] },
  sheetRecipe: { body: ["content"], closeTrigger: ["header", "content"] },
  sidebarRecipe: {
    item: ["list", "itemGroup", "body", "root"],
    triggerItem: ["list", "itemGroup", "body", "root"],
  },
  sliderRecipe: { thumb: ["rail", "control", "root"] },
  splitButtonRecipe: { actionTrigger: ["root"], trigger: ["root"] },
  statusScreenRecipe: { title: ["root"] },
  switchRecipe: { control: ["root"] },
  tableRecipe: { root: [] },
  tabsRecipe: { content: ["root"], trigger: ["list", "root"] },
  textFieldRecipe: { control: ["root"], input: ["control", "root"] },
  textareaRecipe: { textarea: ["root"] },
  toastRecipe: {
    actionTrigger: ["body", "root"],
    clearTrigger: ["group"],
    closeTrigger: ["root"],
    root: ["group"],
  },
};

export { RING_HOLDERS };
