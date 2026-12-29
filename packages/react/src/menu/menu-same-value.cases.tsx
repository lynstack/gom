"use client";

import { Menu, MenuRadioGroup, MenuRadioItem } from "@lynstack/gom-react/menu";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Two groups of options that each contain the value `tu-dong`: each group keeps its own selection. */
function MenuSameValue(): ReactNode {
  const [speed, setSpeed] = useState("cham");
  const [tone, setTone] = useState("tu-dong");
  return (
    <Menu trigger={<Button variant="outline">Cách đọc</Button>}>
      <MenuRadioGroup label="Tốc độ" onValueChange={setSpeed} value={speed}>
        <MenuRadioItem value="tu-dong">Tốc độ tự động</MenuRadioItem>
        <MenuRadioItem value="cham">Chậm</MenuRadioItem>
      </MenuRadioGroup>
      <MenuRadioGroup label="Giọng" onValueChange={setTone} value={tone}>
        <MenuRadioItem value="tu-dong">Giọng tự động</MenuRadioItem>
        <MenuRadioItem value="tram">Trầm</MenuRadioItem>
      </MenuRadioGroup>
    </Menu>
  );
}

export { MenuSameValue };
