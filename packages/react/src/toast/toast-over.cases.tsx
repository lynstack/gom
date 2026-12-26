"use client";

import { Dialog, DialogBody } from "@lynstack/gom-react/dialog";
import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

import { Shows } from "./toast-shows.cases.tsx";

/** The button that shows a failure, as what covers the page holds it. */
function sends(): ReactNode {
  return (
    <Shows
      opens="Gửi lời mời"
      toasts={[
        {
          description: "Hãy kiểm tra kết nối rồi thử lại.",
          title: "Không gửi được lời mời",
          variant: "destructive",
        },
      ]}
    />
  );
}

/**
 * A dialog, or a sheet, whose button shows a toast: the toast stands
 * over what covers the page, and over its scrim. The `Toaster` is the
 * one of the page's layout, as an app's is, so the toast outlives the
 * dialog. The cases of Toast draw it.
 */
function Over(props: { readonly covers: "dialog" | "sheet" }): ReactNode {
  const [open, setOpen] = useState(false);
  const words = {
    closeLabel: "Đóng",
    description: "Người nhận chỉ nghe được.",
    title: "Mời người nghe",
  };
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mời người nghe
      </Button>
      {props.covers === "dialog" ? (
        <Dialog
          closeLabel={words.closeLabel}
          description={words.description}
          onOpenChange={setOpen}
          open={open}
          title={words.title}
        >
          <DialogBody>{sends()}</DialogBody>
        </Dialog>
      ) : (
        <Sheet
          closeLabel={words.closeLabel}
          description={words.description}
          onOpenChange={setOpen}
          open={open}
          title={words.title}
        >
          <SheetBody>{sends()}</SheetBody>
        </Sheet>
      )}
    </>
  );
}

export { Over };
