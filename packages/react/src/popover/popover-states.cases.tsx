import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

function typed(): void {
  // A case holds what its field shows.
}

/** Enough lines for a box taller than any screen. */
const LINES = 40;

/**
 * What the cases of a popover that its tests alone drive draw, in
 * Vietnamese. They are handed to the popover's cases from one module,
 * which names them.
 */
const stackedAccents: ReactNode = (
  <Popover
    description="Người nhận chỉ nghe được: Ễ, ỗ và ự không bị cắt ở dòng nào."
    title="Chia sẻ giọng đọc Tiếng Việt miền Bắc của Nguyễn Ấn Kỷ: ẤỄỖỰ"
    trigger={<Button variant="outline">Chia sẻ</Button>}
  >
    <TextField label="Email người nhận" onValueChange={typed} value="" />
  </Popover>
);

const tall: ReactNode = (
  <Popover
    title="Điều khoản"
    trigger={<Button variant="outline">Điều khoản</Button>}
  >
    {Array.from({ length: LINES }, (_line: unknown, at: number) => (
      <p key={at}>Điều {at + 1}: giọng đọc này chỉ dùng cho riêng bạn.</p>
    ))}
  </Popover>
);

const busy: ReactNode = (
  <Popover
    title="Chia sẻ giọng đọc"
    trigger={
      <Button busy variant="outline">
        Đang chia sẻ…
      </Button>
    }
  >
    <p>Người nhận chỉ nghe được.</p>
  </Popover>
);

const nested: ReactNode = (
  <Popover
    title="Thời hạn"
    trigger={<Button variant="outline">Thời hạn</Button>}
  >
    <Button>Giữ khi còn dùng</Button>
    <Popover
      size="sm"
      trigger={
        <Button size="sm" variant="ghost">
          Giải thích
        </Button>
      }
    >
      <p>Bản ghi bị xóa sau 30 ngày không ai mở.</p>
      <Button size="sm">Đã hiểu</Button>
    </Popover>
    <Button>Xóa ngay</Button>
  </Popover>
);

/** A popover whose last control opens one that holds words alone. */
const nestedLast: ReactNode = (
  <Popover
    title="Thời hạn"
    trigger={<Button variant="outline">Thời hạn</Button>}
  >
    <Button>Giữ khi còn dùng</Button>
    <Popover
      size="sm"
      trigger={
        <Button size="sm" variant="ghost">
          Giải thích
        </Button>
      }
    >
      <p>Bản ghi bị xóa sau 30 ngày không ai mở.</p>
    </Popover>
  </Popover>
);

/** A box as wide as its content, whose words are longer than it may be wide. */
const fitLong: ReactNode = (
  <Popover
    description="Người nhận chỉ nghe được bản ghi này trong 30 ngày, sau đó Ễ, ỗ và ự trong tên bản ghi cũng bị xóa khỏi máy chủ."
    size="fit"
    trigger={<Button variant="outline">Thời hạn</Button>}
  >
    <p>Bạn có thể gia hạn bất cứ lúc nào.</p>
  </Popover>
);

export { busy, fitLong, nested, nestedLast, stackedAccents, tall };
