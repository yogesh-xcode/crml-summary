// components/sidebar/app-sidebar-items.tsx
"use client";

import { Home, Notebook, TrainFrontTunnel } from "lucide-react";
import { SidebarGroup, SidebarItem } from "@/components/layout/app-sidebar";

export function AppSidebarItems() {
    return (
        <>
            <SidebarItem icon={Home} text="Home" active />
            <SidebarGroup icon={Notebook} label="Asset Summary">
                <SidebarItem icon={TrainFrontTunnel} text="Station" />
            </SidebarGroup>
        </>
    );
}
