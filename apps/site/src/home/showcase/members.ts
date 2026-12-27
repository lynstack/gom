import type { AvatarIdentity } from "@lynstack/gom-react/avatar";

/** One member of the team that the showcase lists. */
interface Member {
  /** Which of the five colors that tell people apart rings their avatar. */
  readonly identity: AvatarIdentity;
  readonly initials: string;
  readonly name: string;
  readonly role: "Editor" | "Owner" | "Viewer";
}

/** The team as the showcase opens with it. Each name is Vietnamese, with its diacritics. */
const MEMBERS: readonly Member[] = [
  { identity: 4, initials: "NÁ", name: "Nguyễn Thị Ánh", role: "Owner" },
  { identity: 1, initials: "TĐ", name: "Trần Quốc Đạt", role: "Editor" },
  { identity: 3, initials: "LY", name: "Lê Hoàng Yến", role: "Viewer" },
];

export { MEMBERS };
export type { Member };
