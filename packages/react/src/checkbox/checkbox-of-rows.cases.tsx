import { CheckboxLabelHidden } from "./examples/label-hidden.tsx";
import { CheckboxSelectAll } from "./examples/select-all.tsx";
import { Held } from "./checkbox-held.cases.tsx";
import type { ReactNode } from "react";

/**
 * What the cases of a checkbox that selects rows draw, one of each row and
 * all of them. They are handed to the checkbox's cases, which name them.
 */
const selectAll: ReactNode = <CheckboxSelectAll />;

const labelHidden: ReactNode = <CheckboxLabelHidden />;

const labelHiddenStates: ReactNode = (
  <div className="grid w-full max-w-80 gap-6">
    <div className="flex">
      <Held label="Chọn chương một" labelHidden />
      <Held holds label="Chọn chương hai" labelHidden />
      <Held holds="indeterminate" label="Chọn tất cả" labelHidden />
      <Held busy holds label="Chọn chương ba" labelHidden />
      <Held disabled label="Chọn chương bốn" labelHidden />
    </div>
    <Held
      description="Ấn giữ để nghe lại: DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG."
      error="CHƯA ĐƯỢC: hãy thử lại ở MỤC ẤY."
      label="Chọn chương năm"
      labelHidden
    />
  </div>
);

export { labelHidden, labelHiddenStates, selectAll };
