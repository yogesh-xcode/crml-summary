"use client";
import { columns } from "@/components/core/data-table/column";
import { DataTable } from "@/components/core/data-table/data-table";
import { dataWithRowTotals } from "@/helpers/asset-summary";

export default function Home() {
    return (
        <div className="flex min-h-screen mx-12  items-center justify-center font-sans dark:bg-black">
            <DataTable columns={columns} data={dataWithRowTotals} />
        </div>
    );
}
