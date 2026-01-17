import { JetBrains_Mono as JetBrainsMono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import AppSidebar from "@/components/layout/app-sidebar";
import { AppSidebarItems } from "@/components/layout/sidebar-items";

const jetbrainsMono = JetBrainsMono({
    variable: "--font-jetbrains-sans",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Asset Summary - CMRL",
    description: "Asset summary component/pages for cmrl",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${jetbrainsMono.className} `}>
                <div className="flex">
                    <AppSidebar>
                        <AppSidebarItems />
                    </AppSidebar>

                    <main className="min-h-screen w-full">
                        <NuqsAdapter>{children}</NuqsAdapter>
                    </main>
                </div>
            </body>
        </html>
    );
}
