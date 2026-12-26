/**
 * The `tabindex` of a row that scrolls and holds stops of Tab of its
 * own: a row of tools, of tabs, of segments. Firefox stops Tab at what
 * scrolls, before what it holds, so a person would press Tab twice to
 * reach a tool, and the arrows would scroll the row where they move the
 * focus. With this the row is no stop: the focus goes to what it holds,
 * and the row scrolls to what has the focus.
 */
const NO_STOP = -1;

export { NO_STOP };
