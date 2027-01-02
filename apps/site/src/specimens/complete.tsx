import { Avatar } from "@lynstack/gom-react/avatar";
import { CompleteCheckbox } from "@/specimens/complete-checkbox.tsx";
import { CompleteNumberField } from "@/specimens/complete-number-field.tsx";
import { CompleteRadioGroup } from "@/specimens/complete-radio-group.tsx";
import { CompleteTextField } from "@/specimens/complete-text-field.tsx";
import { Drawn } from "@/cases/drawn.tsx";
import type { ReactNode } from "react";
import { SpecimenPagination } from "@/specimens/specimen-pagination.tsx";
import dynamic from "next/dynamic";

/** The table with its data, which the page of the table alone loads. */
const CompleteTable = dynamic(async () => {
  const found = await import("@/specimens/complete-table.tsx");
  return found.CompleteTable;
});

/** An inline picture of a person, so that the avatar needs no file. */
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23cde'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23468'/%3E%3Cpath d='M1 8a3 2.5 0 0 1 6 0' fill='%23468'/%3E%3C/svg%3E";

/** An avatar with its initials and a mark, and one whose picture stands in their place. */
function avatars(): ReactNode {
  const mark = (
    <span className="size-2.5 rounded-full border-2 border-card bg-primary" />
  );
  return (
    <div className="flex items-center gap-12">
      <Avatar identity={5} initials="HV" mark={mark} size="lg" />
      <Avatar identity={1} initials="LN" size="lg" src={PICTURE} />
    </div>
  );
}

/** The files of a FileUpload, with the words that it hides on a touch screen, where nothing is dropped. */
function files(): ReactNode {
  return (
    <div className="contents **:data-[part=drop-text]:inline!">
      <Drawn component="file-upload" name="files" />
    </div>
  );
}

/**
 * The components that show some of their parts in one state or on one
 * screen alone, each drawn for its anatomy with all that the eye can see,
 * by the component's name. The example of such a one has fewer.
 */
const COMPLETE: Readonly<Record<string, () => ReactNode>> = {
  avatar: avatars,
  checkbox: () => <CompleteCheckbox />,
  "data-table": () => <CompleteTable />,
  "file-upload": files,
  "number-field": () => <CompleteNumberField />,
  pagination: () => <SpecimenPagination />,
  // Alone, with no words over it where its first number stands.
  "qr-code": () => <Drawn component="qr-code" name="alone" />,
  "radio-group": () => <CompleteRadioGroup />,
  "text-field": () => <CompleteTextField />,
};

/** The component `name` with each of its parts in sight, or nothing when its example shows them. */
function completeOf(name: string): ReactNode {
  return COMPLETE[name]?.();
}

export { completeOf };
