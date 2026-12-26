"use client";

import { Tab, TabList, TabPanel, Tabs } from "@lynstack/gom-react/tabs";
import type { ReactNode } from "react";
import { useState } from "react";

/** Tabs whose second tab is selected from the first paint. */
function TabsSecond(): ReactNode {
  const [part, setPart] = useState("thanh-vien");
  return (
    <Tabs className="w-full max-w-md" onValueChange={setPart} value={part}>
      <TabList label="Cài đặt giọng đọc">
        <Tab value="chung">Chung</Tab>
        <Tab value="thanh-vien">Thành viên</Tab>
        <Tab value="thong-bao">Thông báo</Tab>
      </TabList>
      <TabPanel value="chung">
        <p className="text-sm text-muted-foreground">
          Tên của giọng đọc, ngôn ngữ và tốc độ đọc.
        </p>
      </TabPanel>
      <TabPanel value="thanh-vien">
        <p className="text-sm text-muted-foreground">
          Những người được dùng giọng đọc này, và quyền của từng người.
        </p>
      </TabPanel>
      <TabPanel value="thong-bao">
        <p className="text-sm text-muted-foreground">
          Khi nào bạn nhận được thư: một bản ghi xong, một lời mời mới.
        </p>
      </TabPanel>
    </Tabs>
  );
}

export { TabsSecond };
