"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** The cities, in the order of their names. A keyword finds one by another of its names. */
const CITIES: readonly ComboboxOption[] = [
  { label: "Cần Thơ", value: "can-tho" },
  { label: "Đà Lạt", value: "da-lat" },
  { label: "Đà Nẵng", value: "da-nang" },
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Hải Phòng", value: "hai-phong" },
  { label: "Hội An", value: "hoi-an" },
  { label: "Huế", value: "hue" },
  { label: "Nha Trang", value: "nha-trang" },
  { label: "Phú Quốc", value: "phu-quoc" },
  { label: "Quy Nhơn", value: "quy-nhon" },
  { label: "Sa Pa", value: "sa-pa" },
  {
    keywords: ["Saigon", "HCMC"],
    label: "TP. Hồ Chí Minh",
    value: "ho-chi-minh",
  },
  { label: "Vũng Tàu", value: "vung-tau" },
];

/** A combobox with its label and its description. Your app keeps the selected value, and sets it when the user selects another. */
function ComboboxWithDescription(): ReactNode {
  const [city, setCity] = useState<string>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        description="Where you travel from."
        emptyText="No city found"
        label="City"
        onValueChange={setCity}
        options={CITIES}
        placeholder="Search for a city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxWithDescription };
