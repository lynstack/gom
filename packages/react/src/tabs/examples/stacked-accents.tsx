"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** Tabs with Vietnamese diacritics (stacked tone marks), in capitals too, above a panel with the same. */
function TabsStackedAccents(): ReactNode {
  const [part, setPart] = useState("mot");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Ngôn ngữ của giọng đọc">
        <Tab value="mot">ẤỄỖỰ ấễỗự</Tab>
        <Tab value="hai">DỄ ĐỌC</Tab>
        <Tab value="ba">Tự động</Tab>
      </TabList>
      <TabPanel value="mot">
        <p className="text-sm text-muted-foreground">
          Giọng đọc dễ nghe, hỗ trợ tiếng Việt, tự động ngắt câu.
        </p>
      </TabPanel>
      <TabPanel value="hai">
        <p className="text-sm text-muted-foreground">
          CHỮ IN HOA: DỄ ĐỌC, HỖ TRỢ, TỰ ĐỘNG.
        </p>
      </TabPanel>
      <TabPanel value="ba">
        <p className="text-sm text-muted-foreground">
          Tự động chọn giọng theo ngôn ngữ của đoạn văn.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsStackedAccents };
