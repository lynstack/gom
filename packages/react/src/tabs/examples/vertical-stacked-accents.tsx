"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** A column of tabs with Vietnamese diacritics (stacked tone marks), one of them disabled. */
function TabsVerticalStackedAccents(): ReactNode {
  const [part, setPart] = useState("mot");
  return (
    <Tabs
      className="w-full max-w-md"
      onValueChange={setPart}
      orientation="vertical"
      value={part}
    >
      <TabList label="Ngôn ngữ của giọng đọc">
        <Tab value="mot">ẤỄỖỰ ấễỗự</Tab>
        <Tab value="hai">DỄ ĐỌC</Tab>
        <Tab disabled value="ba">
          Tự động
        </Tab>
        <Tab value="bon">Nâng cao</Tab>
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
        <p className="text-sm text-muted-foreground">Chưa có gì để chọn.</p>
      </TabPanel>
      <TabPanel value="bon">
        <p className="text-sm text-muted-foreground">
          Tốc độ đọc, quãng nghỉ giữa các câu.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsVerticalStackedAccents };
