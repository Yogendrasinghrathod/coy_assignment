"use client";

import { useState } from "react";
import { DiscoverTab } from "@/components/discover/DiscoverTab";
import { HomeTab } from "@/components/home/HomeTab";
import { TabBar, type AppTab } from "@/components/layout/TabBar";

export function AppShell() {
  const [tab, setTab] = useState<AppTab>("discover");

  return (
    <div className="phone-shell">
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div
          hidden={tab !== "home"}
          className={tab === "home" ? "flex min-h-0 flex-1 flex-col" : "hidden"}
        >
          <HomeTab />
        </div>
        <div
          hidden={tab !== "discover"}
          className={tab === "discover" ? "flex min-h-0 flex-1 flex-col" : "hidden"}
        >
          <DiscoverTab />
        </div>
      </main>
      <TabBar tab={tab} onChange={setTab} />
    </div>
  );
}
