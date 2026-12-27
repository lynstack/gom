import { isRecord } from "@scripts/shared/json.ts";
import path from "node:path";
import { readFileSync } from "node:fs";

/** The manifest of the package of the components, from where the site is built. */
const MANIFEST = path.join(process.cwd(), "../../packages/react/package.json");

/** The version of the library that the site draws, as the package of the components names it: `1.2.0`. */
function libraryVersion(): string {
  const manifest: unknown = JSON.parse(readFileSync(MANIFEST, "utf8"));
  const version = isRecord(manifest) ? manifest["version"] : undefined;
  return typeof version === "string" ? version : "";
}

export { libraryVersion };
