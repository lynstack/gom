"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** A select whose label is hidden: the heading above it says "Language", so the label has that same text for screen readers. */
function SelectLabelHidden(): ReactNode {
  const [language, setLanguage] = useState<Language>("vi");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">Language</h3>
      <Select
        label="Language"
        labelHidden
        onValueChange={setLanguage}
        options={[
          { label: "English", value: "en" },
          { label: "Español", value: "es" },
          { label: "Français", value: "fr" },
          { label: "Tiếng Việt", value: "vi" },
          { label: "日本語", value: "ja" },
        ]}
        value={language}
      />
    </div>
  );
}

export { SelectLabelHidden };
