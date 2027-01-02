import { createElement, createRef } from "react";
import { describe, expect, it } from "vitest";
import { filesUnder, readText } from "@gom/vitest-config/files";
import type { ComponentType } from "react";
import type { IconProps } from "./icon-frame.tsx";
import { modulesAt } from "@gom/vitest-config/modules";
import { render } from "@testing-library/react";

const FOLDER = "packages/react/src/icons";

/** The module of each icon, as the disk holds them: the folder holds nothing else. */
const files = filesUnder(FOLDER);

/** The name of an icon by its module: `chevron-down`. */
function nameOf(file: string): string {
  return file.slice(`${FOLDER}/`.length, -".tsx".length);
}

/** The name of the component of the icon `name`: `ChevronDownIcon`. */
function componentOf(name: string): string {
  const words = name
    .split("-")
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1));
  return `${words.join("")}Icon`;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}

function isIcon(value: unknown): value is ComponentType<IconProps> {
  return typeof value === "function";
}

const manifest: unknown = JSON.parse(readText("packages/react/package.json"));
const exported = isRecord(manifest) ? manifest["exports"] : undefined;

/** The icons that `exports` of the package names, each with what it gives an app. */
const entries = Object.entries(isRecord(exported) ? exported : {}).filter(
  ([subpath]: readonly [string, unknown]) => subpath.startsWith("./icons/"),
);

const modules = await modulesAt(files);

/** The name of each icon. */
const names = files.map((file: string) => nameOf(file));

/**
 * The component that the icon `name` exports.
 *
 * @throws {TypeError} When it exports none by its name.
 */
function iconOf(name: string): ComponentType<IconProps> {
  const at = files.findIndex((file: string) => nameOf(file) === name);
  const icon = modules[at]?.[componentOf(name)];
  if (!isIcon(icon)) {
    throw new TypeError(`${name} exports no ${componentOf(name)}.`);
  }
  return icon;
}

/** The `<svg>` of the icon `name`, given `props`. */
function drawn(name: string, props: IconProps = {}): Element | null {
  return render(createElement(iconOf(name), props)).container.firstElementChild;
}

/** The attributes of `element`, by name. */
function attributesOf(
  element: Element | null,
): Readonly<Record<string, string>> {
  return Object.fromEntries(
    (element?.getAttributeNames() ?? []).map((name: string) => [
      name,
      element?.getAttribute(name) ?? "",
    ]),
  );
}

describe("the icons", () => {
  it("each have an entry of the package, by the name of its module, and no other has one", () => {
    expect(Object.fromEntries(entries)).toStrictEqual(
      Object.fromEntries(
        names.map((name: string) => [
          `./icons/${name}`,
          {
            default: `./dist/icons/${name}.js`,
            types: `./dist/icons/${name}.d.ts`,
          },
        ]),
      ),
    );
    expect(entries).toHaveLength(55);
  });

  it.each(names)(
    "%s is drawn with one line of 2 on a grid of 24, at 16 px, in the color of the text and hidden from screen readers",
    (name: string) => {
      const svg = drawn(name);

      expect(attributesOf(svg)).toStrictEqual({
        "aria-hidden": "true",
        fill: "none",
        height: "16",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        viewBox: "0 0 24 24",
        width: "16",
      });
      expect(svg?.querySelector("path, circle")).not.toBeNull();
      expect(svg?.querySelector("[fill], [stroke]")).toBeNull();
    },
  );

  it("each export their component alone", () => {
    expect(
      modules.map((module: Readonly<Record<string, unknown>>) =>
        Object.keys(module),
      ),
    ).toStrictEqual(names.map((name: string) => [componentOf(name)]));
  });

  it("say in one line what each shows, which the page of the icons holds", () => {
    expect(
      files.filter(
        (file: string) =>
          !/\n\/\*\* \S.*[^.]: \S.*\.\s\*\/\nfunction /u.test(readText(file)),
      ),
    ).toStrictEqual([]);
  });

  it("take a class, an id, a ref and the app's data attributes, which replace nothing", () => {
    const ref = createRef<SVGSVGElement>();
    const svg = drawn("copy", {
      className: "size-5",
      "data-testid": "sao-chep",
      id: "sao-chep",
      ref,
    });

    expect(ref.current).toBe(svg);
    expect(attributesOf(svg)).toStrictEqual({
      ...attributesOf(drawn("copy")),
      class: "size-5",
      "data-testid": "sao-chep",
      id: "sao-chep",
    });
  });
});
