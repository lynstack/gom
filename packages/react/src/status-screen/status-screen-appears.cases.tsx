"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

import { titleAlone } from "./status-screen-shown.cases.tsx";

/**
 * A clip with the button that deletes it, and the screen that takes its
 * place once it is pressed. With `under`, the button stands in a header
 * that stays, and keeps the focus.
 */
function Appears(props: { readonly under?: boolean }): ReactNode {
  const [gone, setGone] = useState(false);
  const remove = (
    <Button
      onClick={() => {
        setGone(true);
      }}
      variant="outline"
    >
      Xóa clip
    </Button>
  );
  return (
    <div className="flex min-h-80 w-full flex-col">
      {props.under === true && remove}
      {gone ? (
        titleAlone()
      ) : (
        <p className="py-4 text-sm">
          Hẹn gặp ở quán cà phê Ấm lúc 8 giờ sáng thứ Bảy.
          {props.under !== true && remove}
        </p>
      )}
    </div>
  );
}

export { Appears };
