"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { StatusScreen } from "@lynstack/gom-react/status-screen";
import type { StatusScreenVariant } from "@lynstack/gom-react/status-screen";

/** The shape of each icon of these cases, drawn on 24 px: a link that is cut, a warning sign, a lock. */
const SHAPES = {
  cutLink: (
    <>
      <path d="M9.5 6.5 11 5a4.25 4.25 0 0 1 6 6l-1.5 1.5" />
      <path d="M14.5 17.5 13 19a4.25 4.25 0 0 1-6-6l1.5-1.5" />
      <path d="m4.5 4.5 15 15" />
    </>
  ),
  lock: (
    <>
      <rect height="9.5" rx="2" width="14" x="5" y="10.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 10v4.5M12 17v.01" />
    </>
  ),
} as const;

/** An icon of the app's own, 24 px. */
function iconOf(shape: keyof typeof SHAPES): ReactElement {
  return (
    <svg
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      {SHAPES[shape]}
    </svg>
  );
}

/** What a screen of each variant shows: its icon, its title, its description and the words of its action. */
const WORDS: Readonly<
  Record<
    StatusScreenVariant,
    readonly [keyof typeof SHAPES, string, string, string]
  >
> = {
  destructive: [
    "warning",
    "Không tải được clip",
    "Kết nối đã bị ngắt. Hãy kiểm tra mạng rồi thử lại.",
    "Thử lại",
  ],
  neutral: [
    "cutLink",
    "Không tìm thấy trang này",
    "Địa chỉ này không dẫn tới clip nào. Hãy kiểm tra lại đường dẫn, hoặc tạo một clip mới.",
    "Tạo clip mới",
  ],
  primary: [
    "lock",
    "Clip này đã được khóa",
    "Người gửi đã khóa clip này. Hãy mở bằng đường dẫn có chìa khóa.",
    "Mở khóa",
  ],
};

/** A screen of `variant`, with a description and one action. */
function Shown(props: { readonly variant: StatusScreenVariant }): ReactNode {
  const [shape, title, description, action] = WORDS[props.variant];
  return (
    <StatusScreen
      actions={<Button variant="primary">{action}</Button>}
      description={description}
      icon={iconOf(shape)}
      title={title}
      variant={props.variant}
    />
  );
}

/** A screen of a title alone. */
function titleAlone(): ReactNode {
  return <StatusScreen icon={iconOf("cutLink")} title="Clip này đã bị xóa" />;
}

/** Two actions, the main one first. */
function twoActions(): ReactNode {
  return (
    <StatusScreen
      actions={
        <>
          <Button variant="primary">Thử lại</Button>
          <Button variant="secondary">Tạo clip mới</Button>
        </>
      }
      description="Kết nối đã bị ngắt. Hãy kiểm tra mạng rồi thử lại."
      icon={iconOf("warning")}
      title="Không tải được clip"
      variant="destructive"
    />
  );
}

/** Two actions that do not fit one line at 320 px, the main one first. */
function unsentActions(): ReactNode {
  return (
    <>
      <Button variant="primary">Sao chép chữ chưa gửi</Button>
      <Button variant="secondary">Tạo clip mới</Button>
    </>
  );
}

/** In a place 320 px wide: a title of two lines with stacked accents, and two actions that do not fit one line. */
function stackedAccents(): ReactNode {
  return (
    <div className="flex w-80 max-w-full">
      <StatusScreen
        actions={unsentActions()}
        description="Người giữ clip đã thu hồi đường dẫn. Hãy xin họ một đường dẫn mới."
        icon={iconOf("warning")}
        title="ẤỄỖỰ: không thể mở đường dẫn chỉ đọc này được nữa"
        variant="destructive"
      />
    </div>
  );
}

/** In a place 320 px wide: a title and a description that each hold a word longer than a line. */
function longWord(): ReactNode {
  return (
    <div className="flex w-80 max-w-full">
      <StatusScreen
        description="Không có gì ở https://clip.example/mot-dia-chi-rat-dai-khong-co-dau-cach-nao-ca."
        icon={iconOf("cutLink")}
        title="Khôngtìmthấytrangnàyởđịachỉmàbạnvừamởtrongtrìnhduyệt"
      />
    </div>
  );
}

/** A page of the app's own, 440 px tall: a header, and under it a column whose room the screen takes. */
function inAPage(): ReactNode {
  return (
    <div className="flex h-110 w-full flex-col overflow-hidden rounded-xl border border-border">
      <div className="flex h-12 shrink-0 items-center border-b border-border bg-card px-4 text-sm font-semibold">
        Clip
      </div>
      <Shown variant="neutral" />
    </div>
  );
}

export { Shown, inAPage, longWord, stackedAccents, titleAlone, twoActions };
