"use client";

import type { BannerLayout, BannerVariant } from "@lynstack/gom-react/banner";
import { Banner } from "@lynstack/gom-react/banner";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The words of a banner of each variant: its title, its message, and the words of its action. */
const WORDS: Readonly<
  Record<BannerVariant, readonly [string, string, string]>
> = {
  destructive: [
    "Không lưu được",
    "Mất kết nối với máy chủ. Thay đổi của bạn vẫn còn trên máy này.",
    "Thử lại",
  ],
  neutral: [
    "Bản nháp chưa được chia sẻ",
    "Chỉ mình bạn thấy ghi chú này cho đến khi bạn chia sẻ nó.",
    "Chia sẻ",
  ],
  success: [
    "Đã lưu thay đổi",
    "Mọi thiết bị của bạn sẽ thấy bản mới nhất.",
    "Xem",
  ],
  warning: [
    "Liên kết sắp hết hạn",
    "Liên kết chia sẻ này sẽ hết hạn sau 2 ngày nữa.",
    "Gia hạn",
  ],
};

/** The action of a banner, as an app gives it: its own button, `outline` and `sm`. */
function actionOf(words: string): ReactNode {
  return (
    <Button size="sm" variant="outline">
      {words}
    </Button>
  );
}

/**
 * A banner of one variant with a title, an action and the button that
 * closes it, which an app holds, as every app does: once closed, it is
 * out of the page, and the page says so.
 */
function Shown(props: {
  readonly layout?: BannerLayout;
  readonly variant: BannerVariant;
}): ReactNode {
  const [shown, setShown] = useState(true);
  const [title, message, action] = WORDS[props.variant];
  if (!shown) {
    return <p>Đã đóng</p>;
  }
  return (
    <Banner
      actions={actionOf(action)}
      className="w-full max-w-xl"
      closeLabel="Đóng"
      layout={props.layout ?? "box"}
      onClose={() => {
        setShown(false);
      }}
      title={title}
      variant={props.variant}
    >
      {message}
    </Banner>
  );
}

/** A title and a message with stacked accents, in a column narrow enough for the message to wrap. */
function stackedAccents(): ReactNode {
  return (
    <Banner
      className="w-full max-w-sm"
      title="Ấn bản của Nguyễn Ễ Kỷ: ẤỄỖỰ"
      variant="warning"
    >
      Ấn bản này chưa được gửi đi. Ễ, ỗ và ự không bị cắt ở dòng nào, kể cả khi
      thông báo dài hơn một dòng và phải xuống dòng nhiều lần.
    </Banner>
  );
}

/** A word longer than its line, in a narrow column, with a button that closes after it. */
function longWord(): ReactNode {
  return (
    <Banner
      className="w-full max-w-64"
      closeLabel="Đóng"
      onClose={() => {
        // A case shows the button, and holds nothing to close.
      }}
      title="Không tải lên được"
      variant="destructive"
    >
      tep_ghi_am_cuoc_hop_ngay_12_thang_3_ban_cuoi_cung_da_sua_lan_hai.wav
    </Banner>
  );
}

/**
 * Two banners in a card narrower than the screen: the action stands
 * under the words by the width of the card, whatever the screen's.
 */
function inACard(): ReactNode {
  return (
    <div className="w-full max-w-96 rounded-2xl border border-border bg-card p-5 text-sm text-card-foreground">
      <p className="mb-3 text-lg font-semibold">Chia sẻ</p>
      <Banner actions={actionOf("Nâng cấp")} variant="warning">
        Bạn đã dùng 90% dung lượng.
      </Banner>
      <p className="my-3 text-muted-foreground">
        Ai có liên kết đều xem được ghi chú này.
      </p>
      <Banner>Ghi chú này chỉ để xem.</Banner>
    </div>
  );
}

/** Three actions, whose words are too long for the half of a line that the actions take at its end. */
function longActions(): ReactNode {
  return (
    <>
      {actionOf("Sao chép nội dung")}
      {actionOf("Thử lại")}
      {actionOf("Bỏ các mục chờ")}
    </>
  );
}

/** A banner wide enough for its actions to stand at the end of the line: they wrap there, and leave the words half of it. */
function threeActions(): ReactNode {
  return (
    <Banner
      actions={longActions()}
      className="w-full max-w-xl"
      title="Có mục đang chờ"
      variant="warning"
    >
      Ba mục gửi vào chưa được gộp vào ghi chú này.
    </Banner>
  );
}

/** The same actions in a card narrower than the screen: they stand under the words, and wrap. */
function threeActionsInACard(): ReactNode {
  return (
    <div className="w-full max-w-96 rounded-2xl border border-border bg-card p-5 text-sm text-card-foreground">
      <Banner actions={longActions()} variant="warning">
        Ba mục gửi vào chưa được gộp vào ghi chú này.
      </Banner>
    </div>
  );
}

/** Two actions short enough to stand on one line, at the end of the banner's first. */
function twoActions(): ReactNode {
  return (
    <Banner
      actions={
        <>
          {actionOf("Thử lại")}
          {actionOf("Sao chép")}
        </>
      }
      className="w-full max-w-xl"
      title="Có mục đang chờ"
      variant="warning"
    >
      Chưa gộp được vào ghi chú này.
    </Banner>
  );
}

/** A banner with `announce` that is in the page when it loads: the server draws it, and it is read where it stands. */
function atLoad(): ReactNode {
  return (
    <Banner announce="polite" className="w-full max-w-xl" variant="success">
      Đã lưu thay đổi.
    </Banner>
  );
}

/** A strip over a page whose content stands in a column narrower than the page. */
function stripInColumn(): ReactNode {
  return (
    <div className="w-full">
      <Banner
        actions={actionOf("Nâng cấp")}
        column="28rem"
        layout="strip"
        variant="warning"
      >
        Bạn đã dùng 90% dung lượng.
      </Banner>
      <p className="mx-auto max-w-[28rem] p-4">Trang bắt đầu từ đây.</p>
    </div>
  );
}

export {
  Shown,
  atLoad,
  inACard,
  longWord,
  stackedAccents,
  stripInColumn,
  threeActions,
  threeActionsInACard,
  twoActions,
};
