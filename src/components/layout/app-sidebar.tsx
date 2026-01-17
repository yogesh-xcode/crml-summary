"use client";

import type { LucideIcon } from "lucide-react";
import {
    ChevronDown,
    ChevronFirst,
    ChevronLast,
    MoreVertical,
} from "lucide-react";
import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Context                                                                     */
/* -------------------------------------------------------------------------- */

type SidebarContextType = {
    expanded: boolean;
};

const SidebarContext = createContext<SidebarContextType | null>(null);

function useSidebar() {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error("SidebarItem must be used within AppSidebar");
    }
    return context;
}

/* -------------------------------------------------------------------------- */
/* Sidebar                                                                     */
/* -------------------------------------------------------------------------- */

type AppSidebarProps = {
    children: ReactNode;
};

export default function AppSidebar({ children }: AppSidebarProps) {
    const [expanded, setExpanded] = useState(true);

    return (
        <aside className={cn("h-screen  shrink-0", expanded ? "" : "")}>
            <nav className="h-full flex flex-col bg-background border-r">
                {/* Header */}
                <div className="p-4 pb-2 flex justify-between items-center">
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label={
                            expanded ? "Collapse sidebar" : "Expand sidebar"
                        }
                        aria-expanded={expanded}
                        onClick={() => setExpanded((v) => !v)}
                    >
                        {expanded ? <ChevronFirst /> : <ChevronLast />}
                    </Button>
                </div>

                {/* Items */}
                <SidebarContext.Provider value={{ expanded }}>
                    <ul className="flex-1 px-3">{children}</ul>
                </SidebarContext.Provider>

                {/* Footer */}
                <div className="border-t flex p-3 items-center gap-3">
                    <Avatar className="rounded-md">
                        <AvatarImage src="https://ui-avatars.com/api/?background=c7d2fe&color=3730a3&bold=true" />
                    </Avatar>

                    <div
                        className={cn(
                            "flex justify-between items-center transition-all overflow-hidden",
                            expanded ? "w-52 opacity-100" : "w-0 opacity-0",
                        )}
                    >
                        <div className="leading-4">
                            <h4 className="font-semibold">Maddy</h4>
                            <span className="text-xs text-muted-foreground">
                                maddy@gmail.com
                            </span>
                        </div>
                        <MoreVertical size={18} />
                    </div>
                </div>
            </nav>
        </aside>
    );
}

/* -------------------------------------------------------------------------- */
/* Sidebar Item                                                                */
/* -------------------------------------------------------------------------- */

type SidebarItemProps = {
    icon: LucideIcon;
    text: string;
    active?: boolean;
    alert?: boolean;
};

export function SidebarItem({
    icon: Icon,
    text,
    active = false,
    alert = false,
}: SidebarItemProps) {
    const { expanded } = useSidebar();

    const item = (
        <li
            className={cn(
                "relative flex items-center py-2 px-3 my-1 rounded-md cursor-pointer transition-colors group",
                active
                    ? "bg-indigo-100 text-indigo-800"
                    : "text-muted-foreground hover:bg-indigo-50",
            )}
        >
            <Icon size={20} />

            <span
                className={cn(
                    "ml-3 transition-all overflow-hidden",
                    expanded ? "w-52" : "w-0",
                )}
            >
                {text}
            </span>

            {alert && (
                <span
                    className={cn(
                        "absolute right-2 w-2 h-2 rounded-full bg-indigo-400",
                        !expanded && "top-2",
                    )}
                />
            )}
        </li>
    );

    if (expanded) return item;

    return (
        <Tooltip>
            <TooltipTrigger asChild>{item}</TooltipTrigger>
            <TooltipContent side="right">{text}</TooltipContent>
        </Tooltip>
    );
}

/* -------------------------------------------------------------------------- */
/* Sidebar Group                                                              */
/* -------------------------------------------------------------------------- */

type SidebarGroupProps = {
    icon: LucideIcon;
    label: string;
    children: ReactNode;
    defaultOpen?: boolean;
};

export function SidebarGroup({
    icon: Icon,
    label,
    children,
    defaultOpen = true,
}: SidebarGroupProps) {
    const { expanded } = useSidebar();
    const [open, setOpen] = useState(defaultOpen);

    // Auto-close when sidebar collapses (Notion behavior)
    useEffect(() => {
        if (!expanded) setOpen(false);
    }, [expanded]);

    const trigger = (
        <li
            onClick={() => setOpen((v) => !v)}
            role="button"
            aria-expanded={open}
            className={cn(
                "relative flex items-center py-2 px-3 my-1 rounded-md cursor-pointer select-none",
                "transition-colors text-muted-foreground",
                "hover:bg-indigo-50",
            )}
        >
            <Icon size={20} />

            <span
                className={cn(
                    "ml-3 flex-1 overflow-hidden transition-all",
                    expanded ? "w-52" : "w-0",
                )}
            >
                {label}
            </span>

            {expanded && (
                <ChevronDown
                    size={16}
                    className={cn(
                        "transition-transform duration-200",
                        open && "rotate-180",
                    )}
                />
            )}
        </li>
    );

    return (
        <>
            {expanded ? (
                trigger
            ) : (
                <Tooltip>
                    <TooltipTrigger asChild>{trigger}</TooltipTrigger>
                    <TooltipContent side="right">{label}</TooltipContent>
                </Tooltip>
            )}

            {/* Toggleable content */}
            {open && expanded && (
                <ul className=" mt-1 space-y-1 border-l border-border/50 pl-3">
                    {children}
                </ul>
            )}
        </>
    );
}
