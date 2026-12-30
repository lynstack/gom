import { Button } from "@lynstack/gom-react/button";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import { ButtonAsLink } from "./examples/as-link.tsx";
import { ButtonOnePrimary } from "./examples/one-primary.tsx";
import { ButtonSaving } from "./examples/saving.tsx";
import { ButtonSizes } from "./examples/sizes.tsx";
import { ButtonTwoPrimary } from "./examples/two-primary.tsx";
import { ButtonVariants } from "./examples/variants.tsx";
import { ButtonWithIcon } from "./examples/with-icon.tsx";
import type { Cases } from "#src/shared/cases.ts";

const cases: Cases = [
  exampleOf("variants", <ButtonVariants />),
  exampleOf("sizes", <ButtonSizes />),
  exampleOf("saving", <ButtonSaving />),
  exampleOf("as-link", <ButtonAsLink />),
  caseOf("primary", <Button variant="primary">Lưu thay đổi</Button>),
  caseOf("secondary", <Button variant="secondary">Hủy</Button>),
  caseOf("outline", <Button variant="outline">Xuất tệp</Button>),
  caseOf("ghost", <Button variant="ghost">Bỏ qua</Button>),
  caseOf("destructive", <Button variant="destructive">Xóa vĩnh viễn</Button>),
  caseOf(
    "destructive-ghost",
    <Button variant="destructive-ghost">Gỡ mã hóa</Button>,
  ),
  caseOf(
    "destructive-outline",
    <Button variant="destructive-outline">Ngừng chia sẻ</Button>,
  ),
  caseOf("link", <Button variant="link">Xem tất cả</Button>),
  caseOf("active", <Button variant="active">Mật khẩu</Button>),
  caseOf("success", <Button variant="success">2 thiết bị</Button>),
  caseOf("warning", <Button variant="warning">Mất kết nối</Button>),
  caseOf(
    "xs",
    <Button size="xs" variant="primary">
      Thử lại
    </Button>,
  ),
  caseOf(
    "sm",
    <Button size="sm" variant="primary">
      Lưu
    </Button>,
  ),
  caseOf(
    "compact",
    <Button size="compact" variant="primary">
      Chia sẻ
    </Button>,
  ),
  caseOf(
    "lg",
    <Button size="lg" variant="primary">
      Tiếp tục
    </Button>,
  ),
  exampleOf("with-icon", <ButtonWithIcon />),
  caseOf(
    "primary-busy",
    <Button busy variant="primary">
      Đang lưu…
    </Button>,
  ),
  caseOf(
    "primary-disabled",
    <Button disabled variant="primary">
      Lưu thay đổi
    </Button>,
  ),
  caseOf(
    "stacked-accents",
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">ẤỄỖỰ ấễỗự</Button>
      <Button size="sm">ẤỄỖỰ ấễỗự</Button>
      <Button size="compact">ẤỄỖỰ ấễỗự</Button>
      <Button size="md">ẤỄỖỰ ấễỗự</Button>
      <Button size="lg">ẤỄỖỰ ấễỗự</Button>
    </div>,
  ),
  caseOf(
    "long-label",
    <div className="grid w-full max-w-72 gap-3">
      <Button className="w-full" size="lg" variant="primary">
        Gửi lại đường dẫn đặt lại mật khẩu đến địa chỉ thư điện tử của bạn
      </Button>
      <Button className="w-full" variant="outline">
        Ễ Ỗ Ự: tải xuống toàn bộ những đoạn ghi âm đã lưu trong tháng này
      </Button>
    </div>,
  ),
  exampleOf("two-primary", <ButtonTwoPrimary />),
  exampleOf("one-primary", <ButtonOnePrimary />),
];

export { cases };
