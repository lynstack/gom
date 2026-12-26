"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import type { SelectOption } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language =
  | "de"
  | "en"
  | "es"
  | "fr"
  | "it"
  | "ja"
  | "ko"
  | "nl"
  | "pl"
  | "pt"
  | "vi"
  | "zh";

/** The languages, in the order of their names: more than the list shows at once, so it scrolls. */
const LANGUAGES: readonly SelectOption<Language>[] = [
  { label: "Deutsch", value: "de" },
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Italiano", value: "it" },
  { label: "Nederlands", value: "nl" },
  { label: "Polski", value: "pl" },
  { label: "Português", value: "pt" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "中文", value: "zh" },
  { label: "日本語", value: "ja" },
  { label: "한국어", value: "ko" },
];

/** A select with its label and its description: your app keeps the selected value, and sets it when the user selects another. */
function SelectWithDescription(): ReactNode {
  const [language, setLanguage] = useState<Language>("en");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        description="The voice reads in this language."
        label="Language"
        onValueChange={setLanguage}
        options={LANGUAGES}
        value={language}
      />
    </div>
  );
}

export { SelectWithDescription };
