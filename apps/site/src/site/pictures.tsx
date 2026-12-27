import { LOGO_BOX, LOGO_KNOB, LOGO_PIECES } from "@/chrome/logo.tsx";
import { SITE_NAME, SITE_URL } from "@/site/site.ts";
import { FIRST_THEME } from "@/theme/theme-names.ts";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { createRequire } from "node:module";
import { over } from "@core/color/color.ts";
import path from "node:path";
import { readFileSync } from "node:fs";
import { themeStylesheet } from "@/theme/themes.ts";

/** The size of the picture that a shared link shows, in px: what the networks ask for. */
const CARD_SIZE = { height: 630, width: 1200 } as const;

/** The size of the icon that a phone puts on its home screen, in px. */
const ICON_SIZE = 180;

/** What the card says under the name of the site. */
const CARD_SAYS = "Shaped once, used everywhere.";

/** The typeface of the site, which a picture draws its words in. */
const TYPEFACE = "Be Vietnam Pro";

/** The side of the mark on the card, and on the icon, in px. */
const CARD_MARK = 88;
const ICON_MARK = 120;

/** The weight of the words of a picture. */
const SEMIBOLD = 600;

/** The colors of a picture, each a token of the first theme in light, in hex. */
interface Colors {
  readonly background: string;
  readonly foreground: string;
  readonly muted: string;
  readonly primary: string;
}

/**
 * The value that the first theme gives `token` in light, in hex: a
 * picture is drawn where no stylesheet reaches, so it reads the theme's
 * file, and has no color of its own.
 */
function colorOf(token: string): string {
  const sheet = themeStylesheet(FIRST_THEME);
  const valueOf = (name: string): string =>
    new RegExp(String.raw`--${name}:\s*(?<value>[^;]+);`, "u").exec(sheet)
      ?.groups?.["value"] ?? "";
  return over(valueOf(token), valueOf("background"));
}

/** The colors of a picture, read from the first theme. */
function colors(): Colors {
  return {
    background: colorOf("background"),
    foreground: colorOf("foreground"),
    muted: colorOf("muted-foreground"),
    primary: colorOf("primary"),
  };
}

/** The file of the typeface that holds the letters of `subset`, in a form that the drawing reads. */
function fontOf(subset: string): Buffer {
  const file = createRequire(path.join(process.cwd(), "package.json")).resolve(
    `@fontsource/be-vietnam-pro/files/be-vietnam-pro-${subset}-600-normal.woff`,
  );
  return readFileSync(file);
}

/** The typeface, for the Latin letters and for those of Vietnamese, which the name of the site has. */
function fonts(): ConstructorParameters<typeof ImageResponse>[1] {
  return {
    fonts: ["latin", "vietnamese"].map((subset: string) => ({
      data: fontOf(subset),
      name: TYPEFACE,
      style: "normal" as const,
      weight: SEMIBOLD,
    })),
  };
}

/** The mark of Gốm, `size` px each way, in `color`. */
function mark(size: number, color: string): ReactElement {
  return (
    <svg fill={color} height={size} viewBox={LOGO_BOX} width={size}>
      <circle cx={LOGO_KNOB.across} cy={LOGO_KNOB.down} r={LOGO_KNOB.radius} />
      {LOGO_PIECES.map((piece: string) => (
        <path d={piece} key={piece} />
      ))}
    </svg>
  );
}

/** The card as it is laid out: the mark and the name, over what Gốm is and where it is read. */
function cardOf(palette: Colors): ReactElement {
  return (
    <div
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
        display: "flex",
        flexDirection: "column",
        fontFamily: TYPEFACE,
        height: "100%",
        justifyContent: "space-between",
        padding: 80,
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: 24 }}>
        {mark(CARD_MARK, palette.primary)}
        <span style={{ fontSize: 64, letterSpacing: "-0.02em" }}>
          {SITE_NAME}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <span
          style={{ fontSize: 80, letterSpacing: "-0.025em", lineHeight: 1.1 }}
        >
          {CARD_SAYS}
        </span>
        <span style={{ color: palette.muted, fontSize: 30 }}>
          {SITE_URL.replace("https://", "")}
        </span>
      </div>
    </div>
  );
}

/**
 * The picture that a shared link shows: the mark of Gốm and its name,
 * over what it is, in the first theme's colors and the site's typeface.
 */
function cardPicture(): ImageResponse {
  return new ImageResponse(cardOf(colors()), { ...CARD_SIZE, ...fonts() });
}

/** The icon that a phone puts on its home screen: the mark of Gốm on the ground of the first theme. */
function iconPicture(): ImageResponse {
  const palette = colors();
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        backgroundColor: palette.background,
        display: "flex",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      {mark(ICON_MARK, palette.primary)}
    </div>,
    { height: ICON_SIZE, width: ICON_SIZE },
  );
}

export { CARD_SAYS, CARD_SIZE, ICON_SIZE, cardPicture, iconPicture };
