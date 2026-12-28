/**
 * What a page logs that a test answers for: each error and each warning
 * that the test does not expect, and what the page throws.
 */
import type { ConsoleMessage, Page } from "@playwright/test";

/**
 * What Firefox says, as a warning, of a script that did not load, with
 * its address. It says so too of a script that the page was still
 * loading as it left for another address, where Chromium and WebKit say
 * nothing.
 */
const NOT_LOADED =
  /Loading failed for the <script> with source “(?<address>[^”]+)”/u;

/**
 * Whether `line` is Firefox's word for a script that the page gave up
 * by leaving, and no fault: the server answers with the script when it
 * is asked again. A script that it does not answer with is a fault.
 */
async function isGivenUp(page: Page, line: string): Promise<boolean> {
  const address = NOT_LOADED.exec(line)?.groups?.["address"];
  if (address === undefined) {
    return false;
  }
  const answer = await page.request.get(address);
  return answer.ok();
}

/**
 * Keeps what `page` logs from now on, and gives what tells it: a line
 * for each error and each warning that holds none of the words of
 * `expected`, and for each thing thrown. A script that the page gave up
 * loading as it left for another address is no line.
 */
function logOf(
  page: Page,
  expected: readonly string[],
): () => Promise<readonly string[]> {
  const logged: string[] = [];
  page.on("console", (message: Readonly<ConsoleMessage>) => {
    const line = `${message.type()}: ${message.text()}`;
    const known = expected.some((words: string) => line.includes(words));
    if (/^(?:error|warning):/u.test(line) && !known) {
      logged.push(line);
    }
  });
  page.on("pageerror", (thrown: Readonly<Error>) => {
    logged.push(`thrown: ${thrown.message}`);
  });
  return async () => {
    const faults = await Promise.all(
      logged.map(async (line: string) => {
        const givenUp = await isGivenUp(page, line);
        return givenUp ? [] : [line];
      }),
    );
    return faults.flat();
  };
}

export { logOf };
