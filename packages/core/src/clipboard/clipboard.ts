/** The type that a clipboard takes plain text under. */
const PLAIN = "text/plain";

/** What is still on its way, as a clipboard takes it. */
async function blobOf(text: Promise<string>): Promise<Blob> {
  return new Blob([await text], { type: PLAIN });
}

/**
 * Hands `text`, which is still on its way, to the clipboard as it is,
 * within the press that asked for it: Safari refuses what is written
 * after a wait.
 */
async function writeArriving(text: Promise<string>): Promise<void> {
  const item = new ClipboardItem({ [PLAIN]: blobOf(text) });
  await navigator.clipboard.write([item]);
}

/** Writes `text` to the clipboard once it is there: for text at hand, and for a browser that cannot be handed what is on its way. */
async function writeText(text: Promise<string> | string): Promise<void> {
  await navigator.clipboard.writeText(await text);
}

/**
 * Copies `text` to the clipboard, as plain text. Call it from a press,
 * and call it at once: a browser refuses to copy without one, and Safari
 * refuses after a wait.
 *
 * @param text What is copied. Text that has to be loaded first is given
 *   as its promise, which the clipboard waits for.
 * @returns Whether the text was copied. It is `false`, and nothing is
 *   thrown, when the browser refuses, as on a page that is not served
 *   over HTTPS, and when the promise rejects. Tell the user either way.
 */
async function copyText(text: Promise<string> | string): Promise<boolean> {
  try {
    await (typeof text === "string" || typeof ClipboardItem !== "function"
      ? writeText(text)
      : writeArriving(text));
    return true;
  } catch {
    return false;
  }
}

export { copyText };
