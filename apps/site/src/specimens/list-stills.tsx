import type { ComboboxWords } from "@/specimens/specimen-combobox.tsx";
import type { PaletteWords } from "@/specimens/specimen-command-palette.tsx";
import type { ReactNode } from "react";
import { SpecimenCombobox } from "@/specimens/specimen-combobox.tsx";
import { SpecimenCommandPalette } from "@/specimens/specimen-command-palette.tsx";
import { SpecimenSelect } from "@/specimens/specimen-select.tsx";

/** More languages than a page keeps in sight, as a select should hold. */
const MANY = {
  groups: [
    {
      options: [
        "Deutsch",
        "English",
        "Español",
        "Français",
        "Italiano",
        "Nederlands",
        "Polski",
      ],
    },
  ],
  label: "Language",
  value: "English",
};

/** A part of a name that finds a few of many cities, as a combobox should serve. */
const FOUND: ComboboxWords = {
  label: "City",
  options: [{ label: ["", "Đà", " Lạt"] }, { label: ["", "Đà", " Nẵng"] }],
  typed: "da",
};

/** Three options, among which there is nothing to search for. */
const NOTHING_TO_SEARCH: ComboboxWords = {
  label: "Paper size",
  options: [
    { label: ["A4", "", ""] },
    { label: ["A5", "", ""] },
    { label: ["Letter", "", ""] },
  ],
  selected: "A4",
  typed: "A4",
};

/** Three short choices, which a select should not hide. */
const FEW = {
  groups: [{ options: ["Slow", "Normal", "Fast"] }],
  label: "Reading speed",
  value: "Normal",
};

/** Commands that say what each does, as those of a palette should. */
const VERBS: PaletteWords = {
  items: [
    { label: ["Create a project", "", ""] },
    { label: ["Import a file", "", ""] },
    { label: ["Switch to dark mode", "", ""] },
  ],
  typed: "",
};

/** Commands that only name a thing. */
const THINGS: PaletteWords = {
  items: [
    { label: ["Project", "", ""] },
    { label: ["File", "", ""] },
    { label: ["Dark mode", "", ""] },
  ],
  typed: "",
};

/** The examples of a select, of a combobox and of a command palette, each standing still with its list open, by the example's address. */
const LIST_STILLS: Readonly<Record<string, () => ReactNode>> = {
  "combobox/few-options": () => <SpecimenCombobox words={NOTHING_TO_SEARCH} />,
  "combobox/with-description": () => <SpecimenCombobox words={FOUND} />,
  "command-palette/commands": () => (
    <SpecimenCommandPalette frame="h-60" words={VERBS} />
  ),
  "command-palette/vague-labels": () => (
    <SpecimenCommandPalette frame="h-60" words={THINGS} />
  ),
  "select/few-options": () => <SpecimenSelect words={FEW} />,
  "select/with-description": () => <SpecimenSelect words={MANY} />,
};

/** The components that open a list, each standing still for its anatomy, by the component's name. */
const LIST_SPECIMENS: Readonly<Record<string, () => ReactNode>> = {
  combobox: () => <SpecimenCombobox />,
  "command-palette": () => <SpecimenCommandPalette />,
  select: () => <SpecimenSelect />,
};

export { LIST_SPECIMENS, LIST_STILLS };
