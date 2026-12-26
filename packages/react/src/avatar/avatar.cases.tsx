import type { ReactElement, ReactNode } from "react";
import { Avatar } from "@lynstack/gom-react/avatar";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { AvatarAlone } from "./examples/alone.tsx";
import { AvatarBesideAName } from "./examples/beside-a-name.tsx";
import { AvatarIdentities } from "./examples/identities.tsx";
import { AvatarSizes } from "./examples/sizes.tsx";
import { AvatarWithMark } from "./examples/with-mark.tsx";
import { AvatarWithPicture } from "./examples/with-picture.tsx";
import type { Cases } from "#src/shared/cases.ts";

/** A picture of these cases, drawn here so that they need no file: a head and shoulders on a ground. */
const PICTURE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='%23cde'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='%23468'/%3E%3Cpath d='M1 8a3 2.5 0 0 1 6 0' fill='%23468'/%3E%3C/svg%3E";

/** An address that holds no picture. */
const GONE = "data:image/png,";

/** An avatar before the name it stands for, as every case has it. */
function named(avatar: ReactNode, name: string): ReactNode {
  return (
    <p className="flex items-center gap-2.5 text-sm font-medium">
      {avatar}
      {name}
    </p>
  );
}

/** A dot of the app's own, with an edge in the color of the card it stands on. */
function hereMark(): ReactElement {
  return (
    <span className="size-2.5 rounded-full border-2 border-card bg-primary" />
  );
}

/** An avatar in a row of a list, before the name it stands for and what is said of it. */
function row(avatar: ReactNode, name: string, said: string): ReactNode {
  return (
    <li className="flex items-center gap-2.5">
      {avatar}
      <span className="grid">
        <span className="font-medium">{name}</span>
        <span className="text-xs/4.5 text-muted-foreground">{said}</span>
      </span>
    </li>
  );
}

/** Three devices in a list on a card, each beside its name, one with a mark and one with a picture. */
function inAList(): ReactNode {
  return (
    <ul className="grid w-full max-w-90 gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-card-foreground">
      {row(
        <Avatar identity={1} initials="A" mark={hereMark()} />,
        "Chrome · Android",
        "Đang gõ…",
      )}
      {row(
        <Avatar identity={4} initials="M" />,
        "Safari · macOS",
        "Thiết bị này",
      )}
      {row(
        <Avatar identity={2} initials="NA" size="lg" src={PICTURE} />,
        "Nguyễn Thị Ánh",
        "Đã xem 2 phút trước",
      )}
    </ul>
  );
}

/** Three of 20 px that overlap by 6 px, in a pill of the app's own: each covers the end of the one before it. */
function pile(): ReactNode {
  return (
    <p className="inline-flex h-7 items-center gap-2 rounded-full border border-border bg-card ps-1 pe-3 text-xs/4.5 text-card-foreground">
      <span className="flex">
        <Avatar identity={1} initials="A" size="sm" />
        <Avatar className="-ms-1.5" identity={4} initials="M" size="sm" />
        <Avatar className="-ms-1.5" identity={5} initials="W" size="sm" />
      </span>
      3 thiết bị đang gõ
    </p>
  );
}

const cases: Cases = [
  exampleOf("beside-a-name", <AvatarBesideAName />),
  exampleOf("identities", <AvatarIdentities />),
  exampleOf("sizes", <AvatarSizes />),
  exampleOf("with-picture", <AvatarWithPicture />),
  exampleOf("with-mark", <AvatarWithMark />),
  caseOf("identity-1", named(<Avatar identity={1} initials="A" />, "An")),
  caseOf("identity-2", named(<Avatar identity={2} initials="B" />, "Bình")),
  caseOf("identity-3", named(<Avatar identity={3} initials="C" />, "Chi")),
  caseOf("identity-4", named(<Avatar identity={4} initials="D" />, "Dũng")),
  caseOf("identity-5", named(<Avatar identity={5} initials="E" />, "Én")),
  caseOf("plain", named(<Avatar initials="K" />, "Khách")),
  caseOf(
    "size-sm",
    named(<Avatar identity={2} initials="L" size="sm" />, "Linh"),
  ),
  caseOf(
    "size-md",
    named(<Avatar identity={2} initials="LN" size="md" />, "Linh Nguyễn"),
  ),
  caseOf(
    "size-lg",
    named(<Avatar identity={2} initials="LN" size="lg" />, "Linh Nguyễn"),
  ),
  caseOf(
    "picture",
    named(
      <Avatar identity={1} initials="NA" size="lg" src={PICTURE} />,
      "Nguyễn Thị Ánh",
    ),
  ),
  caseOf(
    "picture-failed",
    named(
      <Avatar identity={3} initials="TP" size="lg" src={GONE} />,
      "Trần Phúc",
    ),
  ),
  caseOf(
    "stacked-accents",
    <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
      {named(<Avatar identity={3} initials="Ấ" size="sm" />, "Ấn")}
      {named(<Avatar identity={3} initials="ỄỖ" size="md" />, "Ễ Ỗ")}
      {named(<Avatar identity={3} initials="ẤỰ" size="lg" />, "Ấn Ự")}
    </div>,
  ),
  caseOf("in-a-list", inAList()),
  caseOf("pile", pile()),
  exampleOf("alone", <AvatarAlone />),
];

export { cases };
