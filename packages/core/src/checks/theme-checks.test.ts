import { describe, expect, it } from "vitest";

import {
  colorTokensOf,
  themeOf,
  themeProblems,
  tintOf,
  unmeasuredTints,
} from "./theme-checks.ts";

const TOKENS = ["background", "foreground", "muted"];

/** A theme in which every pair of `TOKENS` has its contrast, in both schemes. */
const SOUND = `
  /* A theme. */
  :root {
    --background: oklch(1 0 0);
    --foreground: oklch(0.2 0 0);
    --muted: oklch(0.96 0 0);
  }
  .dark {
    --background: oklch(0.2 0 0);
    --foreground: #ffffff;
    --muted: oklch(0.3 0 0);
  }
`;

describe(themeOf, () => {
  it("reads the variables of :root as light and of .dark as dark", () => {
    const theme = themeOf(SOUND);

    expect([...theme.light]).toStrictEqual([
      ["background", "oklch(1 0 0)"],
      ["foreground", "oklch(0.2 0 0)"],
      ["muted", "oklch(0.96 0 0)"],
    ]);
    expect(theme.dark.get("foreground")).toBe("#ffffff");
  });

  it("leaves the variables of any other rule", () => {
    const theme = themeOf(":root .card { --background: #000000; }");

    expect([...theme.light]).toStrictEqual([]);
  });
});

describe(colorTokensOf, () => {
  it("names each token that the stylesheet maps to a Tailwind color", () => {
    const stylesheet = `@theme inline {
      --color-background: var(--background);
      --color-identity-1: var(--identity-1);
      --radius-lg: var(--radius);
      --color-brand: var(--primary);
    }`;

    expect(colorTokensOf(stylesheet)).toStrictEqual([
      "background",
      "identity-1",
    ]);
  });
});

describe(themeProblems, () => {
  it("finds nothing in a theme that holds every token at its contrast", () => {
    expect(themeProblems(themeOf(SOUND), TOKENS)).toStrictEqual([]);
  });

  it("finds a token that a scheme gives no value", () => {
    const css = SOUND.replace("--muted: oklch(0.3 0 0);", "");

    expect(themeProblems(themeOf(css), TOKENS)).toStrictEqual([
      "dark: --muted has no value",
    ]);
  });

  it("finds a value that is no color it reads", () => {
    const css = SOUND.replace("oklch(0.96 0 0)", "var(--background)");

    expect(themeProblems(themeOf(css), TOKENS)).toStrictEqual([
      "light: --muted is var(--background), which is not hex or OKLCH",
    ]);
  });

  it("finds a color that sRGB does not hold", () => {
    const css = SOUND.replace("oklch(0.96 0 0)", "oklch(0.96 0.2 150)");

    expect(themeProblems(themeOf(css), TOKENS)).toStrictEqual([
      "light: --muted is oklch(0.96 0.2 150), which sRGB does not hold",
    ]);
  });

  it("finds text under its contrast, in the scheme that has it", () => {
    const css = SOUND.replace("#ffffff", "oklch(0.6 0 0)");

    expect(themeProblems(themeOf(css), TOKENS)).toStrictEqual([
      "dark: foreground on muted is 3.44:1, under 4.5:1",
      "dark: background on background at 20% over foreground is 3.40:1, under 4.5:1",
      "dark: foreground on muted at 50% over background is 4.03:1, under 4.5:1",
    ]);
  });

  it("measures the page's text on a card and on a popover too, where a badge and a button draw it", () => {
    const css = `
      :root { --foreground: oklch(0.2 0 0); --card: oklch(0.5 0 0); --popover: oklch(1 0 0); }
      .dark { --foreground: oklch(1 0 0); --card: oklch(0.2 0 0); --popover: oklch(0.7 0 0); }
    `;

    expect(
      themeProblems(themeOf(css), ["foreground", "card", "popover"]),
    ).toStrictEqual([
      "light: foreground on card is 3.01:1, under 4.5:1",
      "dark: foreground on popover is 2.68:1, under 4.5:1",
    ]);
  });

  it("measures text on a tint as the page blends it", () => {
    const css = `
      :root { --background: oklch(1 0 0); --card: oklch(1 0 0); --popover: oklch(1 0 0);
        --primary: oklch(0.62 0.1 174); --primary-foreground: oklch(1 0 0); }
      .dark { --background: oklch(1 0 0); --card: oklch(1 0 0); --popover: oklch(1 0 0);
        --primary: oklch(0.45 0.082 174); --primary-foreground: oklch(1 0 0); }
    `;
    const tokens = [
      "background",
      "card",
      "popover",
      "primary",
      "primary-foreground",
    ];

    expect(
      themeProblems(themeOf(css), tokens).filter((problem: string) =>
        problem.includes("over background"),
      ),
    ).toStrictEqual([
      "light: primary-foreground on primary at 90% over background is 3.01:1, under 4.5:1",
      "light: primary on primary at 10% over background is 3.10:1, under 4.5:1",
      "light: primary on primary at 15% over background is 2.94:1, under 4.5:1",
    ]);
  });
});

describe("a token written with an alpha", () => {
  /** The dark scheme of shadcn/ui's stock theme, for the tokens that the edge of a control is measured on. */
  const STOCK = `
    :root { --background: oklch(1 0 0); --card: oklch(1 0 0); --popover: oklch(1 0 0);
      --input: oklch(0.556 0 0); --border: oklch(0.922 0 0); }
    .dark { --background: oklch(0.145 0 0); --card: oklch(0.205 0 0); --popover: oklch(0.269 0 0);
      --input: oklch(1 0 0 / 15%); --border: oklch(1 0 0 / 10%); }
  `;
  const EDGES = ["background", "card", "popover", "input", "border"];

  it("is measured as the page blends it over each ground, and reported with its token", () => {
    expect(themeProblems(themeOf(STOCK), EDGES)).toStrictEqual([
      "dark: input at 15% on background is 1.48:1, under 3:1",
      "dark: input at 15% on card is 1.58:1, under 3:1",
      "dark: input at 15% on popover is 1.63:1, under 3:1",
    ]);
  });

  it("passes where what the page shows of it has its contrast", () => {
    const css = STOCK.replace("oklch(1 0 0 / 15%)", "oklch(1 0 0 / 60%)");

    expect(themeProblems(themeOf(css), EDGES)).toStrictEqual([]);
  });

  it("is left alone where nothing is measured on it or with it: a scrim, a line that marks no control", () => {
    const css = `
      :root { --scrim: oklch(0 0 0 / 50%); --border: oklch(0 0 0 / 10%); }
      .dark { --scrim: oklch(0 0 0 / 60%); --border: oklch(1 0 0 / 10%); }
    `;

    expect(themeProblems(themeOf(css), ["scrim", "border"])).toStrictEqual([]);
  });

  it("is a fault of a surface, which shows what is under it: no pair is measured on it", () => {
    const css = SOUND.replace("oklch(0.3 0 0)", "oklch(1 0 0 / 5%)");

    expect(themeProblems(themeOf(css), TOKENS)).toStrictEqual([
      "dark: --muted is oklch(1 0 0 / 5%), which shows what is under it: text and edges are measured on it, so it must hide it",
    ]);
  });

  it("is laid at both opacities where a pairing lays it as a tint", () => {
    const css = `
      :root { --background: oklch(1 0 0); --card: oklch(1 0 0); --popover: oklch(1 0 0);
        --primary: oklch(0.45 0.082 174); --primary-foreground: oklch(1 0 0); }
      .dark { --background: oklch(1 0 0); --card: oklch(1 0 0); --popover: oklch(1 0 0);
        --primary: oklch(0.45 0.082 174 / 50%); --primary-foreground: oklch(1 0 0); }
    `;
    const tokens = ["background", "primary", "primary-foreground"];

    expect(
      themeProblems(themeOf(css), tokens).filter((problem: string) =>
        problem.includes("over background"),
      ),
    ).toStrictEqual([
      "dark: primary-foreground on primary at 90% over background is 2.14:1, under 4.5:1",
      "dark: primary at 50% on primary at 10% over background is 2.29:1, under 4.5:1",
      "dark: primary at 50% on primary at 15% over background is 2.25:1, under 4.5:1",
    ]);
  });
});

describe("a theme that no check can pass", () => {
  const GROUNDS = [
    "background",
    "foreground",
    "card",
    "popover",
    "muted",
    "accent",
    "primary",
    "destructive",
  ];
  const DRAWN = ["primary-foreground", "input", "ring"];

  /** The tokens of `tokens` that no line of the problems of a theme names, when it gives each `value` in both schemes. */
  function unnamed(
    tokens: readonly string[],
    value: string,
  ): readonly string[] {
    const declared = [...GROUNDS, ...DRAWN].map(
      (token: string) => `--${token}: ${value};`,
    );
    const css = `:root { ${declared.join(" ")} } .dark { ${declared.join(" ")} }`;
    const problems = themeProblems(themeOf(css), [...GROUNDS, ...DRAWN]);
    return tokens.filter(
      (token: string) =>
        !problems.some((problem: string) => problem.includes(`--${token} `)),
    );
  }

  it.each(["var(--background)", "hsl(0 0% 100%)", "red", "#fff"])(
    "is reported and not thrown: %s names every token it is given for",
    (value: string) => {
      expect(unnamed([...GROUNDS, ...DRAWN], value)).toStrictEqual([]);
    },
  );

  it.each(["oklch(1 0 0 / 15%)", "oklch(0 0 0 / none)"])(
    "is reported and not thrown: %s names every token that something is drawn on",
    (value: string) => {
      expect(unnamed(GROUNDS, value)).toStrictEqual([]);
      expect(unnamed(DRAWN, value)).toStrictEqual(DRAWN);
    },
  );
});

describe(unmeasuredTints, () => {
  const COLORS = [
    "primary",
    "destructive",
    "accent",
    "foreground",
    "muted-foreground",
    "input",
    "ring",
  ];

  it("leaves the opacities that the pairings measure", () => {
    expect(
      unmeasuredTints(
        "bg-primary hover:bg-primary/90 hover:bg-destructive/10",
        COLORS,
      ),
    ).toStrictEqual([]);
  });

  it("names each opacity of a token that no pairing measures, once", () => {
    expect(
      unmeasuredTints("bg-primary/12 hover:bg-primary/12 bg-accent/50", COLORS),
    ).toStrictEqual(["bg-primary/12", "bg-accent/50"]);
  });

  it.each([
    ["text-foreground/40", "text-foreground/40"],
    ["hover:text-muted-foreground/70", "text-muted-foreground/70"],
    ["border-input/50", "border-input/50"],
    ["border-s-primary/10", "border-s-primary/10"],
    ["focus-visible:ring-ring/50", "ring-ring/50"],
    ["outline-ring/50", "outline-ring/50"],
    ["fill-primary/90", "fill-primary/90"],
    ["from-primary/10", "from-primary/10"],
    ["[&_svg]:text-primary/10", "text-primary/10"],
  ])(
    "finds %s, a token drawn at an opacity, which no pairing measures",
    (written, found) => {
      expect(unmeasuredTints(written, COLORS)).toStrictEqual([found]);
    },
  );

  it.each(["bg-primary/[0.9]", "bg-primary/(--opacity)", "bg-primary/9.5"])(
    "finds %s, an opacity that is no whole number of percent",
    (written) => {
      expect(unmeasuredTints(written, COLORS)).toStrictEqual([written]);
    },
  );

  it("spares the edge of a control that is disabled, by its whole class", () => {
    expect(
      unmeasuredTints("in-disabled:border-input/50", COLORS),
    ).toStrictEqual([]);
    expect(
      unmeasuredTints("border-input/50 hover:border-input/50", COLORS),
    ).toStrictEqual(["border-input/50"]);
  });

  it.each(["text-xs/4.5", "md:max-w-1/2", "group/row", "aspect-4/3"])(
    "leaves %s, whose slash gives no token an opacity",
    (written) => {
      expect(unmeasuredTints(written, COLORS)).toStrictEqual([]);
    },
  );
});

describe(tintOf, () => {
  it.each([
    [["foreground", "muted-foreground"]],
    [["muted-foreground", "foreground"]],
  ])(
    "takes the longest token that a class ends with, whatever their order: %j",
    (tokens: readonly string[]) => {
      expect(tintOf("hover:text-muted-foreground/70", tokens)).toStrictEqual({
        opacity: "70",
        token: "muted-foreground",
        utility: "text",
      });
    },
  );

  it("reads what a class colors, without its variants", () => {
    expect(
      tintOf("data-[state=open]:border-s-primary/10", ["primary"]),
    ).toStrictEqual({ opacity: "10", token: "primary", utility: "border-s" });
  });

  it.each(["bg-primary", "text-xs/4.5", "primary/10", "bg-primaryx/10"])(
    "reads nothing of %s",
    (written) => {
      expect(tintOf(written, ["primary"])).toBeUndefined();
    },
  );
});
