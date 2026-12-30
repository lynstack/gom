"use client";

import { Button } from "@lynstack/gom-react/button";
import { CITIES } from "./combobox-options.cases.tsx";
import { Dialog } from "@lynstack/gom-react/dialog";
import { Held } from "./combobox-held.cases.tsx";
import type { ReactNode } from "react";
import { useState } from "react";

/** A combobox in a dialog: its list is in front of the dialog, Escape closes the list first, and the dialog on the next press. */
function ComboboxInADialog(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Mở hộp thoại
      </Button>
      <Dialog
        closeLabel="Đóng"
        onOpenChange={setOpen}
        open={open}
        title="Chuyến đi"
      >
        <Held holds="ha-noi" label="Thành phố" options={CITIES} />
      </Dialog>
    </>
  );
}

export { ComboboxInADialog };
