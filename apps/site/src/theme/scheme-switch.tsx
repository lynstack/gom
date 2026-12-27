"use client";

import { Menu, MenuRadioGroup, MenuRadioItem } from "@lynstack/gom-react/menu";
import { choiceOf, choose, useSchemeChoice } from "@/theme/scheme-choice.ts";
import { moonIcon, sunIcon } from "@/chrome/icons.tsx";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A sun while the page is light, and a moon while it is dark: the page's class says which, so the server draws both. */
function schemeIcon(): ReactNode {
  return (
    <>
      <span className="dark:hidden">{sunIcon()}</span>
      <span className="hidden dark:block">{moonIcon()}</span>
    </>
  );
}

/** The scheme of the site: light, dark, or what the system asks for. */
function SchemeSwitch(): ReactNode {
  const choice = useSchemeChoice();
  return (
    <Menu
      align="end"
      trigger={
        <IconButton label="Scheme" size="sm">
          {schemeIcon()}
        </IconButton>
      }
    >
      <MenuRadioGroup
        label="Scheme"
        onValueChange={(value: string) => {
          choose(choiceOf(value));
        }}
        value={choice}
      >
        <MenuRadioItem value="light">Light</MenuRadioItem>
        <MenuRadioItem value="dark">Dark</MenuRadioItem>
        <MenuRadioItem value="system">System</MenuRadioItem>
      </MenuRadioGroup>
    </Menu>
  );
}

export { SchemeSwitch };
