/**
 * The roles of the parts of the search, as the combobox of the ARIA
 * Authoring Practices names them
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/): a field that
 * keeps the focus and controls a list, and each choice of the list. No
 * element of HTML is a list of links that a field controls, so each is a
 * role that the site's own element takes.
 */
const COMBOBOX = "combobox";
const LISTBOX = "listbox";
const OPTION = "option";

/** The id of the choice at `at` in the list `list`, which the field names as the one the arrows are on. */
function optionId(list: string, at: number): string {
  return `${list}-${at}`;
}

export { COMBOBOX, LISTBOX, OPTION, optionId };
