/**
 * A host outside the workspace that installs the packed packages with
 * pnpm, as an app does: the binding alone, from its tarball, beside
 * React, Tailwind and TypeScript. So pnpm writes the binding's
 * `workspace:*` as a version, resolves what each package depends on and
 * its peers, and links every package into its own folder of the store,
 * where one finds only what its manifest names.
 */
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { spawnSync } from "node:child_process";

import type { Packed, Unpacked } from "./host.ts";
import { packagesFolder, root } from "../shared/workspace.ts";
import { manifestOf } from "../shared/packages.ts";

/** The package that an app installs. It brings the core. */
const BINDING = "@lynstack/gom-react";

/** What an app installs beside the binding: its peers, and what checks its types. */
const BESIDE = {
  dependencies: ["react", "react-dom", "tailwindcss"],
  devDependencies: ["@types/react", "@types/react-dom", "typescript"],
} as const;

/**
 * A module of an app that imports three components by their subpaths: one
 * that is a module of the server, one that an entry hands on with its
 * recipe, and one of several parts. The last button has a variant that
 * the library does not have, which must not compile: so the types are
 * the library's, and not `any`.
 */
const APP = `import { Badge } from "@lynstack/gom-react/badge";
import { Button, buttonRecipe } from "@lynstack/gom-react/button";
import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import type { ButtonVariant } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";

const variant: ButtonVariant = "primary";

export function App(): ReactNode {
  return (
    <Dialog
      open
      onOpenChange={(open: boolean) => console.log(open)}
      title="Rename the project"
      closeLabel="Close"
    >
      <DialogBody>
        <Badge variant="neutral">Draft</Badge>
      </DialogBody>
      <DialogFooter>
        <Button variant={variant} className={buttonRecipe({ size: "sm" })}>
          Save
        </Button>
        {/* @ts-expect-error A variant that the library does not have. */}
        <Button variant="loud">Save</Button>
      </DialogFooter>
    </Dialog>
  );
}
`;

/** How an app that a bundler builds checks its types, each declaration of what it installs included. */
const TSCONFIG = {
  compilerOptions: {
    jsx: "react-jsx",
    lib: ["es2022", "dom", "dom.iterable"],
    module: "esnext",
    moduleResolution: "bundler",
    noEmit: true,
    skipLibCheck: false,
    strict: true,
    target: "es2022",
    types: [],
  },
  files: ["app.tsx"],
};

const INDENT = 2;

/**
 * The version of `name` that the workspace has installed for the binding.
 *
 * @throws {Error} When it has none.
 */
function installedVersion(name: string): string {
  const manifest = createRequire(
    path.join(packagesFolder, "react", "package.json"),
  ).resolve(`${name}/package.json`);
  const { version } = manifestOf(path.dirname(manifest));
  if (typeof version !== "string") {
    throw new TypeError(`${name} is installed with no version.`);
  }
  return version;
}

/** Each of `names` with the version that the workspace has installed. */
function versionsOf(
  names: readonly string[],
): Readonly<Record<string, string>> {
  return Object.fromEntries(
    names.map((name: string) => [name, installedVersion(name)] as const),
  );
}

/**
 * The lines of `settings`, the text of a `pnpm-workspace.yaml`, that state
 * how old a release must be, with what they exempt.
 *
 * @throws {Error} When it states none.
 */
function releaseAgeIn(settings: string): string {
  const stated =
    /^minimumReleaseAge:.*\n(?:minimumReleaseAgeExclude:\n(?: +- .*\n)+)?/mu.exec(
      settings,
    );
  if (stated === null) {
    throw new Error("pnpm-workspace.yaml states no minimumReleaseAge.");
  }
  return stated[0];
}

/**
 * The manifest of the host: the binding from its tarball, and the rest at
 * the versions of the workspace, installed by the workspace's pnpm.
 *
 * @throws {Error} When the binding is not among `packed`.
 */
function hostManifest(packed: readonly Packed[]): string {
  const binding = packed.find((one: Packed) => one.name === BINDING);
  if (binding === undefined) {
    throw new Error(`${BINDING} is not among the packed packages.`);
  }
  return JSON.stringify(
    {
      dependencies: {
        [BINDING]: `file:${binding.tarball}`,
        ...versionsOf(BESIDE.dependencies),
      },
      devDependencies: versionsOf(BESIDE.devDependencies),
      name: "gom-packed-host",
      packageManager: manifestOf(root)["packageManager"],
      private: true,
      type: "module",
    },
    undefined,
    INDENT,
  );
}

/**
 * The settings of the host's pnpm: each packed package from its tarball,
 * since the version that `workspace:*` became is on no registry before it
 * is published, and the workspace's rule on the age of a release, which a
 * host keeps because it resolves without a lockfile.
 */
function hostSettings(packed: readonly Packed[]): string {
  const overrides = packed.map(
    (one: Packed) => `  "${one.name}": "file:${one.tarball}"\n`,
  );
  const age = releaseAgeIn(
    readFileSync(path.join(root, "pnpm-workspace.yaml"), "utf8"),
  );
  return `${age}overrides:\n${overrides.join("")}`;
}

/** Runs `command` in `folder`, and returns what it wrote when it failed. */
function failureOf(
  folder: string,
  command: string,
  args: readonly string[],
): string | undefined {
  const { error, status, stderr, stdout } = spawnSync(command, args, {
    cwd: folder,
    encoding: "utf8",
  });
  return status === 0
    ? undefined
    : `${stdout}${stderr}${error?.message ?? ""}`.trim();
}

/**
 * The folder of the package `name` as the package in `folder` resolves it.
 *
 * @throws {Error} When it resolves none: pnpm links a package only what
 *   its manifest names.
 */
function folderFrom(folder: string, name: string): string {
  const from = createRequire(path.join(folder, "package.json"));
  try {
    return path.dirname(from.resolve(`${name}/package.json`));
  } catch (error) {
    throw new Error(
      `${BINDING}, installed with pnpm, does not find ${name}: its manifest must name it among its dependencies.`,
      { cause: error },
    );
  }
}

/**
 * Installs `packed` into `host` with pnpm, from the store where it holds
 * everything and from the registry where it does not, and returns each
 * package where pnpm put it.
 *
 * @throws {Error} When pnpm cannot install them, with what it wrote.
 */
function installInto(host: string, packed: readonly Packed[]): Unpacked[] {
  mkdirSync(host, { recursive: true });
  writeFileSync(path.join(host, "package.json"), hostManifest(packed));
  writeFileSync(path.join(host, "pnpm-workspace.yaml"), hostSettings(packed));
  const failure = failureOf(host, "pnpm", [
    "install",
    "--prefer-offline",
    "--ignore-scripts",
  ]);
  if (failure !== undefined) {
    throw new Error(`pnpm cannot install the packed packages:\n${failure}`);
  }
  const binding = realpathSync(path.join(host, "node_modules", BINDING));
  return packed.map(({ name }: Packed): Unpacked => ({
    folder: name === BINDING ? binding : folderFrom(binding, name),
    name,
  }));
}

/**
 * What TypeScript reports for a module of `host` that imports three
 * components by their subpaths, resolved as a bundler does, or nothing
 * when it compiles. The host must have the packages installed.
 */
function typeProblems(host: string): string | undefined {
  writeFileSync(path.join(host, "app.tsx"), APP);
  writeFileSync(
    path.join(host, "tsconfig.json"),
    JSON.stringify(TSCONFIG, undefined, INDENT),
  );
  return failureOf(host, path.join(host, "node_modules", ".bin", "tsc"), [
    "--project",
    ".",
  ]);
}

export { installInto, releaseAgeIn, typeProblems };
