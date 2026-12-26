"use client";

import {
  Menu,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The name of each language, in that language. */
const LANGUAGES: Readonly<Record<string, ReactNode>> = {
  en: "English",
  vi: <span lang="vi">Tiếng Việt</span>,
};

/** Controlled options, in two groups: the trigger shows the selected language. */
function MenuChoices(): ReactNode {
  const [language, setLanguage] = useState("en");
  const [scheme, setScheme] = useState("light");
  return (
    <Menu trigger={<Button variant="outline">{LANGUAGES[language]}</Button>}>
      <MenuRadioGroup
        label="Language"
        onValueChange={setLanguage}
        value={language}
      >
        <MenuRadioItem value="en">{LANGUAGES["en"]}</MenuRadioItem>
        <MenuRadioItem value="vi">{LANGUAGES["vi"]}</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuRadioGroup
        label="Appearance"
        onValueChange={setScheme}
        value={scheme}
      >
        <MenuRadioItem value="light">Light</MenuRadioItem>
        <MenuRadioItem value="dark">Dark</MenuRadioItem>
        <MenuRadioItem value="system">System</MenuRadioItem>
      </MenuRadioGroup>
    </Menu>
  );
}

export { MenuChoices };
