import { Avatar } from "@lynstack/gom-react/avatar";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { Held } from "./combobox-held.cases.tsx";
import { HeldSeveral } from "./combobox-held-several.cases.tsx";
import type { ReactNode } from "react";

/** People, each with a small avatar. */
const PEOPLE: readonly ComboboxOption[] = [
  {
    description: "lan@vi.du",
    icon: <Avatar identity={1} initials="L" size="sm" />,
    label: "Nguyễn Ánh Lan",
    value: "lan",
  },
  {
    description: "minh@vi.du",
    icon: <Avatar identity={2} initials="M" size="sm" />,
    label: "Trần Đức Minh",
    value: "minh",
  },
  {
    description: "ngoc@vi.du",
    icon: <Avatar identity={3} initials="N" size="sm" />,
    label: "Lê Thị Ngọc",
    value: "ngoc",
  },
];

/** A combobox of one value and one of several, whose options have an icon. */
function ComboboxWithIcons(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Held holds="lan" label="Người phụ trách" options={PEOPLE} />
      <HeldSeveral
        holds={["lan", "minh"]}
        label="Người nhận"
        options={PEOPLE}
      />
    </div>
  );
}

export { ComboboxWithIcons };
