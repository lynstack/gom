import { defineConfig, devices } from "@playwright/test";
import type { Project } from "@playwright/test";

/** Where `next start` serves the built site (`package.json`). */
const ADDRESS = "http://localhost:4318";

/** Whether CI runs the tests, which sets `CI`. */
const isCi = Boolean(process.env["CI"]);

/**
 * How many browsers a person's machine runs at once. With more, WebKit
 * and Firefox run out of memory before they run out of cores: at
 * Playwright's own count, half the cores, a run on a machine of ten
 * cores and 16 GB took four times as long and timed out launching a
 * browser. CI keeps Playwright's count for its runners.
 */
const LOCAL_WORKERS = 4;

/** A test for a coarse pointer names itself so in its title. */
const COARSE = /@coarse/u;

type Engine = "chromium" | "firefox" | "webkit";

/** A phone at the narrowest width a page must fit. */
const NARROWEST = { height: 640, width: 320 };

/**
 * The projects of each engine. Every engine runs the tests of a fine
 * pointer at a desktop's size. Chromium and WebKit run those of a coarse
 * one too, as a phone: a finger, no hover, 320 px wide.
 */
const ENGINES: Readonly<Record<Engine, readonly Project[]>> = {
  chromium: [
    {
      grepInvert: COARSE,
      name: "fine",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      grep: COARSE,
      name: "coarse",
      use: {
        ...devices["Desktop Chrome"],
        hasTouch: true,
        isMobile: true,
        viewport: NARROWEST,
      },
    },
  ],
  firefox: [
    {
      grepInvert: COARSE,
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
  ],
  webkit: [
    {
      grepInvert: COARSE,
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      grep: COARSE,
      name: "webkit-coarse",
      use: { ...devices["iPhone 13"], viewport: NARROWEST },
    },
  ],
};

/** Whether `name` is an engine that has projects. */
function isEngine(name: string): name is Engine {
  return name in ENGINES;
}

/**
 * The engines that this run drives, which `ENGINES` names, with a comma
 * between two: `chromium`, `firefox`, `webkit`, or `all` for each. With
 * none named it is Chromium alone, which takes a few minutes where the
 * three take several times as long: CI names each, in a job of its own.
 */
function enginesOf(named = "chromium"): readonly Engine[] {
  const names = named.split(",");
  if (names.includes("all")) {
    return ["chromium", "firefox", "webkit"];
  }
  const unknown = names.filter((name: string) => !isEngine(name));
  if (unknown.length > 0) {
    throw new Error(
      `ENGINES names ${unknown.join(", ")}: it takes chromium, firefox, webkit or all.`,
    );
  }
  return names.filter((name: string) => isEngine(name));
}

export default defineConfig({
  forbidOnly: true,
  fullyParallel: true,
  projects: enginesOf(process.env["ENGINES"]).flatMap(
    (engine: Engine) => ENGINES[engine],
  ),
  // On CI, a failure is also written on the line of the test that failed.
  reporter: isCi ? [["github"], ["list"]] : "list",
  // A test that fails is never run again: one that passes on a second try
  // has a cause to find.
  retries: 0,
  testDir: "browser",
  // A test that failed leaves what it did and saw, to be read afterward.
  use: { baseURL: ADDRESS, trace: "retain-on-failure" },
  ...(isCi ? {} : { workers: LOCAL_WORKERS }),
  webServer: {
    command: "pnpm start",
    // A person's own server is used as it is; CI starts its own.
    reuseExistingServer: !isCi,
    url: `${ADDRESS}/teal/cases`,
  },
});
