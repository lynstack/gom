"use client";

import { Button } from "@lynstack/gom-react/button";
import { Dialog } from "@lynstack/gom-react/dialog";
import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** The languages that a voice reads in. */
const LANGUAGES = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** A select in a dialog: its list is in front of the dialog, Escape closes the list first, and the dialog on the next press. */
function SelectInADialog(): ReactNode {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("vi");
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
        title="Cài đặt giọng đọc"
      >
        <Select
          label="Ngôn ngữ"
          onValueChange={setLanguage}
          options={LANGUAGES}
          value={language}
        />
      </Dialog>
    </>
  );
}

export { SelectInADialog };
