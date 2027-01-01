"use client";

import type { ReactElement, ReactNode } from "react";
import { chevronDownIcon, contrastIcon } from "@/chrome/icons.tsx";
import { useEffect, useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import { SchemeControl } from "@/theme/scheme-control.tsx";
import type { Theme } from "@/theme/theme-names.ts";
import { ThemeLinks } from "@/theme/theme-links.tsx";
import { labelOf } from "@/theme/theme-names.ts";

/**
 * Whether the theme was just changed here: the page of another theme has
 * a header of its own, whose panel then opens again, so that a person
 * tries one theme after another with no press in between.
 */
let changedHere = false;

/** What the button says: the name of the theme, after what the button is for, which a screen reader alone is told. */
function wordsOf(theme: Theme | undefined): ReactNode {
  return theme === undefined ? (
    "Appearance"
  ) : (
    <>
      <span className="sr-only">Appearance: </span>
      {labelOf(theme)}
    </>
  );
}

/** The button, in the main color of the page: with its words where the header has room for them. */
function buttonOf(theme: Theme | undefined): ReactElement {
  return (
    <Button size="sm" variant="ghost">
      <span className="text-primary">{contrastIcon()}</span>
      <span className="max-sm:sr-only">{wordsOf(theme)}</span>
      <span className="text-muted-foreground max-sm:hidden">
        {chevronDownIcon()}
      </span>
    </Button>
  );
}

/**
 * How the site looks, behind one button of the header at every width:
 * its color scheme, which stays in sight however many themes follow it,
 * and its theme, each with a picture of its colors.
 * Without a `theme`, on a page that no theme has, it offers the scheme
 * alone.
 */
function Appearance(props: { readonly theme?: Theme | undefined }): ReactNode {
  const { theme } = props;
  const [open, setOpen] = useState(false);
  const current = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    // Opened a frame after it is drawn, and not drawn open: a panel
    // gives a person the focus as it opens.
    const frame = requestAnimationFrame(() => {
      if (changedHere) {
        changedHere = false;
        setOpen(true);
      }
    });
    return (): void => {
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Popover
      align="end"
      arrow={false}
      initialFocus={() => current.current}
      label="Appearance"
      onOpenChange={setOpen}
      open={open}
      trigger={buttonOf(theme)}
    >
      <SchemeControl size="sm" />
      {theme === undefined ? undefined : (
        <div className="grid gap-1.5">
          <p aria-hidden="true" className="text-sm font-medium">
            Theme
          </p>
          <ThemeLinks
            current={theme}
            currentRef={current}
            onChange={() => {
              changedHere = true;
            }}
          />
        </div>
      )}
    </Popover>
  );
}

export { Appearance };
