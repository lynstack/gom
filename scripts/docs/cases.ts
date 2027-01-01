/**
 * What draws the cases of a component: its cases file, which names them
 * all, and the modules of cases that it imports from its folder, among
 * which a component of many examples divides what they draw.
 */
import { casesFileOf } from "../shared/layout.ts";
import path from "node:path";
import { readIfThere } from "../shared/files.ts";

/** A module of cases beside the one that imports it. */
const IMPORTED = /from "\.\/(?<name>[^"/]+\.cases\.tsx)"/gu;

/** The file names of the modules of cases that `text`, a cases file, imports from its folder. */
function importedCases(text: string): readonly string[] {
  return [...text.matchAll(IMPORTED)].map(
    ([, name = ""]: readonly string[]) => name,
  );
}

/** The text of all that draws the cases of `component`, or nothing when it has none. */
function drawingOf(component: string): string {
  const file = casesFileOf(component);
  const text = readIfThere(file) ?? "";
  const divided = importedCases(text).map(
    (name: string) => readIfThere(`${path.dirname(file)}/${name}`) ?? "",
  );
  return [text, ...divided].join("\n");
}

export { drawingOf, importedCases };
