"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** A select with nothing selected yet, which is invalid while your app passes it an error: here, until the user selects an option. */
function SelectInvalid(): ReactNode {
  const [language, setLanguage] = useState<Language>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        error={language === undefined ? "Choose a language." : undefined}
        label="Language"
        onValueChange={setLanguage}
        options={[
          { label: "English", value: "en" },
          { label: "Español", value: "es" },
          { label: "Français", value: "fr" },
          { label: "Tiếng Việt", value: "vi" },
          { label: "日本語", value: "ja" },
        ]}
        placeholder="Choose a language"
        value={language}
      />
    </div>
  );
}

export { SelectInvalid };
