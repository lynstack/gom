"use client";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { Over } from "./toast-over.cases.tsx";
import { Shows } from "./toast-shows.cases.tsx";
import { ToastFailed } from "./examples/failed.tsx";
import { ToastMustRead } from "./examples/must-read.tsx";
import { ToastOneForOne } from "./examples/one-for-one.tsx";
import { ToastPile } from "./examples/pile.tsx";
import { ToastSaved } from "./examples/saved.tsx";
import { ToastWarned } from "./examples/warned.tsx";
import { ToastWithAction } from "./examples/with-action.tsx";

/** What an action of these cases does: nothing, since no case is about it. */
function nothing(): void {
  // The toast closes at the press.
}

/** A toast that holds an action, and one whose title is too long for its line. */
const ARCHIVED = {
  action: { label: "Hoàn tác", onClick: nothing },
  title: "Đã lưu trữ 1 phiên",
};
const MOVED = {
  action: { label: "Hoàn tác", onClick: nothing },
  title: "Đã chuyển “Bộ lọc chọn bài” sang thư mục Ấn phẩm đã duyệt",
};

/** Five toasts of every kind, the oldest first, so that the newest holds an action. */
const FIVE = [
  { title: "Đã sao chép liên kết" },
  {
    description: "Hãy kiểm tra kết nối rồi thử lại.",
    title: "Không gửi được lời mời",
    variant: "destructive" as const,
  },
  { title: "Đã lưu thay đổi", variant: "success" as const },
  MOVED,
  ARCHIVED,
];

const cases: Cases = [
  exampleOf("saved", <ToastSaved />),
  exampleOf("failed", <ToastFailed />),
  exampleOf("warned", <ToastWarned />),
  exampleOf("with-action", <ToastWithAction />),
  exampleOf("one-for-one", <ToastOneForOne />),
  exampleOf("pile", <ToastPile />),
  caseOf(
    "neutral",
    <Shows
      opens="Sao chép liên kết"
      toasts={[{ title: "Đã sao chép liên kết" }]}
    />,
  ),
  caseOf(
    "success",
    <Shows
      opens="Lưu thay đổi"
      toasts={[{ title: "Đã lưu thay đổi", variant: "success" }]}
    />,
  ),
  caseOf(
    "warning",
    <Shows
      opens="Lưu văn bản"
      toasts={[
        {
          description: "Hai dòng dài hơn 500 ký tự đã bị cắt bớt.",
          title: "Đã lưu, trừ 2 dòng quá dài",
          variant: "warning",
        },
      ]}
    />,
  ),
  caseOf(
    "destructive",
    <Shows
      opens="Gửi lời mời"
      toasts={[
        {
          description: "Hãy kiểm tra kết nối rồi thử lại.",
          title: "Không gửi được lời mời",
          variant: "destructive",
        },
      ]}
    />,
  ),
  caseOf(
    "stacked-accents",
    <Shows
      opens="Lưu bản nháp"
      toasts={[
        {
          description:
            "Ấn bản của Nguyễn Ễ Kỷ chưa được gửi đi: nỗi lo mất chữ ở lượt lưu sau, tự động thử lại sau 5 phút.",
          title: "KHÔNG LƯU ĐƯỢC: ẤN ĐỂ THỬ LẠI, HOẶC GIỮ BẢN NHÁP Ở MÁY NÀY",
          variant: "destructive",
        },
      ]}
    />,
  ),
  caseOf(
    "long-action",
    <Shows
      opens="Chuyển bài"
      toasts={[
        {
          action: { label: "Mở thư mục Lưu trữ", onClick: nothing },
          title: "Đã chuyển 12 bài sang thư mục Lưu trữ",
        },
      ]}
    />,
  ),
  caseOf("two", <Shows opens="Lưu trữ hai lần" toasts={[MOVED, ARCHIVED]} />),
  caseOf("five", <Shows opens="Làm năm việc" toasts={FIVE} />),
  caseOf(
    "replaced",
    <div className="flex flex-wrap gap-3">
      <Shows
        opens="Tải tệp lên"
        toasts={[
          {
            id: "tep",
            title: "Không tải được tệp lên",
            variant: "destructive",
          },
        ]}
      />
      <Shows
        opens="Thử lại"
        toasts={[{ id: "tep", title: "Đã tải tệp lên", variant: "success" }]}
      />
    </div>,
  ),
  caseOf("over-a-dialog", <Over covers="dialog" />),
  caseOf("over-a-sheet", <Over covers="sheet" />),
  exampleOf("must-read", <ToastMustRead />),
];

export { cases };
